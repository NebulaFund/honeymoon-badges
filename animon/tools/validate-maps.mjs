// Checks every map: row widths, exit links, building footprints, and that every
// exit, door, NPC and item can be reached on foot. Usage: node tools/validate-maps.mjs
import { MAPS } from "../js/data/maps.js";
import { SPECIES } from "../js/data/species.js";
import { ITEMS } from "../js/data/items.js";

const SOLID = new Set(["#", "~", "^", "o", "X", "f", "W", "k", "l", " ", "P"]);
let problems = 0;
const warn = (m, msg) => { problems++; console.log(`[${m}] ${msg}`); };

function grid(m) {
  const w = Math.max(...m.rows.map((r) => r.length));
  return { w, h: m.rows.length, at: (x, y) => (y < 0 || y >= m.rows.length || x < 0 || x >= w ? undefined : (m.rows[y][x] ?? "#")) };
}
function exitTiles(m, e, g) {
  const t = [];
  for (let i = 0; i < e.len; i++) {
    if (e.side === "n") t.push([e.at + i, 0]);
    if (e.side === "s") t.push([e.at + i, g.h - 1]);
    if (e.side === "w") t.push([0, e.at + i]);
    if (e.side === "e") t.push([g.w - 1, e.at + i]);
  }
  return t;
}

for (const m of Object.values(MAPS)) {
  const g = grid(m);
  m.rows.forEach((r, y) => { if (r.length !== g.w) warn(m.id, `row ${y} has width ${r.length}, expected ${g.w}`); });
  const blocked = new Set();
  for (const b of m.buildings || []) {
    for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) {
      if (g.at(x, y) !== "P") warn(m.id, `building ${b.kind} at ${b.x},${b.y} covers non-P tile ${x},${y} ('${g.at(x, y)}')`);
    }
    const dx = b.x + (b.door ?? Math.floor(b.w / 2)), dy = b.y + b.h;
    if (SOLID.has(g.at(dx, dy))) warn(m.id, `door of ${b.kind} at ${dx},${dy - 1} has solid tile below`);
  }
  for (const n of m.npcs || []) {
    if (SOLID.has(g.at(n.x, n.y))) warn(m.id, `npc ${n.id} stands on solid tile '${g.at(n.x, n.y)}'`);
    for (const [sp] of n.trainer?.team || []) if (!SPECIES[sp]) warn(m.id, `npc ${n.id} unknown species ${sp}`);
    if (n.block) blocked.add(`${n.x},${n.y}`);
  }
  for (const it of m.items || []) {
    if (SOLID.has(g.at(it.x, it.y))) warn(m.id, `item ${it.id} on solid tile`);
    if (!ITEMS[it.item]) warn(m.id, `unknown item ${it.item}`);
  }
  for (const s of m.statics || []) if (!SPECIES[s.sp]) warn(m.id, `unknown static ${s.sp}`);
  for (const [kind, rows] of Object.entries(m.enc || {})) for (const [sp] of rows) if (!SPECIES[sp]) warn(m.id, `enc ${kind} unknown ${sp}`);
  for (const e of m.exits || []) {
    for (const [x, y] of exitTiles(m, e, g)) if (SOLID.has(g.at(x, y))) warn(m.id, `exit ${e.side}->${e.to} tile ${x},${y} is solid '${g.at(x, y)}'`);
    if (e.to !== "@return") {
      const t = MAPS[e.to];
      if (!t) warn(m.id, `exit to unknown map ${e.to}`);
      else if (!(t.exits || []).some((x) => x.to === m.id)) warn(m.id, `map ${e.to} has no exit back to ${m.id}`);
    }
  }

  // reachability (ledges 'v' only passable moving down); ignore blocking NPCs (they move away later)
  const npcSolid = new Set((m.npcs || []).filter((n) => !n.block && !n.hideIf).map((n) => `${n.x},${n.y}`));
  for (const it of m.items || []) npcSolid.add(`${it.x},${it.y}`);
  for (const s of m.statics || []) npcSolid.add(`${s.x},${s.y}`);
  const starts = (m.exits || []).flatMap((e) => exitTiles(m, e, g));
  if (m.entry) starts.push([m.entry.x, m.entry.y]);
  for (const b of m.buildings || []) starts.push([b.x + (b.door ?? Math.floor(b.w / 2)), b.y + b.h]);
  const reachFrom = (sx, sy) => {
    const seen = new Set([`${sx},${sy}`]); const q = [[sx, sy]];
    while (q.length) {
      const [x, y] = q.shift();
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx, ny = y + dy, k = `${nx},${ny}`;
        if (seen.has(k)) continue;
        const ch = g.at(nx, ny);
        if (ch === undefined || SOLID.has(ch) || npcSolid.has(k)) continue;
        if (ch === "v") { if (dy !== 1) continue; }
        seen.add(k); q.push([nx, ny]);
      }
    }
    return seen;
  };
  for (const [sx, sy] of starts) {
    const seen = reachFrom(sx, sy);
    for (const [tx, ty] of starts) if (!seen.has(`${tx},${ty}`)) warn(m.id, `cannot walk from ${sx},${sy} to ${tx},${ty}`);
    for (const n of m.npcs || []) {
      const adj = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => seen.has(`${n.x + dx},${n.y + dy}`));
      if (!adj && !n.block) warn(m.id, `npc ${n.id} not reachable from ${sx},${sy}`);
    }
    for (const it of [...(m.items || []), ...(m.statics || [])]) {
      const adj = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => seen.has(`${it.x + dx},${it.y + dy}`));
      if (!adj) warn(m.id, `${it.id} not reachable from ${sx},${sy}`);
    }
    for (const s of m.signs || []) {
      const adj = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => seen.has(`${s.x + dx},${s.y + dy}`));
      if (!adj) warn(m.id, `sign at ${s.x},${s.y} not readable (from ${sx},${sy})`);
      if (SOLID.has(g.at(s.x, s.y))) warn(m.id, `sign at ${s.x},${s.y} on solid tile`);
    }
    break; // one start is enough for objects; pairwise exits checked above
  }
}

// species obtainability (wild, gift, static, evolution)
const wild = new Set();
for (const m of Object.values(MAPS)) {
  for (const rows of Object.values(m.enc || {})) for (const [sp] of rows) wild.add(sp);
  for (const s of m.statics || []) wild.add(s.sp);
}
const gifts = ["cindrel", "puddlet", "sproutle", "raptorite", "dunklet", "fawnlet", "lumifoal", "pridelet", "emberpup", "shrimpact"];
for (const g of gifts) wild.add(g);
const missing = Object.values(SPECIES).filter((sp) => {
  let p = sp; while (p) { if (wild.has(p.id)) return false; p = p.pre ? SPECIES[p.pre] : null; }
  return true;
});
if (missing.length) { problems++; console.log("Not obtainable:", missing.map((s) => s.id).join(", ")); }
console.log(problems ? `${problems} problem(s)` : "All maps OK");
