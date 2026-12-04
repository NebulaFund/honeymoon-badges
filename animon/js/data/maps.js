// The Wildmere region.
// Map rows use the tile legend in engine/tiles.js. Rows shorter than the map
// width are padded with trees. Exits on map edges link up automatically:
// an exit { side, at, len, to } arrives at the matching exit of the target map.
//
// Encounter rows: [species, minLvl, maxLvl, weight, when?]  when: "night" | "day"
// NPC fields: id, x, y, dir, look, say (string | string[]), trainer, script, wander, hideIf, showIf
// Trainer: { title, team: [[species, lvl], ...], money, sight, intro, lose, ai, items }

export const MAPS = {};
const def = (m) => { MAPS[m.id] = m; return m; };

// ---------------------------------------------------------------- Mossbrook
def({
  id: "mossbrook", name: "Mossbrook Town", theme: "town", music: "town",
  rows: [
    "#########==#########",
    "#########==#########",
    "#..\"\"\"...==...\"\"\"..#",
    "#.PPPPP..==..PPPP..#",
    "#.PPPPP..==..PPPP..#",
    "#.PPPPP..==..PPPP..#",
    "#...=....==...=....#",
    "#...===========....#",
    "#.........=........#",
    "#.~~~...PPPPP....\".#",
    "#.~~~...PPPPP......#",
    "#.~~~...PPPPP......#",
    "#.~~~.....=........#",
    "#..\"\"..............#",
    "#..................#",
    "####################",
  ],
  exits: [{ side: "n", at: 9, len: 2, to: "route1" }],
  buildings: [
    { kind: "lab", x: 2, y: 3, w: 5, h: 3, door: 2, script: "lab" },
    { kind: "house", x: 13, y: 3, w: 4, h: 3, door: 1, script: "home" },
    { kind: "center", x: 8, y: 9, w: 5, h: 3, door: 2, script: "center" },
  ],
  signs: [{ x: 13, y: 8, text: "MOSSBROOK TOWN\nWhere every journey begins." }],
  npcs: [
    { id: "mb_kid", x: 6, y: 13, dir: "down", look: "kid", wander: true, say: ["Tall grass is where wild animons hide!", "If your animon gets tired, the Animon Center fixes it right up."] },
    { id: "mb_fisher", x: 5, y: 10, dir: "left", look: "fisher", say: ["I fish here every day. You'll need a Fishing Rod, though.", "There's a fisherman in Cliffton who gives them out."] },
    { id: "primora_hint", x: 16, y: 13, dir: "left", look: "elder", say: ["Legend says the first animon, Primora, appears in Mossbrook…", "…but only to a trainer who has met all five legends of Wildmere."] },
  ],
  statics: [{ id: "primora", x: 3, y: 13, sp: "primora", lvl: 50, showIf: "legends5", say: "A shimmering creature watches you curiously…" }],
});

// ---------------------------------------------------------------- Route 1
def({
  id: "route1", name: "Route 1", theme: "route", music: "route",
  rows: [
    "#########==#########",
    "#,,,,,,..==..,,,,,,#",
    "#,,,,,,..==..,,,,,,#",
    "#,,,,....==....,,,,#",
    "#.......====.......#",
    "#...\"\"..==.....o...#",
    "#......==......,,,,#",
    "#,,,,..==......,,,,#",
    "#,,,,..==......,,,,#",
    "#,,,,..===.........#",
    "#vvvvvv..==.vvvvvvv#",
    "#........==........#",
    "#..,,,,,.==..\"\"....#",
    "#..,,,,,.==........#",
    "#..,,,,,.===.,,,,,.#",
    "#..........=,,,,,,.#",
    "#..o.......=,,,,,,.#",
    "#.....\"\"...=.......#",
    "#,,,,,,....==......#",
    "#,,,,,,.....==.....#",
    "#,,,,,,......=.....#",
    "#.........====.....#",
    "#.........=........#",
    "#########==#########",
  ],
  exits: [{ side: "n", at: 9, len: 2, to: "fernvale" }, { side: "s", at: 9, len: 2, to: "mossbrook" }],
  signs: [{ x: 12, y: 22, text: "ROUTE 1\nNorth: Fernvale Town" }],
  items: [{ id: "r1_orb", x: 17, y: 11, item: "snareorb", qty: 3 }, { id: "r1_salve", x: 1, y: 11, item: "salve", qty: 1 }],
  npcs: [
    { id: "r1_tim", x: 13, y: 9, dir: "left", look: "youngster", trainer: { title: "Youngster Tim", team: [["chirpit", 4], ["hopkin", 4]], money: 16, sight: 4, intro: "Hey! Let's see who trained harder!", lose: "Aww, I should've caught more animons…" } },
    { id: "r1_lass", x: 4, y: 17, dir: "right", look: "lass", say: ["Did you know? Some animons only come out at night.", "Your phone's clock decides if it's day or night here!"] },
  ],
  enc: {
    grass: [["chirpit", 2, 4, 30], ["hopkin", 2, 4, 25], ["wrigglet", 2, 4, 15], ["tuskling", 3, 5, 12], ["antling", 3, 5, 10], ["ringtail", 3, 5, 18, "night"], ["cawdle", 3, 5, 14, "night"], ["hootle", 4, 5, 3, "night"]],
  },
});

// ---------------------------------------------------------------- Fernvale
def({
  id: "fernvale", name: "Fernvale Town", theme: "town", music: "town",
  rows: [
    "#####################",
    "#..\"\"...........\"\"..#",
    "#.PPPPPP....PPPP....#",
    "#.PPPPPP....PPPP....#",
    "#.PPPPPP....PPPP....#",
    "#.PPPPPP....PPPP....#",
    "#....=........=......",
    "#....===============#",
    "#.........=.........#",
    "#.PPPP...PPPPP......#",
    "#.PPPP...PPPPP..\"\"..#",
    "#.PPPP...PPPPP......#",
    "#..=.......=........#",
    "#..=========........#",
    "#.........==........#",
    "#########==##########",
  ],
  exits: [{ side: "s", at: 9, len: 2, to: "route1" }, { side: "e", at: 6, len: 1, to: "route2", req: "badges>=1", reqSay: ["A ranger stops you.", "Come back once you've earned the Paw Badge from Fernvale Gym!"] }],
  buildings: [
    { kind: "gym", x: 2, y: 2, w: 6, h: 4, door: 3, to: "gym1", color: "#b8a88a" },
    { kind: "house2", x: 12, y: 2, w: 4, h: 4, door: 2, script: "fern_house" },
    { kind: "house3", x: 2, y: 9, w: 4, h: 3, door: 1, script: "fern_house2" },
    { kind: "center", x: 9, y: 9, w: 5, h: 3, door: 2, script: "center" },
  ],
  signs: [{ x: 16, y: 8, text: "FERNVALE TOWN\nGym Leader: Bruna — The Wild Heart" }],
  npcs: [
    { id: "fv_guard", x: 19, y: 5, dir: "down", look: "ranger", hideIf: "badges>=1", say: ["Whisperwood is full of tough wild animons.", "Come back once you've earned the Paw Badge from Fernvale Gym!"] },
    { id: "fv_old", x: 16, y: 12, dir: "left", look: "elder", say: ["Gym Leaders test you with one type of animon.", "Bring something that hits their type hard!", "Bruna uses Beast animons. Brawl moves hit them hard."] },
  ],
});

// ---------------------------------------------------------------- Route 2 / Whisperwood
def({
  id: "route2", name: "Whisperwood", theme: "forest", music: "forest",
  rows: [
    "##########################",
    "####,,,,,,#####,,,,,,,####",
    "###,,,,,,,,###,,,,,,,,,###",
    "##,,,,##,,,,,,,,,,##,,,,##",
    "#...,,##...,,,.....#..,,,#",
    "........==...........==...",
    "..===========...=========.",
    "........==..............==",
    "#..,,,,,##,,,,,##..,,,,..#",
    "#.,,,,,,##,,,,,##.,,,,,,.#",
    "#.,,,,,..........,,,,,,,.#",
    "##,,,####..\"\"..####,,,,###",
    "###.#####......####..#####",
    "##...####,,,,,,.....######",
    "##.\".####,,,,,,,,,,,######",
    "##########################",
  ],
  exits: [{ side: "w", at: 5, len: 3, to: "fernvale" }, { side: "e", at: 5, len: 3, to: "cliffton" }],
  items: [
    { id: "r2_orb", x: 1, y: 4, item: "snareorb", qty: 3 },
    { id: "r2_wake", x: 23, y: 3, item: "wakebell", qty: 1 },
    { id: "r2_salve", x: 12, y: 13, item: "salve", qty: 2 },
    { id: "r2_disc", x: 20, y: 12, item: "disc_d14", qty: 1 },
  ],
  npcs: [
    { id: "r2_ned", x: 6, y: 9, dir: "right", look: "bugcatcher", trainer: { title: "Bug Catcher Ned", team: [["wrigglet", 7], ["cocoonix", 8], ["antling", 8]], money: 14, sight: 4, intro: "My bugs are the best bugs!", lose: "My bugs… they need a nap." } },
    { id: "r2_amy", x: 12, y: 10, dir: "down", look: "lass", trainer: { title: "Lass Amy", team: [["mossling", 9], ["hopkin", 9]], money: 20, sight: 3, intro: "Oh! A new trainer? Let's battle!", lose: "You're really good!" } },
    { id: "r2_kai", x: 21, y: 9, dir: "left", look: "ranger", trainer: { title: "Ranger Kai", team: [["cubbin", 10], ["hissling", 10]], money: 30, sight: 4, intro: "The forest tests everyone who enters.", lose: "You passed the forest's test." } },
    { id: "r2_ranger", x: 3, y: 12, dir: "up", look: "ranger", hideIf: "champion", block: true, say: ["Deep in the woods is a sacred grove.", "Only a Champion may enter."] },
    { id: "r2_hint", x: 16, y: 5, dir: "down", look: "bugcatcher", say: ["Bugs evolve really fast. My Wrigglet became a Luminmoth in no time!"] },
  ],
  statics: [{ id: "verdastag", x: 3, y: 14, sp: "verdastag", lvl: 60, showIf: "champion", say: "An enormous stag with a living tree for antlers stands in the grove." }],
  enc: {
    grass: [["wrigglet", 5, 7, 18], ["cocoonix", 6, 8, 10], ["antling", 5, 8, 15], ["mossling", 6, 9, 12], ["hissling", 6, 9, 12], ["cubbin", 6, 9, 10], ["chirpit", 5, 8, 10], ["sparkit", 7, 9, 4], ["fawnlet", 8, 10, 2],
      ["webbit", 6, 9, 15, "night"], ["blinkbug", 6, 9, 15, "night"], ["hootle", 7, 9, 8, "night"], ["flitbat", 6, 9, 10, "night"]],
  },
});

// ---------------------------------------------------------------- Cliffton
def({
  id: "cliffton", name: "Cliffton City", theme: "mountain", music: "town",
  rows: [
    "^^^^^^^^^==^^^^^^^^^",
    "^......\"..==.......^",
    "^.PPPPPP..==.PPPP..^",
    "^.PPPPPP..==.PPPP..^",
    "^.PPPPPP..==.PPPP..^",
    "..PPPPPP..==.PPPP..^",
    "....=.....==...=...^",
    "...=============...^",
    "^.......=..........^",
    "^.PPPP..PPPPP.PPPP.^",
    "^.PPPP..PPPPP.PPPP.^",
    "^.PPPP..PPPPP.PPPP.^",
    "^..=......=.....=..^",
    "^..==============..^",
    "^........\"\"........^",
    "^^^^^^^^^^^^^^^^^^^^",
  ],
  exits: [{ side: "w", at: 5, len: 3, to: "route2" }, { side: "n", at: 9, len: 2, to: "route3", req: "badges>=2", reqSay: ["A guard blocks the way.", "Route 3 is closed to trainers without the Gale Badge."] }],
  buildings: [
    { kind: "gym", x: 2, y: 2, w: 6, h: 4, door: 2, to: "gym2", color: "#8fa8f0" },
    { kind: "house", x: 13, y: 2, w: 4, h: 4, door: 2, script: "fossil_lab", color: "#8a94a8" },
    { kind: "house2", x: 2, y: 9, w: 4, h: 3, door: 1, script: "rod_house" },
    { kind: "center", x: 8, y: 9, w: 5, h: 3, door: 2, script: "center" },
    { kind: "house3", x: 14, y: 9, w: 4, h: 3, door: 2, script: "cliff_house" },
  ],
  signs: [{ x: 13, y: 8, text: "CLIFFTON CITY\nGym Leader: Wren — The Sky Dancer\nAlso home of the Fossil Lab." }],
  npcs: [
    { id: "cl_guard", x: 8, y: 1, dir: "right", look: "guard", hideIf: "badges>=2", say: ["Route 3 is closed to trainers without the Gale Badge.", "Beat Wren at Cliffton Gym first!"] },
    { id: "cl_hiker", x: 17, y: 13, dir: "left", look: "hiker", say: ["I found a strange Fossil deep in Mistmere Cave once.", "The scientists at the Fossil Lab can bring them back to life!"] },
  ],
});

// ---------------------------------------------------------------- Route 3 (river)
def({
  id: "route3", name: "Route 3", theme: "route", music: "route",
  rows: [
    "#########==#########",
    "#,,,,....==....,,,,#",
    "#,,,,....==....,,,,#",
    "#........==........#",
    "#~~~~~~~~bb~~~~~~~~#",
    "#~~~~~~~~bb~~~~~~~~#",
    "#....ss..==..ss....#",
    "#.,,,,...==...,,,,.#",
    "#.,,,,...==...,,,,.#",
    "#.,,,,..====..,,,,.#",
    "#......==..==......#",
    "#..o...==..==...o..#",
    "#,,,,,,==..==,,,,,,#",
    "#,,,,,,==..==,,,,,,#",
    "#......======......#",
    "#vvvvvv..==..vvvvvv#",
    "#.....\"\"==\"\".......#",
    "#..,,,,..==..,,,,..#",
    "#..,,,,..==..,,,,..#",
    "#........==........#",
    "#########==#########",
  ],
  exits: [{ side: "s", at: 9, len: 2, to: "cliffton" }, { side: "n", at: 9, len: 2, to: "sparkport" }],
  items: [{ id: "r3_super", x: 1, y: 3, item: "superorb", qty: 2 }, { id: "r3_anti", x: 18, y: 19, item: "antidote", qty: 2 }, { id: "r3_disc", x: 18, y: 3, item: "disc_d09", qty: 1 }],
  npcs: [
    { id: "r3_gus", x: 5, y: 10, dir: "right", look: "hiker", trainer: { title: "Hiker Gus", team: [["molekin", 13], ["kiddrock", 14]], money: 24, sight: 3, intro: "Rocks and dirt, that's my style!", lose: "Crumbled like gravel…" } },
    { id: "r3_dale", x: 8, y: 6, dir: "down", look: "fisher", trainer: { title: "Fisher Dale", team: [["finnow", 12], ["crabble", 13], ["finnow", 13]], money: 22, sight: 2, intro: "Watch it! You'll scare the fish!", lose: "The one that got away…" } },
    { id: "r3_max", x: 14, y: 10, dir: "left", look: "youngster", trainer: { title: "Youngster Max", team: [["joeyjab", 15]], money: 20, sight: 4, intro: "My Joeyjab can box anything!", lose: "Knocked out cold…" } },
    { id: "r3_sue", x: 12, y: 17, dir: "left", look: "lass", trainer: { title: "Lass Sue", team: [["stinkit", 14], ["squawk", 14]], money: 26, sight: 3, intro: "Phew! Don't mind the smell.", lose: "That stinks…" } },
  ],
  enc: {
    grass: [["molekin", 10, 13, 15], ["tuskling", 10, 13, 15], ["squawk", 11, 14, 15], ["kiddrock", 11, 14, 12], ["stinkit", 11, 14, 12], ["joeyjab", 12, 15, 6], ["hopkin", 10, 13, 10], ["beavlet", 11, 14, 10], ["swiftail", 14, 16, 4],
      ["ringtail", 11, 14, 12, "night"], ["cawdle", 11, 14, 10, "night"]],
    fish: [["finnow", 8, 14, 60], ["crabble", 10, 14, 25], ["beavlet", 10, 14, 15]],
    superfish: [["finnow", 18, 24, 30], ["zapeel", 18, 24, 30], ["razorfin", 25, 28, 10], ["crabble", 18, 24, 30]],
  },
});

// ---------------------------------------------------------------- Sparkport
def({
  id: "sparkport", name: "Sparkport City", theme: "town", music: "town",
  rows: [
    "~~~~~~~~~~~~~~~~~~~~~~~",
    "~~~~~~~~~~~~~~~~~~~~~~~",
    "~~~~bbbbb~~~~~~~~~~~~~~",
    "#ssssssssssssssssssssss",
    "#.PPPPPP...PPPP........",
    "#.PPPPPP...PPPP........",
    "#.PPPPPP...PPPP........",
    "#.PPPPPP...PPPP........",
    "#.....=......=.........",
    "#.===================..",
    "#.......=........=....#",
    "#.PPPP.PPPPP.PPPPPP...#",
    "#.PPPP.PPPPP.PPPPPP...#",
    "#.PPPP.PPPPP.PPPPPP...#",
    "#...=....=......=.....#",
    "#...=====..==========.#",
    "#.........==..........#",
    "#########==############",
  ],
  exits: [{ side: "s", at: 9, len: 2, to: "route3" }, { side: "e", at: 4, len: 6, to: "route4", req: "badges>=3", reqSay: ["A guard blocks the way.", "The coast road is closed until you've earned the Spark Badge."] }],
  buildings: [
    { kind: "gym", x: 2, y: 4, w: 6, h: 4, door: 3, to: "gym3", color: "#f5c518" },
    { kind: "house", x: 11, y: 4, w: 4, h: 4, door: 2, script: "spark_trade" },
    { kind: "house3", x: 2, y: 11, w: 4, h: 3, door: 2, script: "spark_house" },
    { kind: "center", x: 7, y: 11, w: 5, h: 3, door: 2, script: "center" },
    { kind: "shop", x: 13, y: 11, w: 6, h: 3, door: 4, script: "shop_spark" },
  ],
  signs: [{ x: 16, y: 8, text: "SPARKPORT CITY\nGym Leader: Volta — The Live Wire" }],
  npcs: [
    { id: "sp_rival", x: 10, y: 14, dir: "down", look: "rival", hideIf: "rival2", script: "rival2", sight: 3 },
    { id: "sp_guard", x: 21, y: 3, dir: "down", look: "guard", hideIf: "badges>=3", say: ["The coast road is closed until you've earned the Spark Badge."] },
    { id: "sp_sailor", x: 6, y: 3, dir: "down", look: "sailor", say: ["Ahoy! The sea's full of animons. Some only bite with a Super Rod."] },
  ],
  enc: { fish: [["finnow", 15, 20, 50], ["jellop", 15, 20, 30], ["squawk", 15, 20, 20]], superfish: [["zapeel", 22, 28, 40], ["jellop", 22, 28, 30], ["octavo", 26, 30, 8], ["razorfin", 25, 30, 22]] },
});

// ---------------------------------------------------------------- Route 4 (coast)
def({
  id: "route4", name: "Route 4 — Gull Coast", theme: "beach", music: "route",
  rows: [
    "#######..########~~~~~~",
    "#,,,,,..........ss~~~~~",
    "#,,,,,,,......,,ss~~~~~",
    "#..,,,,,,.....,,ss~~~~~",
    "...........sssssss~~~~~",
    ".....sssssssss~~~~~~~~~",
    "...ssssssss~~~~~~~~~~~~",
    "#..s,,,ssss~~~~~~~~~~~~",
    "#..s,,,,sssss~~~~~~~~~~",
    "#...,,,,,ssssss~~~~~~~~",
    "#....,,,.....sss~~~~~~~",
    "#..o.......,,.sss~~~~~~",
    "#.........,,,,,ss~~~~~~",
    "#######################",
  ],
  exits: [{ side: "w", at: 4, len: 3, to: "sparkport" }, { side: "n", at: 7, len: 2, to: "mistcave" }],
  items: [{ id: "r4_net", x: 1, y: 12, item: "netorb", qty: 2 }, { id: "r4_pearl", x: 15, y: 11, item: "tidepearl", qty: 1 }, { id: "r4_revive", x: 1, y: 1, item: "revive", qty: 1 }],
  npcs: [
    { id: "r4_sailor", x: 8, y: 5, dir: "down", look: "sailor", trainer: { title: "Sailor Bo", team: [["squawk", 18], ["crabble", 18], ["jellop", 18]], money: 40, sight: 3, intro: "Arr! Land lubbers beware!", lose: "Sunk without a trace…" } },
    { id: "r4_swim", x: 11, y: 8, dir: "left", look: "swimmer", trainer: { title: "Swimmer Lia", team: [["pufflet", 19], ["shellug", 19]], money: 30, sight: 3, intro: "The water's great today!", lose: "Splashed out…" } },
    { id: "r4_fish", x: 14, y: 2, dir: "down", look: "fisher", trainer: { title: "Fisher Ron", team: [["finnow", 18], ["zapeel", 20]], money: 36, sight: 2, intro: "Got a bite! Oh, it's a trainer.", lose: "Reeled in a loss." } },
    { id: "r4_kid", x: 6, y: 10, dir: "right", look: "kid", trainer: { title: "Beach Kid Pip", team: [["meerlook", 19], ["squawk", 19]], money: 20, sight: 3, intro: "Sand castle defense mode!", lose: "My castle!" } },
  ],
  statics: [{ id: "tempestrix", x: 16, y: 1, sp: "tempestrix", lvl: 60, showIf: "champion", say: "Thunder crackles. A vast eagle of storm clouds glares down at you!" }],
  enc: {
    grass: [["squawk", 15, 19, 20], ["meerlook", 15, 19, 12], ["shellug", 16, 19, 14], ["crabble", 15, 19, 14], ["beavlet", 15, 19, 10], ["swiftail", 18, 21, 8], ["pufflet", 16, 19, 8], ["cawdle", 16, 19, 12, "night"], ["umbrakit", 17, 20, 4, "night"]],
    fish: [["finnow", 15, 20, 30], ["jellop", 15, 20, 30], ["pufflet", 15, 20, 25], ["crabble", 15, 20, 15]],
    superfish: [["psyfin", 25, 30, 12], ["jellop", 22, 28, 25], ["shellug", 22, 28, 18], ["razorfin", 25, 30, 20], ["shrimpact", 28, 32, 5], ["octavo", 26, 30, 10], ["floepup", 24, 28, 10]],
  },
});

// ---------------------------------------------------------------- Mistmere Cave
def({
  id: "mistcave", name: "Mistmere Cave", theme: "cave", music: "cave",
  rows: [
    "XXXXXXXXXXXX__XXXXXXXX",
    "X____XXXX___________XX",
    "X____XXXX__XXXX_____XX",
    "X__o_____________o__XX",
    "XX______XXXX___XXX__XX",
    "XX_XX___XXXX___XXX___X",
    "X__XX__________o_____X",
    "X__XXXXXXX___XXXXXX__X",
    "X_______XX___XX______X",
    "X_o_____________XX___X",
    "XX___XXXXX___________X",
    "XX___XXXXX____XXX____X",
    "X___________o____X___X",
    "XXXXXXX__XXXXXXXXXXXXX",
  ],
  exits: [{ side: "s", at: 7, len: 2, to: "route4" }, { side: "n", at: 12, len: 2, to: "bloomvale" }],
  items: [
    { id: "mc_amber", x: 1, y: 1, item: "amberfossil", qty: 1 },
    { id: "mc_plate", x: 20, y: 9, item: "platefossil", qty: 1 },
    { id: "mc_ether", x: 3, y: 12, item: "etherdrop", qty: 1 },
    { id: "mc_dusk", x: 18, y: 1, item: "duskorb", qty: 3 },
    { id: "mc_disc", x: 1, y: 8, item: "disc_d15", qty: 1 },
  ],
  npcs: [
    { id: "mc_hiker", x: 12, y: 6, dir: "left", look: "hiker", trainer: { title: "Hiker Moss", team: [["rollidil", 21], ["kiddrock", 21], ["molekin", 22]], money: 40, sight: 4, intro: "Echoes in the cave… echo… echo…", lose: "Rock bottom…" } },
    { id: "mc_ace", x: 19, y: 5, dir: "down", look: "acef", trainer: { title: "Ace Trainer Nia", team: [["flitbat", 22], ["webbit", 22], ["scalebit", 23]], money: 60, sight: 3, intro: "The dark doesn't scare me. Does it scare you?", lose: "I see the light now." } },
    { id: "mc_sci", x: 10, y: 9, dir: "down", look: "scientist", say: ["Fossils sleep in this cave. Bring one to the Fossil Lab in Cliffton!"] },
  ],
  enc: {
    cave: [["flitbat", 18, 22, 25], ["molekin", 18, 22, 15], ["rollidil", 18, 22, 15], ["kiddrock", 18, 22, 15], ["scalebit", 19, 23, 12], ["webbit", 18, 22, 10], ["drillmole", 26, 27, 3], ["rhinub", 20, 23, 3], ["noctwing", 22, 24, 2]],
  },
});

// ---------------------------------------------------------------- Bloomvale
def({
  id: "bloomvale", name: "Bloomvale Town", theme: "town", music: "town",
  rows: [
    "####################",
    "#\"\"\"\"...\"\"\"\"...\"\"\"\"#",
    "#.PPPPPP...PPPP....#",
    "#.PPPPPP...PPPP....#",
    "#.PPPPPP...PPPP.....",
    "#.PPPPPP...PPPP.....",
    "#....=.......=......",
    "#..============.....",
    "#\"\"......=.......\"\"#",
    "#.PPPP..PPPPP.PPPP.#",
    "#.PPPP..PPPPP.PPPP.#",
    "#.PPPP..PPPPP.PPPP.#",
    "#..=.......=.....=.#",
    "#..==========.====.#",
    "#\"\"\"....==....\"\"\"\".#",
    "########==##########",
  ],
  exits: [{ side: "s", at: 8, len: 2, to: "mistcave" }, { side: "e", at: 4, len: 3, to: "route5", req: "badges>=4", reqSay: ["A ranger blocks the way.", "The marsh is flooded. Only Bloom Badge holders may pass."] }],
  buildings: [
    { kind: "gym", x: 2, y: 2, w: 6, h: 4, door: 3, to: "gym4", color: "#56b84a" },
    { kind: "house2", x: 11, y: 2, w: 4, h: 4, door: 2, script: "bloom_gift" },
    { kind: "house3", x: 2, y: 9, w: 4, h: 3, door: 1, script: "bloom_house" },
    { kind: "center", x: 8, y: 9, w: 5, h: 3, door: 2, script: "center" },
    { kind: "shop", x: 14, y: 9, w: 4, h: 3, door: 3, script: "shop_bloom" },
  ],
  signs: [{ x: 13, y: 8, text: "BLOOMVALE TOWN\nGym Leader: Ivy — The Gentle Thorn" }],
  npcs: [
    { id: "bv_guard", x: 18, y: 3, dir: "down", look: "ranger", hideIf: "badges>=4", say: ["The marsh beyond is flooded. Only Bloom Badge holders may pass."] },
    { id: "bv_lass", x: 6, y: 13, dir: "up", look: "lass", say: ["Plant animons love sunshine. Some even heal themselves!"] },
  ],
});

// ---------------------------------------------------------------- Route 5 (marsh)
def({
  id: "route5", name: "Route 5 — Reedmarsh", theme: "marsh", music: "route",
  rows: [
    "##########################",
    "#,,,,~~~~,,,,,,,~~~~,,,,,#",
    "#,,,,~~~~,,,,,,,~~~~,,,,,#",
    "#,,..~~~~...,,,.~~~~..,,,#",
    "#....bbbb.......bbbb.....#",
    "......................====",
    "===========....========...",
    "#.......====...==........#",
    "#,,,,,,....=..=...,,,,,,,#",
    "#,,~~~,,,..====..,,,~~~,,#",
    "#,,~~~,,,.........,,~~~,,#",
    "#,,~~~,,,,,..o..,,,,~~~,,#",
    "#,,,,,,,,,,.....,,,,,,,,,#",
    "##########################",
  ],
  exits: [{ side: "w", at: 5, len: 2, to: "bloomvale" }, { side: "e", at: 5, len: 2, to: "tidecrest" }],
  items: [{ id: "r5_leaf", x: 1, y: 12, item: "goldberry", qty: 2 }, { id: "r5_hyper", x: 24, y: 1, item: "supersalve", qty: 2 }, { id: "r5_disc", x: 13, y: 12, item: "disc_d10", qty: 1 }],
  npcs: [
    { id: "r5_ranger", x: 10, y: 9, dir: "left", look: "ranger", trainer: { title: "Ranger Reed", team: [["lilytoad", 24], ["hissling", 24], ["beavlet", 25]], money: 60, sight: 3, intro: "The marsh belongs to the animons!", lose: "The reeds sway for you." } },
    { id: "r5_punk", x: 16, y: 7, dir: "down", look: "punk", trainer: { title: "Punk Zed", team: [["stinkit", 25], ["venomamba", 26]], money: 50, sight: 4, intro: "Smell ya later!", lose: "Ugh. You win." } },
    { id: "r5_lass", x: 6, y: 4, dir: "down", look: "lass", trainer: { title: "Lass Bea", team: [["cygnette", 25], ["mossling", 25]], money: 44, sight: 3, intro: "Isn't the marsh lovely?", lose: "Not so lovely now…" } },
    { id: "r5_fish", x: 20, y: 3, dir: "left", look: "fisher", trainer: { title: "Fisher Gil", team: [["zapeel", 25], ["jellop", 25], ["axolittle", 26]], money: 56, sight: 2, intro: "Shh! Something big is biting!", lose: "Lost the big one…" } },
  ],
  enc: {
    grass: [["mossling", 22, 25, 14], ["lilytoad", 24, 27, 8], ["hissling", 22, 25, 12], ["stinkit", 22, 25, 10], ["beavlet", 22, 26, 12], ["mossloth", 23, 26, 8], ["camoleaf", 23, 26, 6], ["koalumber", 24, 27, 5], ["cygnette", 23, 26, 8], ["mossback", 23, 26, 6],
      ["umbrakit", 23, 26, 10, "night"], ["webbit", 22, 25, 8, "night"], ["blinkbug", 22, 25, 8, "night"], ["noctwing", 24, 27, 4, "night"]],
    fish: [["zapeel", 20, 25, 35], ["beavlet", 20, 25, 30], ["jellop", 20, 25, 35]],
    superfish: [["axolittle", 26, 30, 25], ["zapeel", 26, 30, 35], ["timberdam", 28, 32, 20], ["voltmoray", 32, 34, 5], ["medusail", 30, 33, 15]],
  },
});

// ---------------------------------------------------------------- Tidecrest
def({
  id: "tidecrest", name: "Tidecrest City", theme: "beach", music: "town",
  rows: [
    "########==##########",
    "#.......==.........#",
    "#.PPPPPP==..PPPP...#",
    "#.PPPPPP==..PPPP...#",
    "#.PPPPPP==..PPPP...#",
    "..PPPPPP==..PPPP...#",
    "..........=...=....#",
    "#..===============.#",
    "#.....=...=......=.#",
    "#.PPPP.PPPPP..PPPP.#",
    "#.PPPP.PPPPP..PPPP.#",
    "#.PPPP.PPPPP..PPPP.#",
    "#..=.....=......=..#",
    "#sssssssssssssssbbs#",
    "#~~~~~~~~~~~~~~~bb~#",
    "#~~~~~~~~~~~~~~~bb~#",
    "#~~~~~~~~~~~~~~~~~~#",
  ],
  exits: [{ side: "w", at: 5, len: 2, to: "route5" }, { side: "n", at: 8, len: 2, to: "route6", req: "badges>=5", reqSay: ["A guard blocks the trail.", "Only trainers with the Tide Badge may climb the mountain."] }],
  buildings: [
    { kind: "gym", x: 2, y: 2, w: 6, h: 4, door: 3, to: "gym5", color: "#3d8ef0" },
    { kind: "house", x: 12, y: 2, w: 4, h: 4, door: 2, script: "superrod_house" },
    { kind: "house2", x: 2, y: 9, w: 4, h: 3, door: 1, script: "tide_trade" },
    { kind: "center", x: 7, y: 9, w: 5, h: 3, door: 2, script: "center" },
    { kind: "shop", x: 14, y: 9, w: 4, h: 3, door: 2, script: "shop_tide" },
  ],
  signs: [{ x: 12, y: 8, text: "TIDECREST CITY\nGym Leader: Marina — The Rolling Tide" }],
  npcs: [
    { id: "tc_guard", x: 10, y: 1, dir: "left", look: "guard", hideIf: "badges>=5", say: ["The mountain trail is icy and dangerous.", "Only trainers with the Tide Badge may climb it."] },
    { id: "tc_sailor", x: 15, y: 12, dir: "down", look: "sailor", say: ["At the end of the pier the water goes black and deep…", "Old sailors say a leviathan sleeps there, waiting for a Champion."] },
  ],
  statics: [{ id: "abyssalon", x: 17, y: 15, sp: "abyssalon", lvl: 60, showIf: "champion", say: "The sea churns… a colossal whale-dragon rises from the deep!" }],
  enc: { fish: [["finnow", 22, 28, 40], ["jellop", 22, 28, 30], ["pufflet", 22, 28, 30]], superfish: [["psyfin", 28, 32, 20], ["shrimpact", 30, 34, 10], ["razorfin", 28, 32, 25], ["medusail", 30, 33, 20], ["glaciseal", 34, 36, 5], ["spiralith", 32, 35, 5], ["octavo", 30, 33, 15]] },
});

// ---------------------------------------------------------------- Route 6 (mountain)
def({
  id: "route6", name: "Route 6 — Frostback Trail", theme: "mountain", music: "route",
  rows: [
    "^^^^^^^^^==^^^^^^^^^",
    "^,,,,,...==...,,,,,^",
    "^,,,,,...==...,,,,,^",
    "^^^......==......^^^",
    "^,,,,o...==..o..,,,^",
    "^,,,,,...==.....,,,^",
    "^^^^^^^..==..^^^^^^^",
    "^........==........^",
    "^.,,,,,..==..,,,,,.^",
    "^.,,,,,..==..,,,,,.^",
    "^vvvvvvv.==.vvvvvvv^",
    "^........==........^",
    "^,,,,..o.==....,,,,^",
    "^,,,,....==....,,,,^",
    "^........==........^",
    "^^^^^^^^^==^^^^^^^^^",
  ],
  exits: [{ side: "s", at: 9, len: 2, to: "tidecrest" }, { side: "n", at: 9, len: 2, to: "seershold" }],
  items: [{ id: "r6_frost", x: 1, y: 1, item: "hypersalve", qty: 1 }, { id: "r6_ether", x: 18, y: 13, item: "etherdrop", qty: 1 }, { id: "r6_disc", x: 18, y: 1, item: "disc_d08", qty: 1 }],
  npcs: [
    { id: "r6_hiker", x: 6, y: 12, dir: "right", look: "hiker", trainer: { title: "Hiker Bram", team: [["cragoat", 32], ["rollidil", 30], ["kiddrock", 30]], money: 70, sight: 3, intro: "The mountain makes you strong!", lose: "Avalanche of defeat…" } },
    { id: "r6_ace", x: 13, y: 7, dir: "left", look: "ace", trainer: { title: "Ace Trainer Cole", team: [["polcub", 30], ["scalebit", 30], ["galeclaw", 34]], money: 90, sight: 4, intro: "I train on this cliff every morning!", lose: "Impressive form." } },
    { id: "r6_ranger", x: 6, y: 4, dir: "down", look: "ranger", trainer: { title: "Ranger Sky", team: [["pengchill", 31], ["swiftail", 31], ["frostyak", 32]], money: 70, sight: 3, intro: "Brr! Let's warm up with a battle!", lose: "Cooled off completely." } },
  ],
  enc: {
    grass: [["kiddrock", 27, 31, 15], ["scalebit", 27, 31, 12], ["polcub", 27, 31, 12], ["pengchill", 27, 31, 12], ["frostyak", 28, 32, 8], ["swiftail", 28, 32, 10], ["rhinub", 28, 31, 4], ["gorrilith", 30, 33, 3], ["mystkit", 28, 31, 6], ["trunklet", 28, 31, 3],
      ["cawdle", 28, 32, 10, "night"], ["umbrakit", 28, 31, 8, "night"], ["sageowl", 30, 33, 4, "night"]],
  },
});

// ---------------------------------------------------------------- Seershold
def({
  id: "seershold", name: "Seershold", theme: "mountain", music: "town",
  rows: [
    "^^^^^^^^^==^^^^^^^^^",
    "^.......\"==\".......^",
    "^.PPPPPP.==..PPPP..^",
    "^.PPPPPP.==..PPPP..^",
    "^.PPPPPP.==..PPPP..^",
    "^.PPPPPP.==..PPPP...",
    "^....=...==....=....",
    "^...===========.....",
    "^........=.........^",
    "^.PPPP..PPPPP.PPPP.^",
    "^.PPPP..PPPPP.PPPP.^",
    "^.PPPP..PPPPP.PPPP.^",
    "^..=......=.....=..^",
    "^..==============..^",
    "^........==........^",
    "^^^^^^^^^==^^^^^^^^^",
  ],
  exits: [{ side: "s", at: 9, len: 2, to: "route6" }, { side: "e", at: 5, len: 3, to: "route7", req: "badges>=6", reqSay: ["A guard blocks the road.", "The volcanic road is too dangerous without the Mind Badge."] }, { side: "n", at: 9, len: 2, to: "frostpeak", req: "champion", reqSay: ["A guard blocks the path.", "Frostpeak is sealed. Only the region's Champion may climb it."] }],
  buildings: [
    { kind: "gym", x: 2, y: 2, w: 6, h: 4, door: 3, to: "gym6", color: "#f0559a" },
    { kind: "house", x: 13, y: 2, w: 4, h: 4, door: 2, script: "seer_trade", color: "#9b5cff" },
    { kind: "house3", x: 2, y: 9, w: 4, h: 3, door: 1, script: "seer_gift" },
    { kind: "center", x: 8, y: 9, w: 5, h: 3, door: 2, script: "center" },
    { kind: "shop", x: 14, y: 9, w: 4, h: 3, door: 2, script: "shop_seer" },
  ],
  signs: [{ x: 13, y: 8, text: "SEERSHOLD\nGym Leader: Lumen — The Far Sight" }],
  npcs: [
    { id: "ss_rival", x: 10, y: 12, dir: "down", look: "rival", hideIf: "rival3", showIf: "badges>=6", script: "rival3", sight: 3 },
    { id: "ss_guard", x: 18, y: 4, dir: "down", look: "guard", hideIf: "badges>=6", say: ["The volcanic road is too dangerous without the Mind Badge."] },
    { id: "ss_guard2", x: 8, y: 1, dir: "right", look: "guard", hideIf: "champion", say: ["Frostpeak is sealed. Only the region's Champion may climb it."] },
  ],
});

// ---------------------------------------------------------------- Route 7 (volcanic)
def({
  id: "route7", name: "Route 7 — Ashen Road", theme: "volcano", music: "route",
  rows: [
    "^^^^^^^^^^^^^^^^^^^^^^",
    "^,,,,,,....llll..,,,,^",
    "^,,,,,,...llllll.,,,,^",
    "^..o.......llll......^",
    "..........=====.......",
    "....======.....======.",
    "..===..............===",
    "^.....,,,,,,..,,,,,..^",
    "^.ll..,,,,,,..,,,,,..^",
    "^.ll.........o.......^",
    "^.....,,,,,.....lll..^",
    "^.....,,,,,.....lll..^",
    "^^^^^^^^^^^^^^^^^^^^^^",
  ],
  exits: [{ side: "w", at: 4, len: 3, to: "seershold" }, { side: "e", at: 4, len: 3, to: "cinderpeak" }],
  items: [{ id: "r7_ember", x: 1, y: 1, item: "hyperorb", qty: 2 }, { id: "r7_revive", x: 20, y: 11, item: "revive", qty: 1 }, { id: "r7_disc", x: 20, y: 1, item: "disc_d23", qty: 1 }],
  npcs: [
    { id: "r7_ace", x: 9, y: 8, dir: "down", look: "ace", trainer: { title: "Ace Trainer Dax", team: [["scorchound", 35], ["magmander", 35], ["warhog", 34]], money: 110, sight: 3, intro: "The heat makes us stronger!", lose: "Burned out…" } },
    { id: "r7_punk", x: 15, y: 9, dir: "left", look: "punk", trainer: { title: "Punk Vex", team: [["cackleena", 35], ["venomamba", 35], ["banditail", 36]], money: 80, sight: 4, intro: "Nobody walks this road without paying a toll!", lose: "Fine, fine, go on through." } },
    { id: "r7_hiker", x: 4, y: 11, dir: "up", look: "hiker", trainer: { title: "Hiker Flint", team: [["bouldillo", 36], ["scorchant", 35]], money: 90, sight: 3, intro: "Hot rocks are the best rocks!", lose: "Cooled and cracked…" } },
  ],
  enc: {
    grass: [["salamb", 32, 36, 18], ["emberpup", 32, 36, 15], ["scorchant", 33, 36, 12], ["tuskling", 32, 35, 10], ["warhog", 34, 37, 8], ["cackleena", 33, 37, 10], ["magmander", 35, 37, 4], ["rhinub", 33, 36, 5],
      ["umbrakit", 33, 36, 10, "night"], ["ravenoir", 34, 37, 6, "night"]],
  },
});

// ---------------------------------------------------------------- Cinderpeak
def({
  id: "cinderpeak", name: "Cinderpeak Town", theme: "volcano", music: "town",
  rows: [
    "^^^^^^^^^^lll^^^^^^^",
    "^.........l.l......^",
    "^.PPPPPP.......PPPP^",
    "^.PPPPPP.......PPPP^",
    "..PPPPPP.......PPPP^",
    "..PPPPPP.......PPPP^",
    "......=..........=.^",
    "^..============.==.^",
    "^........=.......=.^",
    "^.PPPP..PPPPP.PPPP.^",
    "^.PPPP..PPPPP.PPPP.^",
    "^.PPPP..PPPPP.PPPP.^",
    "^..=......=.....=..^",
    "^..==============..^",
    "^........==........^",
    "^^^^^^^^^==^^^^^^^^^",
  ],
  exits: [{ side: "w", at: 4, len: 3, to: "route7" }, { side: "s", at: 9, len: 2, to: "route8", req: "badges>=7", reqSay: ["A guard blocks the road.", "The desert road opens for Ember Badge holders only."] }],
  buildings: [
    { kind: "gym", x: 2, y: 2, w: 6, h: 4, door: 4, to: "gym7", color: "#f2683c" },
    { kind: "house3", x: 15, y: 2, w: 4, h: 4, door: 2, script: "cinder_house" },
    { kind: "house2", x: 2, y: 9, w: 4, h: 3, door: 1, script: "cinder_gift" },
    { kind: "center", x: 8, y: 9, w: 5, h: 3, door: 2, script: "center" },
    { kind: "shop", x: 14, y: 9, w: 4, h: 3, door: 3, script: "shop_cinder" },
  ],
  signs: [{ x: 13, y: 8, text: "CINDERPEAK TOWN\nGym Leader: Ignatius — The Undying Flame" }],
  npcs: [
    { id: "cp_guard", x: 8, y: 14, dir: "right", look: "guard", hideIf: "badges>=7", say: ["The desert road opens for Ember Badge holders only."] },
    { id: "cp_crater", x: 9, y: 1, dir: "down", look: "elder", hideIf: "!champion", say: ["The crater above has been glowing gold since you became Champion…"] },
  ],
  statics: [{ id: "solmane", x: 11, y: 1, sp: "solmane", lvl: 60, showIf: "champion", say: "Heat ripples the air. A lion with a mane of pure sunlight steps from the crater!" }],
});

// ---------------------------------------------------------------- Route 8 (desert)
def({
  id: "route8", name: "Route 8 — Sunscar Dunes", theme: "desert", music: "route",
  rows: [
    "#########..#########",
    "#,,,,,.........,,,,#",
    "#,,,,,..o......,,,,#",
    "#.....,,,,,,.......#",
    "#..#..,,,,,,..#....#",
    "#.............,,,,,#",
    "#,,,,,..~~~...,,,,,#",
    "#,,,,,..~~~..o.....#",
    "#.......\"\"\"........#",
    "#..,,,,,,.....,,,,.#",
    "#..,,,,,,..#..,,,,.#",
    "#..................#",
    "#########..#########",
  ],
  exits: [{ side: "n", at: 9, len: 2, to: "cinderpeak" }, { side: "s", at: 9, len: 2, to: "dunehaven" }],
  items: [{ id: "r8_max", x: 1, y: 11, item: "maxsalve", qty: 1 }, { id: "r8_candy", x: 18, y: 1, item: "levelcandy", qty: 1 }, { id: "r8_disc", x: 1, y: 1, item: "disc_d21", qty: 1 }],
  npcs: [
    { id: "r8_ace", x: 5, y: 5, dir: "right", look: "acef", trainer: { title: "Ace Trainer Zara", team: [["scorpex", 40], ["thunderhoof", 40], ["leonarch", 41]], money: 140, sight: 4, intro: "Only the strong cross the dunes!", lose: "The sands shift your way." } },
    { id: "r8_hiker", x: 14, y: 8, dir: "left", look: "hiker", trainer: { title: "Hiker Dune", team: [["drillmole", 39], ["pangolord", 40]], money: 100, sight: 3, intro: "Sand in my boots, fire in my heart!", lose: "Buried…" } },
    { id: "r8_oasis", x: 11, y: 6, dir: "left", look: "elder", say: ["This oasis has never run dry.", "Rare animons come here to drink at night."] },
  ],
  enc: {
    grass: [["scorpling", 37, 41, 18], ["meerlook", 37, 41, 15], ["cackleena", 38, 42, 12], ["sparkelope", 38, 41, 6], ["pridelet", 38, 41, 5], ["komodrake", 40, 43, 3], ["trunklet", 38, 41, 5], ["warhog", 38, 42, 10], ["scorpex", 40, 43, 4],
      ["umbrakit", 38, 41, 8, "night"], ["thunderhoof", 41, 43, 2, "night"]],
    fish: [["finnow", 35, 40, 50], ["crabble", 35, 40, 50]],
    superfish: [["axolittle", 38, 42, 40], ["voltmoray", 38, 42, 30], ["axolord", 40, 43, 10], ["psyfin", 38, 42, 20]],
  },
});

// ---------------------------------------------------------------- Dunehaven
def({
  id: "dunehaven", name: "Dunehaven", theme: "desert", music: "town",
  rows: [
    "#########..#########",
    "#........==........#",
    "#.PPPPPP.==..PPPP..#",
    "#.PPPPPP.==..PPPP..#",
    "#.PPPPPP.==..PPPP..#",
    "#.PPPPPP.==..PPPP...",
    "#....=...==....=....",
    "#...===========.....",
    "#........=.........#",
    "#.PPPP..PPPPP.PPPP.#",
    "#.PPPP..PPPPP.PPPP.#",
    "#.PPPP..PPPPP.PPPP.#",
    "#..=......=.....=..#",
    "#..==============..#",
    "#\"\"................#",
    "####################",
  ],
  exits: [{ side: "n", at: 9, len: 2, to: "route8" }, { side: "e", at: 5, len: 3, to: "summitpass", req: "badges>=8", reqSay: ["A guard blocks the way.", "Summit Pass leads to the Animon League. You need all eight badges."] }],
  buildings: [
    { kind: "gym", x: 2, y: 2, w: 6, h: 4, door: 3, to: "gym8", color: "#c99a4b" },
    { kind: "house", x: 13, y: 2, w: 4, h: 4, door: 2, script: "dune_house" },
    { kind: "house3", x: 2, y: 9, w: 4, h: 3, door: 1, script: "dune_house2" },
    { kind: "center", x: 8, y: 9, w: 5, h: 3, door: 2, script: "center" },
    { kind: "shop", x: 14, y: 9, w: 4, h: 3, door: 2, script: "shop_dune" },
  ],
  signs: [{ x: 13, y: 8, text: "DUNEHAVEN\nGym Leader: Sable — The Shifting Sand" }],
  npcs: [
    { id: "dh_guard", x: 18, y: 4, dir: "down", look: "guard", hideIf: "badges>=8", say: ["Summit Pass leads to the Animon League.", "You need all eight badges to enter."] },
  ],
});

// ---------------------------------------------------------------- Summit Pass (victory road)
def({
  id: "summitpass", name: "Summit Pass", theme: "cave", music: "cave",
  rows: [
    "XXXXXXXXXXXXXX__XXXXXX",
    "X____________X__X____X",
    "X_XXXXXXXX___X__X____X",
    "X_X______X______o____X",
    "X_X__o___XXXXXXXXXX__X",
    "X_X______X___________X",
    "X___XXXX_X_XXXXXXXXXXX",
    "XXX_X____X___________X",
    "____X_XXXXXXXXXX_____X",
    "____X____________o___X",
    "____XXXXXX___XXXXXX__X",
    "X__________o_________X",
    "XXXXXXXXXXXXXXXXXXXXXX",
  ],
  exits: [{ side: "w", at: 8, len: 3, to: "dunehaven" }, { side: "n", at: 14, len: 2, to: "league" }],
  items: [{ id: "sp_max", x: 3, y: 3, item: "maxrevive", qty: 1 }, { id: "sp_candy", x: 20, y: 1, item: "levelcandy", qty: 2 }, { id: "sp_disc", x: 17, y: 2, item: "disc_d18", qty: 1 }, { id: "sp_ether", x: 20, y: 11, item: "maxether", qty: 1 }],
  npcs: [
    { id: "spx_ace1", x: 12, y: 9, dir: "left", look: "ace", trainer: { title: "Ace Trainer Rhys", team: [["ironhorn", 45], ["skywyrm", 47], ["glacibear", 45]], money: 180, sight: 4, intro: "Only the best make it through Summit Pass!", lose: "You're ready for the League." } },
    { id: "spx_ace2", x: 19, y: 4, dir: "down", look: "acef", trainer: { title: "Ace Trainer Mae", team: [["oraclynx", 46], ["starhart", 46], ["voltmoray", 46]], money: 180, sight: 4, intro: "I've been waiting for a real challenge.", lose: "And you are one." } },
    { id: "spx_rival", x: 14, y: 2, dir: "down", look: "rival", hideIf: "rival4", script: "rival4", sight: 3 },
  ],
  enc: {
    cave: [["drakelisk", 42, 46, 8], ["scalet", 40, 44, 6], ["gorrilith", 42, 46, 10], ["ironhorn", 43, 46, 8], ["noctwing", 42, 46, 15], ["arachnight", 42, 46, 12], ["umbrapanther", 43, 46, 8], ["galeclaw", 42, 46, 10], ["cragoat", 42, 46, 12], ["pangolord", 42, 46, 11]],
  },
});

// ---------------------------------------------------------------- Frostpeak (post-game)
def({
  id: "frostpeak", name: "Frostpeak", theme: "snow", music: "route",
  rows: [
    "^^^^^^^^^^^^^^^^^^^^",
    "^^^^^^^^..^^^^^^^^^^",
    "^******......******^",
    "^******..o...******^",
    "^.......##.........^",
    "^..****....****....^",
    "^..****....****..o.^",
    "^vvvvvv....vvvvvvvv^",
    "^******....******..^",
    "^******....******..^",
    "^..................^",
    "^^^^^^^^^..^^^^^^^^^",
  ],
  exits: [{ side: "s", at: 9, len: 2, to: "seershold" }],
  items: [{ id: "fp_prime", x: 1, y: 10, item: "hyperorb", qty: 5 }, { id: "fp_disc", x: 18, y: 2, item: "disc_d19", qty: 1 }],
  npcs: [
    { id: "fp_ace", x: 13, y: 10, dir: "left", look: "ace", trainer: { title: "Ace Trainer Frost", team: [["glaciseal", 55], ["emperguin", 55], ["glacibear", 56]], money: 220, sight: 4, intro: "Champion or not, the mountain decides.", lose: "The mountain accepts you." } },
  ],
  statics: [{ id: "noctalune", x: 9, y: 1, sp: "noctalune", lvl: 60, showIf: "night", say: "Under the moon, a great wolf with a starry mane howls at you!" }],
  enc: {
    grass: [["polcub", 50, 54, 15], ["pengchill", 50, 54, 15], ["floepup", 50, 54, 12], ["frostyak", 50, 54, 15], ["glacibear", 52, 55, 6], ["emperguin", 52, 55, 6], ["glaciseal", 52, 55, 6], ["lumifoal", 50, 54, 6], ["celestallion", 54, 56, 1], ["sageowl", 50, 54, 8, "night"], ["eclipsewing", 54, 56, 2, "night"]],
  },
});

// ---------------------------------------------------------------- Gyms
// Every gym shares one layout: two trainers flank a carpet and the Leader waits at the top.
export const GYMS = [
  { n: 1, town: "fernvale", type: "Beast", color: "#b8a88a", badge: "Paw Badge", reward: "disc_d03",
    leader: { id: "bruna", look: "bruna", title: "Leader Bruna", team: [["tuskling", 10], ["ringtail", 11], ["cubbin", 12]], items: ["salve"],
      intro: "Welcome to Fernvale Gym! My Beast animons run on pure instinct. Let's see yours!", lose: "What a wild ride! You've earned the Paw Badge." },
    trainers: [{ title: "Lass Mia", look: "lass", team: [["hopkin", 8], ["ringtail", 8]] }, { title: "Youngster Ben", look: "youngster", team: [["tuskling", 9], ["chirpit", 9]] }],
    tip: "Bruna's Beast animons are weak to Brawl moves. Rock and Metal resist Beast attacks." },
  { n: 2, town: "cliffton", type: "Air", color: "#8fa8f0", badge: "Gale Badge", reward: "disc_d12",
    leader: { id: "wren", look: "wren", title: "Leader Wren", team: [["swiftail", 17], ["hootle", 17], ["noctwing", 19]], items: ["supersalve"],
      intro: "Up here the wind decides who wins. Can you keep up?", lose: "You flew higher than me today. Take the Gale Badge!" },
    trainers: [{ title: "Bird Keeper Lou", look: "youngster", team: [["chirpit", 14], ["squawk", 14]] }, { title: "Bird Keeper Ada", look: "lass", team: [["cawdle", 15], ["hootle", 15]] }],
    tip: "Air animons fear Volt, Ice and Rock moves." },
  { n: 3, town: "sparkport", type: "Volt", color: "#f5c518", badge: "Spark Badge", reward: "disc_d07",
    leader: { id: "volta", look: "volta", title: "Leader Volta", team: [["lumibeetle", 23], ["zapeel", 23], ["voltail", 25]], items: ["supersalve", "supersalve"],
      intro: "Feel that buzz? That's 10,000 volts of excitement!", lose: "Shocking! The Spark Badge is yours." },
    trainers: [{ title: "Engineer Tom", look: "scientist", team: [["blinkbug", 19], ["sparkit", 19]] }, { title: "Guitarist Jo", look: "punk", team: [["zapeel", 20], ["blinkbug", 20]] }],
    tip: "Earth animons are completely immune to Volt moves!" },
  { n: 4, town: "bloomvale", type: "Plant", color: "#56b84a", badge: "Bloom Badge", reward: "disc_d06",
    leader: { id: "ivy", look: "ivy", title: "Leader Ivy", team: [["lilytoad", 29], ["camoleaf", 29], ["mossloth", 30], ["koalumber", 31]], items: ["supersalve", "supersalve"],
      intro: "Patience grows the strongest roots. Let's battle gently… but seriously.", lose: "You bloomed beautifully. The Bloom Badge is yours." },
    trainers: [{ title: "Gardener Rose", look: "lass", team: [["mossling", 26], ["camoleaf", 26]] }, { title: "Gardener Ash", look: "ranger", team: [["mossback", 26], ["beavlet", 27]] }],
    tip: "Fire, Ice, Air, Bug and Toxic moves wilt Plant animons." },
  { n: 5, town: "tidecrest", type: "Water", color: "#3d8ef0", badge: "Tide Badge", reward: "disc_d05",
    leader: { id: "marina", look: "marina", title: "Leader Marina", team: [["razorfin", 34], ["medusail", 34], ["clawcrusher", 35], ["spinepuff", 36]], items: ["hypersalve", "hypersalve"],
      intro: "The tide always comes back. So do I. Ready?", lose: "You turned the tide! Take the Tide Badge." },
    trainers: [{ title: "Swimmer Kai", look: "swimmer", team: [["finnow", 30], ["jellop", 30], ["pufflet", 30]] }, { title: "Sailor Ned", look: "sailor", team: [["crabble", 31], ["squawk", 31]] }],
    tip: "Plant and Volt moves break through Water defenses." },
  { n: 6, town: "seershold", type: "Mind", color: "#f0559a", badge: "Mind Badge", reward: "disc_d13",
    leader: { id: "lumen", look: "lumen", title: "Leader Lumen", team: [["oraclynx", 39], ["sageowl", 39], ["octavo", 40], ["sagephant", 41]], items: ["hypersalve", "hypersalve"],
      intro: "I foresaw your arrival. I have not yet foreseen the winner.", lose: "The future was clearer for you. The Mind Badge is yours." },
    trainers: [{ title: "Mystic Ora", look: "mystic", team: [["mystkit", 35], ["hootle", 35]] }, { title: "Mystic Sol", look: "mystic", team: [["psyfin", 36], ["koalumber", 36]] }],
    tip: "Bug and Shadow moves cut through Mind animons. Shadow animons are immune to Mind moves." },
  { n: 7, town: "cinderpeak", type: "Fire", color: "#f2683c", badge: "Ember Badge", reward: "disc_d04",
    leader: { id: "ignatius", look: "ignatius", title: "Leader Ignatius", team: [["scorchant", 44], ["magmander", 44], ["drakelisk", 45], ["scorchound", 46]], items: ["hypersalve", "hypersalve"],
      intro: "My flame has burned for forty years. Show me yours!", lose: "Hah! What a blaze! The Ember Badge is yours." },
    trainers: [{ title: "Firebreather Kip", look: "punk", team: [["salamb", 40], ["emberpup", 40]] }, { title: "Ace Trainer Cinda", look: "acef", team: [["scorchant", 41], ["magmander", 41]] }],
    tip: "Water, Earth and Rock moves douse Fire animons." },
  { n: 8, town: "dunehaven", type: "Earth", color: "#c99a4b", badge: "Dune Badge", reward: "disc_d11",
    leader: { id: "sable", look: "sable", title: "Leader Sable", team: [["scorpex", 48], ["bouldillo", 48], ["drillmole", 49], ["pangolord", 49], ["warhog", 50]], items: ["maxsalve", "maxsalve"],
      intro: "Eight badges are made of patience and grit. Let's see if you're built from both.", lose: "Solid as bedrock. Take the final badge — the League awaits." },
    trainers: [{ title: "Hiker Clay", look: "hiker", team: [["drillmole", 45], ["rollidil", 45]] }, { title: "Ace Trainer Dusty", look: "ace", team: [["scorpex", 46], ["meerlook", 46]] }],
    tip: "Water, Plant and Ice moves hit Earth animons hard. Air animons float above Earth moves." },
];

for (const g of GYMS) {
  const id = "gym" + g.n;
  def({
    id, name: `${MAPS[g.town].name} Gym`, theme: "gym", accent: g.color, music: "gym", interior: true,
    rows: [
      "WWWWWWWWWWW",
      "WGGGGGGGGGW",
      "WGGGGGGGGGW",
      "WGGGGcGGGGW",
      "WkkGGcGGkkW",
      "WGGGGcGGGGW",
      "WGGGGcGGGGW",
      "WGkkGcGkkGW",
      "WGGGGcGGGGW",
      "WGGGGcGGGGW",
      "WGGGGcGGGGW",
      "WWWWWcWWWWW",
    ],
    exits: [{ side: "s", at: 5, len: 1, to: "@return" }],
    entry: { x: 5, y: 10, dir: "up" },
    npcs: [
      { id: g.leader.id, x: 5, y: 2, dir: "down", look: g.leader.look, trainer: { ...g.leader, money: 120, ai: 2, leader: g.n, sight: 0 } },
      { id: `${id}_t1`, x: 3, y: 5, dir: "right", look: g.trainers[0].look, trainer: { ...g.trainers[0], money: 50, sight: 2, ai: 1, intro: "You'll have to get past me first!", lose: "Go on, the Leader's waiting." } },
      { id: `${id}_t2`, x: 7, y: 8, dir: "left", look: g.trainers[1].look, trainer: { ...g.trainers[1], money: 50, sight: 2, ai: 1, intro: "Let's see what you've got!", lose: "You're the real deal." } },
      { id: `${id}_guide`, x: 3, y: 10, dir: "right", look: "guard", say: ["Hey, challenger! Here's a tip:", g.tip] },
    ],
  });
}

// ---------------------------------------------------------------- Animon League
export const ELITE = [
  { id: "e4_glaze", look: "elitef", title: "Elite Glaze", type: "Ice", team: [["glaciseal", 53], ["emperguin", 53], ["frostyak", 54], ["glacibear", 55]], items: ["hypersalve", "hypersalve"],
    intro: "I am Glaze of the Elite Four. My animons will freeze you where you stand.", lose: "Cold… but fair. Go on." },
  { id: "e4_noir", look: "elite", title: "Elite Noir", type: "Shadow", team: [["umbrapanther", 54], ["ravenoir", 54], ["arachnight", 55], ["eclipsewing", 56]], items: ["hypersalve", "hypersalve"],
    intro: "Shadows hide what you fear most. Shall we find out what that is?", lose: "You walk in the light. Proceed." },
  { id: "e4_rocco", look: "hiker", title: "Elite Rocco", type: "Brawl", team: [["boxaroo", 55], ["cragoat", 55], ["shrimpact", 56], ["ursmash", 57]], items: ["maxsalve", "hypersalve"],
    intro: "HAH! No tricks, no schemes. Just muscle and heart!", lose: "What a fight! My fists are shaking!" },
  { id: "e4_drake", look: "elite", title: "Elite Drake", type: "Dragon", team: [["axolord", 56], ["komodrake", 57], ["rexalith", 57], ["skywyrm", 58]], items: ["maxsalve", "maxsalve"],
    intro: "Dragons are the pinnacle of animon power. I am the last wall before the Champion.", lose: "Magnificent. The Champion awaits you." },
];
export const CHAMPION = { id: "champion", look: "champion", title: "Champion Aurora",
  team: [["starhart", 60], ["thunderhoof", 60], ["delphinox", 60], ["leonarch", 61], ["ironjaw", 61], ["celestallion", 62]], items: ["maxsalve", "maxsalve", "maxsalve"],
  intro: "So you're the trainer everyone's talking about. I'm Aurora, Champion of Wildmere. Give me everything you've got!", lose: "…Incredible. Wildmere has a new Champion." };

def({
  id: "league", name: "Animon League", theme: "league", accent: "#6a4ef0", music: "gym", interior: true,
  rows: [
    "WWWWWWWWWWW",
    "WGGGGGGGGGW",
    "WGGGGGGGGGW",
    "WGGGGcGGGGW",
    "WWWWWcWWWWW",
    "WGGGGcGGGGW",
    "WGGGGcGGGGW",
    "WWWWWcWWWWW",
    "WGGGGcGGGGW",
    "WGGGGcGGGGW",
    "WWWWWcWWWWW",
    "WGGGGcGGGGW",
    "WGGGGcGGGGW",
    "WWWWWcWWWWW",
    "WGGGGcGGGGW",
    "WGGGGcGGGGW",
    "WWWWWcWWWWW",
    "WwwwwcwwwwW",
    "WkkwwcwwkkW",
    "WwwwwcwwwwW",
    "WWWWWcWWWWW",
  ],
  exits: [{ side: "s", at: 5, len: 1, to: "summitpass" }],
  npcs: [
    { id: "lg_nurse", x: 1, y: 17, dir: "down", look: "nurse", script: "center" },
    { id: "lg_clerk", x: 9, y: 17, dir: "down", look: "clerk", script: "shop_league" },
    { id: "lg_guard", x: 4, y: 19, dir: "right", look: "guard", say: ["Beyond here await the Elite Four and the Champion.", "Once you start, you can't heal at a Center until it's over. Stock up!"] },
    ...ELITE.map((e, i) => ({ id: e.id, x: 5, y: 14 - i * 3, dir: "down", look: e.look, hideIf: `t_${e.id}`, block: true, trainer: { ...e, money: 200, ai: 3, sight: 1, elite: i + 1 } })),
    { id: "champion", x: 5, y: 2, dir: "down", look: "champion", hideIf: "champion", trainer: { ...CHAMPION, money: 300, ai: 3, sight: 1, champion: true } },
  ],
});
