#!/usr/bin/env bash
# Installs Watch Atelier as a live wallpaper on GNOME (Wayland).
#   linux/gnome/install.sh            install / update (page + renderer + extension)
#   linux/gnome/install.sh --remove   uninstall (your saved watch and settings are kept)
# A new extension is picked up by GNOME Shell only after logging out and in again. Updates
# to the page and the renderer apply at once (the running renderer is restarted).
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
repo="$(cd "$here/../.." && pwd)"
uuid="watches-atelier@dk4248.github.io"
ext="${XDG_DATA_HOME:-$HOME/.local/share}/gnome-shell/extensions/$uuid"
data="${XDG_DATA_HOME:-$HOME/.local/share}/watches-atelier"
conf="${XDG_CONFIG_HOME:-$HOME/.config}/watches-atelier"
restart_renderer() { pkill -f -- "extensions/$uuid/renderer.js" 2>/dev/null || true; }

if [[ "${1:-}" == "--remove" ]]; then
  gnome-extensions disable "$uuid" 2>/dev/null || true
  restart_renderer
  rm -rf "$ext"
  if [[ -f "$conf/closed" ]]; then # switched off: the background was left black
    rm -f "$conf/closed"
    gsettings set org.gnome.desktop.background picture-options zoom
  fi
  echo "Removed the extension. Page data stays in $data and options in $conf (delete them to forget everything)."
  echo "Desktop icons: gnome-extensions enable ding@rastersoft.com"
  exit 0
fi

# the page: a freshly built dist/lively/index.html if newer, else the committed docs/ copy
page="$repo/docs/wallpaper/index.html"
[[ -f "$repo/dist/lively/index.html" && "$repo/dist/lively/index.html" -nt "$page" ]] && page="$repo/dist/lively/index.html"
mkdir -p "$data" "$ext" "$conf"
cp "$page" "$data/watches-atelier.html"
# the cars: one data file each, in cars/ next to the page
cars="$(dirname "$page")/cars"; [[ -d "$cars" ]] || cars="$repo/docs/cars"
if [[ -d "$cars" ]]; then
  mkdir -p "$data/cars"
  cp -u "$cars"/*.js "$data/cars/"
  sed -i "s#window.__carBase='../cars/'#window.__carBase='cars/'#" "$data/watches-atelier.html"
fi
cp "$here/extension/"{metadata.json,extension.js,renderer.js} "$ext/"
echo "Page:      $page -> $data/watches-atelier.html"
echo "Extension: $ext"

# WebKitGTK 6.0 (GTK 4) is what draws on the GPU; its library ships with Ubuntu, its GJS
# bindings (gir1.2-webkit-6.0) don't. Without root, keep a private copy of the bindings.
sysgir=/usr/lib/x86_64-linux-gnu/girepository-1.0
if [[ ! -f "$sysgir/WebKit-6.0.typelib" ]]; then
  if [[ ! -f "$data/girepository-1.0/WebKit-6.0.typelib" ]]; then
    tmp="$(mktemp -d)"
    if (cd "$tmp" && apt download gir1.2-webkit-6.0 gir1.2-javascriptcoregtk-6.0 >/dev/null 2>&1); then
      for f in "$tmp"/*.deb; do dpkg-deb -x "$f" "$tmp/x"; done
      mkdir -p "$data/girepository-1.0"
      cp "$tmp"/x/usr/lib/*/girepository-1.0/{WebKit,JavaScriptCore}-6.0.typelib "$data/girepository-1.0/"
      echo "WebKit 6.0 bindings: private copy in $data/girepository-1.0"
    else
      echo "Could not fetch the WebKit 6.0 bindings; the wallpaper falls back to GTK 3 (slower)."
    fi
    rm -rf "$tmp"
  fi
  echo "Tip: 'sudo apt install gir1.2-webkit-6.0' installs the WebKit 6.0 bindings system-wide."
fi
rm -f "$data/engine-failures" # a fresh start for the engine choice

if [[ ! -f "$conf/options" ]]; then
  cat > "$conf/options" <<'OPT'
# Watch Atelier wallpaper options (one line, applied as soon as this file is saved).
# Tokens from the README's "URL options", separated by dots, for example:
#   wallpaper.dial.idle300    the dial view, back to the wallpaper after 5 minutes
#   wallpaper.nolabels.fps30  no part labels, always 30 fps
wallpaper.taskbar0
OPT
  echo "Options:   $conf/options"
fi

# Desktop icons put their own desktop window on top, which would take every click.
if gnome-extensions list --enabled | grep -qx 'ding@rastersoft.com'; then
  gnome-extensions disable ding@rastersoft.com && echo "Desktop icons (DING) turned off so clicks reach the watch."
fi

if gnome-extensions info "$uuid" >/dev/null 2>&1; then
  # running: the extension restarts the renderer with the new files
  gnome-extensions enable "$uuid"
  restart_renderer
  echo "Renderer restarted."
else
  # unknown until the next login: add it to the enabled list for then
  gsettings set org.gnome.shell enabled-extensions "$(python3 -c '
import ast,sys; l=ast.literal_eval(sys.argv[1]); u=sys.argv[2]
print(l if u in l else l+[u])' "$(gsettings get org.gnome.shell enabled-extensions)" "$uuid")"
  echo "Log out and back in to start the wallpaper."
fi
