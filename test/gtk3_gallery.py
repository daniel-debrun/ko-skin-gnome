#!/usr/bin/env python3
"""Render a GTK 3 widget gallery off-screen to a PNG, using whatever gtk.css is in $XDG_CONFIG_HOME/gtk-3.0."""
import sys, gi
gi.require_version('Gtk', '3.0')
from gi.repository import Gtk, GLib
w = Gtk.OffscreenWindow(); w.set_default_size(900, 620)
outer = Gtk.Box(orientation=Gtk.Orientation.VERTICAL); w.add(outer)
hb = Gtk.HeaderBar(title='Files', subtitle='Home', show_close_button=True); outer.pack_start(hb, False, False, 0)
b = Gtk.Button(label='Open'); hb.pack_start(b); s = Gtk.Button(label='Save'); s.get_style_context().add_class('suggested-action'); hb.pack_end(s)
hb.pack_end(Gtk.Button.new_from_icon_name('open-menu-symbolic', Gtk.IconSize.BUTTON))
mb = Gtk.MenuBar(); [mb.append(Gtk.MenuItem(label=x)) for x in ('File', 'Edit', 'View')]; outer.pack_start(mb, False, False, 0)
paned = Gtk.Box(); outer.pack_start(paned, True, True, 0)
side = Gtk.ListBox(); side.get_style_context().add_class('sidebar'); side.set_size_request(180, -1)
for x in ('Home', 'Desktop', 'Documents', 'Downloads', 'Music'):
    r = Gtk.ListBoxRow(); r.add(Gtk.Label(label=x, xalign=0, margin=8)); side.add(r)
side.select_row(side.get_row_at_index(1)); paned.pack_start(side, False, False, 0); paned.pack_start(Gtk.Separator(orientation=Gtk.Orientation.VERTICAL), False, False, 0)
nb = Gtk.Notebook(); paned.pack_start(nb, True, True, 0)
g = Gtk.Grid(row_spacing=12, column_spacing=12, margin=16); nb.append_page(g, Gtk.Label(label='Controls')); nb.append_page(Gtk.Label(label='x'), Gtk.Label(label='Second')); nb.append_page(Gtk.Label(label='y'), Gtk.Label(label='Third'))
e = Gtk.Entry(text='An entry'); g.attach(e, 0, 0, 2, 1); e2 = Gtk.Entry(placeholder_text='Placeholder'); g.attach(e2, 2, 0, 2, 1)
g.attach(Gtk.Button(label='Button'), 0, 1, 1, 1); t = Gtk.ToggleButton(label='Toggled', active=True); g.attach(t, 1, 1, 1, 1)
d = Gtk.Button(label='Delete'); d.get_style_context().add_class('destructive-action'); g.attach(d, 2, 1, 1, 1); x = Gtk.Button(label='Disabled', sensitive=False); g.attach(x, 3, 1, 1, 1)
g.attach(Gtk.CheckButton(label='Checked', active=True), 0, 2, 1, 1); g.attach(Gtk.CheckButton(label='Unchecked'), 1, 2, 1, 1)
r1 = Gtk.RadioButton(label='Radio on'); g.attach(r1, 2, 2, 1, 1); g.attach(Gtk.RadioButton(label='Radio off', group=r1), 3, 2, 1, 1)
g.attach(Gtk.Switch(active=True, halign=Gtk.Align.START), 0, 3, 1, 1); g.attach(Gtk.Switch(halign=Gtk.Align.START), 1, 3, 1, 1)
sc = Gtk.Scale.new_with_range(Gtk.Orientation.HORIZONTAL, 0, 100, 1); sc.set_value(40); sc.set_draw_value(False); g.attach(sc, 2, 3, 2, 1)
pb = Gtk.ProgressBar(fraction=0.6); g.attach(pb, 0, 4, 2, 1); cb = Gtk.ComboBoxText(); cb.append_text('Combo box'); cb.set_active(0); g.attach(cb, 2, 4, 1, 1); g.attach(Gtk.SpinButton.new_with_range(0, 9, 1), 3, 4, 1, 1)
g.attach(Gtk.Label(label='<a href="x">A link</a>  and <span alpha="55%">dim text</span>', use_markup=True, xalign=0), 0, 5, 2, 1)
store = Gtk.ListStore(str, str); [store.append(v) for v in (('notes.txt', '2 kB'), ('photo.jpg', '1.4 MB'), ('thesis.tex', '88 kB'))]
tv = Gtk.TreeView(model=store); [tv.append_column(Gtk.TreeViewColumn(n, Gtk.CellRendererText(), text=i)) for i, n in enumerate(('Name', 'Size'))]
tv.get_selection().select_path(Gtk.TreePath.new_from_string('1')); sw = Gtk.ScrolledWindow(shadow_type=Gtk.ShadowType.IN); sw.add(tv); sw.set_size_request(-1, 120); g.attach(sw, 0, 6, 4, 1)
tx = Gtk.TextView(); tx.get_buffer().set_text('A text view.\nSecond line of text.'); f = Gtk.Frame(); f.add(tx); g.attach(f, 0, 7, 4, 1)
w.show_all()
def shot():
    w.get_pixbuf().savev(sys.argv[1], 'png', [], []); Gtk.main_quit(); return False
GLib.timeout_add(700, shot); Gtk.main()
