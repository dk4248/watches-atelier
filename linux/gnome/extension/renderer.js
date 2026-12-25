#!/usr/bin/env -S gjs -m
// Watch Atelier renderer for GNOME: one borderless WebKitGTK window per monitor showing the
// offline wallpaper page. The companion Shell extension launches this process, turns its
// windows into desktop windows (bottom of the stack, every workspace, no window list) and
// places each one over its monitor.
//
//   gjs -m renderer.js --html <file> [--data <dir>] [--still <png>] [--engine auto|gtk4|gtk3]
//                      [--closable] --monitor <w>x<h> [--monitor …]
//
// --closable gives the page window.wallpaperHost.close() (its power button): the renderer
// then quits with exit status 3, and the extension leaves the wallpaper closed until it is
// switched back on.
//
// Engines. GTK 4 + WebKitGTK 6.0 when its bindings are available (the system's
// gir1.2-webkit-6.0, or a private copy in <data>/girepository-1.0), else GTK 3 + WebKit2 4.1.
// Only GTK 4 gets the page onto the screen without the CPU on NVIDIA: WebKit turns its
// DMA-BUF renderer off for the proprietary driver, and then paints in software and copies
// every WebGL frame back from the GPU. WEBKIT_FORCE_DMABUF_RENDERER turns it back on; with
// GTK 3 that kills the Wayland connection, with GTK 4 it works. GTK draws with OpenGL
// (GSK_RENDERER=gl): its Vulkan renderer also copies WebKit's frames through the CPU on
// NVIDIA. A run that dies before its pages have loaded and shown for a few seconds counts as
// a failure (<data>/engine-failures). After two in a row (one can be the extension restarting
// it) the next run starts GTK 4 without the forced renderer, after three GTK 3.
//
// Options for the page (the README's URL options, e.g. "wallpaper.dial.idle300") are read
// from ~/.config/watches-atelier/options and applied live when the file changes.
//
// Window titles are "Watch Atelier <index>"; the extension matches them to its monitors.
// Commands arrive one per line on stdin (the extension holds the pipe):
//   pause <index> <0|1>   stop / resume rendering on that monitor (a window covers it);
//                         the last frame stays on screen
//   reload                reload every page (and the options file)
//   still                 save a still of monitor 0 and use it as the static wallpaper
//   shot <png> [index]    save what a monitor's page shows to a file (testing)
//   js[index] <code>      run code in a monitor's page (js = js0) and print the result
//   quit
// The same commands (but quit) are also read from the pipe $XDG_RUNTIME_DIR/watches-atelier/
// control, for looking into a running wallpaper: echo 'js1 location.hash' > …/control; the
// output goes to the journal (journalctl -f /usr/bin/gnome-shell | grep watches-atelier).
// Run it by hand (without --still) to try the page in ordinary windows.

import GLib from 'gi://GLib';
import Gio from 'gi://Gio';
import GioUnix from 'gi://GioUnix';
import GLibUnix from 'gi://GLibUnix';
import GIRepository from 'gi://GIRepository?version=3.0';
import { exit, programArgs } from 'system';

const STILL_DELAY_S = 25; // the cinematic loop has settled into a wide shot by then
const HEALTHY_S = 5; // every page loaded and shown this long: the engine works
const DEFAULT_OPTIONS = 'wallpaper.taskbar0';
const CLOSED = 3; // exit status: closed from the page

function parseArgs(argv) {
  const o = { html: null, data: null, still: null, engine: 'auto', closable: false, monitors: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i], v = argv[i + 1];
    if (a === '--html') { o.html = v; i++; }
    else if (a === '--data') { o.data = v; i++; }
    else if (a === '--still') { o.still = v; i++; }
    else if (a === '--engine') { o.engine = v; i++; }
    else if (a === '--closable') o.closable = true;
    else if (a === '--monitor') {
      const m = /^(\d+)x(\d+)$/.exec(v || '');
      if (m) o.monitors.push([Number(m[1]), Number(m[2])]);
      i++;
    }
  }
  if (!o.monitors.length) o.monitors.push([1280, 800]);
  return o;
}

const opts = parseArgs(programArgs);
const log = (msg) => print(`renderer: ${msg}`);
if (!opts.html || !GLib.file_test(opts.html, GLib.FileTest.EXISTS)) {
  printerr(`renderer: page not found: ${opts.html}`);
  exit(1);
}
const dataDir = opts.data || GLib.build_filenamev([GLib.get_user_data_dir(), 'watches-atelier']);
GLib.mkdir_with_parents(dataDir, 0o755);
const pageUri = Gio.File.new_for_path(opts.html).get_uri();
const optionsFile = Gio.File.new_for_path(GLib.build_filenamev([GLib.get_user_config_dir(), 'watches-atelier', 'options']));

// ---------------------------------------------------------------- engine choice
function readText(file) {
  try {
    const [ok, bytes] = file.load_contents(null);
    return ok ? new TextDecoder().decode(bytes) : null;
  } catch { return null; }
}
function writeText(path, text) {
  try { GLib.file_set_contents(path, text); } catch (e) { log(`cannot write ${path}: ${e.message}`); }
}

const failPath = GLib.build_filenamev([dataDir, 'engine-failures']);
const failures = Number.parseInt(readText(Gio.File.new_for_path(failPath)) || '0', 10) || 0;

const repo = GIRepository.Repository.dup_default();
const hasWebKit6 = () => repo.enumerate_versions('WebKit').includes('6.0');
if (!hasWebKit6()) {
  const own = GLib.build_filenamev([dataDir, 'girepository-1.0']);
  if (GLib.file_test(own, GLib.FileTest.IS_DIR)) repo.prepend_search_path(own);
}
let engine = opts.engine;
if (engine === 'auto') engine = hasWebKit6() && failures < 3 ? 'gtk4' : 'gtk3';
if (engine === 'gtk4' && !hasWebKit6()) engine = 'gtk3';
const forceDmabuf = engine === 'gtk4' && opts.engine === 'auto' ? failures < 2 : engine === 'gtk4';
if (forceDmabuf) GLib.setenv('WEBKIT_FORCE_DMABUF_RENDERER', '1', true);
if (engine === 'gtk4') GLib.setenv('GSK_RENDERER', 'gl', false);
// Hybrid laptops: draw the page on the NVIDIA card when its driver runs (3x faster than the Intel one here);
// the finished frames go to the screen's own GPU. "igpu" among the options, or a failed start, keeps the default.
function nvidiaNode() {
  try {
    if (!GLib.file_test('/proc/driver/nvidia/version', GLib.FileTest.EXISTS) || !GLib.file_test('/usr/share/glvnd/egl_vendor.d/10_nvidia.json', GLib.FileTest.EXISTS)) return null;
    const [, o] = GLib.file_get_contents(`${GLib.get_user_config_dir()}/watches-atelier/options`); if (/^[^#]*\bigpu\b/m.test(new TextDecoder().decode(o))) return null;
  } catch { /* no options file */ }
  for (let k = 128; k < 136; k++) { try { const [, v] = GLib.file_get_contents(`/sys/class/drm/renderD${k}/device/vendor`); if (new TextDecoder().decode(v).trim() === '0x10de') return `/dev/dri/renderD${k}`; } catch { /* next */ } }
  return null;
}
const nv = engine === 'gtk4' && failures < 1 ? nvidiaNode() : null;
if (nv) { // window and page both on the card: with only the page there, its frames never reach the window (blank)
  GLib.setenv('WEBKIT_WEB_RENDER_DEVICE_FILE', nv, false);
  GLib.setenv('__NV_PRIME_RENDER_OFFLOAD', '1', false);
  GLib.setenv('__EGL_VENDOR_LIBRARY_FILENAMES', '/usr/share/glvnd/egl_vendor.d/10_nvidia.json', false);
}
log(`engine ${engine}${forceDmabuf ? ' (GPU compositing)' : ''}${nv ? ' on NVIDIA' : ''}, ${opts.monitors.length} monitor(s)`);

// count this run as a failure until it has run for a while; a clean exit takes it back
writeText(failPath, String(failures + 1));
let healthy = false;
let loaded = 0;
function pageLoaded() {
  if (healthy || ++loaded < opts.monitors.length) return;
  GLib.timeout_add_seconds(GLib.PRIORITY_LOW, HEALTHY_S, () => {
    healthy = true;
    writeText(failPath, '0');
    return GLib.SOURCE_REMOVE;
  });
}
let exitStatus = 0;
function quit(status = 0) {
  if (!healthy) writeText(failPath, String(failures));
  exitStatus = status;
  loop.quit();
}

const Gtk = (await import(engine === 'gtk4' ? 'gi://Gtk?version=4.0' : 'gi://Gtk?version=3.0')).default;
const Gdk = (await import(engine === 'gtk4' ? 'gi://Gdk?version=4.0' : 'gi://Gdk?version=3.0')).default;
const WebKit = (await import(engine === 'gtk4' ? 'gi://WebKit?version=6.0' : 'gi://WebKit2?version=4.1')).default;
const gtk4 = engine === 'gtk4';
if (gtk4) Gtk.init(); else Gtk.init(null);
const loop = new GLib.MainLoop(null, false);

// ---------------------------------------------------------------- page options
function readOptions() {
  const text = readText(optionsFile);
  const line = (text || '').split('\n').map((s) => s.replace(/#.*/, '').trim()).find(Boolean);
  let hash = (line || DEFAULT_OPTIONS).replace(/^#/, '');
  if (!/(^|[.~_])wallpaper([.~_]|$)/.test(hash)) hash = `wallpaper.${hash}`;
  return hash;
}
let hash = readOptions();
const uri = () => `${pageUri}#${hash}`;

// Pausing holds back the page's animation frames: nothing renders, the last frame stays on
// screen, and the page carries on where it was (its clocks are absolute) when they resume.
const PAUSE_SCRIPT = `(() => {
  const raf = window.requestAnimationFrame.bind(window);
  const held = [];
  let paused = false;
  window.requestAnimationFrame = (cb) => { if (paused) { held.push(cb); return 0; } return raf(cb); };
  window.wallpaperHostPause = (on) => {
    paused = !!on;
    if (!paused) for (const cb of held.splice(0)) raf(cb);
  };
  window.wallpaperHostPaused = () => paused;
})();`;
// The page shows its Close button when it finds this.
const CLOSE_SCRIPT = `window.wallpaperHost = Object.freeze({
  close: () => window.webkit.messageHandlers.wallpaperHost.postMessage('close'),
});`;

// ---------------------------------------------------------------- web views
// localStorage (watch of the day, power switch) persists in the data directory.
let session = null;
let context = null;
if (gtk4) {
  session = new WebKit.NetworkSession({
    data_directory: GLib.build_filenamev([dataDir, 'webdata6']),
    cache_directory: GLib.build_filenamev([GLib.get_user_cache_dir(), 'watches-atelier']),
  });
} else {
  context = new WebKit.WebContext({
    website_data_manager: new WebKit.WebsiteDataManager({
      base_data_directory: GLib.build_filenamev([dataDir, 'webdata']),
      base_cache_directory: GLib.build_filenamev([GLib.get_user_cache_dir(), 'watches-atelier']),
    }),
  });
}

const views = [];
const paused = []; // per monitor, as last asked by the extension
const crashes = [];

// Touchpad pinch. WebKit's own answer is to magnify the finished picture of the page, which turns a
// 3D model into a blurred enlargement and drags the buttons along. Instead the pinch goes to the page as
// Ctrl + wheel (what browsers send), so the camera moves closer and everything is drawn anew.
const PINCH_SCRIPT = `window.wallpaperHostPinch = (ratio, x, y) => {
  const c = document.querySelector('.stage-canvas'); if (!c || !(ratio > 0)) return;
  c.dispatchEvent(new WheelEvent('wheel', { deltaY: -216 * Math.log(ratio), ctrlKey: true, clientX: x, clientY: y, bubbles: true, cancelable: true }));
};`;
function pinchToPage(view) {
  let last = 1, sum = 1, at = null, due = 0, seen = false;
  const flush = () => { due = 0; const r = sum; sum = 1; if (Math.abs(r - 1) > 1e-4) run(view, `window.wallpaperHostPinch?.(${r}, ${at[0]}, ${at[1]})`); return GLib.SOURCE_REMOVE; };
  const onEvent = (phase, scale, x, y) => {
    if (phase === Gdk.TouchpadGesturePhase.BEGIN) last = 1;
    else if (phase === Gdk.TouchpadGesturePhase.UPDATE && scale > 0) {
      if (!seen) { seen = true; log(`first pinch: scale ${scale.toFixed(3)} at ${Math.round(x)},${Math.round(y)}`); }
      sum *= scale / last; last = scale; at = [Math.round(x), Math.round(y)];
      if (!due) due = GLib.timeout_add(GLib.PRIORITY_DEFAULT, 8, flush); // at most one per frame
    }
  };
  if (gtk4) {
    const list = view.observe_controllers();
    for (let i = list.get_n_items() - 1; i >= 0; i--) { const c = list.get_item(i); if (c instanceof Gtk.GestureZoom) { view.remove_controller(c); log('pinch moves the camera'); } }
    const pinch = new Gtk.EventControllerLegacy({ propagation_phase: Gtk.PropagationPhase.CAPTURE });
    pinch.connect('event', (_c, e) => {
      if (e.get_event_type() !== Gdk.EventType.TOUCHPAD_PINCH) return false;
      const [, x, y] = e.get_position();
      onEvent(e.get_gesture_phase(), e.get_pinch_scale(), x, y);
      return true;
    });
    view.add_controller(pinch);
  } else {
    view.connect('event', (_w, e) => {
      if (e.get_event_type() !== Gdk.EventType.TOUCHPAD_PINCH) return false;
      const p = e.touchpad_pinch; onEvent(p.phase, p.scale, p.x, p.y);
      return true;
    });
  }
}

function makeView() {
  const content = new WebKit.UserContentManager();
  content.add_script(new WebKit.UserScript(PAUSE_SCRIPT, WebKit.UserContentInjectedFrames.TOP_FRAME,
    WebKit.UserScriptInjectionTime.START, null, null));
  content.add_script(new WebKit.UserScript(PINCH_SCRIPT, WebKit.UserContentInjectedFrames.TOP_FRAME,
    WebKit.UserScriptInjectionTime.START, null, null));
  if (opts.closable) {
    content.add_script(new WebKit.UserScript(CLOSE_SCRIPT, WebKit.UserContentInjectedFrames.TOP_FRAME,
      WebKit.UserScriptInjectionTime.START, null, null));
    content.connect('script-message-received::wallpaperHost', (_m, message) => {
      const value = message.get_js_value ? message.get_js_value() : message; // WebKit2 4.1 : 6.0
      if (value.to_string() !== 'close') return;
      log('closed from the wallpaper');
      quit(CLOSED);
    });
    if (gtk4) content.register_script_message_handler('wallpaperHost', null);
    else content.register_script_message_handler('wallpaperHost');
  }
  const view = gtk4
    ? new WebKit.WebView({ network_session: session, user_content_manager: content })
    : new WebKit.WebView({ web_context: context, user_content_manager: content });
  const s = view.get_settings();
  s.enable_webgl = true;
  s.hardware_acceleration_policy = WebKit.HardwareAccelerationPolicy.ALWAYS;
  s.allow_file_access_from_file_urls = true;
  s.enable_write_console_messages_to_stdout = true;
  s.enable_developer_extras = false;
  s.enable_back_forward_navigation_gestures = false;
  view.set_background_color(new Gdk.RGBA({ red: 0, green: 0, blue: 0, alpha: 1 }));
  pinchToPage(view);
  view.connect('context-menu', () => true); // no browser menu over the wallpaper
  // links (the site, credits) open in the default browser instead of replacing the wallpaper
  view.connect('decide-policy', (_v, decision, type) => {
    if (type !== WebKit.PolicyDecisionType.NAVIGATION_ACTION && type !== WebKit.PolicyDecisionType.NEW_WINDOW_ACTION) return false;
    const target = decision.get_navigation_action().get_request().get_uri();
    if (target.split('#')[0] === pageUri) return false;
    decision.ignore();
    try { Gio.AppInfo.launch_default_for_uri(target, null); } catch (e) { log(e.message); }
    return true;
  });
  // a crashed web process: load the page again; crashing over and over means this engine
  // doesn't work here, so leave without taking the failure back (the next run falls back)
  view.connect('web-process-terminated', (_v, reason) => {
    const t = GLib.get_monotonic_time() / 1e6;
    crashes.push(t);
    while (crashes.length && t - crashes[0] > 120) crashes.shift();
    log(`web process ended (${reason})`);
    if (crashes.length >= 3) { log('giving up on this engine'); loop.quit(); return; }
    GLib.timeout_add_seconds(GLib.PRIORITY_DEFAULT, 2, () => { view.load_uri(uri()); return GLib.SOURCE_REMOVE; });
  });
  watchOver(view);
  return view;
}

// A page that has stopped answering (a lock-up inside WebKit) would stay on the desktop as a frozen picture.
// Ask it for a sign of life every 5 s; after 30 s of silence end its process, and the handler above loads it anew.
const QUIET_CHECKS = 6;
function watchOver(view) {
  let waiting = false, missed = 0, seen = false, round = 0;
  view.connect('load-changed', () => { round++; waiting = false; missed = 0; seen = false; });
  GLib.timeout_add_seconds(GLib.PRIORITY_DEFAULT, 5, () => {
    if (waiting) {
      if (seen && ++missed >= QUIET_CHECKS) {
        log('the page has stopped answering: starting it again');
        waiting = seen = false; missed = 0; round++;
        view.terminate_web_process();
      }
      return GLib.SOURCE_CONTINUE;
    }
    waiting = true; const mine = round;
    run(view, '1', (out) => { if (mine !== round) return; waiting = false; missed = 0; if (out === '1') seen = true; });
    return GLib.SOURCE_CONTINUE;
  });
}

function makeWindow(index, [w, h]) {
  const win = new Gtk.Window({ title: `Watch Atelier ${index}`, decorated: false });
  win.set_default_size(w, h);
  const view = makeView();
  if (gtk4) {
    win.set_child(view);
    win.connect('close-request', () => true); // only the extension (or `quit`) ends the wallpaper
    // GTK opens a new window no bigger than the work area of the monitor it first appears on
    // (the primary) and keeps that size when the extension moves it to its own monitor. So
    // it opens at that size, and grows to the work area it is meant for once it is on a
    // monitor that big (growing keeps its top-left corner where the extension put it).
    win.connect('realize', () => {
      win.get_surface().connect('enter-monitor', (_s, monitor) => {
        const g = monitor.get_geometry();
        if (g.width < w || g.height < h) return;
        win.set_size_request(w, h);
        log(`window ${index}: ${w}x${h} on a ${g.width}x${g.height} monitor`);
      });
    });
    win.present();
  } else {
    win.set_size_request(w, h);
    win.add(view);
    win.connect('delete-event', () => true);
    win.show_all();
  }
  // a (re)loaded page starts running: apply a pause asked for while it was loading
  view.connect('load-changed', (_v, ev) => {
    if (ev !== WebKit.LoadEvent.FINISHED) return;
    if (paused[index]) setPaused(index, true);
    pageLoaded();
  });
  view.load_uri(uri());
  views.push(view);
}

opts.monitors.forEach((m, i) => makeWindow(i, m));

function run(view, code, done) {
  const cb = (v, r) => {
    let out;
    try { out = v.evaluate_javascript_finish(r).to_string(); } catch (e) { out = `error: ${e.message}`; }
    done?.(out);
  };
  view.evaluate_javascript(code, -1, null, null, null, cb);
}

function setPaused(index, on) {
  paused[index] = on;
  const view = views[index];
  if (view) run(view, `window.wallpaperHostPause && window.wallpaperHostPause(${on ? 'true' : 'false'})`);
}

function setHash(next) {
  if (next === hash) return;
  hash = next;
  log(`options: ${hash}`);
  for (const v of views) run(v, `location.hash = ${JSON.stringify(hash)}`);
}

// options file: apply edits live
try {
  GLib.mkdir_with_parents(optionsFile.get_parent().get_path(), 0o755);
  const mon = optionsFile.monitor_file(Gio.FileMonitorFlags.NONE, null);
  mon.connect('changed', () => setHash(readOptions()));
  globalThis._optionsMonitor = mon; // keep it alive
} catch (e) { log(`no options monitor: ${e.message}`); }

// ---------------------------------------------------------------- stills
function saveSnapshot(path, done, index = 0) {
  const view = views[index];
  if (!view) return;
  view.get_snapshot(WebKit.SnapshotRegion.VISIBLE, WebKit.SnapshotOptions.NONE, null, (v, res) => {
    try {
      const shot = v.get_snapshot_finish(res);
      if (gtk4) shot.save_to_png(path); else shot.writeToPNG(path);
      done?.(path);
    } catch (e) { log(`snapshot failed: ${e.message}`); }
  });
}

// Snapshot of monitor 0 → the static wallpaper, so the overview, the lock screen and the
// login screen show the same watch.
function saveStill() {
  if (!opts.still) return;
  // alternate between two names: GNOME caches backgrounds by URI
  const a = opts.still.replace(/\.png$/, '-a.png'), b = opts.still.replace(/\.png$/, '-b.png');
  const bg = new Gio.Settings({ schema_id: 'org.gnome.desktop.background' });
  const next = bg.get_string('picture-uri').endsWith('-a.png') ? b : a;
  saveSnapshot(next, () => {
    const nextUri = Gio.File.new_for_path(next).get_uri();
    bg.set_string('picture-uri', nextUri);
    bg.set_string('picture-uri-dark', nextUri);
    bg.set_string('picture-options', 'zoom');
    const other = next === a ? b : a;
    GLib.timeout_add_seconds(GLib.PRIORITY_LOW, 5, () => {
      try { Gio.File.new_for_path(other).delete(null); } catch { /* not there */ }
      return GLib.SOURCE_REMOVE;
    });
  });
}
if (opts.still) GLib.timeout_add_seconds(GLib.PRIORITY_LOW, STILL_DELAY_S, () => { saveStill(); return GLib.SOURCE_REMOVE; });

// ---------------------------------------------------------------- commands
function handle(line, fromPipe = false) {
  const text = line.trim();
  const [cmd, a, b] = text.split(/\s+/);
  const js = /^js(\d*)$/.exec(cmd || '');
  if (cmd === 'pause') setPaused(Number(a), b === '1');
  else if (cmd === 'reload') { hash = readOptions(); views.forEach((v) => v.load_uri(uri())); }
  else if (cmd === 'still') saveStill();
  else if (cmd === 'shot' && a) saveSnapshot(a, (p) => print(`shot: ${p}`), Number(b || 0));
  else if (js && views[Number(js[1] || 0)]) {
    const i = Number(js[1] || 0);
    run(views[i], `JSON.stringify(${text.slice(cmd.length).trim()})`, (out) => print(`js${i}: ${out}`));
  } else if (cmd === 'quit' && !fromPipe) quit();
}

const input = new Gio.DataInputStream({ base_stream: new GioUnix.InputStream({ fd: 0, close_fd: false }) });
function readLine() {
  input.read_line_async(GLib.PRIORITY_DEFAULT, null, (stream, res) => {
    let line;
    try { [line] = stream.read_line_finish_utf8(res); } catch { line = null; }
    if (line === null) { // end of input: the extension has gone
      if (opts.still) quit();
      return;
    }
    handle(line);
    readLine();
  });
}
readLine();

// control pipe (diagnostics); reopened after every writer
const controlDir = GLib.build_filenamev([GLib.get_user_runtime_dir(), 'watches-atelier']);
const controlPath = GLib.build_filenamev([controlDir, 'control']);
try {
  GLib.mkdir_with_parents(controlDir, 0o700);
  if (!GLib.file_test(controlPath, GLib.FileTest.EXISTS))
    GLib.spawn_sync(null, ['mkfifo', '-m', '600', controlPath], null, GLib.SpawnFlags.SEARCH_PATH, null);
  const readControl = () => {
    Gio.File.new_for_path(controlPath).read_async(GLib.PRIORITY_LOW, null, (f, res) => {
      let stream;
      try { stream = f.read_finish(res); } catch (e) { log(`control pipe: ${e.message}`); return; }
      const lines = new Gio.DataInputStream({ base_stream: stream });
      const next = () => lines.read_line_async(GLib.PRIORITY_LOW, null, (l, r) => {
        let line;
        try { [line] = l.read_line_finish_utf8(r); } catch { line = null; }
        if (line === null) { stream.close(null); readControl(); return; }
        handle(line, true);
        next();
      });
      next();
    });
  };
  readControl();
} catch (e) { log(`no control pipe: ${e.message}`); }

GLibUnix.signal_add(GLib.PRIORITY_DEFAULT, 15, () => { quit(); return GLib.SOURCE_REMOVE; }); // SIGTERM
GLibUnix.signal_add(GLib.PRIORITY_DEFAULT, 2, () => { quit(); return GLib.SOURCE_REMOVE; }); // SIGINT

loop.run();
if (exitStatus) exit(exitStatus);
