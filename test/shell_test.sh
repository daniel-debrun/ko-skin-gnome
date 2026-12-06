#!/bin/bash
# Run a hidden GNOME Shell with its own settings and D-Bus, load the Kō extension, and save screenshots.
# Nothing here touches the real session: config and data directories are throwaway copies.
T=$(cd "$(dirname "$0")" && pwd); R=$T/shell-run; rm -rf $R; mkdir -p $R/cfg $R/data/gnome-shell/extensions $T/gnome-shots
mkdir -p $R/cfg/gtk-3.0 && cp ~/.config/gtk-3.0/gtk.css $R/cfg/gtk-3.0/ && ln -s $(cd "$(dirname "$0")/.." && pwd)/extension $R/data/gnome-shell/extensions/ko-skin@art.local
export XDG_CONFIG_HOME=$R/cfg XDG_DATA_HOME=$R/data KO_SKIN_TEST=1
unset WAYLAND_DISPLAY DISPLAY
dbus-run-session -- bash -c '
  gsettings set org.gnome.shell enabled-extensions "[\"ko-skin@art.local\", \"ubuntu-dock@ubuntu.com\", \"ding@rastersoft.com\"]"
  gsettings set org.gnome.shell disable-user-extensions false
  gnome-shell --headless --wayland --virtual-monitor 1280x800 --mode=ubuntu --wayland-display=ko-test > '$R'/shell.log 2>&1 &
  SP=$!; sleep 12
  gnome-extensions info ko-skin@art.local
  ev() { gdbus call --session --dest org.gnome.Shell --object-path /org/gnome/Shell --method org.gnome.Shell.Eval "$1"; }
  shot() { gdbus call --session --dest org.gnome.Shell.Screenshot --object-path /org/gnome/Shell/Screenshot --method org.gnome.Shell.Screenshot.Screenshot false false "$1"; }
  ev "Main.overview.hide()"; sleep 2; shot '$T'/gnome-shots/shell-desktop.png
  ev "Main.panel.statusArea[\"ko-skin\"].menu.open()"; sleep 1.5; shot '$T'/gnome-shots/shell-menu.png
  ev "Main.panel.statusArea[\"ko-skin\"].menu.close(); Main.panel.statusArea.dateMenu.menu.open()"; sleep 1.5; shot '$T'/gnome-shots/shell-calendar.png
  ev "Main.panel.statusArea.dateMenu.menu.close(); Main.panel.statusArea.aggregateMenu.menu.open()"; sleep 1.5; shot '$T'/gnome-shots/shell-system.png
  ev "Main.panel.statusArea.aggregateMenu.menu.close(); Main.overview.show()"; sleep 2.5; shot '$T'/gnome-shots/shell-overview.png
  kill $SP; wait $SP 2>/dev/null
'
grep -iE "ko-skin|JS ERROR|SyntaxError|stylesheet" $R/shell.log | head -20
