// Dialog boxes, choice lists, toasts and full-screen sheets.
import { pushHandler, popHandler } from "../engine/input.js";
import { game } from "./state.js";
import { sfx } from "../engine/audio.js";

const $ = (s) => document.querySelector(s);
export const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; };
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const SPEED = [0, 38, 18, 6, 0];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export { sleep };

let dialogOpen = 0;

// Shows text; resolves when the player advances. opts: { auto: ms, keep: bool, name }
export function say(text, opts = {}) {
  const pages = Array.isArray(text) ? text : [text];
  return pages.reduce((p, page, i) => p.then(() => sayPage(page, { ...opts, keep: opts.keep || i < pages.length - 1 })), Promise.resolve());
}

function sayPage(text, opts) {
  const box = $("#dialog"), txt = box.querySelector(".text"), nxt = box.querySelector(".next");
  box.classList.remove("hidden");
  box.classList.toggle("battle", !!opts.battle);
  dialogOpen++;
  const speed = SPEED[game.state?.options?.textSpeed ?? 2];
  const name = opts.name ? `<b class="who">${esc(opts.name)}</b>` : "";
  return new Promise((resolve) => {
    let i = 0, done = false, timer = null, autoT = null;
    const full = esc(text).replace(/\n/g, "<br>");
    const finishTyping = () => {
      done = true; clearInterval(timer);
      txt.innerHTML = name + full;
      nxt.style.visibility = opts.auto ? "hidden" : "visible";
      if (opts.auto) autoT = setTimeout(advance, opts.auto);
    };
    const advance = () => {
      if (!done) { finishTyping(); return; }
      clearTimeout(autoT);
      cleanup();
      if (!opts.keep && !opts.battle) box.classList.add("hidden");
      resolve();
    };
    const h = { a: advance, b: advance, tap: advance };
    const onTap = (e) => { e.preventDefault(); advance(); };
    const cleanup = () => { popHandler(h); box.removeEventListener("pointerdown", onTap); dialogOpen--; };
    pushHandler(h);
    box.addEventListener("pointerdown", onTap);
    nxt.style.visibility = "hidden";
    if (!speed) finishTyping();
    else {
      timer = setInterval(() => {
        i += 1;
        // reveal by characters of the raw text, keeping escapes intact
        const part = esc(text.slice(0, i)).replace(/\n/g, "<br>");
        txt.innerHTML = name + part;
        if (i >= text.length) finishTyping();
      }, speed);
    }
  });
}

export function hideDialog() { $("#dialog").classList.add("hidden"); }

// Vertical choice list. Returns chosen index, or -1 when cancelled (if allowed).
export function choose(options, opts = {}) {
  const wrap = $("#choices");
  wrap.innerHTML = "";
  wrap.className = "choices" + (opts.cls ? " " + opts.cls : "");
  let sel = opts.start || 0;
  const btns = options.map((o, i) => {
    const b = el("button", "choice", typeof o === "string" ? esc(o) : o.html);
    if (o.disabled) b.classList.add("disabled");
    b.addEventListener("click", (e) => { e.stopPropagation(); pick(i); });
    wrap.appendChild(b);
    return b;
  });
  const paint = () => btns.forEach((b, i) => b.classList.toggle("sel", i === sel));
  paint();
  let resolveFn;
  const pick = (i) => {
    if (i >= 0 && options[i]?.disabled) { sfx("bump"); return; }
    sfx(i < 0 ? "back" : "select");
    popHandler(h);
    wrap.classList.add("hidden");
    resolveFn(i);
  };
  const h = {
    up: () => { sel = (sel - 1 + btns.length) % btns.length; paint(); sfx("move"); },
    down: () => { sel = (sel + 1) % btns.length; paint(); sfx("move"); },
    a: () => pick(sel),
    b: () => { if (opts.cancel !== false) pick(-1); },
    menu: () => { if (opts.cancel !== false) pick(-1); },
  };
  pushHandler(h);
  return new Promise((r) => (resolveFn = r));
}

export async function ask(text, options = ["Yes", "No"], opts = {}) {
  const p = say(text, { keep: true, ...opts });
  await p;
  const i = await choose(options, { cancel: opts.cancel ?? true, cls: "right" });
  hideDialog();
  return i;
}

export async function yesNo(text) { return (await ask(text, ["Yes", "No"])) === 0; }

export function toast(text, ms = 1800) {
  const t = $("#toast");
  t.textContent = text;
  t.classList.add("show");
  clearTimeout(t._h);
  t._h = setTimeout(() => t.classList.remove("show"), ms);
}

// Full-screen sheet with a header and back button. Returns { body, close, closed }.
export function sheet(title, opts = {}) {
  const root = $("#sheets");
  const s = el("div", "sheet" + (opts.cls ? " " + opts.cls : ""));
  const head = el("div", "sheet-head");
  const back = el("button", "back", "‹");
  head.appendChild(back);
  const h = el("div", "title", esc(title));
  head.appendChild(h);
  if (opts.right) head.appendChild(opts.right);
  const body = el("div", "sheet-body");
  s.appendChild(head); s.appendChild(body);
  root.appendChild(s);
  requestAnimationFrame(() => s.classList.add("open"));
  let resolveClosed;
  const closed = new Promise((r) => (resolveClosed = r));
  const handler = { b: () => close(), menu: () => close(), ...(opts.keys || {}) };
  pushHandler(handler);
  const close = (val) => {
    sfx("back");
    popHandler(handler);
    s.classList.remove("open");
    setTimeout(() => s.remove(), 180);
    resolveClosed(val);
  };
  back.addEventListener("click", () => close());
  return { el: s, body, close, closed, setTitle: (t) => (h.textContent = t), handler };
}

export function isDialogOpen() { return dialogOpen > 0; }

// Text entry (names)
export function prompt(label, def = "", max = 10) {
  return new Promise((resolve) => {
    const s = sheet(label, { cls: "prompt" });
    const inp = el("input");
    inp.maxLength = max; inp.value = def; inp.autocomplete = "off"; inp.spellcheck = false;
    const ok = el("button", "big", "OK");
    s.body.appendChild(inp); s.body.appendChild(ok);
    setTimeout(() => inp.focus(), 250);
    const done = () => { const v = inp.value.trim() || def; s.close(v); };
    ok.addEventListener("click", done);
    inp.addEventListener("keydown", (e) => { if (e.key === "Enter") done(); });
    s.closed.then((v) => resolve(v ?? def));
  });
}

export async function fade(out = true, ms = 220) {
  const f = $("#fade");
  f.style.transition = `opacity ${ms}ms`;
  f.style.opacity = out ? "1" : "0";
  await sleep(ms);
}
