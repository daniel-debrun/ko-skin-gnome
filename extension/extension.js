// Kō skin, GNOME Shell side. All colour work is done by ko_gnome.py; this adds the menu in the top bar,
// asks the engine every 15 minutes whether the season has turned, and reloads the style sheet it writes.
'use strict';
const { Gio, GLib, GObject, St, Clutter } = imports.gi;
const Main = imports.ui.main;
const PanelMenu = imports.ui.panelMenu;
const PopupMenu = imports.ui.popupMenu;
const ExtensionUtils = imports.misc.extensionUtils;
const Me = ExtensionUtils.getCurrentExtension();

let indicator = null, timer = 0;

function enginePath() {
  try {
    const [ok, bytes] = Me.dir.get_child('engine.path').load_contents(null);
    if (ok) return imports.byteArray.toString(bytes).trim();
  } catch (e) {}
  return null;
}

function engine(args, done) {                           // run the engine, hand its JSON status to `done`
  const path = enginePath();
  if (!path) return;
  try {
    const proc = Gio.Subprocess.new(['python3', path, ...args], Gio.SubprocessFlags.STDOUT_PIPE | Gio.SubprocessFlags.STDERR_SILENCE);
    proc.communicate_utf8_async(null, null, (p, res) => {
      try {
        const [, out] = p.communicate_utf8_finish(res);
        const line = (out || '').trim().split('\n').pop();
        if (done) done(JSON.parse(line));
      } catch (e) { logError(e, 'ko-skin'); }
    });
  } catch (e) { logError(e, 'ko-skin'); }
}

function reloadSheet() {
  try {
    const theme = St.ThemeContext.get_for_stage(global.stage).get_theme();
    const file = Me.dir.get_child('stylesheet.css');
    theme.unload_stylesheet(file);
    theme.load_stylesheet(file);
  } catch (e) { logError(e, 'ko-skin'); }
}

const Indicator = GObject.registerClass(
class KoIndicator extends PanelMenu.Button {
  _init() {
    super._init(0.0, 'Kō skin');
    this._label = new St.Label({ text: '候', y_align: Clutter.ActorAlign.CENTER, style_class: 'ko-indicator' });
    this.add_child(this._label);
    this._season = new PopupMenu.PopupMenuItem('', { reactive: false });
    this._colour = new PopupMenu.PopupMenuItem('', { reactive: false });
    this.menu.addMenuItem(this._season);
    this.menu.addMenuItem(this._colour);
    this.menu.addMenuItem(new PopupMenu.PopupSeparatorMenuItem());
    this._skin = new PopupMenu.PopupSwitchMenuItem('Skin', true);
    this._eink = new PopupMenu.PopupSwitchMenuItem('E-ink', false);
    this._wall = new PopupMenu.PopupSwitchMenuItem('Wallpaper', true);
    this._wall.connect('toggled', (item, on) => this.run(['wall', on ? 'on' : 'off']));
    this._skin.connect('toggled', (item, on) => this.run([on ? 'on' : 'off']));
    this._eink.connect('toggled', (item, on) => this.run(['eink', on ? 'on' : 'off']));
    this.menu.addMenuItem(this._skin);
    this.menu.addMenuItem(this._eink);
    this.menu.addMenuItem(this._wall);
    this.run(['tick']);
  }
  run(args) {
    engine(args, s => { reloadSheet(); this.show(s); });
  }
  show(s) {
    if (!s) return;
    this._label.text = s.kanji ? s.kanji[0] : '候';
    this._season.label.text = `${s.kanji}  ${s.en}`;
    this._colour.label.text = `${s.colour}  ·  ${s.k + 1} of 72`;
    this._skin.setToggleState(!!s.on);
    this._eink.setToggleState(!!s.eink);
    this._eink.setSensitive(!!s.on);
    this._wall.setToggleState(s.wall !== false);
    this._wall.setSensitive(!!s.on);
  }
});

function init() {}

function enable() {
  if (GLib.getenv('KO_SKIN_TEST')) global.context.unsafe_mode = true;   // lets the test take screenshots; never set in normal use
  indicator = new Indicator();
  Main.panel.addToStatusArea('ko-skin', indicator);
  timer = GLib.timeout_add_seconds(GLib.PRIORITY_LOW, 900, () => { if (indicator) indicator.run(['tick']); return GLib.SOURCE_CONTINUE; });
}

function disable() {
  if (timer) { GLib.source_remove(timer); timer = 0; }
  if (indicator) { indicator.destroy(); indicator = null; }
}
