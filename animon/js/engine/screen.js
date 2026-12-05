// Screen orientation: hold the phone sideways like a handheld console.
// Browsers only let a page lock rotation while it is full screen, and only
// right after a tap, so we (re)enter full screen + lock on the next tap
// whenever it was lost (back gesture, app switch). "Upright" turns this off.

const KEY = "animon-screen";
let locked = false;
let fails = 0;

export function screenPref() {
  try { return localStorage.getItem(KEY) === "upright" ? "upright" : "sideways"; } catch { return "sideways"; }
}

export function setScreenPref(v) {
  try { localStorage.setItem(KEY, v); } catch {}
  locked = false; fails = 0;
  if (v === "upright") {
    // the installed app opens sideways by default, so ask for upright instead
    screen.orientation?.lock?.("portrait").catch(() => {
      try { screen.orientation.unlock(); } catch {}
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    });
  } else applyScreen();
}

const appFullscreen = () => matchMedia("(display-mode: fullscreen)").matches;

export async function applyScreen() {
  if (screenPref() !== "sideways" || fails >= 3 || !matchMedia("(pointer: coarse)").matches) return;
  if (locked && (document.fullscreenElement || appFullscreen())) return;
  const so = screen.orientation;
  if (!so || !so.lock) return;
  try {
    const root = document.documentElement;
    if (!document.fullscreenElement && !appFullscreen() && root.requestFullscreen) await root.requestFullscreen({ navigationUI: "hide" });
    await so.lock("landscape");
    locked = true; fails = 0;
  } catch {
    fails++;
  }
}

export function initScreen() {
  // pointerup (not pointerdown) counts as a user gesture for touch
  window.addEventListener("pointerup", () => applyScreen(), { capture: true, passive: true });
  document.addEventListener("fullscreenchange", () => { if (!document.fullscreenElement) { locked = false; fails = 0; } });
}
