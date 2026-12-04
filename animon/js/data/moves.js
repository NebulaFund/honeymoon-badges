// Move list. Row format:
// [id, name, type, category, power, accuracy (null = never misses), pp, effect]
// category: P = physical (makes contact), S = special, X = status
// effect keys:
//   self/foe: stat stage changes {atk,def,spa,spd,spe,acc,eva}, chance (default 100)
//   st: status inflicted on foe ("brn","psn","tox","par","slp","frz"), stc = chance
//   conf: confuse chance, flinch: flinch chance
//   drain: fraction of damage healed, recoil: fraction of damage taken back
//   heal: fraction of max HP healed, rest: full heal + sleep
//   crit: extra crit stages, hits: [min,max], prio: priority, protect: true
//   fixed: "level" (damage = user level), seed: leech seed, regen: heal 1/16 per turn

const RAW = [
  // ---------- Beast ----------
  ["tackle", "Tackle", "Beast", "P", 40, 100, 35],
  ["scratch", "Scratch", "Beast", "P", 40, 100, 35],
  ["growl", "Growl", "Beast", "X", 0, 100, 40, { foe: { atk: -1 } }],
  ["tailwag", "Tail Wag", "Beast", "X", 0, 100, 30, { foe: { def: -1 } }],
  ["leer", "Leer", "Beast", "X", 0, 100, 30, { foe: { def: -1 } }],
  ["glare", "Glare", "Beast", "X", 0, 100, 10, { foe: { spe: -2 } }],
  ["quickstrike", "Quick Strike", "Beast", "P", 40, 100, 30, { prio: 1 }],
  ["furyswipes", "Fury Swipes", "Beast", "P", 18, 85, 15, { hits: [2, 5] }],
  ["headbutt", "Headbutt", "Beast", "P", 70, 100, 15, { flinch: 30 }],
  ["slash", "Slash", "Beast", "P", 70, 100, 20, { crit: 1 }],
  ["starswipe", "Star Swipe", "Beast", "S", 60, null, 20],
  ["bodyslam", "Body Slam", "Beast", "P", 85, 100, 15, { st: "par", stc: 30 }],
  ["thunderroar", "Thunder Roar", "Beast", "S", 90, 100, 10],
  ["recklesscharge", "Reckless Charge", "Beast", "P", 120, 100, 15, { recoil: 0.33 }],
  ["howl", "Howl", "Beast", "X", 0, null, 30, { self: { atk: 1 } }],
  ["battlecry", "Battle Cry", "Beast", "X", 0, null, 20, { self: { atk: 2 } }],
  ["guard", "Guard", "Beast", "X", 0, null, 10, { protect: true, prio: 4 }],
  ["lickwounds", "Lick Wounds", "Beast", "X", 0, null, 10, { heal: 0.5 }],
  ["hibernate", "Hibernate", "Mind", "X", 0, null, 10, { rest: true }],
  ["blitz", "Blitz", "Beast", "P", 80, 100, 5, { prio: 2 }],

  // ---------- Fire ----------
  ["ember", "Ember", "Fire", "S", 40, 100, 25, { st: "brn", stc: 10 }],
  ["flamewheel", "Flame Wheel", "Fire", "P", 60, 100, 25, { st: "brn", stc: 10 }],
  ["flamebite", "Flame Bite", "Fire", "P", 65, 95, 15, { st: "brn", stc: 10, flinch: 10 }],
  ["blazeburst", "Blaze Burst", "Fire", "S", 75, 100, 15, { st: "brn", stc: 10 }],
  ["inferno", "Inferno", "Fire", "S", 95, 100, 15, { st: "brn", stc: 10 }],
  ["blazingcharge", "Blazing Charge", "Fire", "P", 115, 100, 10, { recoil: 0.33, st: "brn", stc: 10 }],
  ["sunflare", "Sunflare", "Fire", "S", 115, 85, 5, { st: "brn", stc: 30 }],
  ["wispburn", "Wisp Burn", "Fire", "X", 0, 85, 15, { st: "brn", stc: 100 }],
  ["kindle", "Kindle", "Fire", "X", 0, null, 20, { self: { atk: 1, spa: 1 } }],

  // ---------- Water ----------
  ["waterjet", "Water Jet", "Water", "S", 40, 100, 25],
  ["aquadash", "Aqua Dash", "Water", "P", 40, 100, 20, { prio: 1 }],
  ["bubbleburst", "Bubble Burst", "Water", "S", 65, 100, 20, { foe: { spe: -1 }, chance: 10 }],
  ["finslap", "Fin Slap", "Water", "P", 65, 100, 20],
  ["tidalslam", "Tidal Slam", "Water", "P", 85, 100, 15, { flinch: 20 }],
  ["hydrobeam", "Hydro Beam", "Water", "S", 90, 100, 15],
  ["torrentcannon", "Torrent Cannon", "Water", "S", 115, 80, 5],
  ["aquaveil", "Aqua Veil", "Water", "X", 0, null, 20, { regen: true }],
  ["shellup", "Shell Up", "Water", "X", 0, null, 20, { self: { def: 1, spd: 1 } }],

  // ---------- Plant ----------
  ["vinelash", "Vine Lash", "Plant", "P", 45, 100, 25],
  ["drainsap", "Drain Sap", "Plant", "S", 40, 100, 20, { drain: 0.5 }],
  ["leafdart", "Leaf Dart", "Plant", "P", 55, 95, 25, { crit: 1 }],
  ["gigasap", "Giga Sap", "Plant", "S", 75, 100, 10, { drain: 0.5 }],
  ["petalstorm", "Petal Storm", "Plant", "S", 90, 100, 10],
  ["timbercrash", "Timber Crash", "Plant", "P", 110, 100, 10, { recoil: 0.33 }],
  ["solarlance", "Solar Lance", "Plant", "S", 120, 85, 5],
  ["seedleech", "Seed Leech", "Plant", "X", 0, 90, 10, { seed: true }],
  ["sleepspores", "Sleep Spores", "Plant", "X", 0, 75, 15, { st: "slp", stc: 100 }],
  ["sunbask", "Sun Bask", "Plant", "X", 0, null, 10, { heal: 0.5 }],

  // ---------- Volt ----------
  ["zap", "Zap", "Volt", "S", 40, 100, 30, { st: "par", stc: 10 }],
  ["sparktackle", "Spark Tackle", "Volt", "P", 65, 100, 20, { st: "par", stc: 30 }],
  ["voltfang", "Volt Fang", "Volt", "P", 70, 95, 15, { st: "par", stc: 10, flinch: 10 }],
  ["arcbolt", "Arc Bolt", "Volt", "S", 90, 100, 15, { st: "par", stc: 10 }],
  ["thunderclap", "Thunderclap", "Volt", "S", 110, 70, 10, { st: "par", stc: 30 }],
  ["voltrush", "Volt Rush", "Volt", "P", 110, 100, 10, { recoil: 0.33, st: "par", stc: 10 }],
  ["staticwave", "Static Wave", "Volt", "X", 0, 90, 20, { st: "par", stc: 100 }],
  ["chargeup", "Charge Up", "Volt", "X", 0, null, 20, { self: { spa: 1, spd: 1 } }],

  // ---------- Ice ----------
  ["frostbreath", "Frost Breath", "Ice", "S", 40, 100, 25, { st: "frz", stc: 10 }],
  ["iceshard", "Ice Shard", "Ice", "P", 40, 100, 30, { prio: 1 }],
  ["icicles", "Icicle Volley", "Ice", "P", 25, 100, 30, { hits: [2, 5] }],
  ["frostfang", "Frost Fang", "Ice", "P", 65, 95, 15, { st: "frz", stc: 10, flinch: 10 }],
  ["glacierray", "Glacier Ray", "Ice", "S", 90, 100, 10, { st: "frz", stc: 10 }],
  ["avalanche", "Avalanche Crush", "Ice", "P", 95, 90, 10],
  ["whiteout", "Whiteout", "Ice", "S", 110, 70, 5, { st: "frz", stc: 10 }],
  ["chillmist", "Chill Mist", "Ice", "X", 0, 95, 20, { foe: { spe: -2 } }],

  // ---------- Brawl ----------
  ["palmstrike", "Palm Strike", "Brawl", "P", 50, 100, 25, { crit: 1 }],
  ["doublekick", "Double Kick", "Brawl", "P", 30, 100, 30, { hits: [2, 2] }],
  ["lowsweep", "Low Sweep", "Brawl", "P", 60, 100, 20, { foe: { spe: -1 } }],
  ["bricksmash", "Brick Smash", "Brawl", "P", 75, 100, 15],
  ["aurablast", "Aura Blast", "Brawl", "S", 80, null, 20],
  ["alloutbrawl", "All-Out Brawl", "Brawl", "P", 120, 100, 5, { self: { def: -1, spd: -1 } }],
  ["chiburst", "Chi Burst", "Brawl", "S", 120, 70, 5, { foe: { spd: -1 }, chance: 10 }],
  ["muscleup", "Muscle Up", "Brawl", "X", 0, null, 20, { self: { atk: 1, def: 1 } }],

  // ---------- Toxic ----------
  ["venomsting", "Venom Sting", "Toxic", "P", 40, 100, 35, { st: "psn", stc: 30 }],
  ["acidspray", "Acid Spray", "Toxic", "S", 45, 100, 30, { foe: { spd: -1 }, chance: 10 }],
  ["sludgeshot", "Sludge Shot", "Toxic", "S", 65, 100, 20, { st: "psn", stc: 30 }],
  ["venomfang", "Venom Fang", "Toxic", "P", 80, 100, 15, { st: "psn", stc: 30 }],
  ["toxicwave", "Toxic Wave", "Toxic", "S", 90, 100, 10, { st: "psn", stc: 30 }],
  ["gunkbomb", "Gunk Bomb", "Toxic", "P", 120, 80, 5, { st: "psn", stc: 30 }],
  ["deepvenom", "Deep Venom", "Toxic", "X", 0, 90, 10, { st: "tox", stc: 100 }],
  ["oozecoat", "Ooze Coat", "Toxic", "X", 0, null, 20, { self: { def: 2 } }],

  // ---------- Earth ----------
  ["mudslap", "Mud Slap", "Earth", "S", 30, 100, 10, { foe: { acc: -1 } }],
  ["kickdirt", "Kick Dirt", "Earth", "X", 0, 100, 15, { foe: { acc: -1 } }],
  ["mudshot", "Mud Shot", "Earth", "S", 55, 95, 15, { foe: { spe: -1 } }],
  ["groundstomp", "Ground Stomp", "Earth", "P", 60, 100, 20, { foe: { spe: -1 } }],
  ["bonebash", "Bone Bash", "Earth", "P", 70, 90, 20, { flinch: 10 }],
  ["geopulse", "Geo Pulse", "Earth", "S", 90, 100, 10, { foe: { spd: -1 }, chance: 10 }],
  ["quake", "Quake", "Earth", "P", 100, 100, 10],
  ["tectonicslam", "Tectonic Slam", "Earth", "P", 120, 85, 5],

  // ---------- Air ----------
  ["gust", "Gust", "Air", "S", 40, 100, 35],
  ["peck", "Peck", "Air", "P", 40, 100, 35],
  ["wingcut", "Wing Cut", "Air", "P", 60, 100, 35],
  ["swoop", "Swoop", "Air", "P", 60, null, 20],
  ["airblade", "Air Blade", "Air", "S", 75, 95, 15, { flinch: 30 }],
  ["divebomb", "Dive Bomb", "Air", "P", 120, 100, 15, { recoil: 0.33 }],
  ["cyclone", "Cyclone", "Air", "S", 110, 70, 10, { conf: 30 }],
  ["updraft", "Updraft", "Air", "X", 0, null, 15, { self: { spe: 2 } }],
  ["perch", "Perch", "Air", "X", 0, null, 10, { heal: 0.5 }],

  // ---------- Mind ----------
  ["mindjab", "Mind Jab", "Mind", "S", 50, 100, 25, { conf: 10 }],
  ["psyray", "Psy Ray", "Mind", "S", 65, 100, 20, { conf: 10 }],
  ["mindram", "Mind Ram", "Mind", "P", 80, 90, 15, { flinch: 20 }],
  ["psystorm", "Psystorm", "Mind", "S", 90, 100, 10, { foe: { spd: -1 }, chance: 10 }],
  ["mindblast", "Mind Blast", "Mind", "S", 120, 85, 5],
  ["lull", "Lull", "Mind", "X", 0, 65, 20, { st: "slp", stc: 100 }],
  ["meditate", "Meditate", "Mind", "X", 0, null, 20, { self: { spa: 1, spd: 1 } }],
  ["blankmind", "Blank Mind", "Mind", "X", 0, null, 20, { self: { spd: 2 } }],
  ["quicken", "Quicken", "Mind", "X", 0, null, 30, { self: { spe: 2 } }],

  // ---------- Bug ----------
  ["bugbite", "Bug Bite", "Bug", "P", 40, 100, 25],
  ["silkshot", "Silk Shot", "Bug", "X", 0, 95, 40, { foe: { spe: -2 } }],
  ["stingervolley", "Stinger Volley", "Bug", "P", 25, 95, 20, { hits: [2, 5] }],
  ["buzzbeam", "Buzz Beam", "Bug", "S", 75, 100, 15, { conf: 10 }],
  ["leechbite", "Leech Bite", "Bug", "P", 75, 100, 10, { drain: 0.5 }],
  ["crossslash", "Cross Slash", "Bug", "P", 80, 100, 15, { crit: 1 }],
  ["dronewave", "Drone Wave", "Bug", "S", 90, 100, 10, { foe: { spd: -1 }, chance: 10 }],
  ["greathorn", "Great Horn", "Bug", "P", 120, 85, 10],
  ["swarmdance", "Swarm Dance", "Bug", "X", 0, null, 20, { self: { spa: 1, spd: 1, spe: 1 } }],

  // ---------- Rock ----------
  ["pebbletoss", "Pebble Toss", "Rock", "P", 50, 90, 15],
  ["rocktrap", "Rock Trap", "Rock", "P", 60, 95, 15, { foe: { spe: -1 } }],
  ["ancientpulse", "Ancient Pulse", "Rock", "S", 60, 100, 5, { self: { atk: 1, def: 1, spa: 1, spd: 1, spe: 1 }, chance: 10 }],
  ["rockfall", "Rockfall", "Rock", "P", 75, 90, 10, { flinch: 30 }],
  ["gembeam", "Gem Beam", "Rock", "S", 80, 100, 20],
  ["stonespear", "Stone Spear", "Rock", "P", 100, 80, 5, { crit: 1 }],
  ["bouldercrash", "Boulder Crash", "Rock", "P", 130, 80, 5, { recoil: 0.5 }],
  ["stoneskin", "Stone Skin", "Rock", "X", 0, null, 30, { self: { def: 1 } }],

  // ---------- Shadow ----------
  ["shadowlick", "Shadow Lick", "Shadow", "P", 30, 100, 30, { st: "par", stc: 30 }],
  ["bite", "Bite", "Shadow", "P", 60, 100, 25, { flinch: 30 }],
  ["sneakstrike", "Sneak Strike", "Shadow", "P", 60, null, 20],
  ["nightgloom", "Night Gloom", "Shadow", "S", 1, 100, 15, { fixed: "level" }],
  ["phantomclaw", "Phantom Claw", "Shadow", "P", 70, 100, 15, { crit: 1 }],
  ["ambush", "Ambush", "Shadow", "P", 70, 100, 5, { prio: 1 }],
  ["crunch", "Crunch", "Shadow", "P", 80, 100, 15, { foe: { def: -1 }, chance: 20 }],
  ["shadeorb", "Shade Orb", "Shadow", "S", 80, 100, 15, { foe: { spd: -1 }, chance: 20 }],
  ["duskpulse", "Dusk Pulse", "Shadow", "S", 85, 100, 15, { flinch: 20 }],
  ["scheme", "Scheme", "Shadow", "X", 0, null, 20, { self: { spa: 2 } }],
  ["haunt", "Haunt", "Shadow", "X", 0, 100, 10, { conf: 100 }],

  // ---------- Metal ----------
  ["rivetpunch", "Rivet Punch", "Metal", "P", 40, 100, 30, { prio: 1 }],
  ["steelclaw", "Steel Claw", "Metal", "P", 50, 95, 35, { self: { atk: 1 }, chance: 10 }],
  ["ironram", "Iron Ram", "Metal", "P", 80, 100, 15, { flinch: 30 }],
  ["chromebeam", "Chrome Beam", "Metal", "S", 80, 100, 10, { foe: { spd: -1 }, chance: 10 }],
  ["meteorfist", "Meteor Fist", "Metal", "P", 90, 90, 10, { self: { atk: 1 }, chance: 20 }],
  ["alloycannon", "Alloy Cannon", "Metal", "S", 110, 90, 5],
  ["ironwall", "Iron Wall", "Metal", "X", 0, null, 15, { self: { def: 2 } }],

  // ---------- Dragon ----------
  ["wyrmtwister", "Wyrm Twister", "Dragon", "S", 40, 100, 20, { flinch: 20 }],
  ["drakebreath", "Drake Breath", "Dragon", "S", 60, 100, 20, { st: "par", stc: 30 }],
  ["drakeclaw", "Drake Claw", "Dragon", "P", 80, 100, 15],
  ["drakepulse", "Drake Pulse", "Dragon", "S", 85, 100, 10],
  ["wyrmfury", "Wyrm Fury", "Dragon", "P", 120, 100, 10, { self: { def: -1 } }],
  ["cometfall", "Comet Fall", "Dragon", "S", 130, 90, 5, { self: { spa: -2 } }],
  ["wyrmdance", "Wyrm Dance", "Dragon", "X", 0, null, 20, { self: { atk: 1, spe: 1 } }],

  // ---------- Spirit ----------
  ["glimmer", "Glimmer", "Spirit", "S", 40, 100, 30],
  ["charm", "Charm", "Spirit", "X", 0, 100, 20, { foe: { atk: -2 } }],
  ["soulkiss", "Soul Kiss", "Spirit", "S", 50, 100, 10, { drain: 0.75 }],
  ["halostrike", "Halo Strike", "Spirit", "P", 70, 100, 15],
  ["radiance", "Radiance", "Spirit", "S", 80, 100, 10],
  ["wildromp", "Wild Romp", "Spirit", "P", 90, 90, 10, { foe: { atk: -1 }, chance: 10 }],
  ["moonbeam", "Moonbeam", "Spirit", "S", 95, 100, 15, { foe: { spa: -1 }, chance: 30 }],
  ["moonbathe", "Moon Bathe", "Spirit", "X", 0, null, 10, { heal: 0.5 }],
  ["bewitch", "Bewitch", "Spirit", "X", 0, 75, 10, { conf: 100 }],

  // ---------- Signature moves (legendaries & a few rare animons) ----------
  ["solarcrown", "Solar Crown", "Fire", "S", 120, 100, 5, { st: "brn", stc: 20 }],
  ["eclipsefang", "Eclipse Fang", "Shadow", "P", 110, 100, 5, { flinch: 20 }],
  ["stormtalon", "Storm Talon", "Volt", "P", 110, 95, 5, { st: "par", stc: 20 }],
  ["abyssalsurge", "Abyssal Surge", "Water", "S", 120, 95, 5, { foe: { spd: -1 }, chance: 30 }],
  ["rootquake", "Root Quake", "Earth", "P", 110, 100, 5, { drain: 0.3 }],
  ["primordialhymn", "Primordial Hymn", "Spirit", "S", 110, 100, 5, { self: { spa: 1, spd: 1 }, chance: 30 }],
  ["mantisstrike", "Mantis Strike", "Water", "P", 90, 100, 10, { crit: 2 }],
];

export const MOVES = {};
for (const [id, name, type, cat, power, acc, pp, fx] of RAW) {
  MOVES[id] = { id, name, type, cat, power, acc, pp, ...(fx || {}) };
}

const STAT_NAMES = { atk: "Attack", def: "Defense", spa: "Sp. Atk", spd: "Sp. Def", spe: "Speed", acc: "accuracy", eva: "evasion" };
const STATUS_NAMES = { brn: "burn", psn: "poison", tox: "badly poison", par: "paralyze", slp: "put to sleep", frz: "freeze" };

export function describeMove(m) {
  const parts = [];
  if (m.cat !== "X") {
    if (m.fixed === "level") parts.push("Deals damage equal to the user's level.");
  }
  if (m.prio > 0 && !m.protect) parts.push("Strikes first.");
  if (m.protect) parts.push("Blocks the foe's attack this turn. Can fail if used in a row.");
  if (m.hits) parts.push(m.hits[0] === m.hits[1] ? `Hits ${m.hits[0]} times.` : `Hits ${m.hits[0]}–${m.hits[1]} times.`);
  if (m.crit) parts.push("High critical-hit ratio.");
  if (m.drain) parts.push(`Heals ${Math.round(m.drain * 100)}% of the damage dealt.`);
  if (m.recoil) parts.push(`User takes ${Math.round(m.recoil * 100)}% of the damage as recoil.`);
  if (m.heal) parts.push(`Restores ${Math.round(m.heal * 100)}% of max HP.`);
  if (m.rest) parts.push("Fully heals, then the user falls asleep for 2 turns.");
  if (m.seed) parts.push("Plants a seed that drains the foe every turn.");
  if (m.regen) parts.push("Restores a little HP every turn.");
  if (m.st) parts.push(m.stc >= 100 ? `Tries to ${STATUS_NAMES[m.st]} the foe.` : `${m.stc}% chance to ${STATUS_NAMES[m.st]}.`);
  if (m.conf) parts.push(m.conf >= 100 ? "Confuses the foe." : `${m.conf}% chance to confuse.`);
  if (m.flinch) parts.push(`${m.flinch}% chance to make the foe flinch.`);
  for (const who of ["self", "foe"]) {
    if (!m[who]) continue;
    const txt = Object.entries(m[who]).map(([k, v]) => `${v > 0 ? "raises" : "lowers"} ${who === "self" ? "the user's" : "the foe's"} ${STAT_NAMES[k]}${Math.abs(v) > 1 ? " sharply" : ""}`).join(", ");
    const chance = m.chance && m.chance < 100 ? `${m.chance}% chance: ` : "";
    parts.push(chance + txt.charAt(0).toUpperCase() + txt.slice(1) + ".");
  }
  if (!parts.length) parts.push(m.cat === "X" ? "A status move." : "A plain attack.");
  return parts.join(" ");
}

// Per-type move ladders, used to build learnsets automatically.
// Each list goes from weakest to strongest.
export const LADDER = {
  Beast:  { P: ["tackle", "quickstrike", "headbutt", "slash", "bodyslam", "recklesscharge"], S: ["tackle", "starswipe", "thunderroar"], X: ["growl", "howl", "lickwounds", "battlecry"] },
  Fire:   { P: ["flamewheel", "flamebite", "blazingcharge"], S: ["ember", "blazeburst", "inferno", "sunflare"], X: ["wispburn", "kindle"] },
  Water:  { P: ["aquadash", "finslap", "tidalslam"], S: ["waterjet", "bubbleburst", "hydrobeam", "torrentcannon"], X: ["shellup", "aquaveil"] },
  Plant:  { P: ["vinelash", "leafdart", "timbercrash"], S: ["drainsap", "gigasap", "petalstorm", "solarlance"], X: ["seedleech", "sleepspores", "sunbask"] },
  Volt:   { P: ["sparktackle", "voltfang", "voltrush"], S: ["zap", "arcbolt", "thunderclap"], X: ["staticwave", "chargeup"] },
  Ice:    { P: ["iceshard", "frostfang", "avalanche"], S: ["frostbreath", "glacierray", "whiteout"], X: ["chillmist"] },
  Brawl:  { P: ["palmstrike", "lowsweep", "bricksmash", "alloutbrawl"], S: ["palmstrike", "aurablast", "chiburst"], X: ["muscleup"] },
  Toxic:  { P: ["venomsting", "venomfang", "gunkbomb"], S: ["acidspray", "sludgeshot", "toxicwave"], X: ["deepvenom", "oozecoat"] },
  Earth:  { P: ["groundstomp", "bonebash", "quake", "tectonicslam"], S: ["mudslap", "mudshot", "geopulse"], X: ["kickdirt"] },
  Air:    { P: ["peck", "wingcut", "swoop", "divebomb"], S: ["gust", "airblade", "cyclone"], X: ["updraft", "perch"] },
  Mind:   { P: ["mindjab", "mindram"], S: ["mindjab", "psyray", "psystorm", "mindblast"], X: ["meditate", "lull", "quicken"] },
  Bug:    { P: ["bugbite", "stingervolley", "leechbite", "crossslash", "greathorn"], S: ["bugbite", "buzzbeam", "dronewave"], X: ["silkshot"] },
  Rock:   { P: ["pebbletoss", "rocktrap", "rockfall", "stonespear", "bouldercrash"], S: ["pebbletoss", "ancientpulse", "gembeam"], X: ["stoneskin"] },
  Shadow: { P: ["bite", "sneakstrike", "phantomclaw", "crunch"], S: ["nightgloom", "shadeorb", "duskpulse"], X: ["haunt", "scheme"] },
  Metal:  { P: ["rivetpunch", "steelclaw", "ironram", "meteorfist"], S: ["steelclaw", "chromebeam", "alloycannon"], X: ["ironwall"] },
  Dragon: { P: ["wyrmtwister", "drakeclaw", "wyrmfury"], S: ["wyrmtwister", "drakebreath", "drakepulse", "cometfall"], X: ["wyrmdance"] },
  Spirit: { P: ["glimmer", "halostrike", "wildromp"], S: ["glimmer", "soulkiss", "radiance", "moonbeam"], X: ["charm", "moonbathe", "bewitch"] },
};
