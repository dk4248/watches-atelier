// Watch Atelier live wallpaper for GNOME Shell (Wayland).
//
// GNOME's background is an image, so the page runs in a separate renderer process
// (renderer.js: GJS + WebKitGTK, one window per monitor). This extension launches it as a
// Wayland client it owns, recognises its windows, and turns them into desktop windows:
// below everything, on every workspace, out of the overview / Alt-Tab / dock, each filling
// its monitor's work area (beside the top bar and a fixed dock, so the page's own controls
// stay clear of them). They stay ordinary input windows, so clicks and drags on empty
// desktop reach the watch.
//
// Rendering is paused (the renderer holds back the page's animation frames; the last frame
// stays on screen) while windows cover (almost) all of a monitor and while the screen is
// locked. The renderer is restarted if it dies, and relaunched with the new layout when
// monitors change.
//
// Closing: the "Live Wallpaper" toggle in the system menu (top right), or the page's power
// button, ends the renderer altogether (its memory and GPU are freed) and turns the desktop
// background black. It stays closed, also after logging in again, until the toggle is
// switched back on (the background goes back to the still of the watch).
//
// Files: renderer.js next to this file; the page at ~/.local/share/watches-atelier/
// watches-atelier.html; page storage and the static still in the same folder. Page options:
// ~/.config/watches-atelier/options (read by the renderer, applied live); a file "closed"
// next to it while the wallpaper is closed.

import GLib from 'gi://GLib';
import Gio from 'gi://Gio';
import Meta from 'gi://Meta';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';
import * as QuickSettings from 'resource:///org/gnome/shell/ui/quickSettings.js';
import { Extension } from 'resource:///org/gnome/shell/extensions/extension.js';

const TITLE = /^Watch Atelier (\d+)$/;
const RESTART_MIN_S = 2;
const RESTART_MAX_S = 60;
const STABLE_S = 60; // a renderer that ran this long resets the restart back-off
const CLOSED_STATUS = 3; // the renderer's exit status after the page's Close button
const COVERED = 0.95; // share of a monitor's work area hidden by windows that pauses it

// The share of `area` inside the union of `rects` (all {x, y, width, height}): strips
// between the distinct left / right edges, and the covered length of each strip.
function coverage(area, rects) {
  const boxes = [];
  for (const r of rects) {
    const x0 = Math.max(r.x, area.x), x1 = Math.min(r.x + r.width, area.x + area.width);
    const y0 = Math.max(r.y, area.y), y1 = Math.min(r.y + r.height, area.y + area.height);
    if (x1 > x0 && y1 > y0) boxes.push([x0, y0, x1, y1]);
  }
  const xs = [...new Set(boxes.flatMap(([x0, , x1]) => [x0, x1]))].sort((a, b) => a - b);
  let covered = 0;
  for (let i = 0; i + 1 < xs.length; i++) {
    const spans = boxes.filter(([x0, , x1]) => x0 <= xs[i] && x1 >= xs[i + 1])
      .map(([, y0, , y1]) => [y0, y1]).sort((a, b) => a[0] - b[0]);
    let length = 0, reach = -Infinity;
    for (const [y0, y1] of spans) {
      if (y1 <= reach) continue;
      length += y1 - Math.max(y0, reach);
      reach = y1;
    }
    covered += (xs[i + 1] - xs[i]) * length;
  }
  return area.width * area.height > 0 ? covered / (area.width * area.height) : 0;
}

export default class WatchAtelierExtension extends Extension {
  enable() {
    this._dataDir = GLib.build_filenamev([GLib.get_user_data_dir(), 'watches-atelier']);
    this._html = GLib.build_filenamev([this._dataDir, 'watches-atelier.html']);
    this._closedFlag = GLib.build_filenamev([GLib.get_user_config_dir(), 'watches-atelier', 'closed']);
    this._closed = GLib.file_test(this._closedFlag, GLib.FileTest.EXISTS);
    this._backoff = RESTART_MIN_S;
    this._paused = [];
    this._signals = [];
    this._timers = new Set();
    this._windows = new Map(); // wallpaper window → monitor index

    this._toggle = new QuickSettings.QuickToggle({
      title: 'Live Wallpaper',
      iconName: 'preferences-desktop-wallpaper-symbolic',
      toggleMode: true,
      checked: !this._closed,
    });
    this._toggle.visible = !Main.sessionMode.isLocked;
    this._toggle.connect('notify::checked', () => this._setClosed(!this._toggle.checked));
    this._indicator = new QuickSettings.SystemIndicator();
    this._indicator.quickSettingsItems.push(this._toggle);
    Main.panel.statusArea.quickSettings.addExternalIndicator(this._indicator);

    const on = (obj, sig, fn) => this._signals.push([obj, obj.connect(sig, fn)]);
    on(global.window_manager, 'map', (_wm, actor) => {
      this._adopt(actor.get_meta_window());
      this._queueCheck();
    });
    for (const sig of ['destroy', 'minimize', 'unminimize', 'size-change', 'size-changed', 'switch-workspace'])
      on(global.window_manager, sig, () => this._queueCheck());
    on(global.display, 'restacked', () => this._queueCheck());
    on(global.display, 'in-fullscreen-changed', () => this._queueCheck());
    on(global.workspace_manager, 'active-workspace-changed', () => this._queueCheck());
    on(Main.sessionMode, 'updated', () => {
      this._toggle.visible = !Main.sessionMode.isLocked;
      this._queueCheck();
    });
    on(Main.layoutManager, 'monitors-changed', () => this._relaunch());
    on(global.display, 'workareas-changed', () => {
      for (const [w, index] of this._windows) this._place(w, index);
    });
    // safety net for geometry changes no signal above reports (tiling, drags)
    this._poll = GLib.timeout_add_seconds(GLib.PRIORITY_LOW, 2, () => { this._check(); return GLib.SOURCE_CONTINUE; });

    if (!this._closed) this._launch();
  }

  disable() {
    this._indicator.quickSettingsItems.forEach((item) => item.destroy());
    this._indicator.destroy();
    this._indicator = this._toggle = null;
    for (const [obj, id] of this._signals) obj.disconnect(id);
    this._signals = [];
    this._windows.clear();
    for (const id of this._timers) GLib.source_remove(id);
    this._timers.clear();
    if (this._poll) GLib.source_remove(this._poll);
    this._poll = 0;
    if (this._checkId) GLib.source_remove(this._checkId);
    this._checkId = 0;
    this._stop();
  }

  _later(seconds, fn) {
    const id = GLib.timeout_add(GLib.PRIORITY_DEFAULT, seconds * 1000, () => {
      this._timers.delete(id);
      fn();
      return GLib.SOURCE_REMOVE;
    });
    this._timers.add(id);
  }

  // --- open / closed -----------------------------------------------------------------

  _setClosed(closed) {
    if (closed === this._closed) return;
    this._closed = closed;
    if (this._toggle && this._toggle.checked === closed) this._toggle.checked = !closed;
    try {
      const flag = Gio.File.new_for_path(this._closedFlag);
      if (closed) {
        GLib.mkdir_with_parents(flag.get_parent().get_path(), 0o755);
        flag.replace_contents(new TextEncoder().encode('closed from the wallpaper switch\n'), null, false,
          Gio.FileCreateFlags.NONE, null);
      } else {
        flag.delete(null);
      }
    } catch (e) { if (closed) console.warn(`[watches-atelier] ${e.message}`); }
    // closed: plain black; open: the still (the renderer's picture-uri) behind the page
    const bg = new Gio.Settings({ schema_id: 'org.gnome.desktop.background' });
    if (closed) {
      bg.set_string('primary-color', '#000000');
      bg.set_string('color-shading-type', 'solid');
      bg.set_string('picture-options', 'none');
    } else {
      bg.set_string('picture-options', 'zoom');
    }
    console.log(`[watches-atelier] wallpaper ${closed ? 'closed' : 'opened'}`);
    if (closed) {
      this._stop(true);
    } else if (!this._proc) {
      this._backoff = RESTART_MIN_S;
      this._launch();
    }
  }

  // --- renderer process -----------------------------------------------------------

  _launch() {
    if (this._closed) return;
    if (!GLib.file_test(this._html, GLib.FileTest.EXISTS)) {
      console.warn(`[watches-atelier] page missing: ${this._html} (run linux/gnome/install.sh)`);
      return;
    }
    const argv = ['gjs', '-m', GLib.build_filenamev([this.path, 'renderer.js']),
      '--html', this._html,
      '--data', this._dataDir,
      '--still', GLib.build_filenamev([this._dataDir, 'still.png']),
      '--closable'];
    Main.layoutManager.monitors.forEach((_m, i) => {
      const a = Main.layoutManager.getWorkAreaForMonitor(i);
      argv.push('--monitor', `${a.width}x${a.height}`);
    });

    const launcher = new Gio.SubprocessLauncher({
      flags: Gio.SubprocessFlags.STDIN_PIPE | Gio.SubprocessFlags.STDOUT_PIPE | Gio.SubprocessFlags.STDERR_MERGE,
    });
    try {
      this._client = Meta.WaylandClient.new_subprocess(global.context, launcher, argv);
      this._proc = this._client.get_subprocess();
    } catch (e) {
      console.error(`[watches-atelier] launch failed: ${e.message}`);
      this._client = this._proc = null;
      return;
    } finally {
      launcher.close?.();
    }
    this._paused = [];
    this._startedAt = GLib.get_monotonic_time();
    this._stdin = this._proc.get_stdin_pipe();
    this._cancel = new Gio.Cancellable();
    this._readOutput(new Gio.DataInputStream({ base_stream: this._proc.get_stdout_pipe() }), this._cancel);

    const proc = this._proc;
    proc.wait_async(this._cancel, () => {
      if (proc !== this._proc) return; // stopped on purpose / replaced
      this._client = this._proc = this._stdin = null;
      if (proc.get_if_exited() && proc.get_exit_status() === CLOSED_STATUS) {
        this._setClosed(true);
        return;
      }
      const ranFor = (GLib.get_monotonic_time() - this._startedAt) / 1e6;
      if (ranFor > STABLE_S) this._backoff = RESTART_MIN_S;
      console.warn(`[watches-atelier] renderer exited, restarting in ${this._backoff} s`);
      this._later(this._backoff, () => { if (!this._proc) this._launch(); });
      this._backoff = Math.min(RESTART_MAX_S, this._backoff * 2);
    });
  }

  // renderer and page console output → the journal (journalctl -f /usr/bin/gnome-shell)
  _readOutput(stream, cancel) {
    stream.read_line_async(GLib.PRIORITY_LOW, cancel, (s, res) => {
      let line;
      try { [line] = s.read_line_finish_utf8(res); } catch { return; }
      if (line === null) return;
      if (line.trim()) console.log(`[watches-atelier] ${line}`);
      this._readOutput(stream, cancel);
    });
  }

  // gently: ask the renderer to quit (it keeps its engine record straight), kill it if it
  // hasn't after a few seconds
  _stop(gently = false) {
    const proc = this._proc, stdin = this._stdin;
    this._client = this._proc = this._stdin = null;
    this._cancel?.cancel();
    this._cancel = null;
    if (!proc) return;
    if (!gently) { proc.force_exit(); return; }
    try { stdin.write_all(new TextEncoder().encode('quit\n'), null); } catch { proc.force_exit(); return; }
    this._later(3, () => proc.force_exit()); // a no-op once it has exited
  }

  _relaunch() {
    if (this._closed) return;
    this._stop();
    this._backoff = RESTART_MIN_S;
    this._later(1, () => { if (!this._proc) this._launch(); });
  }

  _send(line) {
    if (!this._stdin) return;
    try { this._stdin.write_all(new TextEncoder().encode(`${line}\n`), null); } catch (e) {
      console.warn(`[watches-atelier] send failed: ${e.message}`);
    }
  }

  // --- the wallpaper windows --------------------------------------------------------

  _isOurs(w) {
    try { return !!(w && this._client && this._client.owns_window(w)); } catch { return false; }
  }

  _adopt(w) {
    // only the page windows themselves, not the tooltips and menus they open
    if (!this._isOurs(w) || w.get_transient_for()) return;
    const m = TITLE.exec(w.get_title() || '');
    if (!m || w.get_window_type() !== Meta.WindowType.NORMAL) return;
    const index = Number(m[1]);
    if (!Main.layoutManager.monitors[index]) return;
    w.set_type?.(Meta.WindowType.DESKTOP);
    if (w.hide_from_window_list) w.hide_from_window_list();
    else this._client.hide_from_window_list(w);
    w.stick();
    this._windows.set(w, index);
    w.connect('unmanaged', () => this._windows.delete(w));
    this._place(w, index);
    w.lower();
    this._backoff = RESTART_MIN_S;
    this._later(2, () => {
      try {
        const r = w.get_frame_rect();
        console.log(`[watches-atelier] window ${index}: ${r.width}x${r.height}+${r.x}+${r.y}`);
      } catch { /* gone already */ }
    });
  }

  _place(w, index) {
    const area = Main.layoutManager.getWorkAreaForMonitor(index);
    if (!area) return;
    // a window the size of the screen opens auto-maximized, and maximized windows can't move
    if (w.is_maximized?.()) w.unmaximize();
    else if (w.get_maximized?.()) w.unmaximize(Meta.MaximizeFlags.BOTH);
    w.move_resize_frame(false, area.x, area.y, area.width, area.height);
  }

  // --- pause while covered ----------------------------------------------------------

  _queueCheck() {
    if (this._checkId) return;
    this._checkId = GLib.idle_add(GLib.PRIORITY_DEFAULT_IDLE, () => {
      this._checkId = 0;
      this._check();
      return GLib.SOURCE_REMOVE;
    });
  }

  // A fullscreen window, or windows that together (tiled side by side, say) hide almost all
  // of the work area: the gaps left between tiles don't keep the wallpaper running.
  _covered(index) {
    const area = Main.layoutManager.getWorkAreaForMonitor(index);
    const ws = global.workspace_manager.get_active_workspace();
    const rects = [];
    for (const actor of global.get_window_actors()) {
      const w = actor.get_meta_window();
      if (!w || this._isOurs(w) || w.minimized) continue;
      if (w.get_window_type() !== Meta.WindowType.NORMAL || !w.showing_on_its_workspace()) continue;
      if (!w.located_on_workspace(ws)) continue;
      if (w.is_fullscreen() && w.get_monitor() === index) return true;
      rects.push(w.get_frame_rect());
    }
    return coverage(area, rects) >= COVERED;
  }

  _check() {
    if (!this._stdin) return;
    const locked = Main.sessionMode.isLocked;
    Main.layoutManager.monitors.forEach((_m, i) => {
      const paused = locked || this._covered(i);
      if (this._paused[i] === paused) return;
      this._paused[i] = paused;
      this._send(`pause ${i} ${paused ? 1 : 0}`);
    });
  }
}
