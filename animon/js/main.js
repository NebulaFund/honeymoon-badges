// Entry point: title screen, game controller and main loop.
import { MAPS, ELITE, GYMS } from "./data/maps.js";
import { SPECIES, DEX } from "./data/species.js";
import { ITEMS } from "./data/items.js";
import { World, DIRS, OPP } from "./engine/world.js";
import { isGrass, isSolidTile, charCanvas, LOOKS } from "./engine/tiles.js";
import { initInput, pushHandler, popHandler, handlerStack } from "./engine/input.js";
import { loadArtwork, animonCanvas } from "./engine/sprites.js";
import { sfx, music, unlockAudio } from "./engine/audio.js";
import { initScreen } from "./engine/screen.js";
import { game, newState, save, load, hasSave, importSave, addItem, itemCount, addToParty, healParty, checkCond, markCaught } from "./game/state.js";
import { createMon, displayName, isNight, levelEvolution, addBond } from "./game/monster.js";
import { say, ask, yesNo, toast, fade, sleep, prompt, el, esc, sheet, hideDialog } from "./game/ui.js";
import { runBattle, evolutionScene } from "./game/battleScene.js";
import { startMenu, itemLabel, monIcon } from "./game/menus.js";
import { SCRIPTS, PLACE, PROF } from "./game/story.js";

const $ = (s) => document.querySelector(s);
const st = () => game.state;
let world = null;

// ---------------------------------------------------------------- controller
const G = {
  get world() { return world; },
  mapName: () => world?.map?.def.name || "",
  addMon(mon) { return addToParty(mon); },
  async offerNickname(mon) {
    if (await yesNo(`Give a nickname to ${SPECIES[mon.sp].name}?`)) {
      const n = await prompt(`Nickname for ${SPECIES[mon.sp].name}`, SPECIES[mon.sp].name, 12);
      if (n && n !== SPECIES[mon.sp].name) mon.nick = n;
    }
  },
  trainerBattle,
  fish: (rod) => run(() => fishImpl(rod)),
  closeMenus: null,
};
window.__animon = G; // handy for debugging from the console
// Console helpers for testing, e.g. __animon.debug.wild("sparkit", 8)
G.debug = {
  wild: (sp, lvl) => run(() => wildBattle(sp, lvl)),
  warp: (m, x, y, dir = "down") => run(() => warp(m, x, y, dir)),
  give: (sp, lvl) => { const m = createMon(sp, lvl); addToParty(m); return m; },
  item: (id, n = 1) => addItem(id, n),
  heal: () => healParty(),
  handlers: () => handlerStack(),
  seeAll: () => { for (const s of DEX) game.state.dex.seen[s.id] = true; },
};

async function run(fn) {
  world.busy++;
  try { await fn(); } catch (e) { console.error(e); toast("Oops: " + e.message); }
  finally { world.busy--; hideDialog(); }
}

function persist() {
  const S = st(), p = world.player;
  S.map = world.map.id; S.x = p.x; S.y = p.y; S.dir = p.dir;
  if (!save() && !persist.warned) {
    persist.warned = true;
    toast("This view can't auto-save. Use MENU → Save → Copy save code to keep progress.", 7000);
  }
}

function refreshWorld() {
  world.saveNpcPositions();
  world.refreshObjects();
}

function envFor(extra = {}) {
  const th = world.map.theme;
  const scene = extra.fishing ? "water" : { town: "grass", route: "grass", forest: "forest", beach: "beach", marsh: "marsh", mountain: "mountain", snow: "snow", volcano: "volcano", desert: "desert", cave: "cave", gym: "gym", league: "league" }[th] || "grass";
  return { scene, night: !world.map.interior && th !== "cave" && isNight(), cave: th === "cave" };
}

function showBanner(text) {
  const b = $("#banner");
  b.textContent = text;
  b.classList.remove("show");
  void b.offsetWidth;
  b.classList.add("show");
}

async function warp(mapId, x, y, dir) {
  const prev = world.map?.def.name;
  await fade(true, 180);
  world._npcState = null;
  world.loadMap(mapId, x, y, dir);
  const def = MAPS[mapId];
  music(def.music || "route");
  persist();
  await fade(false, 180);
  if (def.name !== prev) showBanner(def.name);
  const spot = world.spotter();
  if (spot) await spotted(spot);
}

// ---------------------------------------------------------------- battles
async function trainerBattle(trainer, look, opts = {}) {
  const t = trainer;
  const iv = t.champion ? 31 : t.elite ? 26 : t.leader ? 20 : 12;
  const foeParty = t.team.map(([sp, l]) => createMon(sp, l, { ivs: Array(6).fill(iv), shiny: false }));
  const { result, battle } = await runBattle({ trainer: { ...t }, foeParty, env: envFor(), look });
  if (result === "win") {
    const money = Math.round((t.money || 20) * t.team[t.team.length - 1][1]);
    st().money += money;
    await say(`You got ₳${money.toLocaleString()} for winning!`);
  }
  await postBattle(battle, result, opts);
  return result;
}

async function wildBattle(spId, lvl, opts = {}) {
  const mon = createMon(spId, lvl, { met: `${G.mapName()}, Lv ${lvl}` });
  const had = st().dex.caught[spId];
  const { result, battle } = await runBattle({ wild: true, foeParty: [mon], env: envFor(opts), canRun: true, music: opts.music });
  if (result === "caught") {
    const m = battle.caught;
    if (!had) await say(`${SPECIES[m.sp].name}'s data was added to the Animondex!`);
    m.bond = 70;
    await G.offerNickname(m);
    const where = addToParty(m);
    if (where === "box") await say(`${displayName(m)} was sent to the PC box.`);
  }
  await postBattle(battle, result, opts);
  return result;
}

async function postBattle(battle, result, opts = {}) {
  const S = st();
  if (result === "lose") {
    if (opts.noBlackout) { healParty(); }
    else await blackout();
  } else {
    for (const m of S.party) {
      if (!battle.leveled.has(m.uid)) continue;
      const to = levelEvolution(m);
      if (to) await evolutionScene(m, to);
    }
  }
  music(world.map.def.music || "route");
  refreshWorld();
  persist();
}

async function blackout() {
  const S = st();
  const lost = Math.floor(S.money / 2);
  S.money -= lost;
  await say([`You have no animons left that can fight!`, `You dropped ₳${lost.toLocaleString()} and hurried back to safety…`]);
  for (const e of ELITE) delete S.flags["t_" + e.id];
  healParty();
  const h = S.lastHeal || { map: "mossbrook", x: 14, y: 6 };
  await warp(h.map, h.x, h.y, "down");
  await say("Your animons were nursed back to full health.");
}

// ---------------------------------------------------------------- overworld events
function weightedPick(rows) {
  const total = rows.reduce((a, r) => a + r[3], 0);
  let x = Math.random() * total;
  for (const r of rows) { x -= r[3]; if (x <= 0) return r; }
  return rows[rows.length - 1];
}

async function randomEncounter(table, opts = {}) {
  const night = isNight();
  const rows = table.filter((r) => !r[4] || (r[4] === "night") === night);
  if (!rows.length) return false;
  const r = weightedPick(rows);
  const lvl = r[1] + Math.floor(Math.random() * (r[2] - r[1] + 1));
  const lead = st().party.find((m) => m.hp > 0);
  if (st().repel > 0 && lead && lvl < lead.lvl && !opts.fishing) return false;
  await wildBattle(r[0], lvl, opts);
  return true;
}

async function fishImpl(rodId) {
  const S = st(), p = world.player;
  const rod = rodId || (itemCount("superrod") ? "superrod" : itemCount("rod") ? "rod" : null);
  const [dx, dy] = DIRS[p.dir];
  if (world.tile(p.x + dx, p.y + dy) !== "~") { await say("Face the water to fish."); return; }
  if (!rod) { await say("The water is calm and clear. You could fish here if you had a rod."); return; }
  const enc = world.map.def.enc || {};
  const table = rod === "superrod" ? enc.superfish || enc.fish : enc.fish;
  await say(`You cast the ${ITEMS[rod].name}…`, { auto: 900 });
  if (!table) { await say("Nothing seems to live in this water."); return; }
  await say("…   …   …", { auto: 1100 });
  if (Math.random() < 0.75) {
    sfx("encounter");
    await say("Oh! Something's on the hook!", { auto: 800 });
    await randomEncounter(table, { fishing: true });
  } else await say("Not even a nibble…");
  void S;
}

async function spotted(n) {
  const p = world.player;
  n.alert = true;
  sfx("encounter");
  await sleep(700);
  n.alert = false;
  await world.walkNpc(n, p.x, p.y);
  n.dir = n.x < p.x ? "right" : n.x > p.x ? "left" : n.y < p.y ? "down" : "up";
  p.dir = OPP[n.dir];
  if (n.trainer) await trainerEncounter(n);
  else if (n.script && SCRIPTS[n.script]) await SCRIPTS[n.script](G, { npc: n, spotted: true });
  refreshWorld();
}

async function trainerEncounter(n) {
  const S = st(), t = n.trainer;
  const res = await trainerBattle(t, n.look);
  if (res !== "win") return;
  S.flags["t_" + n.id] = true;
  if (t.leader) {
    const g = GYMS[t.leader - 1];
    if (!S.badges.includes(g.n)) S.badges.push(g.n);
    S.badges.sort((a, b) => a - b);
    sfx("badge");
    await say(`${S.name} received the ${g.badge}!`);
    addItem(g.reward);
    await say([`${t.title}: Take this Skill Disc as well. It teaches ${itemLabel(g.reward).split(" · ")[1]}, and you can use it as often as you like!`, `You received ${itemLabel(g.reward)}!`]);
    if (S.badges.length >= 8) await say(`${t.title}: With eight badges you can enter the Animon League beyond Summit Pass, north-east of Dunehaven.`);
    else await say(`${t.title}: Your badges also make shops stock better items. Good luck at the next Gym!`);
  }
  if (t.champion) await hallOfFame();
  persist();
}

async function talkNpc(n) {
  const S = st(), p = world.player;
  if (!n.trainer || !n.trainer.sight || S.flags["t_" + n.id]) n.dir = OPP[p.dir];
  if (n.trainer && !S.flags["t_" + n.id]) { await trainerEncounter(n); refreshWorld(); return; }
  if (n.script && SCRIPTS[n.script]) { await SCRIPTS[n.script](G, { npc: n }); refreshWorld(); return; }
  if (n.trainer) {
    const t = n.trainer;
    const lines = [t.after || t.lose || "That was a good battle!"];
    if (t.leader) lines.push(GYMS[t.leader - 1].tip);
    await say(lines.map((l) => `${t.title}: ${l.replace(/^[^:]*: /, "")}`));
    return;
  }
  if (n.say) await say(n.say);
}

async function pickItem(it) {
  const S = st();
  addItem(it.item, it.qty || 1);
  S.picked[it.id] = true;
  sfx("item");
  refreshWorld();
  await say(`You found ${it.qty > 1 ? it.qty + " × " : ""}${itemLabel(it.item)}!`);
  if (ITEMS[it.item].kind === "disc") await say("Skill Discs teach a move to a compatible animon. Use them from your Bag, again and again!");
}

async function staticEncounter(s) {
  await say(s.say || "Something is watching you…");
  sfx("encounter");
  const res = await wildBattle(s.sp, s.lvl, { music: "gym" });
  if (res === "caught") st().flags["static_" + s.id] = true;
  else if (res === "win") await say(`${SPECIES[s.sp].name} fled into the distance… It may appear again.`);
  refreshWorld();
}

async function hallOfFame() {
  const S = st();
  S.flags.champion = true;
  music("victory");
  await say([`${S.name}, you are the new Champion of Wildmere!`, "Your team will be recorded in the Hall of Fame."]);
  const s = sheet("Hall of Fame", { cls: "hof" });
  s.body.appendChild(el("div", "note", `Champion ${esc(S.name)} · ${new Date().toLocaleDateString()}`));
  for (const m of S.party) {
    const r = el("div", "hofrow");
    r.appendChild(monIcon(m.sp, 72, m.shiny));
    r.appendChild(el("div", "", `<b>${esc(displayName(m))}</b><div class="small">${esc(SPECIES[m.sp].name)} · Lv ${m.lvl}</div>`));
    s.body.appendChild(r);
  }
  S.hallOfFame = (S.hallOfFame || []).concat([{ date: Date.now(), team: S.party.map((m) => ({ sp: m.sp, lvl: m.lvl, nick: m.nick })) }]);
  save();
  await s.closed;
  healParty();
  await warp("mossbrook", 4, 6, "up");
  await say([`${PROF}: I watched the whole thing on TV! Congratulations, Champion!`, `${PROF}: Come see me in my lab. I have something special for you.`]);
}

const hooks = {
  interact: (o) => run(async () => {
    if (o.type === "sign") await say(o.obj.text);
    else if (o.type === "item") await pickItem(o.obj);
    else if (o.type === "npc") await talkNpc(o.obj);
    else if (o.type === "static") await staticEncounter(o.obj);
    else if (o.type === "water") await fishImpl();
  }),
  door: (b) => run(async () => {
    sfx("door");
    if (b.to) {
      st().doorReturn = { map: world.map.id, x: b.doorX, y: b.doorY + 1, dir: "down" };
      const def = MAPS[b.to];
      await warp(b.to, def.entry.x, def.entry.y, def.entry.dir);
      return;
    }
    const fn = SCRIPTS[b.script];
    if (!fn) { await say("The door is locked."); return; }
    document.body.classList.add("indoors");
    showBanner(PLACE[b.script] || (b.kind === "center" ? "Animon Center" : b.kind === "shop" ? "Animon Mart" : "House"));
    try { await fn(G, { building: b }); } finally { document.body.classList.remove("indoors"); }
    refreshWorld();
    persist();
  }),
  exitTo: (e) => run(async () => {
    const S = st();
    if (!S.starter && world.map.id === "mossbrook") {
      await say([`${PROF}: Wait! It's dangerous to go into the tall grass without an animon!`, `${PROF}: Come to my lab first. It's the gray building in the north-west of town.`]);
      return;
    }
    if (e.req && !checkCond(e.req, { night: isNight() })) { await say(e.reqSay || "You can't go that way yet."); return; }
    if (e.to === "@return") {
      const r = S.doorReturn || S.lastHeal;
      await warp(r.map, r.x, r.y, r.dir || "down");
      return;
    }
    const from = world.map.id, p = world.player;
    const target = MAPS[e.to];
    const tw = Math.max(...target.rows.map((r) => r.length)), th = target.rows.length;
    const back = (target.exits || []).filter((x) => x.to === from);
    const oppSide = { n: "s", s: "n", e: "w", w: "e" }[e.side];
    const te = back.find((x) => x.side === oppSide) || back[0];
    if (!te) { await say("The path is blocked."); return; }
    const off = Math.max(0, Math.min(te.len - 1, (e.side === "n" || e.side === "s" ? p.x : p.y) - e.at));
    let x, y, dir;
    if (te.side === "s") { x = te.at + off; y = th - 1; dir = "up"; }
    else if (te.side === "n") { x = te.at + off; y = 0; dir = "down"; }
    else if (te.side === "e") { x = tw - 1; y = te.at + off; dir = "left"; }
    else { x = 0; y = te.at + off; dir = "right"; }
    await warp(e.to, x, y, dir);
  }),
  step: () => {
    const S = st(), p = world.player;
    S.steps++;
    if (S.repel > 0) { S.repel--; if (!S.repel) toast("The incense burned out."); }
    if (S.steps % 128 === 0) for (const m of S.party) if (m.hp > 0) addBond(m, 1);
    const spot = world.spotter();
    if (spot) { run(() => spotted(spot)); return; }
    const enc = world.map.def.enc;
    if (!enc || !S.party.some((m) => m.hp > 0)) return;
    const ch = world.tile(p.x, p.y);
    let table = null, rate = 0;
    if (isGrass(ch) && enc.grass) { table = enc.grass; rate = 0.1; }
    else if (world.map.theme === "cave" && enc.cave && !isSolidTile(ch)) { table = enc.cave; rate = 0.065; }
    if (table && Math.random() < rate) run(() => randomEncounter(table));
  },
  openMenu: () => run(async () => { await startMenu(G); refreshWorld(); persist(); }),
};

// ---------------------------------------------------------------- title & intro
async function titleScreen() {
  const t = $("#title");
  t.classList.remove("hidden");
  const show = t.querySelector(".showcase");
  show.innerHTML = "";
  const picks = ["cindrel", "puddlet", "sproutle", "lumifoal", "solmane"];
  for (const id of picks) { const c = monIcon(id, 72); show.appendChild(c); }
  const btns = t.querySelector(".tbtns");
  btns.innerHTML = "";
  return new Promise((resolve) => {
    const mk = (label, cls, fn) => { const b = el("button", "big " + cls, label); b.addEventListener("click", () => { unlockAudio(); sfx("select"); fn(); }); btns.appendChild(b); return b; };
    const list = [];
    const finish = (mode) => { popHandler(h); t.classList.add("hidden"); resolve(mode); };
    if (hasSave()) list.push(mk("Continue", "", () => finish("continue")));
    list.push(mk("New Game", hasSave() ? "alt" : "", async () => {
      if (hasSave() && !(await yesNo("Start a new game? Your current save will be overwritten when you next save."))) return;
      finish("new");
    }));
    list.push(mk("Load save code", "alt small", async () => {
      const code = await prompt("Paste your save code", "", 100000);
      if (!code) return;
      try { importSave(code); toast("Save loaded!"); finish("continue"); } catch { toast("That code didn't work."); }
    }));
    let sel = 0;
    const paint = () => list.forEach((b, i) => b.classList.toggle("sel", i === sel));
    const h = { up: () => { sel = (sel + list.length - 1) % list.length; paint(); }, down: () => { sel = (sel + 1) % list.length; paint(); }, a: () => list[sel].click(), b: () => {}, menu: () => {} };
    pushHandler(h);
    paint();
  });
}

async function intro() {
  game.state = newState("");
  const t = $("#intro");
  t.classList.remove("hidden");
  const c = t.querySelector("canvas.prof");
  const g = c.getContext("2d"); g.imageSmoothingEnabled = false;
  g.clearRect(0, 0, c.width, c.height);
  g.drawImage(charCanvas(LOOKS.prof, "down", 0), 0, 0, c.width, c.height);
  const mon = t.querySelector(".imon");
  mon.innerHTML = "";
  music("title");
  await say(["Hello there! Welcome to the world of animons!", "My name is Hazel. People call me the Animon Professor."]);
  mon.appendChild(monIcon("lumifoal", 120));
  await say(["This world is inhabited far and wide by creatures called animons.", "People and animons live side by side here. We explore together, battle together and grow together.", "There are more than a hundred kinds, from common critters to legends almost no one has seen."]);
  mon.innerHTML = "";
  await say("But enough about me. Tell me, what's your name?");
  const name = await prompt("Your name", "Alex", 10);
  st().name = name || "Alex";
  await say([`${st().name}! What a great name.`, `${st().name}, your very own animon adventure is about to begin.`, "Come and see me at my lab in Mossbrook Town. I have something for you!"]);
  await fade(true, 400);
  t.classList.add("hidden");
}

async function startWorld() {
  const S = st();
  if (!world) world = new World($("#world"), hooks);
  world.loadMap(S.map, S.x, S.y, S.dir);
  music(MAPS[S.map].music || "route");
  await fade(false, 300);
  showBanner(MAPS[S.map].name);
  document.body.classList.toggle("bigpad", !!S.options.bigPad);
}

let last = performance.now();
function frame(t) {
  const dt = Math.min(0.05, (t - last) / 1000);
  last = t;
  if (world && !document.body.classList.contains("in-battle") && !document.hidden) {
    world.update(dt);
    world.render();
  }
  if (st()) st().playTime += dt;
  requestAnimationFrame(frame);
}

async function boot() {
  initInput($("#pad"));
  $("#pad").addEventListener("pointerdown", () => unlockAudio(), { once: true });
  initScreen();
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    // when a new version finishes downloading, switch to it right away if we're still on the title screen
    const hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (hadController && !$("#title").classList.contains("hidden") && !game.state) location.reload();
    });
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
  loadArtwork(DEX.map((s) => s.id));
  document.addEventListener("visibilitychange", () => { if (document.hidden && world && st()) persist(); });
  window.addEventListener("pagehide", () => { if (world && st()) persist(); });
  requestAnimationFrame(frame);
  const mode = await titleScreen();
  if (mode === "continue") {
    if (!game.state) load();
    await fade(true, 200);
  } else await intro();
  await startWorld();
  persist();
}

boot();
export { G };
