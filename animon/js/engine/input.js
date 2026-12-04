// Touch D-pad, A/B/Menu buttons, and keyboard. Directions are "held";
// buttons fire press events to whatever handler is on top of the focus stack.
const handlers = [];
export const input = { dir: null, run: false, tap: null };

export function pushHandler(h) { handlers.push(h); return () => popHandler(h); }
export function popHandler(h) { const i = handlers.lastIndexOf(h); if (i >= 0) handlers.splice(i, 1); }
export function topHandler() { return handlers[handlers.length - 1]; }
export function handlerStack() { return handlers.map((h) => Object.keys(h).join(",")); }

function fire(name) {
  const h = topHandler();
  if (h && h[name]) { h[name](); return true; }
  return false;
}
export function press(name) { return fire(name); }

const KEYMAP = {
  ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right",
  w: "up", s: "down", a: "left", d: "right", W: "up", S: "down", A: "left", D: "right",
  z: "a", Z: "a", " ": "a", Enter: "a", x: "b", X: "b", Escape: "b", Backspace: "b",
  Shift: "run", m: "menu", M: "menu", Tab: "menu",
};
const heldKeys = new Set();

export function initInput(pad) {
  window.addEventListener("keydown", (e) => {
    const k = KEYMAP[e.key];
    if (!k) return;
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
    e.preventDefault();
    if (["up", "down", "left", "right"].includes(k)) {
      heldKeys.add(k);
      input.dir = k;
      if (!e.repeat) input.tap = k;
      if (!e.repeat) fire(k);
    } else if (k === "run") input.run = true;
    else if (!e.repeat) {
      if (k === "b") input.run = true;
      fire(k);
    }
  });
  window.addEventListener("keyup", (e) => {
    const k = KEYMAP[e.key];
    if (!k) return;
    if (["up", "down", "left", "right"].includes(k)) {
      heldKeys.delete(k);
      input.dir = heldKeys.size ? [...heldKeys].pop() : null;
    } else if (k === "run" || k === "b") input.run = false;
  });

  // D-pad: one pointer, direction by angle from the pad center, slides allowed.
  const dpad = pad.querySelector(".dpad");
  let dpadPointer = null, lastFired = null;
  const dirFrom = (e) => {
    const r = dpad.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    if (Math.hypot(dx, dy) < r.width * 0.12) return null;
    return Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : (dy > 0 ? "down" : "up");
  };
  const setDir = (d) => {
    input.dir = d;
    if (d && d !== input.dir_prev) input.tap = d;
    input.dir_prev = d;
    dpad.dataset.dir = d || "";
    if (d && d !== lastFired) fire(d);
    lastFired = d;
  };
  dpad.addEventListener("pointerdown", (e) => { e.preventDefault(); dpadPointer = e.pointerId; dpad.setPointerCapture(e.pointerId); setDir(dirFrom(e)); vibrate(); });
  dpad.addEventListener("pointermove", (e) => { if (e.pointerId === dpadPointer) setDir(dirFrom(e)); });
  const end = (e) => { if (e.pointerId === dpadPointer) { dpadPointer = null; lastFired = null; setDir(null); } };
  dpad.addEventListener("pointerup", end);
  dpad.addEventListener("pointercancel", end);

  // repeat direction presses while held (for menus)
  let repeatT = 0, repeatDir = null;
  setInterval(() => {
    if (input.dir && input.dir === repeatDir) { repeatT++; if (repeatT > 3 && repeatT % 2 === 0) { const h = topHandler(); if (h && h.repeat !== false && h[input.dir] && !h.world) h[input.dir](); } }
    else { repeatDir = input.dir; repeatT = 0; }
  }, 90);

  for (const btn of pad.querySelectorAll("[data-btn]")) {
    const name = btn.dataset.btn;
    btn.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      btn.classList.add("down");
      vibrate();
      if (name === "b") input.run = true;
      fire(name);
    });
    const up = () => { btn.classList.remove("down"); if (name === "b") input.run = false; };
    btn.addEventListener("pointerup", up);
    btn.addEventListener("pointercancel", up);
    btn.addEventListener("pointerleave", up);
  }
}

export function vibrate(ms = 8) {
  try { if (navigator.vibrate) navigator.vibrate(ms); } catch {}
}
