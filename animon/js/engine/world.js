// Overworld: map loading, movement, NPCs, encounters, rendering.
import { MAPS } from "../data/maps.js";
import { TS, tileCanvas, buildingCanvas, charCanvas, LOOKS, orbCanvas, signCanvas, isSolidTile, isGrass } from "./tiles.js";
import { input, pushHandler, topHandler } from "./input.js";
import { game, checkCond } from "../game/state.js";
import { isNight } from "../game/monster.js";
import { animonCanvas } from "./sprites.js";
import { sfx } from "./audio.js";

const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
const OPP = { up: "down", down: "up", left: "right", right: "left" };
export { DIRS, OPP };

export class World {
  constructor(canvas, hooks) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.hooks = hooks; // { interact(obj), door(b), exitTo(exit), step(), trainerSpotted(npc), openMenu() }
    this.buf = document.createElement("canvas");
    this.bctx = this.buf.getContext("2d");
    this.map = null;
    this.player = { x: 0, y: 0, dir: "down", moving: false, t: 0, fx: 0, fy: 0, hop: false, frame: 0 };
    this.busy = 0;
    this.time = 0;
    this.turnHold = 0;
    this.handler = {
      world: true,
      a: () => this.interact(),
      menu: () => { if (!this.busy && !this.player.moving) this.hooks.openMenu(); },
    };
    pushHandler(this.handler);
    this.resize();
    window.addEventListener("resize", () => this.resize());
  }

  resize() {
    const r = this.canvas.getBoundingClientRect();
    const dpr = Math.min(3, window.devicePixelRatio || 1);
    this.canvas.width = Math.max(64, Math.round(r.width * dpr));
    this.canvas.height = Math.max(64, Math.round(r.height * dpr));
    // ~11 tiles across on a phone; more on wide screens
    const cols = Math.max(9, Math.min(17, Math.round(r.width / 38) | 1));
    this.scale = this.canvas.width / (cols * TS);
    this.viewW = cols;
    this.visRows = this.canvas.height / (TS * this.scale);
    this.viewH = Math.ceil(this.visRows) + 1;
    this.buf.width = (this.viewW + 2) * TS;
    this.buf.height = (this.viewH + 2) * TS;
  }

  // ---------- map ----------
  loadMap(id, x, y, dir) {
    const def = MAPS[id];
    const w = Math.max(...def.rows.map((r) => r.length));
    const rows = def.rows.map((r) => r.padEnd(w, def.theme === "cave" ? "X" : "#"));
    const m = { def, id, w, h: rows.length, rows, theme: def.theme, interior: !!def.interior };
    m.buildings = (def.buildings || []).map((b) => ({ ...b, doorX: b.x + (b.door ?? Math.floor(b.w / 2)), doorY: b.y + b.h - 1 }));
    this.map = m;
    this.refreshObjects();
    const p = this.player;
    p.x = x; p.y = y; p.dir = dir || p.dir; p.moving = false; p.t = 0;
    this.camX = p.x; this.camY = p.y;
  }

  refreshObjects() {
    const m = this.map, def = m.def, st = game.state, night = isNight();
    const ctx = { night };
    m.npcs = (def.npcs || [])
      .filter((n) => !(n.hideIf && checkCond(n.hideIf, ctx)) && checkCond(n.showIf, ctx))
      .map((n) => {
        const old = (this._npcState || {})[n.id];
        return { ...n, x: old?.x ?? n.x, y: old?.y ?? n.y, ox: n.x, oy: n.y, dir: old?.dir ?? n.dir, moving: false, t: 0, wanderT: 1 + Math.random() * 3 };
      });
    m.items = (def.items || []).filter((it) => !st.picked[it.id]);
    m.signs = def.signs || [];
    m.statics = (def.statics || []).filter((s) => !st.flags["static_" + s.id] && checkCond(s.showIf, ctx));
  }

  saveNpcPositions() {
    this._npcState = {};
    for (const n of this.map.npcs) this._npcState[n.id] = { x: n.x, y: n.y, dir: n.dir };
  }

  tile(x, y) {
    const m = this.map;
    if (x < 0 || y < 0 || x >= m.w || y >= m.h) return undefined;
    return m.rows[y][x];
  }

  objectAt(x, y) {
    const m = this.map;
    for (const n of m.npcs) if (n.x === x && n.y === y) return { type: "npc", obj: n };
    for (const n of m.npcs) if (n.moving && n.tx === x && n.ty === y) return { type: "npc", obj: n };
    for (const it of m.items) if (it.x === x && it.y === y) return { type: "item", obj: it };
    for (const s of m.signs) if (s.x === x && s.y === y) return { type: "sign", obj: s };
    for (const s of m.statics) if (s.x === x && s.y === y) return { type: "static", obj: s };
    for (const b of m.buildings) if (x >= b.x && x < b.x + b.w && y >= b.y && y < b.y + b.h) return { type: "building", obj: b };
    return null;
  }

  blocked(x, y, forNpc = false) {
    const ch = this.tile(x, y);
    if (ch === undefined || isSolidTile(ch)) return true;
    if (ch === "v") return true; // ledges handled separately for the player
    if (this.objectAt(x, y)) return true;
    if (forNpc && this.player.x === x && this.player.y === y) return true;
    if (forNpc && this.player.moving && this.player.tx === x && this.player.ty === y) return true;
    return false;
  }

  exitAt(x, y, dir) {
    const m = this.map;
    for (const e of m.def.exits || []) {
      const inRange = (v) => v >= e.at && v < e.at + e.len;
      if (e.side === "n" && dir === "up" && y === 0 && inRange(x)) return e;
      if (e.side === "s" && dir === "down" && y === m.h - 1 && inRange(x)) return e;
      if (e.side === "w" && dir === "left" && x === 0 && inRange(y)) return e;
      if (e.side === "e" && dir === "right" && x === m.w - 1 && inRange(y)) return e;
    }
    return null;
  }

  // ---------- update ----------
  canControl() {
    return !this.busy && topHandler() === this.handler;
  }

  update(dt) {
    this.time += dt;
    const p = this.player;
    // NPC movement
    for (const n of this.map.npcs) this.updateNpc(n, dt);
    if (p.moving) {
      const speed = p.hop ? 4 : input.run ? 8.5 : 4.6; // tiles per second
      p.t += dt * speed / (p.hop ? 2 : 1);
      if (p.t >= 1) {
        p.x = p.tx; p.y = p.ty; p.moving = false; p.t = 0; p.hop = false;
        p.frame++;
        this.afterStep();
      }
    }
    const tapped = input.tap;
    input.tap = null;
    if (!p.moving && this.canControl() && (input.dir || tapped)) {
      const d = input.dir || tapped;
      if (d !== p.dir) {
        p.dir = d;
        this.turnHold = 0.07;
      } else if (this.turnHold > 0 && input.dir) {
        this.turnHold -= dt;
      } else this.tryMove(d);
    } else if (!input.dir) this.turnHold = 0;
    // camera
    const px = p.moving ? p.x + (p.tx - p.x) * p.t : p.x;
    const py = p.moving ? p.y + (p.ty - p.y) * p.t : p.y;
    this.camX = px; this.camY = py;
  }

  tryMove(d) {
    const p = this.player;
    const [dx, dy] = DIRS[d];
    const nx = p.x + dx, ny = p.y + dy;
    const ex = this.exitAt(p.x, p.y, d);
    if (ex) { this.hooks.exitTo(ex); return; }
    const ch = this.tile(nx, ny);
    if (ch === "v" && d === "down" && !this.blocked(nx, ny + 1) && !this.objectAt(nx, ny)) {
      p.tx = nx; p.ty = ny + 1; p.moving = true; p.hop = true; p.t = 0;
      sfx("ledge");
      return;
    }
    const obj = this.objectAt(nx, ny);
    if (obj && obj.type === "building" && d === "up" && obj.obj.doorX === nx && obj.obj.doorY === ny) {
      this.hooks.door(obj.obj);
      return;
    }
    if (this.blocked(nx, ny)) {
      if (!this._bumpT || this.time - this._bumpT > 0.35) { sfx("bump"); this._bumpT = this.time; }
      return;
    }
    p.tx = nx; p.ty = ny; p.moving = true; p.t = 0;
  }

  afterStep() {
    this.hooks.step();
  }

  updateNpc(n, dt) {
    if (n.moving) {
      n.t += dt * 4;
      if (n.t >= 1) { n.x = n.tx; n.y = n.ty; n.moving = false; n.t = 0; n.frame = (n.frame || 0) + 1; n.onArrive?.(); }
      return;
    }
    if (!n.wander || this.busy) return;
    n.wanderT -= dt;
    if (n.wanderT > 0) return;
    n.wanderT = 1.5 + Math.random() * 3;
    const dirs = Object.keys(DIRS);
    const d = dirs[Math.floor(Math.random() * 4)];
    const [dx, dy] = DIRS[d];
    n.dir = d;
    const nx = n.x + dx, ny = n.y + dy;
    if (Math.abs(nx - n.ox) > 2 || Math.abs(ny - n.oy) > 2) return;
    if (this.blocked(nx, ny, true) || isGrass(this.tile(nx, ny))) return;
    n.tx = nx; n.ty = ny; n.moving = true; n.t = 0;
  }

  // Walk an NPC toward a target tile, step by step. Resolves when adjacent/arrived.
  walkNpc(n, tx, ty) {
    return new Promise((resolve) => {
      const stepOnce = () => {
        const dx = Math.sign(tx - n.x), dy = Math.sign(ty - n.y);
        if (Math.abs(tx - n.x) + Math.abs(ty - n.y) <= 1) { resolve(); return; }
        const d = dx ? (dx > 0 ? "right" : "left") : (dy > 0 ? "down" : "up");
        n.dir = d;
        const [mx, my] = DIRS[d];
        if (this.blocked(n.x + mx, n.y + my, true)) { resolve(); return; }
        n.tx = n.x + mx; n.ty = n.y + my; n.moving = true; n.t = 0;
        n.onArrive = () => { n.onArrive = null; stepOnce(); };
      };
      stepOnce();
    });
  }

  // Trainers (and scripted NPCs with sight) that can see the player.
  spotter() {
    const p = this.player;
    for (const n of this.map.npcs) {
      const sight = n.trainer ? n.trainer.sight ?? 3 : n.sight || 0;
      if (!sight || n.moving) continue;
      if (n.trainer && game.state.flags["t_" + n.id]) continue;
      if (!n.trainer && !n.script) continue;
      const [dx, dy] = DIRS[n.dir];
      for (let i = 1; i <= sight; i++) {
        const x = n.x + dx * i, y = n.y + dy * i;
        if (x === p.x && y === p.y) return n;
        const ch = this.tile(x, y);
        if (ch === undefined || isSolidTile(ch) || this.objectAt(x, y)) break;
      }
    }
    return null;
  }

  interact() {
    if (!this.canControl() || this.player.moving) return;
    const p = this.player;
    const [dx, dy] = DIRS[p.dir];
    const fx = p.x + dx, fy = p.y + dy;
    const obj = this.objectAt(fx, fy);
    if (obj) {
      if (obj.type === "building") {
        if (obj.obj.doorX === fx && obj.obj.doorY === fy) this.hooks.door(obj.obj);
        return;
      }
      this.hooks.interact(obj);
      return;
    }
    if (this.tile(fx, fy) === "~") this.hooks.interact({ type: "water" });
  }

  // ---------- render ----------
  render() {
    const m = this.map;
    if (!m) return;
    const g = this.bctx, p = this.player;
    const vw = this.viewW, vh = this.viewH;
    // camera in tile units (top-left)
    const vr = this.visRows;
    let cx = this.camX - (vw - 1) / 2, cy = this.camY - (vr - 1) / 2;
    if (m.w <= vw) cx = (m.w - vw) / 2; else cx = Math.max(0, Math.min(m.w - vw, cx));
    if (m.h <= vr) cy = (m.h - vr) / 2; else cy = Math.max(0, Math.min(m.h - vr, cy));
    const ox = Math.floor(cx), oy = Math.floor(cy);
    const fx = Math.round((cx - ox) * TS), fy = Math.round((cy - oy) * TS);
    const frame = Math.floor(this.time * 2);
    g.fillStyle = m.interior ? "#111" : "#000";
    g.fillRect(0, 0, this.buf.width, this.buf.height);
    const accent = m.def.accent;
    const toS = (tx, ty) => [(tx - ox) * TS - fx, (ty - oy) * TS - fy];
    for (let ty = oy - 1; ty <= oy + vh + 1; ty++) {
      for (let tx = ox - 1; tx <= ox + vw + 1; tx++) {
        const ch = this.tile(tx, ty);
        if (ch === undefined) continue;
        const [sx, sy] = toS(tx, ty);
        g.drawImage(tileCanvas(ch, m.theme, tx, ty, frame, accent), sx, sy);
      }
    }
    for (const b of m.buildings) {
      const [sx, sy] = toS(b.x, b.y);
      g.drawImage(buildingCanvas(b), sx, sy);
    }
    for (const s of m.signs) { const [sx, sy] = toS(s.x, s.y); g.drawImage(signCanvas(), sx, sy); }
    for (const it of m.items) { const [sx, sy] = toS(it.x, it.y); g.drawImage(orbCanvas(), sx, sy); }
    // sprites sorted by y
    const sprites = [];
    for (const s of m.statics) sprites.push({ y: s.y, draw: () => { const [sx, sy] = toS(s.x, s.y); const c = animonCanvas(s.sp, 64); const bob = Math.sin(this.time * 3) * 1.5; g.drawImage(c, sx - 8, sy - 14 + bob, 32, 32); } });
    for (const n of m.npcs) {
      const nx = n.moving ? n.x + (n.tx - n.x) * n.t : n.x, ny = n.moving ? n.y + (n.ty - n.y) * n.t : n.y;
      sprites.push({ y: ny, draw: () => {
        const [sx, sy] = toS(nx, ny);
        const fr = n.moving ? ((n.frame || 0) % 2) + (n.t > 0.5 ? 1 : 0) : 0;
        g.drawImage(charCanvas(LOOKS[n.look] || LOOKS.youngster, n.dir, fr % 2), Math.round(sx), Math.round(sy) - 5);
        if (n.alert) { g.fillStyle = "#fff"; g.fillRect(Math.round(sx) + 5, Math.round(sy) - 16, 6, 10); g.fillStyle = "#e0505a"; g.fillRect(Math.round(sx) + 7, Math.round(sy) - 15, 2, 5); g.fillRect(Math.round(sx) + 7, Math.round(sy) - 9, 2, 2); }
      } });
    }
    const ppx = p.moving ? p.x + (p.tx - p.x) * p.t : p.x, ppy = p.moving ? p.y + (p.ty - p.y) * p.t : p.y;
    const hopOff = p.hop ? -Math.sin(p.t * Math.PI) * 8 : 0;
    sprites.push({ y: ppy, draw: () => {
      const [sx, sy] = toS(ppx, ppy);
      const fr = p.moving ? (p.frame % 2 === 0 ? (p.t > 0.25 && p.t < 0.75 ? 1 : 0) : (p.t > 0.25 && p.t < 0.75 ? 1 : 0)) : 0;
      g.drawImage(charCanvas(LOOKS.player, p.dir, fr), Math.round(sx), Math.round(sy) - 5 + hopOff);
      // tall grass overlay
      const under = this.tile(Math.round(ppx), Math.round(ppy));
      if (isGrass(under) && !p.moving) { g.drawImage(tileCanvas(",", m.theme, Math.round(ppx), Math.round(ppy), frame, accent), 0, 9, TS, 7, Math.round(sx), Math.round(sy) + 9, TS, 7); }
    } });
    sprites.sort((a, b) => a.y - b.y).forEach((s) => s.draw());
    // night tint outdoors
    if (!m.interior && m.theme !== "cave" && isNight()) {
      g.fillStyle = "rgba(20,30,90,0.32)";
      g.fillRect(0, 0, this.buf.width, this.buf.height);
    }
    if (m.theme === "cave") {
      const grd = g.createRadialGradient(...toS(ppx + 0.5, ppy + 0.5), 30, ...toS(ppx + 0.5, ppy + 0.5), 140);
      grd.addColorStop(0, "rgba(0,0,0,0)"); grd.addColorStop(1, "rgba(0,0,0,0.45)");
      g.fillStyle = grd; g.fillRect(0, 0, this.buf.width, this.buf.height);
    }
    // blit
    const c = this.ctx;
    c.imageSmoothingEnabled = false;
    c.fillStyle = "#000";
    c.fillRect(0, 0, this.canvas.width, this.canvas.height);
    c.drawImage(this.buf, 0, 0, this.buf.width, this.buf.height, 0, 0, this.buf.width * this.scale, this.buf.height * this.scale);
  }
}
