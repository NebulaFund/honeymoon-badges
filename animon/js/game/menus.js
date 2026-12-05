// Menus: party, summary, bag, Animondex, PC, shop, options, save, trainer card.
import { SPECIES, DEX, RARITY, evolutionChain, evoMethodText } from "../data/species.js";
import { MOVES, describeMove } from "../data/moves.js";
import { ITEMS } from "../data/items.js";
import { ABILITIES } from "../data/abilities.js";
import { TYPE_COLORS, weaknessesOf } from "../data/types.js";
import { whereToFind } from "../data/where.js";
import { displayName, makeMove, xpProgress, xpForLevel, useHealItem, addXp, levelEvolution, itemEvolution, canLearnDisc, STAT_LABELS } from "./monster.js";
import { game, save, takeItem, addItem, itemCount, dexCounts, exportSave, importSave } from "./state.js";
import { say, choose, ask, yesNo, toast, sheet, el, esc, prompt, hideDialog } from "./ui.js";
import { animonCanvas } from "../engine/sprites.js";
import { sfx, refreshMusic } from "../engine/audio.js";
import { screenPref, setScreenPref } from "../engine/screen.js";
import { evolutionScene, STATUS_LABEL, STATUS_COLOR } from "./battleScene.js";
import { GYMS } from "../data/maps.js";

const st = () => game.state;

// ---------------------------------------------------------------- helpers
export function monIcon(sp, px = 48, shiny = false, cls = "") {
  const c = document.createElement("canvas");
  c.width = c.height = px * 2;
  c.className = "micon " + cls;
  c.style.width = c.style.height = px + "px";
  c.getContext("2d").drawImage(animonCanvas(sp, px * 2, shiny), 0, 0);
  return c;
}
export function typeChips(types) {
  return types.map((t) => `<b class="tchip" style="background:${TYPE_COLORS[t]}">${t}</b>`).join("");
}
export function itemLabel(id) {
  const it = ITEMS[id];
  if (!it) return id;
  if (it.kind === "disc") return `${it.name} · ${MOVES[it.move].name}`;
  return it.name;
}
function itemDesc(id) {
  const it = ITEMS[id];
  if (it.kind === "disc") { const m = MOVES[it.move]; return `Teaches ${m.name} (${m.type}, ${m.cat === "P" ? "Physical" : m.cat === "S" ? "Special" : "Status"}${m.power ? `, Pow ${m.power}` : ""}). ${describeMove(m)} Reusable.`; }
  return it.desc;
}
function hpBarHtml(m) {
  const f = Math.max(0, m.hp) / m.stats[0];
  const c = f > 0.5 ? "#4cd964" : f > 0.2 ? "#ffcc00" : "#ff3b30";
  return `<div class="bar"><i style="width:${f * 100}%;background:${c}"></i></div>`;
}
function statusChip(m) {
  if (m.hp <= 0) return '<b class="stchip" style="background:#444">FNT</b>';
  return m.status ? `<b class="stchip" style="background:${STATUS_COLOR[m.status]}">${STATUS_LABEL[m.status]}</b>` : "";
}
function rarityChip(r) { return `<b class="rchip" style="background:${RARITY[r].color}">${RARITY[r].name}</b>`; }

// Keyboard/D-pad navigation over a list of clickable elements inside a sheet.
function navList(s, getItems, cols = 1) {
  let sel = -1;
  const paint = () => {
    const it = getItems();
    it.forEach((e, i) => e.classList.toggle("sel", i === sel));
    it[sel]?.scrollIntoView({ block: "nearest" });
  };
  const mv = (d) => { const n = getItems().length; if (!n) return; sel = sel < 0 ? 0 : (sel + d + n) % n; paint(); sfx("move"); };
  Object.assign(s.handler, {
    up: () => mv(-cols), down: () => mv(cols),
    left: () => (cols > 1 ? mv(-1) : s.handler.tabLeft?.()), right: () => (cols > 1 ? mv(1) : s.handler.tabRight?.()),
    a: () => { const it = getItems()[sel]; if (it) it.click(); else mv(0); },
  });
  return { paint, reset: () => { sel = -1; paint(); } };
}

// ---------------------------------------------------------------- party
// Resolves with the chosen index, or -1 when backed out (not allowed if forced).
export function partyPicker({ title = "Animon", filter = null, forced = false, highlight = -1, note = null } = {}) {
  return new Promise((resolve) => {
    const s = sheet(title, { cls: "party" + (forced ? " forced" : "") });
    if (forced) { s.el.querySelector(".back").style.visibility = "hidden"; s.handler.b = () => {}; s.handler.menu = () => {}; }
    if (note) s.body.appendChild(el("div", "note", esc(note)));
    const party = st().party;
    const rows = party.map((m, i) => {
      const ok = !filter || filter(m);
      const r = el("button", "prow" + (ok ? "" : " dim") + (i === highlight ? " active" : ""));
      r.appendChild(monIcon(m.sp, 44, m.shiny));
      const info = el("div", "pinfo", `<div class="pname">${esc(displayName(m))} ${m.shiny ? '<span class="shiny">★</span>' : ""}<span class="plv">Lv${m.lvl}</span>${statusChip(m)}</div>${hpBarHtml(m)}<div class="phpn">${Math.max(0, m.hp)} / ${m.stats[0]}${m.held ? ` · <span class="held">${esc(ITEMS[m.held].name)}</span>` : ""}</div>`);
      r.appendChild(info);
      r.addEventListener("click", () => {
        if (!ok) { sfx("bump"); return; }
        sfx("select");
        done = true;
        s.close(i);
      });
      s.body.appendChild(r);
      return r;
    });
    let done = false;
    navList(s, () => rows);
    s.closed.then((v) => resolve(done ? v : -1));
  });
}

export async function partyMenu(G) {
  for (;;) {
    const idx = await partyPicker({ title: "Animon" });
    if (idx < 0) return;
    const party = st().party, m = party[idx];
    const opts = ["Summary", "Move order", m.held ? "Take item" : "Give item", "Nickname", "Cancel"];
    const o = await choose(opts, { cls: "right" });
    if (o === 0) await monSummary(m, idx);
    else if (o === 1) {
      const j = await partyPicker({ title: `Swap ${displayName(m)} with…`, highlight: idx });
      if (j >= 0 && j !== idx) { [party[idx], party[j]] = [party[j], party[idx]]; sfx("select"); }
    } else if (o === 2) {
      if (m.held) { addItem(m.held); toast(`Took the ${ITEMS[m.held].name} from ${displayName(m)}.`); m.held = null; }
      else {
        const id = await bagPicker({ holdable: true, title: `Give to ${displayName(m)}` });
        if (id) { takeItem(id); m.held = id; toast(`${displayName(m)} is now holding the ${ITEMS[id].name}.`); }
      }
    } else if (o === 3) {
      const n = await prompt(`Nickname for ${SPECIES[m.sp].name}`, displayName(m), 12);
      m.nick = n && n !== SPECIES[m.sp].name ? n : null;
    }
  }
}

// ---------------------------------------------------------------- summary
export function monSummary(m) {
  const sp = SPECIES[m.sp];
  const s = sheet(displayName(m), { cls: "summary" });
  const head = el("div", "sumhead");
  head.appendChild(monIcon(m.sp, 120, m.shiny, "hero"));
  const nextXp = m.lvl >= 100 ? 0 : xpForLevel(m.lvl + 1, sp.growth) - m.xp;
  const hearts = Math.min(5, Math.floor((m.bond || 0) / 51));
  head.appendChild(el("div", "sumtop", `
    <div class="sname">${esc(displayName(m))} ${m.shiny ? '<span class="shiny">★ Shiny</span>' : ""}</div>
    <div>#${String(sp.n).padStart(3, "0")} ${esc(sp.name)} · Lv ${m.lvl}</div>
    <div>${typeChips(sp.t)} ${rarityChip(sp.r)}</div>
    <div class="small">HP ${Math.max(0, m.hp)} / ${m.stats[0]} ${statusChip(m)}</div>
    ${hpBarHtml(m)}
    <div class="small">XP to next level: ${nextXp}</div><div class="xpbar"><i style="width:${xpProgress(m) * 100}%"></i></div>
    <div class="small">Bond: <span class="hearts">${"♥".repeat(hearts)}${"♡".repeat(5 - hearts)}</span></div>`));
  s.body.appendChild(head);
  const ab = ABILITIES[m.ability];
  s.body.appendChild(el("div", "card", `<b>Ability:</b> ${esc(ab.name)}<div class="small">${esc(ab.desc)}</div>${m.held ? `<div><b>Held:</b> ${esc(ITEMS[m.held].name)} <span class="small">${esc(ITEMS[m.held].desc)}</span></div>` : ""}${m.met ? `<div class="small">Met: ${esc(m.met)}</div>` : ""}`));
  const stats = el("div", "card stats");
  stats.innerHTML = "<b>Stats</b>" + m.stats.map((v, i) => `<div class="srow"><span>${STAT_LABELS[i]}</span><b>${v}</b><div class="sbar"><i style="width:${Math.min(100, (sp.s[i] / 160) * 100)}%"></i></div></div>`).join("");
  s.body.appendChild(stats);
  const mv = el("div", "card");
  mv.innerHTML = "<b>Moves</b>" + m.moves.map((x) => moveCard(MOVES[x.id], `${x.pp}/${x.max}`)).join("");
  s.body.appendChild(mv);
  const w = weaknessesOf(sp.t);
  s.body.appendChild(el("div", "card", weakHtml(w)));
  if (sp.evo) s.body.appendChild(el("div", "card small", `Evolves into <b>${st().dex.seen[sp.evo.to] ? SPECIES[sp.evo.to].name : "???"}</b> ${evoMethodText(sp.evo)}.${sp.evo.bond ? ` (Bond now ${m.bond}/200)` : ""}`));
  return s.closed;
}

function moveCard(M, pp) {
  const cat = M.cat === "P" ? "Physical" : M.cat === "S" ? "Special" : "Status";
  return `<div class="mcard" style="--tc:${TYPE_COLORS[M.type]}"><div><b>${esc(M.name)}</b> <span class="tchip" style="background:${TYPE_COLORS[M.type]}">${M.type}</span> <span class="small">${cat}</span>${pp ? `<span class="pp">PP ${pp}</span>` : ""}</div><div class="small">Pow ${M.fixed ? "=Lv" : M.power || "—"} · Acc ${M.acc ?? "—"} · ${esc(describeMove(M))}</div></div>`;
}

function weakHtml(w) {
  const chips = (arr, mult) => arr.map((t) => `<b class="tchip" style="background:${TYPE_COLORS[t]}">${t}${mult ? " " + mult : ""}</b>`).join(" ");
  return `<b>Matchups</b>
    <div class="small">Weak to: ${chips(w.x4, "4×")} ${chips(w.x2, "")}${!w.x4.length && !w.x2.length ? "—" : ""}</div>
    <div class="small">Resists: ${chips(w.quarter, "¼")} ${chips(w.half, "")}${!w.half.length && !w.quarter.length ? "—" : ""}</div>
    <div class="small">Immune: ${w.immune.length ? chips(w.immune, "") : "—"}</div>`;
}

// ---------------------------------------------------------------- moves
function forgetPicker(mon, newId, so = {}) {
  return new Promise((resolve) => {
    const s = sheet(`Forget a move for ${MOVES[newId].name}?`, { cls: "forget" });
    s.body.appendChild(el("div", "note", "New move:"));
    s.body.appendChild(el("div", "newmove", moveCard(MOVES[newId])));
    s.body.appendChild(el("div", "note", "Tap a move to forget:"));
    let done = false, asking = false;
    const rows = mon.moves.map((x, i) => {
      const b = el("button", "mbtn", moveCard(MOVES[x.id], `${x.pp}/${x.max}`));
      b.addEventListener("click", async () => {
        if (asking) return;
        asking = true;
        sfx("select");
        // confirm, so a slip of the finger can't erase the wrong move
        const ok = (await ask(`Forget ${MOVES[x.id].name} and learn ${MOVES[newId].name} instead?`, ["Yes", "No"], so)) === 0;
        asking = false;
        if (ok) { done = true; s.close(i); }
      });
      s.body.appendChild(b);
      return b;
    });
    navList(s, () => rows);
    s.closed.then((v) => resolve(done ? v : -1));
  });
}

// Teaches a move outside the engine. With pickOnly, only returns the slot to replace (or -1).
export async function teachMove(mon, mvId, o = {}) {
  const M = MOVES[mvId], name = displayName(mon);
  const so = o.battle ? { battle: true } : {};
  if (!o.pickOnly) {
    if (mon.moves.some((x) => x.id === mvId)) return -1;
    if (mon.moves.length < 4) {
      mon.moves.push(makeMove(mvId));
      sfx("item");
      await say(`${name} learned ${M.name}!`, so);
      return mon.moves.length - 1;
    }
  }
  for (;;) {
    await say(`${name} wants to learn ${M.name}, but it already knows four moves.`, { ...so, keep: true });
    const yes = (await ask(`Forget a move to make room for ${M.name}?`, ["Yes", "No"], so)) === 0;
    if (yes) {
      const idx = await forgetPicker(mon, mvId, so);
      if (idx >= 0) {
        if (o.pickOnly) return idx;
        const old = mon.moves[idx];
        mon.moves[idx] = makeMove(mvId);
        sfx("item");
        await say(`1, 2 and… Poof! ${name} forgot ${MOVES[old.id].name} and learned ${M.name}!`, so);
        return idx;
      }
    }
    if ((await ask(`Give up on learning ${M.name}?`, ["Yes", "No"], so)) === 0) {
      if (!o.pickOnly) await say(`${name} did not learn ${M.name}.`, so);
      return -1;
    }
  }
}

// After level-ups outside battle: learn moves and evolve.
export async function afterLevelUps(mon, events) {
  for (const ev of events) for (const mv of ev.learn) await teachMove(mon, mv);
  const to = levelEvolution(mon);
  if (to) await evolutionScene(mon, to);
}

// ---------------------------------------------------------------- bag
const POCKETS = [
  { id: "items", name: "Items", kinds: ["heal", "revive", "status", "pp", "escape", "repel", "candy"] },
  { id: "orbs", name: "Orbs", kinds: ["orb"] },
  { id: "discs", name: "Discs", kinds: ["disc"] },
  { id: "special", name: "Special", kinds: ["evo", "held", "fossil"] },
  { id: "key", name: "Key", kinds: ["key"] },
];
const BATTLE_KINDS = new Set(["heal", "revive", "status", "pp", "escape", "orb"]);

// Generic bag list. Resolves with an item id (or null).
export function bagPicker({ battle = false, wild = false, holdable = false, title = "Bag", onPick = null } = {}) {
  return new Promise((resolve) => {
    const s = sheet(title, { cls: "bag" });
    let pockets = POCKETS;
    if (battle) pockets = POCKETS.slice(0, 2);
    if (holdable) pockets = [{ id: "hold", name: "Holdable", kinds: ["held", "heal"] }];
    const tabs = el("div", "tabs");
    const list = el("div", "list");
    s.body.appendChild(tabs); s.body.appendChild(list);
    let cur = 0, rows = [], done = false;
    const nav = navList(s, () => rows);
    const render = () => {
      tabs.innerHTML = "";
      pockets.forEach((p, i) => {
        const t = el("button", "tab" + (i === cur ? " on" : ""), p.name);
        t.addEventListener("click", () => { cur = i; sfx("move"); render(); });
        tabs.appendChild(t);
      });
      const pk = pockets[cur];
      const ids = Object.keys(st().bag).filter((id) => ITEMS[id] && pk.kinds.includes(ITEMS[id].kind) && (!holdable || ITEMS[id].kind === "held" || ITEMS[id].held))
        .filter((id) => !battle || BATTLE_KINDS.has(ITEMS[id].kind));
      ids.sort((a, b) => (a < b ? -1 : 1));
      list.innerHTML = "";
      rows = ids.map((id) => {
        const it = ITEMS[id];
        const r = el("button", "irow k-" + it.kind, `<div class="iname">${esc(itemLabel(id))}<span class="iqty">${it.kind === "key" || it.kind === "disc" ? "" : "×" + st().bag[id]}</span></div><div class="small">${esc(itemDesc(id))}</div>`);
        r.addEventListener("click", async () => {
          if (onPick) { await onPick(id, s); render(); return; }
          if (battle && it.kind === "escape" && !wild) { toast("Can't use that in a trainer battle."); return; }
          done = true; sfx("select"); s.close(id);
        });
        list.appendChild(r);
        return r;
      });
      if (!ids.length) list.appendChild(el("div", "empty", "Nothing here yet."));
      nav.reset();
    };
    s.handler.tabLeft = () => { cur = (cur - 1 + pockets.length) % pockets.length; sfx("move"); render(); };
    s.handler.tabRight = () => { cur = (cur + 1) % pockets.length; sfx("move"); render(); };
    render();
    s.closed.then((v) => resolve(done ? v : null));
  });
}

export function bagMenu(G) {
  return bagPicker({ title: "Bag", onPick: (id, s) => useFromBag(G, id, s) });
}

async function useFromBag(G, id, s) {
  const it = ITEMS[id];
  const k = it.kind;
  const canHold = k === "held" || it.held;
  const opts = [];
  if (["heal", "revive", "status", "pp", "candy", "evo", "disc", "repel", "key"].includes(k)) opts.push("Use");
  if (canHold) opts.push("Give");
  if (it.price > 0 && k !== "key") opts.push("Toss");
  opts.push("Cancel");
  const o = opts[await choose(opts, { cls: "right" })];
  if (o === "Use") await useItem(G, id, s);
  else if (o === "Give") {
    const idx = await partyPicker({ title: `Give ${it.name} to…` });
    if (idx >= 0) {
      const m = st().party[idx];
      if (m.held) addItem(m.held);
      takeItem(id); m.held = id;
      toast(`${displayName(m)} is now holding the ${it.name}.`);
    }
  } else if (o === "Toss") {
    if (await yesNo(`Throw away one ${it.name}?`)) takeItem(id);
  }
}

async function useItem(G, id, s) {
  const it = ITEMS[id], k = it.kind;
  const party = st().party;
  if (k === "repel") {
    st().repel = it.steps; takeItem(id); sfx("item");
    await say(`You lit the ${it.name}. Weaker wild animons will stay away for ${it.steps} steps.`); return;
  }
  if (k === "key") {
    if (id === "rod" || id === "superrod") { s.close(); G.closeMenus?.(); await G.fish(id); return; }
    if (id === "dexkey") { await dexMenu(); return; }
    await say(it.desc); return;
  }
  if (k === "disc") {
    const mv = it.move;
    const idx = await partyPicker({ title: `Teach ${MOVES[mv].name}`, filter: (m) => canLearnDisc(m, mv), note: "Faded animons can't learn this move." });
    if (idx < 0) return;
    await teachMove(party[idx], mv);
    return;
  }
  if (k === "evo") {
    const idx = await partyPicker({ title: `Use ${it.name}`, filter: (m) => !!itemEvolution(m, id), note: "Only animons that react to it are shown brightly." });
    if (idx < 0) return;
    const m = party[idx];
    const to = itemEvolution(m, id);
    if (!to) { await say("It won't have any effect."); return; }
    if (await evolutionScene(m, to)) takeItem(id);
    return;
  }
  if (k === "candy") {
    const idx = await partyPicker({ title: `Use ${it.name}`, filter: (m) => m.lvl < 100 });
    if (idx < 0) return;
    const m = party[idx];
    takeItem(id);
    const evs = addXp(m, xpForLevel(m.lvl + 1, SPECIES[m.sp].growth) - m.xp);
    if (m.hp > 0) m.hp = Math.min(m.stats[0], m.hp);
    sfx("levelup");
    await say(`${displayName(m)} grew to Lv ${m.lvl}!`);
    await afterLevelUps(m, evs);
    return;
  }
  // heal / revive / status / pp
  const idx = await partyPicker({ title: `Use ${it.name} on…`, filter: (m) => (k === "revive" ? m.hp <= 0 : m.hp > 0) });
  if (idx < 0) return;
  const msg = useHealItem(party[idx], id);
  if (!msg) { await say("It won't have any effect."); return; }
  takeItem(id); sfx("heal");
  await say(msg);
}

// ---------------------------------------------------------------- Animondex
export function dexMenu() {
  const { seen, caught } = dexCounts();
  const s = sheet(`Animondex  ·  Seen ${seen}  ·  Caught ${caught} / ${DEX.length}`, { cls: "dex" });
  const grid = el("div", "dexgrid");
  s.body.appendChild(grid);
  const d = st().dex;
  const cells = DEX.map((sp) => {
    const isSeen = d.seen[sp.id], isCaught = d.caught[sp.id];
    const c = el("button", "dexcell" + (isSeen ? "" : " unseen"));
    c.appendChild(el("span", "dnum", "#" + String(sp.n).padStart(3, "0")));
    if (isSeen) c.appendChild(monIcon(sp.id, 56)); else c.appendChild(el("div", "q", "?"));
    c.appendChild(el("span", "dname", isSeen ? esc(sp.name) : "???"));
    if (isCaught) c.appendChild(el("span", "dcaught", "●"));
    c.addEventListener("click", () => { if (isSeen) { sfx("select"); dexEntry(sp.id); } else sfx("bump"); });
    grid.appendChild(c);
    return c;
  });
  navList(s, () => cells, 3);
  return s.closed;
}

export function dexEntry(id) {
  const sp = SPECIES[id], d = st().dex;
  const caught = d.caught[id];
  const s = sheet(`#${String(sp.n).padStart(3, "0")} ${sp.name}`, { cls: "dexentry" });
  const head = el("div", "sumhead");
  head.appendChild(monIcon(id, 140, false, "hero"));
  head.appendChild(el("div", "sumtop", `<div class="sname">${esc(sp.name)}</div><div>${typeChips(sp.t)}</div><div>${rarityChip(sp.r)}</div><div class="small">${caught ? "Caught ●" : "Seen"}</div>`));
  s.body.appendChild(head);
  s.body.appendChild(el("div", "card dextext", esc(sp.dex)));
  s.body.appendChild(el("div", "card", weakHtml(weaknessesOf(sp.t))));
  // evolution chain
  const chain = evolutionChain(id);
  if (chain.length > 1) {
    const ev = el("div", "card evo");
    ev.appendChild(el("b", "", "Evolution"));
    const row = el("div", "evorow");
    chain.forEach((c, i) => {
      if (i > 0) row.appendChild(el("div", "evoarrow", `→<span>${esc(evoMethodText(chain[i - 1].evo))}</span>`));
      const cell = el("button", "evocell");
      if (d.seen[c.id]) cell.appendChild(monIcon(c.id, 48)); else cell.appendChild(el("div", "q", "?"));
      cell.appendChild(el("span", "", d.seen[c.id] ? esc(c.name) : "???"));
      cell.addEventListener("click", () => { if (d.seen[c.id] && c.id !== id) { s.close(); dexEntry(c.id); } });
      row.appendChild(cell);
    });
    ev.appendChild(row);
    s.body.appendChild(ev);
  } else s.body.appendChild(el("div", "card small", "This animon does not evolve."));
  const where = whereToFind(id);
  s.body.appendChild(el("div", "card", `<b>Where to find</b>${where.map((w) => `<div class="small">• ${esc(w)}</div>`).join("") || '<div class="small">Unknown</div>'}`));
  s.body.appendChild(el("div", "card", `<b>Abilities</b>${sp.ab.map((a) => `<div class="small"><b>${esc(ABILITIES[a].name)}</b>: ${esc(ABILITIES[a].desc)}</div>`).join("")}`));
  if (caught) {
    const stats = el("div", "card stats");
    stats.innerHTML = "<b>Base stats</b>" + sp.s.map((v, i) => `<div class="srow"><span>${STAT_LABELS[i]}</span><b>${v}</b><div class="sbar"><i style="width:${Math.min(100, (v / 160) * 100)}%"></i></div></div>`).join("") + `<div class="small">Total ${sp.s.reduce((a, b) => a + b, 0)}</div>`;
    s.body.appendChild(stats);
  } else s.body.appendChild(el("div", "card small", "Catch it to see its base stats."));
  return s.closed;
}

// ---------------------------------------------------------------- PC storage
export function pcMenu() {
  const s = sheet("Animon Storage", { cls: "pc" });
  let items = [];
  const nav = navList(s, () => items);
  const render = () => {
    s.body.innerHTML = "";
    const party = st().party, box = st().box;
    s.body.appendChild(el("div", "note", `Party ${party.length}/6 · Tap an animon to move it.`));
    const pg = el("div", "pcgrid");
    items = [];
    party.forEach((m, i) => {
      const c = el("button", "pccell", `<span>${esc(displayName(m))}</span><small>Lv${m.lvl}</small>`);
      c.prepend(monIcon(m.sp, 44, m.shiny));
      c.addEventListener("click", async () => {
        const o = await choose(["Deposit", "Summary", "Cancel"], { cls: "right" });
        if (o === 0) {
          const healthy = party.filter((x) => x.hp > 0 && x !== m).length;
          if (!healthy) { await say("You can't deposit your last healthy animon!"); return; }
          party.splice(i, 1); box.push(m); sfx("select"); render();
        } else if (o === 1) await monSummary(m);
      });
      pg.appendChild(c); items.push(c);
    });
    s.body.appendChild(pg);
    s.body.appendChild(el("div", "note", `Box · ${box.length} animon${box.length === 1 ? "" : "s"}`));
    const bg = el("div", "pcgrid");
    box.forEach((m, i) => {
      const c = el("button", "pccell", `<span>${esc(displayName(m))}</span><small>Lv${m.lvl}</small>`);
      c.prepend(monIcon(m.sp, 44, m.shiny));
      c.addEventListener("click", async () => {
        const o = await choose(["Withdraw", "Summary", "Release", "Cancel"], { cls: "right" });
        if (o === 0) {
          if (party.length >= 6) { await say("Your party is full!"); return; }
          box.splice(i, 1); party.push(m); sfx("select"); render();
        } else if (o === 1) await monSummary(m);
        else if (o === 2) {
          if (await yesNo(`Release ${displayName(m)} back into the wild? This can't be undone.`)) {
            box.splice(i, 1);
            if (m.held) addItem(m.held);
            await say(`${displayName(m)} was released. Bye-bye, ${displayName(m)}!`);
            render();
          }
        }
      });
      bg.appendChild(c); items.push(c);
    });
    if (!box.length) bg.appendChild(el("div", "empty", "Animons you catch with a full party are sent here."));
    s.body.appendChild(bg);
    nav.reset();
  };
  render();
  return s.closed;
}

// ---------------------------------------------------------------- shop
export function shopMenu(stock, title = "Shop") {
  const s = sheet(title, { cls: "shop", right: el("div", "money", "") });
  const money = s.el.querySelector(".money");
  const tabs = el("div", "tabs"), list = el("div", "list");
  s.body.appendChild(tabs); s.body.appendChild(list);
  let mode = 0, rows = [];
  const nav = navList(s, () => rows);
  const render = () => {
    money.textContent = "₳" + st().money.toLocaleString();
    tabs.innerHTML = "";
    ["Buy", "Sell"].forEach((t, i) => {
      const b = el("button", "tab" + (i === mode ? " on" : ""), t);
      b.addEventListener("click", () => { mode = i; render(); });
      tabs.appendChild(b);
    });
    list.innerHTML = "";
    const ids = mode === 0 ? stock : Object.keys(st().bag).filter((id) => ITEMS[id].price > 0 && ITEMS[id].kind !== "key");
    rows = ids.map((id) => {
      const it = ITEMS[id];
      const price = mode === 0 ? it.price : Math.floor(it.price / 2);
      const r = el("button", "irow", `<div class="iname">${esc(itemLabel(id))}<span class="iqty">₳${price}</span></div><div class="small">${esc(itemDesc(id))} <i>(have ${itemCount(id)})</i></div>`);
      r.addEventListener("click", async () => {
        if (mode === 0) {
          const max = Math.floor(st().money / price);
          if (max < 1) { sfx("bump"); toast("You don't have enough money."); return; }
          const qs = [1, 5, 10].filter((q) => q <= max);
          const i = await choose([...qs.map((q) => `Buy ${q} · ₳${q * price}`), "Cancel"], { cls: "right" });
          if (i >= 0 && i < qs.length) {
            st().money -= qs[i] * price; addItem(id, qs[i]); sfx("item");
            if (id === "snareorb" && qs[i] >= 10) { addItem("superorb", 1); toast("Here's a Super Orb as a thank-you!"); }
            else toast(`Bought ${qs[i]} × ${it.name}.`);
          }
        } else {
          const have = itemCount(id);
          const i = await choose([`Sell 1 · ₳${price}`, `Sell all ${have} · ₳${price * have}`, "Cancel"], { cls: "right" });
          if (i === 0 || i === 1) { const q = i === 0 ? 1 : have; takeItem(id, q); st().money += q * price; sfx("item"); }
        }
        render();
      });
      list.appendChild(r);
      return r;
    });
    if (!ids.length) list.appendChild(el("div", "empty", "Nothing to sell."));
    nav.reset();
  };
  s.handler.tabLeft = s.handler.tabRight = () => { mode = 1 - mode; render(); };
  render();
  return s.closed;
}

// ---------------------------------------------------------------- options / save / card
export function optionsMenu() {
  const s = sheet("Options", { cls: "options" });
  const o = st().options;
  const rows = [];
  const row = (label, values, get, set) => {
    const r = el("button", "orow");
    const paint = () => (r.innerHTML = `<span>${label}</span><b>${values[get()]}</b>`);
    r.addEventListener("click", () => { set((get() + 1) % values.length); sfx("select"); paint(); });
    paint();
    s.body.appendChild(r); rows.push(r);
  };
  row("Text speed", ["", "Slow", "Normal", "Fast", "Instant"].slice(1), () => (o.textSpeed || 2) - 1, (v) => (o.textSpeed = v + 1));
  row("Music", ["Off", "On"], () => (o.music ? 1 : 0), (v) => { o.music = !!v; refreshMusic(); });
  row("Sound effects", ["Off", "On"], () => (o.sfx ? 1 : 0), (v) => (o.sfx = !!v));
  row("Battle animations", ["Off", "On"], () => (o.battleAnim === false ? 0 : 1), (v) => (o.battleAnim = !!v));
  row("Battle style", ["Switch", "Set"], () => (o.battleStyle === "set" ? 1 : 0), (v) => (o.battleStyle = v ? "set" : "switch"));
  row("Screen", ["Sideways", "Upright"], () => (screenPref() === "upright" ? 1 : 0), (v) => setScreenPref(v ? "upright" : "sideways"));
  row("Controls size", ["Normal", "Large"], () => (o.bigPad ? 1 : 0), (v) => { o.bigPad = !!v; document.body.classList.toggle("bigpad", !!v); });
  s.body.appendChild(el("div", "note", "Battle style “Switch” offers a free swap when a trainer sends out their next animon. Screen “Sideways” turns the game to full screen, held like a handheld console."));
  navList(s, () => rows);
  return s.closed.then(() => save());
}

export function saveMenu() {
  const s = sheet("Save", { cls: "savemenu" });
  const b1 = el("button", "big", "Save game");
  b1.addEventListener("click", () => { if (save()) { sfx("heal"); toast("Game saved!"); } else toast("Saving failed: storage is full or blocked."); });
  const b2 = el("button", "big alt", "Copy save code");
  const ta = el("textarea", "code");
  ta.placeholder = "Your save code appears here. Paste a code here and tap “Load code” to restore a save on another device.";
  b2.addEventListener("click", async () => {
    save();
    ta.value = exportSave();
    ta.select();
    try { await navigator.clipboard.writeText(ta.value); toast("Save code copied to clipboard."); } catch { toast("Select and copy the code below."); }
  });
  const b3 = el("button", "big alt", "Load code");
  b3.addEventListener("click", async () => {
    if (!ta.value.trim()) { toast("Paste a save code first."); return; }
    if (!(await yesNo("Replace your current game with this save code?"))) return;
    try { importSave(ta.value); toast("Loaded! Restarting…"); setTimeout(() => location.reload(), 600); } catch (e) { toast("That code didn't work."); }
  });
  s.body.appendChild(el("div", "note", "The game also saves automatically when you change areas and after battles."));
  [b1, b2, b3].forEach((b) => s.body.appendChild(b));
  s.body.appendChild(ta);
  navList(s, () => [b1, b2, b3]);
  return s.closed;
}

export function trainerCard() {
  const S = st();
  const s = sheet("Trainer Card", { cls: "card-sheet" });
  const { seen, caught } = dexCounts();
  const t = Math.floor(S.playTime / 60);
  s.body.appendChild(el("div", "card", `<div class="sname">${esc(S.name)}</div>
    <div>Money: <b>₳${S.money.toLocaleString()}</b></div>
    <div>Animondex: <b>${caught}</b> caught · ${seen} seen</div>
    <div>Play time: <b>${Math.floor(t / 60)}h ${String(t % 60).padStart(2, "0")}m</b></div>
    <div>Steps: ${S.steps.toLocaleString()}</div>
    ${S.flags.champion ? '<div class="champ">★ Champion of Wildmere ★</div>' : ""}`));
  const badges = el("div", "badges");
  for (const g of GYMS) {
    const has = S.badges.includes(g.n);
    badges.appendChild(el("div", "badge" + (has ? " on" : ""), `<i style="background:${has ? g.color : "#333"}"></i><span>${has ? esc(g.badge) : "???"}</span>`));
  }
  s.body.appendChild(badges);
  return s.closed;
}

// ---------------------------------------------------------------- start menu
export async function startMenu(G) {
  const S = st();
  const s = sheet("Menu", { cls: "start" });
  const grid = el("div", "mgrid");
  s.body.appendChild(grid);
  const entries = [
    S.bag.dexkey ? ["Animondex", "dex", () => dexMenu()] : null,
    S.party.length ? ["Animon", "party", () => partyMenu(G)] : null,
    ["Bag", "bag", () => bagMenu(G)],
    ["Trainer", "card", () => trainerCard()],
    ["Save", "save", () => saveMenu()],
    ["Options", "opt", () => optionsMenu()],
  ].filter(Boolean);
  const btns = entries.map(([label, cls, fn]) => {
    const b = el("button", "mtile " + cls, `<i></i><span>${label}</span>`);
    b.addEventListener("click", async () => { sfx("select"); await fn(); });
    grid.appendChild(b);
    return b;
  });
  const info = el("div", "note", `${esc(G.mapName())} · ₳${S.money.toLocaleString()} · ${S.badges.length} badge${S.badges.length === 1 ? "" : "s"}${S.repel ? ` · Incense: ${S.repel} steps` : ""}`);
  s.body.appendChild(info);
  navList(s, () => btns, 2);
  G.closeMenus = () => s.close();
  await s.closed;
  G.closeMenus = null;
  hideDialog();
}
