// Game state, saving and loading (localStorage, fully offline).
import { SPECIES } from "../data/species.js";
import { ITEMS } from "../data/items.js";
import { calcStats, setUidFloor } from "./monster.js";

const KEY = "animon-save-v1";
export const VERSION = 1;

export function newState(name) {
  return {
    version: VERSION,
    name: name || "Ash",
    rival: "Rook",
    starter: null,
    money: 3000,
    badges: [],
    flags: {},
    party: [],
    box: [],
    bag: { snareorb: 5, salve: 3 },
    dex: { seen: {}, caught: {} },
    map: "mossbrook", x: 4, y: 6, dir: "down",
    lastHeal: { map: "mossbrook", x: 14, y: 6 },
    doorReturn: null,
    repel: 0,
    steps: 0,
    playTime: 0,
    picked: {},
    options: { textSpeed: 2, music: true, sfx: true, battleAnim: true },
    created: Date.now(),
  };
}

export const game = { state: null };

export function S() { return game.state; }

export function save() {
  const st = game.state;
  if (!st) return false;
  try {
    localStorage.setItem(KEY, JSON.stringify(st));
    return true;
  } catch (e) {
    console.error("save failed", e);
    return false;
  }
}

export function hasSave() {
  try { return !!localStorage.getItem(KEY); } catch { return false; }
}

export function load(raw) {
  const txt = raw ?? localStorage.getItem(KEY);
  if (!txt) return null;
  const st = JSON.parse(txt);
  // migrate / sanitize
  const fresh = newState(st.name);
  for (const k of Object.keys(fresh)) if (st[k] === undefined) st[k] = fresh[k];
  st.options = { ...fresh.options, ...st.options };
  st.party = st.party.filter((m) => SPECIES[m.sp]);
  st.box = st.box.filter((m) => SPECIES[m.sp]);
  const seen = new Set();
  for (const m of [...st.party, ...st.box]) {
    setUidFloor(m.uid || 0);
    if (seen.has(m.uid)) m.uid = null;
    seen.add(m.uid);
  }
  for (const m of [...st.party, ...st.box]) {
    if (!m.uid) { m.uid = Date.now() % 1e9 + Math.floor(Math.random() * 1e6); setUidFloor(m.uid); }
    m.stats = calcStats(m);
    if (m.hp > m.stats[0]) m.hp = m.stats[0];
  }
  for (const k of Object.keys(st.bag)) if (!ITEMS[k] || st.bag[k] <= 0) delete st.bag[k];
  game.state = st;
  return st;
}

export function exportSave() {
  return btoa(unescape(encodeURIComponent(JSON.stringify(game.state))));
}
export function importSave(code) {
  const txt = decodeURIComponent(escape(atob(code.trim())));
  const st = load(txt);
  if (st) save();
  return st;
}

// ---- helpers ----
export function addItem(id, n = 1) {
  const bag = game.state.bag;
  bag[id] = (bag[id] || 0) + n;
}
export function takeItem(id, n = 1) {
  const bag = game.state.bag;
  if (!bag[id] || bag[id] < n) return false;
  bag[id] -= n;
  if (bag[id] <= 0) delete bag[id];
  return true;
}
export function itemCount(id) { return game.state.bag[id] || 0; }

export function markSeen(spId) { game.state.dex.seen[spId] = true; }
export function markCaught(spId) { game.state.dex.seen[spId] = true; game.state.dex.caught[spId] = true; }
export function dexCounts() {
  const d = game.state.dex;
  return { seen: Object.keys(d.seen).length, caught: Object.keys(d.caught).length };
}

// Condition strings used by maps: "badges>=3", "champion", "!champion", "night", "legends5", "t_<npcid>", any flag name.
export function checkCond(cond, ctx = {}) {
  if (!cond) return true;
  if (cond.startsWith("!")) return !checkCond(cond.slice(1), ctx);
  const st = game.state;
  const m = cond.match(/^badges>=(\d+)$/);
  if (m) return st.badges.length >= +m[1];
  if (cond === "night") return !!ctx.night;
  if (cond === "legends5") return ["solmane", "noctalune", "tempestrix", "abyssalon", "verdastag"].every((s) => st.dex.caught[s]);
  return !!st.flags[cond];
}

export function addToParty(mon) {
  const st = game.state;
  markCaught(mon.sp);
  if (st.party.length < 6) { st.party.push(mon); return "party"; }
  st.box.push(mon);
  return "box";
}

export function healParty() {
  for (const m of game.state.party) {
    m.stats = calcStats(m);
    m.hp = m.stats[0];
    m.status = null; m.sleep = 0;
    for (const mv of m.moves) mv.pp = mv.max;
  }
}
