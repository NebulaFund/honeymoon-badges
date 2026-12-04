// Code-drawn animon art. Every animon is built from a body plan plus traits
// (ears, tail, horns, flames, wings...) described by its `a` spec string in
// species.js. If a real image exists at art/animons/<id>.png it is used instead.
import { SPECIES } from "../data/species.js";

const OUT = "#2b2233";
const TAU = Math.PI * 2;

// ---------- color helpers ----------
function hexToRgb(h) {
  h = h.replace("#", "");
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  const n = parseInt(h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function rgbToHex([r, g, b]) {
  return "#" + [r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
}
export function shade(hex, amt) {
  const [r, g, b] = hexToRgb(hex);
  return amt >= 0 ? rgbToHex([r + (255 - r) * amt, g + (255 - g) * amt, b + (255 - b) * amt]) : rgbToHex([r * (1 + amt), g * (1 + amt), b * (1 + amt)]);
}
function rgbToHsl([r, g, b]) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0; const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h /= 6;
  }
  return [h, s, l];
}
function hslToRgb([h, s, l]) {
  if (s === 0) return [l * 255, l * 255, l * 255];
  const f = (p, q, t) => { if (t < 0) t += 1; if (t > 1) t -= 1; if (t < 1 / 6) return p + (q - p) * 6 * t; if (t < 1 / 2) return q; if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6; return p; };
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
  return [f(p, q, h + 1 / 3) * 255, f(p, q, h) * 255, f(p, q, h - 1 / 3) * 255];
}
function hueShift(hex, deg) {
  const hsl = rgbToHsl(hexToRgb(hex));
  hsl[0] = (hsl[0] + deg / 360 + 1) % 1;
  if (hsl[1] < 0.12) { hsl[1] = 0.35; } // tint greys so shinies stand out
  return rgbToHex(hslToRgb(hsl));
}

// ---------- spec parsing ----------
export function parseSpec(str) {
  const parts = str.split(/\s+/);
  const spec = { body: parts[0], c: [parts[1], parts[2], parts[3]], f: {} };
  for (const p of parts.slice(4)) {
    const [k, v] = p.split("=");
    spec.f[k] = v === undefined ? true : v;
  }
  spec.size = parseFloat(spec.f.size || "1");
  return spec;
}

// ---------- primitives ----------
class Pen {
  constructor(ctx) { this.ctx = ctx; this.lw = 2.2; }
  style(fill, lw = this.lw) { const c = this.ctx; c.fillStyle = fill; c.lineWidth = lw; c.strokeStyle = OUT; c.lineJoin = "round"; c.lineCap = "round"; }
  path(d, fill, lw) { const p = new Path2D(d); this.style(fill, lw); if (fill) this.ctx.fill(p); if (lw !== 0) this.ctx.stroke(p); }
  ell(x, y, rx, ry, fill, rot = 0, lw) { const c = this.ctx; c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); this.style(fill, lw); if (fill) c.fill(); if (lw !== 0) c.stroke(); }
  circ(x, y, r, fill, lw) { this.ell(x, y, r, r, fill, 0, lw); }
  poly(pts, fill, lw) { const c = this.ctx; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); this.style(fill, lw); if (fill) c.fill(); if (lw !== 0) c.stroke(); }
  line(pts, color = OUT, w = 2.2) { const c = this.ctx; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.strokeStyle = color; c.lineWidth = w; c.lineCap = "round"; c.lineJoin = "round"; c.stroke(); }
  curve(d, color = OUT, w = 2.2) { const c = this.ctx; c.strokeStyle = color; c.lineWidth = w; c.lineCap = "round"; c.stroke(new Path2D(d)); }
  // thick outlined stroke (for snake bodies, tails, legs)
  tube(d, color, w) { const p = new Path2D(d), c = this.ctx; c.lineCap = "round"; c.lineJoin = "round"; c.strokeStyle = OUT; c.lineWidth = w + 4.4; c.stroke(p); c.strokeStyle = color; c.lineWidth = w; c.stroke(p); }
  clipEll(x, y, rx, ry, rot, fn) { const c = this.ctx; c.save(); c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, TAU); c.clip(); fn(); c.restore(); }
}

// ---------- shared traits ----------
function flame(pen, x, y, s, color, ang = 0) {
  const c = pen.ctx; c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s);
  pen.path("M0,10 C-9,8 -10,-2 -4,-8 C-4,-3 -1,-3 0,-1 C0,-8 3,-14 7,-18 C6,-10 11,-5 10,2 C9,8 5,10 0,10Z", color);
  pen.path("M0,8 C-4,7 -5,2 -2,-2 C-1,1 1,1 2,-1 C3,2 5,5 4,7 C3,8 1,8 0,8Z", shade(color, 0.55), 0);
  c.restore();
}
function leaf(pen, x, y, s, ang, color) {
  const c = pen.ctx; c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s);
  pen.path("M0,0 C4,-6 12,-8 18,-6 C14,0 8,4 0,0Z", color);
  pen.curve("M1,-1 C6,-4 11,-5 16,-6", shade(color, -0.35), 1.2);
  c.restore();
}
function bolt(pen, x, y, s, ang, color) {
  const c = pen.ctx; c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s);
  pen.poly([[0, 0], [6, -8], [3, -8], [9, -18], [-1, -6], [3, -6], [-3, 2]], color);
  c.restore();
}
function crystal(pen, x, y, s, ang, color) {
  const c = pen.ctx; c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s);
  pen.poly([[-3, 0], [-2, -9], [0, -14], [2, -9], [3, 0]], color);
  pen.line([[0, -13], [0, -1]], shade(color, 0.6), 1);
  c.restore();
}
function spike(pen, x, y, s, ang, color) {
  const c = pen.ctx; c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s);
  pen.poly([[-3.5, 1], [0, -10], [3.5, 1]], color);
  c.restore();
}
function rock(pen, x, y, s, color) {
  pen.poly([[x - 5 * s, y + 2 * s], [x - 4 * s, y - 3 * s], [x, y - 6 * s], [x + 5 * s, y - 3 * s], [x + 5 * s, y + 2 * s]], color);
}
function gem(pen, x, y, r, color) {
  pen.poly([[x, y - r], [x + r * 0.8, y], [x, y + r], [x - r * 0.8, y]], color, 1.6);
  pen.poly([[x - r * 0.25, y - r * 0.45], [x + r * 0.1, y - r * 0.6], [x + r * 0.2, y - r * 0.1]], "rgba(255,255,255,0.8)", 0);
}
function crown(pen, x, y, s, color = "#f2c14e") {
  pen.poly([[x - 8 * s, y], [x - 9 * s, y - 8 * s], [x - 4 * s, y - 4 * s], [x, y - 10 * s], [x + 4 * s, y - 4 * s], [x + 9 * s, y - 8 * s], [x + 8 * s, y]], color, 1.8);
  pen.circ(x, y - 10 * s, 1.5 * s, "#f0559a", 1);
}
function flower(pen, x, y, s, color) {
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * TAU;
    pen.ell(x + Math.cos(a) * 4 * s, y + Math.sin(a) * 4 * s, 3.6 * s, 2.4 * s, color, a, 1.4);
  }
  pen.circ(x, y, 2.4 * s, "#f8e060", 1.2);
}

function eyes(pen, x, y, r, f, gap = 1, single = false) {
  const fierce = f.fierce, sleepy = f.sleepy;
  const draw = (ex, ey, er) => {
    if (sleepy) { pen.curve(`M${ex - er},${ey} Q${ex},${ey + er * 0.9} ${ex + er},${ey}`, OUT, 2); return; }
    pen.ell(ex, ey, er * 0.82, er, "#ffffff", 0, 1.6);
    const irisColor = typeof f.eyecolor === "string" ? f.eyecolor : OUT;
    pen.ell(ex - er * 0.12, ey + er * 0.08, er * 0.58, er * 0.72, irisColor, 0, 0);
    pen.circ(ex - er * 0.3, ey - er * 0.3, er * 0.26, "#ffffff", 0);
    pen.circ(ex + er * 0.1, ey + er * 0.35, er * 0.12, "#ffffff", 0);
    if (fierce) pen.line([[ex - er * 1.1, ey - er * 1.25], [ex + er * 0.9, ey - er * 0.6]], OUT, 2.2);
  };
  draw(x, y, r);
  if (!single) draw(x + r * 2.3 * gap, y - r * 0.15, r * 0.86);
}

function mouth(pen, x, y, w, f) {
  if (f.teeth) {
    pen.poly([[x - w, y], [x + w, y], [x, y + w * 0.9]], "#7a2a3a", 1.4);
    pen.poly([[x - w * 0.8, y], [x - w * 0.5, y + w * 0.6], [x - w * 0.2, y]], "#fff", 0.8);
    pen.poly([[x + w * 0.2, y], [x + w * 0.5, y + w * 0.6], [x + w * 0.8, y]], "#fff", 0.8);
  } else if (f.fierce) pen.curve(`M${x - w},${y + 1} L${x + w},${y - 1}`, OUT, 1.8);
  else pen.curve(`M${x - w},${y} Q${x - w / 2},${y + w * 0.7} ${x},${y} Q${x + w / 2},${y + w * 0.7} ${x + w},${y}`, OUT, 1.6);
}

function ears(pen, hx, hy, hr, type, c1, c2) {
  if (!type || type === "none") return;
  const L = [hx - hr * 0.55, hy - hr * 0.75], R = [hx + hr * 0.55, hy - hr * 0.8];
  if (type === "pointy" || type === "tuft") {
    for (const [ex, ey, k] of [[...L, -1], [...R, 1]]) {
      pen.poly([[ex - hr * 0.42, ey + hr * 0.2], [ex + k * hr * 0.15, ey - hr * 0.85], [ex + hr * 0.42, ey + hr * 0.25]], c1);
      pen.poly([[ex - hr * 0.2, ey + hr * 0.1], [ex + k * hr * 0.1, ey - hr * 0.5], [ex + hr * 0.22, ey + hr * 0.12]], c2, 0);
      if (type === "tuft") pen.line([[ex + k * hr * 0.15, ey - hr * 0.85], [ex + k * hr * 0.3, ey - hr * 1.2]], OUT, 2);
    }
  } else if (type === "round") {
    pen.circ(L[0], L[1] + hr * 0.1, hr * 0.36, c1); pen.circ(L[0], L[1] + hr * 0.12, hr * 0.18, c2, 0);
    pen.circ(R[0], R[1] + hr * 0.1, hr * 0.34, c1); pen.circ(R[0], R[1] + hr * 0.12, hr * 0.17, c2, 0);
  } else if (type === "long") {
    pen.ell(L[0] - hr * 0.05, L[1] - hr * 0.7, hr * 0.26, hr * 0.85, c1, -0.15); pen.ell(L[0] - hr * 0.05, L[1] - hr * 0.65, hr * 0.12, hr * 0.6, c2, -0.15, 0);
    pen.ell(R[0] + hr * 0.1, R[1] - hr * 0.6, hr * 0.24, hr * 0.8, c1, 0.25); pen.ell(R[0] + hr * 0.1, R[1] - hr * 0.55, hr * 0.11, hr * 0.55, c2, 0.25, 0);
  } else if (type === "big") {
    pen.ell(hx + hr * 0.75, hy + hr * 0.05, hr * 0.62, hr * 0.8, c1, 0.2); pen.ell(hx + hr * 0.75, hy + hr * 0.05, hr * 0.4, hr * 0.55, c2, 0.2, 0);
    pen.ell(hx - hr * 0.9, hy, hr * 0.42, hr * 0.7, c1, -0.2);
  } else if (type === "fin") {
    pen.poly([[R[0] - 3, R[1] + 4], [R[0] + hr * 0.6, R[1] - hr * 0.6], [R[0] + 5, R[1] + 6]], c2);
  }
}

function horns(pen, hx, hy, hr, type, color) {
  if (!type) return;
  const top = hy - hr * 0.85;
  if (type === "nub") { pen.ell(hx - hr * 0.35, top + 1, hr * 0.15, hr * 0.25, color); pen.ell(hx + hr * 0.35, top, hr * 0.15, hr * 0.25, color); }
  else if (type === "single") pen.poly([[hx - hr * 0.2, top + 3], [hx - hr * 0.05, top - hr * 0.95], [hx + hr * 0.2, top + 3]], color);
  else if (type === "bolt") { bolt(pen, hx - hr * 0.35, top + 4, 0.9 * hr / 14, -0.2, color); bolt(pen, hx + hr * 0.4, top + 3, 0.9 * hr / 14, 0.25, color); }
  else if (type === "curved") {
    pen.path(`M${hx - hr * 0.4},${top + 4} C${hx - hr * 1.3},${top - hr * 0.3} ${hx - hr * 0.9},${top - hr * 1.2} ${hx - hr * 0.2},${top - hr * 0.6} C${hx - hr * 0.6},${top - hr * 0.5} ${hx - hr * 0.7},${top} ${hx - hr * 0.1},${top + 4}Z`, color);
    pen.path(`M${hx + hr * 0.4},${top + 4} C${hx + hr * 1.3},${top - hr * 0.3} ${hx + hr * 0.9},${top - hr * 1.2} ${hx + hr * 0.2},${top - hr * 0.6} C${hx + hr * 0.6},${top - hr * 0.5} ${hx + hr * 0.7},${top} ${hx + hr * 0.1},${top + 4}Z`, color);
  } else if (type === "antler" || type === "tree") {
    for (const k of [-1, 1]) {
      const bx = hx + k * hr * 0.35;
      pen.tube(`M${bx},${top + 3} L${bx + k * hr * 0.3},${top - hr * 0.9} M${bx + k * hr * 0.15},${top - hr * 0.4} L${bx + k * hr * 0.75},${top - hr * 0.7} M${bx + k * hr * 0.25},${top - hr * 0.7} L${bx - k * hr * 0.1},${top - hr * 1.2}`, color, 2.6);
      if (type === "tree") {
        pen.circ(bx + k * hr * 0.35, top - hr * 1.2, hr * 0.45, "#4ac04a");
        pen.circ(bx + k * hr * 0.8, top - hr * 0.85, hr * 0.32, "#3aa83a");
        pen.circ(bx + k * hr * 0.1, top - hr * 1.5, hr * 0.3, "#5ad05a");
        pen.circ(bx + k * hr * 0.5, top - hr * 1.0, hr * 0.12, "#f8b0d0", 0);
      }
    }
  }
}

function tailShape(pen, x, y, type, c, s = 1) {
  const [c1, c2, c3] = c;
  const ctx = pen.ctx; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  switch (type) {
    case "fluffy": pen.path("M0,0 C10,-6 22,-4 22,-16 C22,-26 12,-30 8,-22 C14,-18 12,-10 4,-8 C0,-6 -2,-3 0,0Z", c1); pen.path("M15,-24 C20,-24 22,-18 20,-14 C18,-18 16,-20 13,-21Z", c2, 0); break;
    case "fluffy3": for (const a of [-0.5, 0, 0.5]) { ctx.save(); ctx.rotate(a); pen.path("M0,0 C8,-4 18,-2 22,-12 C24,-6 18,4 0,2Z", c1); pen.circ(21, -11, 2.4, c3, 1.2); ctx.restore(); } break;
    case "ring": pen.path("M0,0 C10,-6 22,-4 22,-16 C22,-26 12,-30 8,-22 C14,-18 12,-10 4,-8 C0,-6 -2,-3 0,0Z", c1); for (const [a, b] of [[7, -6], [16, -10], [19, -20]]) pen.circ(a, b, 2.6, c3, 0); break;
    case "thin": pen.tube("M0,0 C8,-2 14,-8 16,-18", c1, 3); break;
    case "tuft": pen.tube("M0,0 C10,0 16,-6 18,-16", c1, 3); pen.ell(18, -18, 4, 5, c3, 0.3); break;
    case "stub": pen.circ(2, -2, 4, c2); break;
    case "flame": pen.tube("M0,0 C6,-2 10,-6 12,-12", c1, 4); flame(pen, 13, -14, 0.85, c3, 0.3); break;
    case "flame3": for (const a of [-0.55, 0, 0.55]) { ctx.save(); ctx.rotate(a); pen.tube("M0,0 C6,-2 12,-6 16,-12", c1, 4); flame(pen, 17, -15, 0.75, c3, 0.3); ctx.restore(); } break;
    case "leaf": pen.tube("M0,0 C6,-2 10,-6 12,-10", c1, 3); leaf(pen, 11, -10, 0.9, -0.9, c3); break;
    case "bolt": pen.poly([[0, 0], [8, -10], [4, -12], [16, -24], [24, -20], [14, -14], [18, -12], [4, 2]], c1); pen.poly([[12, -18], [18, -22], [22, -20], [15, -16]], c3, 0); break;
    case "flat": pen.ell(12, 2, 11, 5, c3 && c3 !== c1 ? shade(c1, -0.25) : c1, -0.2); pen.line([[5, 1], [19, 0]], shade(c1, -0.45), 1); break;
    case "fin": pen.path("M0,0 C8,-2 14,-10 22,-10 C18,-2 18,4 22,12 C14,10 8,4 0,3Z", c3); break;
    case "scaly": pen.path("M0,-4 C10,-6 18,-2 24,6 C16,6 8,4 0,4Z", c1); for (let i = 0; i < 3; i++) pen.curve(`M${5 + i * 6},${-4 + i * 2} q2,3 0,6`, shade(c1, -0.4), 1.2); break;
    case "curl": pen.tube("M0,0 C8,0 14,-4 14,-10 C14,-15 8,-16 7,-12 C6,-9 9,-8 10,-10", c1, 3.4); break;
    case "sting": pen.tube("M0,0 C6,-6 4,-16 12,-22", c1, 4); pen.poly([[10, -24], [18, -26], [13, -19]], c3); break;
  }
  ctx.restore();
}

function backDeco(pen, pts, type, c, s) {
  const [c1, c2, c3] = c;
  pts.forEach(([x, y, a], i) => {
    if (type === "leaves") leaf(pen, x, y, 0.75 * s, a - 1.2, i % 2 ? c3 : shade(c3, -0.15));
    else if (type === "thorns") spike(pen, x, y, 0.95 * s, a, i % 2 ? c3 : shade(c3, -0.2));
    else if (type === "spikes") spike(pen, x, y, 0.8 * s, a, c3);
    else if (type === "crystals") crystal(pen, x, y, 0.75 * s, a, i % 2 ? "#bdf0ff" : "#8ad8f0");
    else if (type === "rocks") rock(pen, x, y, 0.9 * s, i % 2 ? "#9a8a70" : "#b0a080");
  });
}

function mane(pen, hx, hy, hr, type, c) {
  const [c1, c2, c3] = c;
  if (type === "flame") { for (let i = 0; i < 6; i++) { const a = -2.6 + i * 0.55; flame(pen, hx + Math.cos(a) * hr * 1.0 + hr * 0.25, hy + Math.sin(a) * hr * 0.95 + hr * 0.2, 0.8 * hr / 15, c3, a + Math.PI / 2); } return; }
  if (type === "bolt") { for (let i = 0; i < 5; i++) { const a = -2.4 + i * 0.6; bolt(pen, hx + Math.cos(a) * hr + hr * 0.3, hy + Math.sin(a) * hr + hr * 0.2, 0.8 * hr / 15, a + Math.PI / 2, c3); } return; }
  if (type === "sun") {
    for (let i = 0; i < 14; i++) { const a = (i / 14) * TAU; pen.poly([[hx + Math.cos(a - 0.18) * hr * 1.1, hy + Math.sin(a - 0.18) * hr * 1.1], [hx + Math.cos(a) * hr * 1.75, hy + Math.sin(a) * hr * 1.75], [hx + Math.cos(a + 0.18) * hr * 1.1, hy + Math.sin(a + 0.18) * hr * 1.1]], i % 2 ? c3 : c1); }
    pen.circ(hx, hy, hr * 1.2, shade(c1, -0.1));
    return;
  }
  // fluffy mane
  const col = c3 && type !== "true" ? c3 : shade(c1, -0.25);
  const mc = type === true || type === "true" ? (c3 || shade(c1, -0.25)) : col;
  for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU; pen.circ(hx + Math.cos(a) * hr * 0.95 + hr * 0.2, hy + Math.sin(a) * hr * 0.95 + hr * 0.15, hr * 0.42, mc); }
}

function wingShape(pen, x, y, s, c1, c2, flip = 1, kind = "feather") {
  const ctx = pen.ctx; ctx.save(); ctx.translate(x, y); ctx.scale(s * flip, s);
  if (kind === "bat") {
    pen.path("M0,0 C6,-14 20,-26 34,-24 C30,-18 30,-12 32,-6 C26,-10 22,-8 20,-2 C16,-6 10,-6 8,0 C6,-2 3,-2 0,0Z", c1);
    pen.line([[2, -2], [33, -23]], shade(c1, -0.4), 1.2); pen.line([[6, -4], [31, -7]], shade(c1, -0.4), 1);
  } else if (kind === "bug") {
    pen.ell(14, -14, 16, 9, "rgba(220,240,255,0.55)", -0.7, 1.4); pen.ell(16, -4, 12, 6, "rgba(220,240,255,0.45)", -0.3, 1.4);
  } else {
    pen.path("M0,0 C2,-16 16,-30 34,-30 C30,-26 30,-22 34,-20 C28,-18 28,-14 32,-12 C24,-10 22,-6 24,-4 C16,-4 8,-2 0,0Z", c1);
    pen.path("M6,-6 C10,-16 20,-24 30,-26", null, 0);
    pen.curve("M8,-5 C14,-14 22,-20 30,-22", c2, 1.6);
    pen.curve("M10,-3 C16,-9 22,-12 28,-14", c2, 1.6);
  }
  ctx.restore();
}

function bodyPattern(pen, x, y, rx, ry, rot, f, c) {
  const [c1, c2, c3] = c;
  if (f.stripes) pen.clipEll(x, y, rx, ry, rot, () => { for (let i = -2; i <= 2; i++) pen.curve(`M${x + i * rx * 0.35 - 3},${y - ry} q4,${ry * 0.8} 0,${ry * 1.2}`, shade(c1, -0.35), 3.2); });
  if (f.spots) pen.clipEll(x, y, rx, ry, rot, () => { const pts = [[-0.45, -0.4], [0.1, -0.55], [0.5, -0.2], [-0.1, -0.05], [0.35, 0.3]]; for (const [a, b] of pts) pen.circ(x + a * rx, y + b * ry, Math.max(1.6, rx * 0.1), c3 === "#fff0a0" || f.spots === "light" ? "#fffbe8" : shade(c1, -0.35), 0); });
  if (f.stripe) pen.clipEll(x, y, rx, ry, rot, () => pen.ell(x, y - ry * 0.85, rx * 1.1, ry * 0.35, "#f4f0ff", 0, 0));
}

function extras(pen, f, c, head) {
  const [hx, hy, hr] = head;
  const [c1, c2, c3] = c;
  if (f.cheeks) { pen.circ(hx - hr * 0.62, hy + hr * 0.35, hr * 0.17, "rgba(255,110,130,0.55)", 0); pen.circ(hx + hr * 0.5, hy + hr * 0.3, hr * 0.14, "rgba(255,110,130,0.55)", 0); }
  if (f.mask) pen.ell(hx - hr * 0.15, hy - hr * 0.05, hr * 0.85, hr * 0.32, shade(c3 && c3 !== c1 ? c3 : c1, -0.35), 0, 0);
  if (f.whiskers) { for (const k of [-1, 1]) pen.line([[hx - hr * 0.7, hy + hr * 0.35], [hx - hr * 1.35, hy + hr * (0.25 + k * 0.18)]], OUT, 1.1); }
  if (f.band) pen.ell(hx, hy - hr * 0.55, hr * 0.95, hr * 0.2, c3 || "#e05a4a", 0, 1.6);
  if (f.gem) gem(pen, hx - hr * 0.2, hy - hr * 0.58, hr * 0.22, typeof f.gem === "string" ? f.gem : c3);
  if (f.moon) pen.path(`M${hx - 3},${hy - hr * 0.75} a5,5 0 1,0 6,6 a4,4 0 1,1 -6,-6Z`, "#f8f4c0", 1.2);
  if (f.crown) crown(pen, hx, hy - hr * 0.85, hr / 14, f.crown === true ? "#f2c14e" : f.crown);
  if (f.leaf) leaf(pen, hx + 1, hy - hr * 0.9, 0.9 * hr / 14, -1.9, "#5cc25a");
  if (f.flower && !f.flowerback) flower(pen, hx + hr * 0.45, hy - hr * 0.85, hr / 14, c3 || "#f8a0c8");
  if (f.scar) pen.line([[hx + hr * 0.1, hy - hr * 0.55], [hx + hr * 0.55, hy + hr * 0.05]], "#c84a4a", 1.6);
  if (f.beard) pen.poly([[hx - hr * 0.6, hy + hr * 0.6], [hx - hr * 0.35, hy + hr * 1.3], [hx - hr * 0.1, hy + hr * 0.6]], shade(c1, 0.3));
}

// ---------- body plans ----------
// All bodies face left, drawn in a 100x100 box with feet on y=94.
const BODIES = {
  quad(pen, sp) {
    const { c, f } = sp; const [c1, c2, c3] = c;
    const tall = f.legs ? 8 : 0;
    const bx = 58, by = 66 - tall, brx = 24, bry = 15;
    const head = f.snout === "trunk" ? [33, 46 - tall, 17] : [33, 44 - tall, 16];
    const [hx, hy, hr] = head;
    if (f.glow) pen.ell(50, 60, 46, 40, glowGrad(pen, 50, 60, c3), 0, 0);
    if (f.wings) wingShape(pen, 62, by - 10, 1.05, shade(c1, 0.2), c3, 1, "feather");
    if (f.tail) tailShape(pen, bx + brx - 4, by - 4, f.tail, c, f.tail === "flame3" || f.tail === "fluffy3" ? 1.15 : 1);
    // back legs
    const legH = 12 + tall, legW = f.legs ? 3.6 : 5;
    pen.ell(bx + 12, by + bry - 2 + legH / 2, legW, legH / 2 + 2, shade(c1, -0.18));
    pen.ell(bx - 12, by + bry - 2 + legH / 2, legW, legH / 2 + 2, shade(c1, -0.18));
    pen.ell(bx, by, brx, bry, c1);
    if (f.shell) shellDeco(pen, bx, by - 3, brx, bry, f.shell, c);
    pen.clipEll(bx, by, brx, bry, 0, () => pen.ell(bx - 4, by + bry * 0.75, brx * 0.8, bry * 0.55, c2, 0, 0));
    bodyPattern(pen, bx, by, brx, bry, 0, f, c);
    if (f.armor) { pen.ell(bx + 2, by - 4, brx * 0.7, bry * 0.55, c3 && c3 !== c1 ? c3 : "#c0c8d8", 0, 1.8); pen.circ(bx - 6, by - 6, 1.4, "#fff", 0); }
    if (f.back) backDeco(pen, [[bx - 14, by - bry + 3, -0.5], [bx - 5, by - bry, -0.2], [bx + 5, by - bry, 0.1], [bx + 14, by - bry + 3, 0.5]], f.back, c, 1.1);
    if (f.smoke) for (const [a, b, r] of [[bx + 30, by - 30, 6], [bx + 36, by - 38, 5], [bx + 26, by - 40, 4]]) pen.circ(a, b, r, "rgba(170,230,120,0.6)", 0);
    pen.ell(bx + 16, by + bry - 2 + legH / 2 + 1, legW + 0.2, legH / 2 + 2, c1);
    pen.ell(bx - 16, by + bry - 2 + legH / 2 + 1, legW + 0.2, legH / 2 + 2, c1);
    if (f.legs) for (const lx of [bx - 16, bx + 16]) pen.ell(lx, 92, legW + 0.6, 2.4, shade(c1, -0.45), 0, 1.4);
    if (f.claws) for (const lx of [bx - 16, bx + 16]) pen.line([[lx - 4, 94 - 1], [lx - 6, 94 + 1]], "#fff", 1.4);
    if (f.mane) mane(pen, hx, hy, hr, f.mane, c);
    ears(pen, hx, hy, hr, f.ears, c1, f.ears === "big" ? c2 : "#f4b0b8");
    if (f.horns && f.horns !== "tree") horns(pen, hx, hy, hr, f.horns, f.horns === "bolt" ? c3 : f.horns === "single" ? (c3 || "#f0e6c8") : "#f0e6c8");
    pen.circ(hx, hy, hr, c1);
    if (f.shaggy) for (let i = 0; i < 5; i++) pen.curve(`M${hx - hr + i * hr * 0.45},${hy + hr * 0.6} q2,6 -1,10`, shade(c1, -0.2), 2.2);
    // muzzle
    if (f.snout === "trunk") {
      pen.tube(`M${hx - hr * 0.6},${hy + hr * 0.3} C${hx - hr * 1.3},${hy + hr * 0.6} ${hx - hr * 1.2},${hy + hr * 1.5} ${hx - hr * 1.6},${hy + hr * 1.4}`, c1, 7);
    } else if (f.snout === "pig") {
      pen.ell(hx - hr * 0.8, hy + hr * 0.3, hr * 0.32, hr * 0.26, shade(c1, 0.25)); pen.circ(hx - hr * 0.88, hy + hr * 0.3, 1.3, OUT, 0); pen.circ(hx - hr * 0.7, hy + hr * 0.3, 1.3, OUT, 0);
    } else if (f.snout === "drill") {
      pen.poly([[hx - hr * 0.6, hy + hr * 0.05], [hx - hr * 1.7, hy + hr * 0.4], [hx - hr * 0.6, hy + hr * 0.7]], "#c0c8d8"); pen.line([[hx - hr * 0.9, hy + hr * 0.2], [hx - hr * 0.8, hy + hr * 0.6]], OUT, 1); pen.line([[hx - hr * 1.2, hy + hr * 0.28], [hx - hr * 1.1, hy + hr * 0.52]], OUT, 1);
    } else {
      pen.ell(hx - hr * 0.55, hy + hr * 0.35, hr * (f.snout ? 0.55 : 0.42), hr * 0.32, c2);
      pen.ell(hx - hr * (f.snout ? 1.02 : 0.88), hy + hr * 0.25, hr * 0.13, hr * 0.1, f.snout ? "#f08aa0" : OUT, 0, 1);
    }
    if (f.horns === "tree") horns(pen, hx, hy, hr, "tree", "#8a6a40");
    if (f.tusks) { pen.path(`M${hx - hr * 0.6},${hy + hr * 0.55} q-5,2 -6,-5`, "#fffbe8", 1.6); }
    eyes(pen, hx - hr * 0.42, hy - hr * 0.05, hr * 0.26, f);
    if (!f.teeth) mouth(pen, hx - hr * 0.55, hy + hr * 0.62, hr * 0.2, f); else mouth(pen, hx - hr * 0.6, hy + hr * 0.58, hr * 0.22, f);
    extras(pen, f, c, head);
  },

  dragon(pen, sp) {
    const { c, f } = sp; const [c1, c2, c3] = c;
    const bx = 56, by = 70, brx = 24, bry = 13;
    const head = [27, 54, 14]; const [hx, hy, hr] = head;
    if (f.glow) pen.ell(50, 62, 46, 38, glowGrad(pen, 50, 62, c3), 0, 0);
    if (f.wings) { wingShape(pen, 60, by - 8, 1.25, shade(c1, -0.1), c3, 1, "feather"); }
    else if (sp.n && SPECIES_STAGE_WINGS(sp)) wingShape(pen, 58, by - 8, 0.55, shade(c1, -0.1), c3, 1, "bat");
    // long tail
    if (f.tail === "flame") { pen.tube(`M${bx + 18},${by + 2} C${bx + 34},${by + 4} ${bx + 38},${by - 8} ${bx + 36},${by - 16}`, c1, 7); flame(pen, bx + 36, by - 20, 0.85, c3, 0.2); }
    else if (f.tail === "curl") pen.tube(`M${bx + 18},${by + 2} C${bx + 34},${by + 2} ${bx + 38},${by - 10} ${bx + 30},${by - 14} C${bx + 24},${by - 16} ${bx + 24},${by - 6} ${bx + 30},${by - 8}`, c1, 6);
    else pen.tube(`M${bx + 18},${by + 2} C${bx + 32},${by + 6} ${bx + 40},${by - 2} ${bx + 42},${by - 12}`, c1, 7);
    pen.ell(bx + 12, by + 14, 5, 8, shade(c1, -0.18)); pen.ell(bx - 10, by + 14, 5, 8, shade(c1, -0.18));
    pen.ell(bx, by, brx, bry, c1);
    pen.clipEll(bx, by, brx, bry, 0, () => { pen.ell(bx - 2, by + bry * 0.8, brx * 0.85, bry * 0.5, c2, 0, 0); for (let i = -3; i <= 3; i++) pen.line([[bx + i * 6, by + bry * 0.4], [bx + i * 6, by + bry]], shade(c2, -0.2), 1); });
    bodyPattern(pen, bx, by, brx, bry, 0, f, c);
    if (f.back) backDeco(pen, [[bx - 14, by - bry + 2, -0.4], [bx - 5, by - bry, -0.15], [bx + 5, by - bry, 0.1], [bx + 15, by - bry + 2, 0.4]], f.back, c, 1);
    if (f.armor) pen.ell(bx + 2, by - 3, brx * 0.65, bry * 0.5, "#c0c8d8", 0, 1.6);
    pen.ell(bx + 16, by + 15, 5.5, 8, c1); pen.ell(bx - 14, by + 15, 5.5, 8, c1);
    pen.tube(`M${bx - 18},${by - 2} C${hx + 6},${hy + 10} ${hx + 6},${hy + 6} ${hx + 4},${hy}`, c1, 10);
    if (f.crest) pen.path(`M${hx + 2},${hy - hr} C${hx + 14},${hy - hr * 1.8} ${hx + 18},${hy - hr * 0.4} ${hx + 10},${hy - 2}Z`, c3);
    horns(pen, hx + 3, hy, hr, f.horns, "#f0e6c8");
    pen.ell(hx, hy, hr * 1.15, hr * 0.92, c1);
    pen.ell(hx - hr * 0.75, hy + hr * 0.25, hr * 0.55, hr * 0.42, c1, 0, 0);
    pen.curve(`M${hx - hr * 1.25},${hy + hr * 0.42} Q${hx - hr * 0.6},${hy + hr * 0.7} ${hx},${hy + hr * 0.45}`, OUT, 1.6);
    pen.circ(hx - hr * 1.05, hy + hr * 0.05, 1.1, OUT, 0);
    if (f.eyes === "chameleon") { pen.circ(hx - hr * 0.2, hy - hr * 0.35, hr * 0.42, c1); pen.circ(hx - hr * 0.25, hy - hr * 0.35, hr * 0.2, OUT, 0); pen.circ(hx - hr * 0.32, hy - hr * 0.42, hr * 0.07, "#fff", 0); }
    else eyes(pen, hx - hr * 0.35, hy - hr * 0.22, hr * 0.25, f, 0.9);
    if (f.long) pen.line([[hx - hr * 1.25, hy + hr * 0.42], [hx - hr * 1.8, hy + hr * 0.55], [hx - hr * 2.0, hy + hr * 0.4]], "#a04fc4", 1.6);
    extras(pen, { ...f, mask: false, crown: false }, c, [hx, hy, hr]);
  },

  biped(pen, sp) {
    const { c, f } = sp; const [c1, c2, c3] = c;
    const bx = 52, by = 66, brx = 18, bry = 21;
    const head = [50, 34, 16]; const [hx, hy, hr] = head;
    if (f.glow) pen.ell(50, 56, 44, 44, glowGrad(pen, 50, 56, c3), 0, 0);
    if (f.tail) tailShape(pen, bx + 14, by + 12, f.tail, c, 1);
    if (f.back === "crystals" || f.back === "rocks") backDeco(pen, [[bx - 16, by - 16, -0.9], [bx + 16, by - 16, 0.9], [bx - 10, by - 21, -0.4], [bx + 10, by - 21, 0.4]], f.back, c, 1.1);
    pen.ell(bx - 9, 88, 7, 7, shade(c1, -0.15)); pen.ell(bx + 9, 88, 7, 7, shade(c1, -0.15));
    pen.ell(bx, by, brx, bry, c1);
    pen.clipEll(bx, by, brx, bry, 0, () => pen.ell(bx - 2, by + 4, brx * 0.65, bry * 0.75, c2, 0, 0));
    bodyPattern(pen, bx, by, brx, bry, 0, f, c);
    if (f.armor) { pen.ell(bx, by - 4, brx * 0.7, bry * 0.45, "#f2c14e", 0, 1.6); }
    if (f.bag) pen.ell(bx + 20, by + 2, 9, 11, "#a08a6a", 0.3);
    // arms
    const fist = f.gloves ? (c3 || "#e05a4a") : f.fists ? "#a8a8b0" : f.armor ? "#f2c14e" : c1;
    const fr = f.gloves || f.fists || f.armor ? 6.5 : 4.5;
    pen.tube(`M${bx - 13},${by - 10} C${bx - 22},${by - 4} ${bx - 24},${by + 2} ${bx - 22},${by + 6}`, c1, 7);
    pen.circ(bx - 22, by + 7, fr, fist);
    pen.tube(`M${bx + 13},${by - 10} C${bx + 20},${by - 4} ${bx + 22},${by + 2} ${bx + 20},${by + 6}`, c1, 7);
    pen.circ(bx + 20, by + 7, fr, fist);
    if (f.claws) for (const x0 of [bx - 22, bx + 20]) for (const k of [-2, 0, 2]) pen.line([[x0 + k, by + 10], [x0 + k - 1, by + 14]], "#fffbe8", 1.4);
    if (f.mane) mane(pen, hx, hy, hr, f.mane, c);
    ears(pen, hx, hy, hr, f.ears, c1, f.ears === "big" ? c2 : "#f4b0b8");
    pen.circ(hx, hy, hr, c1);
    if (f.snout === "koala") { pen.ell(hx - hr * 0.2, hy + hr * 0.25, hr * 0.28, hr * 0.36, "#3a3a40"); }
    else { pen.ell(hx - hr * 0.2, hy + hr * 0.38, hr * 0.5, hr * 0.32, c2); pen.ell(hx - hr * 0.22, hy + hr * 0.22, hr * 0.14, hr * 0.1, OUT, 0, 0); }
    if (f.whiskers) for (const k of [-1, 1]) pen.line([[hx - hr * 0.5, hy + hr * 0.38], [hx - hr * 1.2, hy + hr * (0.3 + k * 0.15)]], OUT, 1.1);
    eyes(pen, hx - hr * 0.48, hy - hr * 0.12, hr * 0.25, f, 1.05);
    if (f.teeth) { pen.poly([[hx - hr * 0.35, hy + hr * 0.6], [hx - hr * 0.05, hy + hr * 0.6], [hx - hr * 0.05, hy + hr * 0.85], [hx - hr * 0.35, hy + hr * 0.85]], "#fffbe8", 1.2); }
    else mouth(pen, hx - hr * 0.2, hy + hr * 0.66, hr * 0.18, f);
    extras(pen, { ...f, whiskers: false }, c, head);
  },

  raptor(pen, sp) {
    const { c, f } = sp; const [c1, c2, c3] = c;
    if (f.glow) pen.ell(50, 56, 44, 44, glowGrad(pen, 50, 56, c3), 0, 0);
    pen.tube("M62,62 C76,62 86,56 96,44", c1, 9);
    pen.ell(64, 84, 6, 10, shade(c1, -0.18), -0.2);
    pen.ell(56, 60, 20, 15, c1, -0.5);
    pen.clipEll(56, 60, 20, 15, -0.5, () => pen.ell(48, 70, 14, 10, c2, -0.5, 0));
    bodyPattern(pen, 56, 60, 20, 15, -0.5, f, c);
    if (f.back) backDeco(pen, [[60, 44, 0.2], [68, 48, 0.6], [52, 42, -0.1], [76, 54, 0.9]], f.back, c, 1);
    if (f.armor) pen.ell(60, 52, 11, 6, "#c0b090", -0.5, 1.4);
    pen.ell(52, 84, 6.5, 11, c1, 0.15);
    pen.poly([[44, 92], [56, 92], [54, 88], [46, 88]], shade(c1, -0.2), 1.6);
    pen.tube("M44,62 C38,66 36,68 34,70", c1, 4);
    pen.poly([[30, 72], [34, 68], [36, 74]], "#fffbe8", 1);
    const [hx, hy] = [32, 36];
    pen.tube("M46,52 C42,46 38,42 36,40", c1, 10);
    pen.ell(hx, hy, 15, 11, c1, -0.1);
    pen.path(`M${hx - 14},${hy + 2} L${hx - 2},${hy + 4} L${hx + 6},${hy + 10} L${hx - 12},${hy + 9}Z`, c2, 1.6);
    for (let i = 0; i < 4; i++) pen.poly([[hx - 12 + i * 3.5, hy + 3], [hx - 10.5 + i * 3.5, hy + 6], [hx - 9 + i * 3.5, hy + 3]], "#fff", 0.6);
    eyes(pen, hx - 3, hy - 4, 3.4, { ...f }, 1.4);
  },

  bird(pen, sp) {
    const { c, f } = sp; const [c1, c2, c3] = c;
    if (f.glow) pen.ell(50, 54, 46, 44, glowGrad(pen, 50, 54, c3), 0, 0);
    if (f.penguin) {
      pen.ell(60, 64, 7, 15, shade(c1, -0.2), 0.5);
      pen.ell(50, 62, 20, 27, c1);
      pen.clipEll(50, 62, 20, 27, 0, () => pen.ell(44, 68, 14, 22, c2, 0, 0));
      if (f.armor) { pen.ell(45, 62, 11, 9, c3, 0, 1.4); pen.line([[45, 54], [45, 70]], shade(c3, -0.3), 1); }
      pen.ell(38, 64, 6, 14, c1, 0.45);
      pen.ell(44, 90, 7, 3, "#f2a03a"); pen.ell(56, 90, 7, 3, "#f2a03a");
      pen.circ(44, 38, 13, c1);
      pen.ell(39, 41, 7, 6, c2, 0, 0);
      pen.poly([[30, 41], [23, 44], [30, 46]], "#f2a03a", 1.6);
      eyes(pen, 36, 37, 3.2, f, 1.1);
      if (f.crown) crown(pen, 46, 27, 0.9, "#bdf0ff");
      return;
    }
    if (f.swan) {
      pen.ell(56, 70, 26, 15, c1);
      wingShape(pen, 54, 66, 0.9, shade(c1, -0.06), shade(c1, -0.25), 1);
      pen.tube("M36,66 C26,56 38,40 30,30", c1, 9);
      pen.circ(30, 28, 9, c1);
      pen.poly([[22, 28], [14, 31], [22, 33]], c3, 1.6);
      eyes(pen, 27, 26, 2.6, f, 1.2);
      if (f.crown) { for (let i = 0; i < 5; i++) pen.circ(25 + i * 3.4, 18.5 - Math.sin(i * 0.8) * 1.5, 1.6, "#fffbe8", 1); }
      return;
    }
    const big = f.owl ? 1.12 : 1;
    if (f.longtail) { pen.poly([[66, 66], [92, 76], [80, 70], [94, 64], [68, 60]], shade(c1, -0.15)); }
    else pen.poly([[64, 66], [82, 72], [80, 62]], shade(c1, -0.15));
    pen.ell(42, 90, 4, 2.5, "#f2a03a"); pen.ell(54, 90, 4, 2.5, "#f2a03a");
    if (f.talons) { pen.line([[40, 88], [38, 93]], OUT, 1.6); pen.line([[56, 88], [58, 93]], OUT, 1.6); }
    pen.ell(50, 64, 22 * big, 21 * big, c1);
    pen.clipEll(50, 64, 22 * big, 21 * big, 0, () => pen.ell(42, 72, 15, 16, c2, 0, 0));
    if (f.crow) pen.clipEll(50, 64, 22, 21, 0, () => pen.ell(42, 72, 15, 16, shade(c1, 0.15), 0, 0));
    wingShape(pen, 54, 64, 0.8, shade(c1, -0.12), shade(c1, -0.35), 1);
    if (f.gem) gem(pen, 44, 70, 4, f.gem);
    const hx = 40, hy = 40, hr = 15 * big;
    if (f.crest) pen.path(`M${hx + 2},${hy - hr * 0.8} C${hx + 4},${hy - hr * 1.8} ${hx + 14},${hy - hr * 1.7} ${hx + 18},${hy - hr * 1.4} C${hx + 12},${hy - hr * 1.2} ${hx + 10},${hy - hr * 0.8} ${hx + 8},${hy - hr * 0.6}Z`, c3);
    if (f.owl) { pen.poly([[hx - 10, hy - 10], [hx - 12, hy - 22], [hx - 3, hy - 13]], c1); pen.poly([[hx + 8, hy - 11], [hx + 10, hy - 23], [hx + 1, hy - 14]], c1); }
    pen.circ(hx, hy, hr, c1);
    if (f.owl) { pen.ell(hx - 4, hy + 1, 12, 10, c2, 0, 1.4); }
    if (f.gull) pen.ell(hx - 2, hy + 2, 10, 8, c2, 0, 0);
    const beak = f.gull ? "#f2c14e" : f.crow ? "#3a3a44" : (f.owl ? "#c8a050" : "#f2a03a");
    if (f.owl) pen.poly([[hx - 6, hy + 4], [hx - 3, hy + 10], [hx, hy + 4]], beak, 1.4);
    else pen.poly([[hx - hr + 2, hy - 1], [hx - hr - 10, hy + 3], [hx - hr + 2, hy + 6]], beak, 1.6);
    eyes(pen, hx - 8, hy - 2, f.owl ? 4.6 : 3.4, { ...f, eyecolor: f.owl ? "#e8a020" : undefined }, f.owl ? 1.3 : 1.05);
    extras(pen, { ...f, gem: false, crown: false }, c, [hx, hy, hr]);
    if (f.crown) crown(pen, hx, hy - hr * 0.85, 1);
  },

  bat(pen, sp) {
    const { c, f } = sp; const [c1, c2, c3] = c;
    if (f.glow) pen.ell(50, 52, 46, 40, glowGrad(pen, 50, 52, c3), 0, 0);
    wingShape(pen, 56, 52, 1.2, c1, c2, 1, "bat");
    wingShape(pen, 44, 52, 1.2, shade(c1, -0.1), c2, -1, "bat");
    if (f.glow) { pen.circ(30, 34, 4, c3, 0); pen.circ(70, 34, 4, c3, 0); }
    pen.ell(50, 60, 13, 15, c1);
    pen.ell(48, 64, 8, 9, c2, 0, 0);
    pen.ell(44, 84, 3, 5, c1); pen.ell(56, 84, 3, 5, c1);
    const head = [50, 42, 12]; const [hx, hy, hr] = head;
    ears(pen, hx, hy, hr * 1.3, "pointy", c1, c3);
    pen.circ(hx, hy, hr, c1);
    eyes(pen, hx - 6, hy - 1, 3.2, { ...f, eyecolor: f.fierce ? c3 : undefined }, 1.2);
    pen.poly([[hx - 4, hy + 5], [hx - 2.5, hy + 9], [hx - 1, hy + 5]], "#fff", 1);
    pen.curve(`M${hx - 6},${hy + 5} Q${hx - 2},${hy + 7} ${hx + 2},${hy + 5}`, OUT, 1.4);
  },

  fish(pen, sp) {
    const { c, f } = sp; const [c1, c2, c3] = c;
    if (f.glow) pen.ell(50, 56, 46, 36, glowGrad(pen, 50, 56, c3), 0, 0);
    const dol = f.dolphin;
    // tail fin
    if (dol) pen.path("M74,56 C82,52 88,44 94,42 C90,50 90,58 94,66 C88,64 82,60 74,60Z", shade(c1, -0.1));
    else pen.path("M72,56 C80,48 88,40 94,38 C90,50 90,60 94,72 C88,70 80,64 72,60Z", c3 && !f.armor ? c3 : shade(c1, -0.15));
    // dorsal
    if (f.fins === "sharp") pen.poly([[44, 38], [62, 24], [64, 40]], shade(c1, -0.2));
    else pen.path(dol ? "M50,40 C54,28 60,26 64,28 C60,32 60,38 62,42Z" : "M42,40 C48,28 58,28 66,36 C58,38 52,40 46,42Z", shade(c1, -0.15));
    pen.ell(48, 56, 30, dol ? 15 : 17, c1);
    pen.clipEll(48, 56, 30, dol ? 15 : 17, 0, () => pen.ell(44, 68, 28, 10, c2, 0, 0));
    bodyPattern(pen, 48, 56, 30, 17, 0, f, c);
    if (f.armor) { pen.clipEll(48, 56, 30, 17, 0, () => { pen.ell(28, 52, 16, 20, shade(c1, -0.25), 0, 1.6); pen.line([[34, 40], [34, 62]], OUT, 1.2); }); }
    if (dol) pen.ell(18, 60, 9, 5, c1);
    pen.path("M46,62 C50,70 56,72 60,70 C56,66 52,64 48,60Z", shade(c1, -0.15));
    eyes(pen, dol ? 26 : 30, 50, 4, f, 1, true);
    if (f.teeth) { pen.path("M14,60 L30,60 L26,66 L18,66Z", "#7a2a3a", 1.4); for (let i = 0; i < 4; i++) pen.poly([[15 + i * 4, 60], [17 + i * 4, 64], [19 + i * 4, 60]], "#fff", 0.6); }
    else pen.curve(dol ? "M12,61 Q18,64 24,61" : "M19,60 Q22,63 26,60", OUT, 1.6);
    if (f.glow && dol) pen.circ(42, 44, 3, c3, 0);
    if (f.dolphin && f.glow) pen.ell(44, 30, 14, 3.5, "rgba(255,160,210,0.7)", 0, 1.4);
    if (c3 === "#f070b0" && dol) { pen.poly([[34, 46], [36, 42], [38, 46], [36, 49]], c3, 1); }
  },

  whale(pen, sp) {
    const { c, f } = sp; const [c1, c2, c3] = c;
    pen.ell(50, 56, 48, 34, glowGrad(pen, 50, 56, "#3a7ad0"), 0, 0);
    pen.path("M76,52 C84,40 90,32 98,30 C94,42 94,50 98,60 C90,58 84,58 78,58Z", shade(c1, -0.1));
    pen.path("M36,34 C44,18 60,16 68,22 C60,24 56,30 54,36Z", c3);
    pen.ell(46, 56, 36, 20, c1);
    pen.clipEll(46, 56, 36, 20, 0, () => { pen.ell(40, 72, 34, 12, c2, 0, 0); for (let i = 0; i < 6; i++) pen.line([[20 + i * 8, 64], [24 + i * 8, 76]], shade(c2, -0.25), 1.2); });
    for (const [x, y] of [[54, 44], [62, 48], [70, 52], [46, 42]]) pen.circ(x, y, 2.4, c3, 0);
    pen.path("M40,64 C44,74 52,78 58,76 C54,70 48,66 44,62Z", shade(c1, -0.15));
    eyes(pen, 22, 52, 3.6, f, 1, true);
    pen.curve("M10,60 Q22,66 34,60", OUT, 1.8);
  },

  serpent(pen, sp) {
    const { c, f } = sp; const [c1, c2, c3] = c;
    if (f.glow) pen.ell(50, 58, 46, 38, glowGrad(pen, 50, 58, c3), 0, 0);
    const d = "M88,84 C70,92 54,90 52,80 C50,70 70,70 72,60 C74,50 56,44 44,50";
    pen.tube(d, c1, 15);
    if (f.stripes || f.spots) { const p = new Path2D(d); const ctx = pen.ctx; ctx.save(); ctx.lineCap = f.spots ? "round" : "butt"; ctx.setLineDash(f.spots ? [0.1, 10] : [4, 8]); ctx.strokeStyle = c3; ctx.lineWidth = f.spots ? 5 : 15; ctx.stroke(p); ctx.restore(); }
    if (f.fins) pen.path("M70,78 C74,70 80,70 84,74 C80,76 76,80 74,84Z", c3);
    if (f.fins) pen.path("M60,48 C62,40 70,40 72,46Z", c3);
    const hx = 36, hy = 46;
    if (f.hood) { pen.ell(hx + 6, hy + 4, 17, 15, shade(c1, -0.1)); pen.circ(hx + 8, hy + 6, 5, c3, 1.4); pen.circ(hx + 8, hy + 6, 2.2, OUT, 0); }
    pen.ell(hx, hy, 14, 11, c1, -0.15);
    pen.ell(hx - 3, hy + 5, 9, 4, c2, -0.1, 0);
    eyes(pen, hx - 5, hy - 3, 3.4, f, 1.25);
    if (f.teeth) { pen.path(`M${hx - 13},${hy + 3} L${hx + 1},${hy + 4} L${hx - 6},${hy + 10}Z`, "#7a2a3a", 1.4); pen.poly([[hx - 11, hy + 3], [hx - 9, hy + 7], [hx - 7, hy + 3]], "#fff", 0.6); }
    else { pen.curve(`M${hx - 13},${hy + 4} Q${hx - 6},${hy + 7} ${hx},${hy + 4}`, OUT, 1.5); pen.line([[hx - 13, hy + 4], [hx - 18, hy + 6], [hx - 20, hy + 4]], "#e05a6a", 1.4); }
  },

  bug(pen, sp) {
    const { c, f } = sp; const [c1, c2, c3] = c;
    if (f.glow) pen.ell(50, 60, 44, 36, glowGrad(pen, 50, 60, c3), 0, 0);
    for (let i = 0; i < 3; i++) { const x = 42 + i * 10; pen.line([[x, 70], [x - 6, 82], [x - 9, 92]], OUT, 2.6); }
    if (f.horn || f.glow) wingShape(pen, 54, 60, 0.9, null, null, 1, "bug");
    pen.ell(70, 64, 16, 13, c1); // abdomen
    if (f.glow) pen.clipEll(70, 64, 16, 13, 0, () => pen.ell(76, 70, 14, 12, c3, 0, 0));
    pen.ell(50, 62, 9, 8, shade(c1, -0.1));
    if (f.armor) pen.ell(50, 60, 8, 6, "#f2c14e", 0, 1.4);
    for (let i = 0; i < 3; i++) { const x = 46 + i * 10; pen.line([[x, 68], [x + 4, 80], [x + 2, 92]], OUT, 2.6); }
    const hx = 32, hy = 54, hr = 13;
    if (f.antennae) { pen.curve(`M${hx - 2},${hy - 11} C${hx - 6},${hy - 24} ${hx - 14},${hy - 26} ${hx - 16},${hy - 22}`, OUT, 1.8); pen.curve(`M${hx + 4},${hy - 11} C${hx + 4},${hy - 26} ${hx + 10},${hy - 30} ${hx + 14},${hy - 28}`, OUT, 1.8); pen.circ(hx - 16, hy - 22, 2.2, c3, 1.2); pen.circ(hx + 14, hy - 28, 2.2, c3, 1.2); }
    if (f.horn) pen.path(`M${hx},${hy - 10} C${hx - 4},${hy - 26} ${hx + 6},${hy - 34} ${hx + 10},${hy - 30} C${hx + 4},${hy - 26} ${hx + 6},${hy - 18} ${hx + 6},${hy - 10}Z`, c3);
    if (f.crown) crown(pen, hx + 2, hy - 10, 0.8);
    pen.circ(hx, hy, hr, c1);
    if (f.mandibles) { pen.path(`M${hx - 10},${hy + 6} C${hx - 18},${hy + 6} ${hx - 20},${hy + 12} ${hx - 14},${hy + 14} C${hx - 14},${hy + 10} ${hx - 10},${hy + 10} ${hx - 6},${hy + 10}Z`, f.glow ? c3 : shade(c1, -0.3)); }
    eyes(pen, hx - 5, hy - 2, 3.6, f, 1.1);
  },

  spider(pen, sp) {
    const { c, f } = sp; const [c1, c2, c3] = c;
    for (let i = 0; i < 4; i++) { const a = 0.5 + i * 0.35; pen.line([[50, 64], [50 - Math.cos(a) * 28, 64 - Math.sin(a) * 16], [50 - Math.cos(a) * 36, 92]], OUT, 2.8); pen.line([[54, 64], [54 + Math.cos(a) * 26, 64 - Math.sin(a) * 16], [54 + Math.cos(a) * 34, 92]], OUT, 2.8); }
    pen.ell(64, 60, 20, 17, c1);
    if (f.armor) pen.ell(64, 56, 13, 9, shade(c1, 0.25), 0, 1.4);
    pen.path("M58,54 C58,48 66,48 66,54 C66,48 74,48 74,54 C74,60 66,64 66,66 C66,64 58,60 58,54Z", c3, 1.4);
    pen.circ(40, 64, 14, shade(c1, 0.1));
    eyes(pen, 34, 62, 3.4, f, 1.3);
    for (const [x, y] of [[33, 55], [39, 54], [45, 56]]) pen.circ(x, y, 1.6, OUT, 0);
    pen.line([[30, 74], [28, 80]], OUT, 2.4); pen.line([[36, 76], [37, 81]], OUT, 2.4);
  },

  scorpion(pen, sp) {
    const { c, f } = sp; const [c1, c2, c3] = c;
    pen.tube("M70,74 C86,74 92,60 86,46 C82,36 72,34 66,38", c1, 9);
    pen.poly([[64, 40], [58, 30], [68, 34]], c3, 1.6);
    for (let i = 0; i < 4; i++) { const x = 44 + i * 8; pen.line([[x, 76], [x - 4, 86], [x - 6, 92]], OUT, 2.4); }
    pen.ell(56, 76, 22, 10, c1);
    if (f.armor) for (let i = 0; i < 3; i++) pen.curve(`M${46 + i * 9},68 q3,8 0,16`, shade(c1, -0.35), 1.6);
    for (const [x, y, k] of [[26, 70, -1], [30, 82, 1]]) {
      pen.tube(`M42,76 C36,${y} 32,${y} ${x + 6},${y}`, c1, 5);
      pen.path(`M${x + 6},${y - 6} C${x - 4},${y - 8} ${x - 8},${y} ${x - 2},${y + 4} C${x + 2},${y + 2} ${x + 2},${y} ${x - 2},${y - 1} C${x + 2},${y - 2} ${x + 4},${y - 2} ${x + 6},${y + 4}Z`, shade(c1, -0.1));
    }
    pen.circ(40, 70, 9, c1);
    eyes(pen, 36, 68, 2.6, f, 1.3);
  },

  moth(pen, sp) {
    const { c, f } = sp; const [c1, c2, c3] = c;
    if (f.glow) pen.ell(50, 54, 48, 42, glowGrad(pen, 50, 54, c3), 0, 0);
    for (const k of [-1, 1]) {
      pen.ell(50 + k * 22, 42, 22, 16, c1, k * -0.5);
      pen.ell(50 + k * 22, 42, 12, 8, c3, k * -0.5, 0);
      pen.circ(50 + k * 26, 40, 3.5, "#fff", 0);
      pen.ell(50 + k * 18, 66, 15, 12, shade(c1, -0.05), k * 0.5);
      pen.ell(50 + k * 18, 66, 7, 5, shade(c3, 0.3), k * 0.5, 0);
    }
    pen.ell(50, 62, 8, 18, shade(c2, -0.05));
    for (let i = 0; i < 3; i++) pen.line([[44, 62 + i * 6], [56, 62 + i * 6]], shade(c2, -0.25), 1);
    pen.circ(50, 42, 10, c2);
    for (const k of [-1, 1]) { pen.curve(`M${50 + k * 3},34 C${50 + k * 8},22 ${50 + k * 14},20 ${50 + k * 18},22`, OUT, 2); for (let i = 0; i < 4; i++) pen.line([[50 + k * (7 + i * 3), 26 - i * 0.6], [50 + k * (8 + i * 3), 22 - i]], OUT, 1); }
    eyes(pen, 46, 43, 3, f, 1.4);
  },

  larva(pen, sp) {
    const { c, f } = sp; const [c1, c2, c3] = c;
    for (let i = 4; i >= 1; i--) { const x = 34 + i * 12, y = 80 - Math.sin(i * 1.2) * 5; pen.circ(x, y, 11 - i * 0.6, i % 2 ? c1 : shade(c1, -0.08)); if (f.spots) pen.circ(x, y - 5, 2.4, c3, 0); pen.line([[x - 3, y + 9], [x - 3, y + 13]], OUT, 2); }
    const hx = 30, hy = 66;
    if (f.antennae) { pen.curve(`M${hx - 4},${hy - 12} C${hx - 8},${hy - 22} ${hx - 12},${hy - 22} ${hx - 14},${hy - 20}`, OUT, 1.8); pen.curve(`M${hx + 4},${hy - 12} C${hx + 6},${hy - 22} ${hx + 10},${hy - 24} ${hx + 12},${hy - 22}`, OUT, 1.8); pen.circ(hx - 14, hy - 20, 2.2, c3, 1.2); pen.circ(hx + 12, hy - 22, 2.2, c3, 1.2); }
    pen.circ(hx, hy, 15, c1);
    pen.ell(hx - 2, hy + 6, 9, 6, c2, 0, 0);
    eyes(pen, hx - 6, hy - 2, 3.6, f, 1.25);
    mouth(pen, hx - 3, hy + 6, 3, f);
  },

  pupa(pen, sp) {
    const { c, f } = sp; const [c1, c2, c3] = c;
    pen.line([[50, 4], [50, 18]], "#7a5a3a", 3);
    pen.path("M50,16 C70,18 74,46 70,66 C66,84 56,92 50,92 C44,92 34,84 30,66 C26,46 30,18 50,16Z", c1);
    for (let i = 0; i < 4; i++) pen.curve(`M${33 + i},${32 + i * 14} Q50,${38 + i * 14} ${67 - i},${32 + i * 14}`, shade(c1, -0.2), 1.4);
    pen.ell(46, 52, 12, 9, c2, 0, 1.4);
    eyes(pen, 42, 52, 2.6, { sleepy: true }, 1.4);
    leaf(pen, 56, 22, 0.7, -0.3, c3);
  },

  blob(pen, sp) {
    const { c, f } = sp; const [c1, c2, c3] = c;
    if (f.spikes) for (let i = 0; i < 14; i++) { const a = (i / 14) * TAU; spike(pen, 50 + Math.cos(a) * 26, 58 + Math.sin(a) * 25, 1, a + Math.PI / 2, c3); }
    if (f.fins) { pen.path("M74,56 C84,48 90,46 94,46 C92,56 92,62 94,70 C88,68 82,64 74,62Z", shade(c1, -0.15)); }
    pen.circ(50, 58, 27, c1);
    pen.clipEll(50, 58, 27, 27, 0, () => pen.ell(44, 76, 26, 14, c2, 0, 0));
    if (f.spots) for (const [x, y] of [[58, 42], [66, 52], [46, 40], [62, 64]]) pen.circ(x, y, 2.6, c3, 0);
    if (f.fins) pen.path("M52,66 C56,74 62,76 66,74 C62,70 58,66 54,64Z", shade(c1, -0.15));
    eyes(pen, 34, 52, 4.6, f, 1.15);
    pen.ell(30, 64, 4, 3, "#e87a8a", 0, 1.4);
  },

  turtle(pen, sp) {
    const { c, f } = sp; const [c1, c2, c3] = c;
    const sh = f.shell;
    for (const x of [36, 68]) pen.ell(x, 86, 6, 7, shade(c2, -0.15));
    pen.ell(78, 78, 5, 3, c2);
    const hx = 24, hy = 66;
    pen.tube(`M42,74 C36,74 30,72 ${hx + 4},${hy + 2}`, c2, 9);
    ears(pen, hx, hy, 11, f.ears, c2, "#f4b0b8");
    pen.circ(hx, hy, 11, c2);
    eyes(pen, hx - 4, hy - 2, 2.9, f, 1.2);
    pen.curve(`M${hx - 10},${hy + 4} Q${hx - 5},${hy + 7} ${hx},${hy + 5}`, OUT, 1.4);
    pen.path("M28,78 C28,48 42,38 56,38 C72,38 86,50 86,78Z", c1);
    pen.ell(57, 79, 30, 5, shade(c1, -0.2));
    if (sh === "bands") for (let i = 0; i < 5; i++) pen.curve(`M${38 + i * 9},${44 + Math.abs(2 - i) * 2} Q${40 + i * 9},62 ${37 + i * 9},78`, shade(c1, -0.3), 1.8);
    else if (sh === "rocks") { for (const [x, y, s] of [[44, 54, 1.3], [58, 46, 1.5], [72, 56, 1.2], [56, 64, 1.1], [42, 68, 0.9], [74, 70, 0.9]]) rock(pen, x, y, s, shade(c1, (x % 3) * 0.06)); }
    else if (sh === "moss" || sh === "tree") {
      for (const [x, y] of [[40, 54], [54, 44], [68, 50], [78, 62]]) pen.circ(x, y, 7, c3, 1.4);
      for (const [x, y] of [[48, 62], [64, 64]]) { pen.line([[x, y], [x, y - 4]], "#f0e6c8", 2); pen.ell(x, y - 5, 3.6, 2.2, "#e86a5a", 0, 1); }
      if (sh === "tree") { pen.tube("M58,42 L58,20", "#7a5a3a", 4); pen.circ(52, 18, 9, "#3a9a3a"); pen.circ(64, 16, 9, "#4ab04a"); pen.circ(58, 8, 9, "#5ac05a"); }
    } else if (sh === "scales") for (let r = 0; r < 3; r++) for (let i = 0; i < 4 - r; i++) pen.path(`M${40 + i * 12 + r * 6},${70 - r * 10} q6,-10 12,0`, shade(c1, 0.2 - r * 0.1), 1.6);
    else pen.path("M40,60 L56,52 L72,60 L66,72 L46,72Z", shade(c1, -0.12), 1.6);
  },

  frog(pen, sp) {
    const { c, f } = sp; const [c1, c2, c3] = c;
    if (f.tail === "fin") pen.path("M70,74 C82,70 92,66 96,58 C96,70 90,80 72,82Z", shade(c3, 0.2));
    pen.ell(70, 84, 12, 7, shade(c1, -0.15));
    pen.ell(50, 72, 28, 20, c1);
    pen.clipEll(50, 72, 28, 20, 0, () => pen.ell(44, 84, 22, 12, c2, 0, 0));
    if (f.flower) flower(pen, 60, 52, 1.6, c3);
    pen.ell(30, 88, 9, 4, c1);
    if (f.gills) for (const [x, y, a] of [[22, 52, -2.4], [20, 60, -2.9], [72, 50, -0.7], [76, 58, -0.2]]) { const ctx = pen.ctx; ctx.save(); ctx.translate(x, y); ctx.rotate(a); pen.path("M0,0 C4,-4 10,-4 14,0 C10,2 4,2 0,0Z", c3); ctx.restore(); }
    pen.circ(36, 50, 9, c1); pen.circ(58, 48, 8, c1);
    eyes(pen, 35, 49, 4.4, f, 1, true);
    eyes(pen, 57.5, 47.5, 3.9, f, 1, true);
    pen.curve("M28,66 Q42,74 58,64", OUT, 2);
    if (f.leaf) leaf(pen, 46, 42, 0.9, -1.9, "#5cc25a");
    if (f.crown) crown(pen, 46, 42, 1.05, f.flower ? "#f8a0c8" : "#f2c14e");
    pen.circ(30, 62, 3, "rgba(255,110,130,0.55)", 0);
  },

  bunny(pen, sp) { BODIES.quad(pen, sp); },

  seal(pen, sp) {
    const { c, f } = sp; const [c1, c2, c3] = c;
    pen.path("M60,80 C72,82 82,78 92,84 C88,88 80,92 66,90Z", shade(c1, -0.15));
    pen.ell(54, 74, 30, 17, c1);
    pen.clipEll(54, 74, 30, 17, 0, () => pen.ell(46, 86, 26, 10, c2, 0, 0));
    if (f.back) backDeco(pen, [[48, 58, -0.3], [58, 57, 0], [68, 59, 0.3]], f.back, c, 1);
    pen.ell(42, 86, 9, 4, shade(c1, -0.1), -0.4);
    const hx = 30, hy = 56, hr = 16;
    pen.circ(hx, hy, hr, c1);
    pen.ell(hx - 7, hy + 6, 8, 5.5, c2);
    pen.circ(hx - 12, hy + 3, 1.8, OUT, 0);
    if (f.whiskers) for (const k of [-1, 1]) pen.line([[hx - 10, hy + 7], [hx - 20, hy + 6 + k * 3]], OUT, 1);
    if (f.tusks) { pen.poly([[hx - 9, hy + 10], [hx - 8, hy + 22], [hx - 6, hy + 10]], "#e8f8ff", 1.2); pen.poly([[hx - 4, hy + 10], [hx - 2, hy + 21], [hx, hy + 10]], "#e8f8ff", 1.2); }
    eyes(pen, hx - 6, hy - 4, 4, f, 1.35);
  },

  crab(pen, sp) {
    const { c, f } = sp; const [c1, c2, c3] = c;
    if (f.shrimp) {
      pen.path("M44,70 C56,56 76,58 90,66 C84,72 84,78 88,84 C76,80 60,82 44,80Z", c1);
      for (let i = 0; i < 4; i++) pen.curve(`M${54 + i * 8},${62 - (i > 1 ? 0 : 1)} q3,10 0,19`, c2, 2.2);
      pen.path("M86,66 C94,60 98,64 96,70 C98,76 94,82 88,80Z", c3);
      for (let i = 0; i < 4; i++) pen.line([[52 + i * 8, 80], [50 + i * 8, 90]], OUT, 2);
      pen.ell(38, 66, 13, 11, c1);
      pen.tube("M34,74 C28,80 22,80 18,76", c3, 5); pen.circ(16, 74, 6, c3);
      pen.tube("M40,76 C38,84 30,88 26,86", c3, 5); pen.circ(24, 86, 6, c3);
      pen.line([[34, 56], [30, 44]], OUT, 2); pen.line([[40, 56], [42, 44]], OUT, 2);
      pen.circ(30, 42, 4.5, "#f8e070"); pen.circ(30, 42, 2, OUT, 0); pen.circ(42, 42, 4.5, "#f8e070"); pen.circ(42, 42, 2, OUT, 0);
      return;
    }
    for (let i = 0; i < 3; i++) { pen.line([[40 + i * 8, 76], [34 + i * 6, 86], [32 + i * 6, 92]], OUT, 2.4); pen.line([[56 + i * 6, 76], [64 + i * 6, 86], [66 + i * 6, 92]], OUT, 2.4); }
    pen.ell(52, 70, 26, 16, c1);
    if (f.armor) pen.ell(52, 64, 18, 8, shade(c1, 0.3), 0, 1.4);
    pen.clipEll(52, 70, 26, 16, 0, () => pen.ell(52, 82, 22, 8, c2, 0, 0));
    const big = f.armor ? 1.35 : 1;
    pen.tube("M32,66 C24,62 20,56 20,50", c1, 6);
    pen.path(`M20,${50 - 2} C${20 - 14 * big},${50 - 6 * big} ${20 - 16 * big},${50 + 8 * big} 20,${50 + 8 * big} C${20 - 6 * big},${50 + 4 * big} ${20 - 6 * big},${50} 20,${50 - 2}Z`, f.armor ? c3 : shade(c1, -0.05));
    pen.tube("M72,66 C80,62 82,56 82,52", c1, 5);
    pen.path(`M82,49 C${82 + 9 * big},${48 - 4 * big} ${82 + 10 * big},${52 + 6 * big} 82,${53 + 4 * big}Z`, f.armor ? c3 : shade(c1, -0.05));
    pen.line([[44, 58], [42, 46]], OUT, 2); pen.line([[56, 58], [58, 46]], OUT, 2);
    pen.circ(42, 44, 5, "#fff"); pen.circ(41, 44, 2.6, OUT, 0); pen.circ(58, 44, 5, "#fff"); pen.circ(57, 44, 2.6, OUT, 0);
    if (f.fierce) { pen.line([[36, 38], [46, 41]], OUT, 2); pen.line([[54, 41], [64, 38]], OUT, 2); }
    mouth(pen, 50, 70, 4, f);
  },

  jelly(pen, sp) {
    const { c, f } = sp; const [c1, c2, c3] = c;
    const n = f.long ? 6 : 5, len = f.long ? 40 : 24;
    for (let i = 0; i < n; i++) { const x = 32 + i * (36 / (n - 1)); pen.tube(`M${x},62 C${x - 6},${62 + len * 0.35} ${x + 6},${62 + len * 0.65} ${x},${62 + len}`, shade(c3, 0.1), 3); }
    if (f.crown) pen.path("M42,28 C46,8 62,6 70,14 C62,16 58,22 58,30Z", c3);
    pen.path("M22,62 C22,36 36,24 50,24 C64,24 78,36 78,62 C70,66 30,66 22,62Z", c1);
    pen.path("M30,58 C30,42 40,32 50,32", null, 0);
    pen.ell(42, 36, 8, 4, "rgba(255,255,255,0.55)", -0.5, 0);
    eyes(pen, 42, 48, 3.8, f, 1.3);
    mouth(pen, 47, 56, 3, f);
  },

  octo(pen, sp) {
    const { c, f } = sp; const [c1, c2, c3] = c;
    for (let i = 0; i < 6; i++) { const x = 30 + i * 8; const dir = i < 3 ? -1 : 1; pen.tube(`M${x},70 C${x + dir * 2},84 ${x + dir * 12},86 ${x + dir * 10},92 C${x + dir * 8},96 ${x + dir * 2},92 ${x + dir * 4},88`, i % 2 ? c1 : shade(c1, -0.1), 6); }
    pen.ell(50, 48, 24, 26, c1);
    for (const [x, y] of [[60, 34], [66, 46], [40, 30]]) pen.circ(x, y, 3, shade(c1, 0.3), 0);
    pen.ell(46, 66, 18, 8, c2, 0, 0);
    eyes(pen, 40, 54, 4.4, f, 1.15);
    if (f.gem) { pen.circ(40, 54, 6.5, null, 1.6); pen.line([[46, 56], [50, 66]], "#f2c14e", 1.2); gem(pen, 50, 32, 4, f.gem); }
    pen.curve("M40,64 Q45,67 50,64", OUT, 1.6);
  },

  snail(pen, sp) {
    const { c, f } = sp; const [c1, c2, c3] = c;
    pen.path("M14,86 C14,74 24,70 34,72 L84,82 C86,88 80,90 70,90 L20,90 C16,90 14,88 14,86Z", c1);
    pen.line([[22, 72], [16, 56]], OUT, 2); pen.line([[30, 72], [30, 56]], OUT, 2);
    pen.circ(16, 54, 4.6, "#fff"); pen.circ(15, 54, 2.4, OUT, 0); pen.circ(30, 54, 4.6, "#fff"); pen.circ(29, 54, 2.4, OUT, 0);
    pen.curve("M18,82 Q22,85 26,82", OUT, 1.5);
    pen.circ(60, 62, 24, c3);
    pen.curve("M60,62 m-4,0 a4,4 0 1,1 8,0 a8,8 0 1,1 -16,0 a12,12 0 1,1 24,0 a16,16 0 1,1 -32,2", shade(c3, -0.35), 2.2);
    if (f.crystals) for (const [x, y, a] of [[44, 44, -0.6], [56, 38, -0.1], [70, 40, 0.4], [80, 52, 0.9]]) crystal(pen, x, y, 1, a, "#c8f0ff");
  },
};

function SPECIES_STAGE_WINGS(sp) { return sp.stage >= 1 && !sp.f.wings && sp.body === "dragon" && sp.tParent === "Dragon"; }

function shellDeco(pen, x, y, rx, ry, type, c) {
  if (type === "scales") pen.clipEll(x, y + 3, rx, ry, 0, () => { for (let r = 0; r < 3; r++) for (let i = -3; i <= 3; i++) pen.path(`M${x + i * 8 + (r % 2) * 4 - 4},${y - ry + 6 + r * 8} q4,-7 8,0`, shade(c[0], 0.12 - r * 0.08), 1.4); });
}

function glowGrad(pen, x, y, color) {
  const g = pen.ctx.createRadialGradient(x, y, 4, x, y, 46);
  const [r, gg, b] = hexToRgb(color || "#ffffff");
  g.addColorStop(0, `rgba(${r},${gg},${b},0.55)`);
  g.addColorStop(1, `rgba(${r},${gg},${b},0)`);
  return g;
}

// ---------- public API ----------
const cache = new Map();
const imageCache = new Map(); // id -> HTMLImageElement | false | Promise

export function specFor(spId, shiny = false) {
  const sp = SPECIES[spId];
  const spec = parseSpec(sp.a);
  spec.stage = sp.stage;
  spec.tParent = sp.t[0];
  spec.n = sp.n;
  if (shiny) spec.c = spec.c.map((col, i) => (i === 2 ? hueShift(col, 120) : hueShift(col, 150)));
  return spec;
}

export function drawSpec(ctx, spec, px) {
  const pen = new Pen(ctx);
  // The box is 124 units wide so the biggest forms (size 1.35) still fit;
  // size maps onto 0.68..1.2 so evolutions visibly grow.
  const s = px / 124;
  const k = 0.68 + (Math.min(1.35, Math.max(0.55, spec.size)) - 0.55) * 0.65;
  ctx.save();
  ctx.scale(s, s);
  ctx.translate(62, 120);
  ctx.scale(k, k);
  ctx.translate(-50, -96);
  pen.lw = 2.2 / Math.max(0.7, k);
  (BODIES[spec.body] || BODIES.quad)(pen, spec);
  ctx.restore();
}

// Renders (or fetches from cache) a canvas of the animon at `px` pixels square.
// `sized` (battle view) shrinks artwork of small species so evolutions visibly grow;
// icons and the Animondex show every animon at full size.
export function animonCanvas(spId, px, shiny = false, sized = false) {
  const key = `${spId}|${px}|${shiny ? 1 : 0}|${sized ? 1 : 0}`;
  if (cache.has(key)) return cache.get(key);
  const cv = document.createElement("canvas");
  cv.width = cv.height = px;
  const ctx = cv.getContext("2d");
  const img = imageCache.get(spId);
  if (img && img !== true && img.complete && img.naturalWidth) {
    // fit the user's artwork inside the square, feet on the bottom edge
    const k = sized ? 0.74 + (Math.min(1.35, Math.max(0.55, specFor(spId).size)) - 0.55) * 0.325 : 1;
    const r = Math.min(px / img.naturalWidth, px / img.naturalHeight) * k;
    const w = img.naturalWidth * r, h = img.naturalHeight * r;
    ctx.imageSmoothingQuality = "high";
    if (shiny) ctx.filter = "hue-rotate(150deg) saturate(1.2)";
    ctx.drawImage(img, (px - w) / 2, px - h, w, h);
    ctx.filter = "none";
  } else {
    drawSpec(ctx, specFor(spId, shiny), px);
    // soft global lighting: light from top-left, shade bottom-right
    ctx.globalCompositeOperation = "source-atop";
    const g = ctx.createLinearGradient(0, 0, px, px);
    g.addColorStop(0, "rgba(255,255,255,0.16)");
    g.addColorStop(0.5, "rgba(255,255,255,0)");
    g.addColorStop(1, "rgba(30,10,50,0.18)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, px, px);
    ctx.globalCompositeOperation = "source-over";
  }
  cache.set(key, cv);
  return cv;
}

// Try to load user artwork for every species once. Missing files are fine.
export function loadArtwork(ids, onEach) {
  for (const id of ids) {
    if (imageCache.has(id)) continue;
    imageCache.set(id, true);
    const img = new Image();
    img.onload = () => {
      imageCache.set(id, img);
      for (const k of [...cache.keys()]) if (k.startsWith(id + "|")) cache.delete(k);
      onEach?.(id);
    };
    img.onerror = () => imageCache.set(id, false);
    img.src = `art/animons/${id}.png`;
  }
}

export function hasArtwork(id) {
  const v = imageCache.get(id);
  return !!(v && v !== true);
}
