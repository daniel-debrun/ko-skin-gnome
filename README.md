# Kō skin for GNOME

The 72 microseasons of the old Japanese calendar as the colours of GNOME: apps, terminal, top bar, menus, dock and a
seasonal wallpaper drawn from the piece 08 Kō, with an e-ink mode. Written for GNOME 42 on Ubuntu 22.04 (Wayland).
`ko.js` (the season table) and `08-ko.html` (the wallpaper) are copies from the art studio; the Firefox half is
ko-skin-firefox.


`ko_gnome.py` is the engine. It reads the same season table as the browser extension and writes:

- **Apps** (Files, Settings, Text Editor and other GTK apps): `~/.config/gtk-3.0/gtk.css` and
  `~/.config/gtk-4.0/gtk.css`. Apps pick the colours up when they are next opened.
- **Terminal:** the default profile's colours, changed live. One hue, so the sixteen colours differ by lightness.
- **Interface font:** Nimbus Sans 11 (a Helvetica).
- **Top bar, menus, calendar, notifications, dock:** a small Shell extension (`extension/`), which also adds
  a menu in the top bar showing the season, with Skin and E-ink switches, and checks every 15 minutes whether
  the season has turned or the wallpaper is due. It runs only while you are logged in; there is no cron job.

    python3 ko_gnome.py install      # link the extension and turn the skin on
    python3 ko_gnome.py off          # put everything back (font, terminal, app colours)
    python3 ko_gnome.py on
    python3 ko_gnome.py eink on      # or: eink off
    python3 ko_gnome.py uninstall    # off, and remove the extension

- **Wallpaper:** the Kō piece's field alone (`08-ko.html?wall&field`, included here): the season's colour with the real sun and
  moon over Toronto and the horizon, rendered at your largest screen's size by a headless
  Firefox with its own profile, with Toronto's weather fetched first. It is redrawn every half hour while you are
  logged in, since the sun and moon move. In e-ink the field is
  Atkinson-dithered at full size (about 8 seconds, every half hour). `wall off` puts your own wallpaper back.

    python3 ko_gnome.py wall off     # or: wall on

What it changed is recorded in `~/.config/ko-skin/state.json`, and `off` restores exactly that, including your
own wallpaper.

The Shell extension only appears after logging out and back in once (a Wayland limit).

The skin also leaves Ubuntu's desktop-icons layer transparent, so the wallpaper shows through it.

Not reached: apps that draw their own interface (VS Code, Electron apps, the Claude app) and Firefox's own
window, which the browser extension covers.

Tests: `test/gtk3_gallery.py` renders a widget gallery off-screen; `test/shell_test.sh` runs a hidden GNOME Shell
with throwaway settings and saves screenshots to `test/gnome-shots/`.
