// Animon instances: stats, experience, moves, evolution.
import { SPECIES } from "../data/species.js";
import { MOVES } from "../data/moves.js";
import { ITEMS, UNIVERSAL_MOVES } from "../data/items.js";

// Balance knobs. Animons are bulkier than in classic monster games so fights
// last longer: HP is roughly doubled and both defenses get a bump.
// The HP multiplier grows with level because stronger moves unlock as animons level up;
// this keeps a typical 1v1 at roughly 6-10 turns from the first route to the League.
// From Lv 45 the strongest moves unlock, so HP gets an extra late-game boost (LATE_*).
export const BALANCE = { HP_BASE: 1.3, HP_PER_LVL: 0.055, HP_CAP: 5, LATE_START: 45, LATE_PER_LVL: 0.33, LATE_MAX: 2, DEF_MULT: 1.12, XP_MULT: 1.4, SHINY_ODDS: 512 };
export const hpMult = (L) => Math.min(BALANCE.HP_CAP, BALANCE.HP_BASE + BALANCE.HP_PER_LVL * L)
  + Math.min(BALANCE.LATE_MAX, Math.max(0, L - BALANCE.LATE_START) * BALANCE.LATE_PER_LVL);

export const STAT_KEYS = ["hp", "atk", "def", "spa", "spd", "spe"];
export const STAT_LABELS = ["HP", "Attack", "Defense", "Sp. Atk", "Sp. Def", "Speed"];

let uidCounter = Date.now() % 1e9;
const rnd = (n) => Math.floor(Math.random() * n);
// Keeps new ids above every id in a loaded save.
export function setUidFloor(n) { if (n >= uidCounter) uidCounter = n + 1; }

export function calcStats(mon) {
  const sp = SPECIES[mon.sp];
  const L = mon.lvl;
  return sp.s.map((b, i) => {
    const iv = mon.ivs[i];
    if (i === 0) return Math.floor(((2 * b + iv) * L / 100 + L + 10) * hpMult(L));
    let v = Math.floor((2 * b + iv) * L / 100 + 5);
    if (i === 2 || i === 4) v = Math.floor(v * BALANCE.DEF_MULT);
    return v;
  });
}

export function xpForLevel(lvl, growth) {
  if (lvl <= 1) return 0;
  return Math.floor(growth * lvl ** 3);
}

export function movesAtLevel(spId, lvl) {
  const ls = SPECIES[spId].learnset.filter(([l]) => l <= lvl).map(([, m]) => m);
  const uniq = [...new Set(ls)];
  return uniq.slice(-4);
}

export function makeMove(id) {
  return { id, pp: MOVES[id].pp, max: MOVES[id].pp };
}

export function createMon(spId, lvl, opts = {}) {
  const sp = SPECIES[spId];
  if (!sp) throw new Error("Unknown species " + spId);
  const mon = {
    uid: ++uidCounter,
    sp: spId,
    nick: null,
    lvl,
    xp: xpForLevel(lvl, sp.growth),
    ivs: opts.ivs || STAT_KEYS.map(() => (opts.perfect ? 31 : rnd(32))),
    ability: opts.ability || sp.ab[rnd(sp.ab.length)],
    moves: (opts.moves || movesAtLevel(spId, lvl)).map(makeMove),
    status: null,
    sleep: 0,
    bond: opts.bond ?? 70,
    held: opts.held || null,
    shiny: opts.shiny ?? rnd(BALANCE.SHINY_ODDS) === 0,
    orb: opts.orb || null,
    met: opts.met || null,
  };
  mon.stats = calcStats(mon);
  mon.hp = mon.stats[0];
  return mon;
}

export function displayName(mon) {
  return mon.nick || SPECIES[mon.sp].name;
}

export function refreshStats(mon) {
  const oldMax = mon.stats ? mon.stats[0] : 0;
  mon.stats = calcStats(mon);
  if (mon.hp > 0) mon.hp = Math.min(mon.stats[0], mon.hp + (mon.stats[0] - oldMax));
}

export function healMon(mon) {
  mon.stats = calcStats(mon);
  mon.hp = mon.stats[0];
  mon.status = null;
  mon.sleep = 0;
  for (const m of mon.moves) m.pp = m.max;
}

// Experience from defeating `foe`. Scales down when you outlevel the foe.
export function xpReward(foe, winnerLvl, trainer) {
  const b = SPECIES[foe.sp].xp;
  const L = foe.lvl;
  const scale = ((2 * L + 10) / (L + winnerLvl + 10)) ** 2.5;
  return Math.max(1, Math.floor((b * L / 5) * scale * (trainer ? 1.5 : 1) * BALANCE.XP_MULT) + 1);
}

// Adds XP and returns the levels gained (each level-up may have moves to learn).
export function addXp(mon, amount) {
  const sp = SPECIES[mon.sp];
  if (mon.held === "expcharm") amount = Math.floor(amount * 1.5);
  const events = [];
  if (mon.lvl >= 100) return events;
  mon.xp += amount;
  while (mon.lvl < 100 && mon.xp >= xpForLevel(mon.lvl + 1, sp.growth)) {
    const before = mon.stats.slice();
    mon.lvl++;
    refreshStats(mon);
    addBond(mon, 2);
    const learn = SPECIES[mon.sp].learnset.filter(([l]) => l === mon.lvl).map(([, m]) => m)
      .filter((m) => !mon.moves.some((x) => x.id === m));
    events.push({ lvl: mon.lvl, before, after: mon.stats.slice(), learn });
  }
  if (mon.lvl >= 100) mon.xp = xpForLevel(100, sp.growth);
  return events;
}

export function addBond(mon, n) {
  if (mon.held === "bondbell" && n > 0) n *= 2;
  mon.bond = Math.max(0, Math.min(255, (mon.bond || 70) + n));
}

export function xpProgress(mon) {
  const g = SPECIES[mon.sp].growth;
  const a = xpForLevel(mon.lvl, g), b = xpForLevel(mon.lvl + 1, g);
  if (mon.lvl >= 100) return 1;
  return Math.max(0, Math.min(1, (mon.xp - a) / (b - a)));
}

export function isNight(date = new Date()) {
  const h = date.getHours();
  return h < 6 || h >= 19;
}

// Level/bond/time evolution check after a level-up.
export function levelEvolution(mon) {
  const evo = SPECIES[mon.sp].evo;
  if (!evo || evo.item) return null;
  if (evo.bond) return mon.bond >= 200 ? evo.to : null;
  if (mon.lvl < evo.lvl) return null;
  if (evo.time === "night" && !isNight()) return null;
  if (evo.time === "day" && isNight()) return null;
  return evo.to;
}

export function itemEvolution(mon, itemId) {
  const evo = SPECIES[mon.sp].evo;
  return evo && evo.item === itemId ? evo.to : null;
}

export function evolve(mon, toId) {
  const wasNamed = mon.nick;
  mon.sp = toId;
  const sp = SPECIES[toId];
  if (!sp.ab.includes(mon.ability)) mon.ability = sp.ab[Math.min(sp.ab.length - 1, 0)];
  refreshStats(mon);
  mon.nick = wasNamed;
  // moves the new form learns at exactly this level
  return sp.learnset.filter(([l]) => l === mon.lvl).map(([, m]) => m).filter((m) => !mon.moves.some((x) => x.id === m));
}

export function canLearnDisc(mon, moveId) {
  const sp = SPECIES[mon.sp];
  const mv = MOVES[moveId];
  if (mon.moves.some((m) => m.id === moveId)) return false;
  if (UNIVERSAL_MOVES.has(moveId) || mv.type === "Beast") return true;
  return sp.t.includes(mv.type) || (sp.cov || []).includes(mv.type);
}

export function useHealItem(mon, itemId) {
  const it = ITEMS[itemId];
  if (it.kind === "heal") {
    if (mon.hp <= 0 || mon.hp >= mon.stats[0]) return null;
    const before = mon.hp;
    mon.hp = Math.min(mon.stats[0], mon.hp + it.amount);
    return `${displayName(mon)} recovered ${mon.hp - before} HP.`;
  }
  if (it.kind === "revive") {
    if (mon.hp > 0) return null;
    mon.hp = Math.max(1, Math.floor(mon.stats[0] * it.frac));
    return `${displayName(mon)} was revived!`;
  }
  if (it.kind === "status") {
    if (!mon.status || !it.cures.includes(mon.status) || mon.hp <= 0) return null;
    mon.status = null; mon.sleep = 0;
    return `${displayName(mon)} is cured.`;
  }
  if (it.kind === "pp") {
    if (!mon.moves.some((m) => m.pp < m.max)) return null;
    for (const m of mon.moves) m.pp = Math.min(m.max, m.pp + it.amount);
    return `${displayName(mon)}'s PP was restored.`;
  }
  return null;
}
