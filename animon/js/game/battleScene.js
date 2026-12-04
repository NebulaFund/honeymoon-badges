// The battle screen: draws both sides, animates, and implements the `ui`
// interface the battle engine talks to.
import { Battle } from "./battle.js";
import { SPECIES } from "../data/species.js";
import { MOVES } from "../data/moves.js";
import { ITEMS } from "../data/items.js";
import { TYPE_COLORS, effectiveness } from "../data/types.js";
import { displayName, xpProgress, useHealItem, evolve } from "./monster.js";
import { game, takeItem, markSeen, markCaught } from "./state.js";
import { say, choose, ask, el, esc, sleep, hideDialog } from "./ui.js";
import { animonCanvas } from "../engine/sprites.js";
import { charCanvas, LOOKS, orbCanvas } from "../engine/tiles.js";
import { sfx, music } from "../engine/audio.js";
import { pushHandler, popHandler } from "../engine/input.js";
import { partyPicker, teachMove, monSummary, bagPicker } from "./menus.js";

const $ = (s) => document.querySelector(s);
const STATUS_LABEL = { brn: "BRN", psn: "PSN", tox: "PSN", par: "PAR", slp: "SLP", frz: "FRZ" };
const STATUS_COLOR = { brn: "#f2683c", psn: "#a04fc4", tox: "#7a2fa0", par: "#d8a800", slp: "#8a8aa0", frz: "#4ab8d8" };
export { STATUS_LABEL, STATUS_COLOR };

let R = null; // root elements

function build() {
  if (R) return R;
  const root = $("#battle");
  root.innerHTML = `
    <div class="bbg"></div>
    <div class="spot foe"><div class="plat"></div><canvas class="mon" width="384" height="384"></canvas><canvas class="trainer" width="64" height="80"></canvas><canvas class="orb" width="16" height="16"></canvas></div>
    <div class="spot me"><div class="plat"></div><canvas class="mon" width="384" height="384"></canvas></div>
    <div class="info foe"><div class="row"><span class="nm"></span><span class="lv"></span></div><div class="row sub"><span class="types"></span><span class="st"></span></div><div class="bar"><i></i></div></div>
    <div class="info me"><div class="row"><span class="nm"></span><span class="lv"></span></div><div class="row sub"><span class="types"></span><span class="st"></span></div><div class="bar"><i></i></div><div class="hpnum"></div><div class="xp"><i></i></div></div>
    <div class="fx"></div>
    <div class="lvpanel hidden"></div>`;
  const q = (s) => root.querySelector(s);
  R = {
    root, bg: q(".bbg"), fx: q(".fx"), lv: q(".lvpanel"),
    spot: [q(".spot.me"), q(".spot.foe")],
    mon: [q(".spot.me .mon"), q(".spot.foe .mon")],
    trainer: q(".spot.foe .trainer"), orb: q(".spot.foe .orb"),
    info: [q(".info.me"), q(".info.foe")],
  };
  const o = R.orb.getContext("2d"); o.imageSmoothingEnabled = false; o.drawImage(orbCanvas(), 0, 0);
  return R;
}

const bmenu = () => $("#bmenu");
const animOn = () => game.state.options.battleAnim !== false;

function drawMon(cv, mon) {
  const g = cv.getContext("2d");
  g.clearRect(0, 0, cv.width, cv.height);
  g.drawImage(animonCanvas(mon.sp, cv.width, mon.shiny, true), 0, 0, cv.width, cv.height);
  cv.dataset.uid = mon.uid;
}

function typeChips(types) {
  return types.map((t) => `<b class="tchip" style="background:${TYPE_COLORS[t]}">${t}</b>`).join("");
}

function barColor(f) { return f > 0.5 ? "#4cd964" : f > 0.2 ? "#ffcc00" : "#ff3b30"; }

// ---------------------------------------------------------------- scene state
class Scene {
  constructor(opts) {
    this.opts = opts;
    this.shownHp = [0, 0];
    this.b = null;
  }

  // --- rendering ---
  renderInfo(side, instant = true) {
    const b = this.b, m = b.mon(side), box = R.info[side];
    const sp = SPECIES[m.sp];
    const caught = side === 1 && b.wild && game.state.dex.caught[m.sp];
    box.querySelector(".nm").innerHTML = esc(displayName(m)) + (m.shiny ? ' <span class="shiny">★</span>' : "") + (caught ? ' <span class="caughtmark" title="Caught before">●</span>' : "");
    box.querySelector(".lv").textContent = "Lv" + m.lvl;
    box.querySelector(".types").innerHTML = typeChips(sp.t);
    const st = box.querySelector(".st");
    st.textContent = m.status ? STATUS_LABEL[m.status] : "";
    st.style.background = m.status ? STATUS_COLOR[m.status] : "transparent";
    if (instant || box.dataset.uid !== String(m.uid)) this.shownHp[side] = m.hp;
    box.dataset.uid = m.uid;
    this.paintHp(side);
    if (side === 0) R.info[0].querySelector(".xp i").style.width = xpProgress(m) * 100 + "%";
  }

  paintHp(side) {
    const m = this.b.mon(side), box = R.info[side];
    const f = Math.max(0, this.shownHp[side]) / m.stats[0];
    const bar = box.querySelector(".bar i");
    bar.style.width = f * 100 + "%";
    bar.style.background = barColor(f);
    if (side === 0) box.querySelector(".hpnum").textContent = `${Math.max(0, Math.ceil(this.shownHp[0]))} / ${m.stats[0]}`;
  }

  async animateHp(side) {
    const m = this.b.mon(side);
    const from = this.shownHp[side], to = Math.max(0, m.hp);
    if (from === to) { this.renderInfo(side, false); return; }
    const dur = animOn() ? Math.min(1100, 350 + (Math.abs(to - from) / m.stats[0]) * 900) : 120;
    const t0 = performance.now();
    await new Promise((res) => {
      const tick = (t) => {
        const k = Math.min(1, (t - t0) / dur);
        this.shownHp[side] = from + (to - from) * k;
        this.paintHp(side);
        if (k < 1) requestAnimationFrame(tick); else res();
      };
      requestAnimationFrame(tick);
    });
    this.shownHp[side] = to;
    this.renderInfo(side, false);
  }

  setBackground() {
    const env = this.opts.env || {};
    R.bg.className = "bbg " + (env.scene || "grass") + (env.night ? " night" : "");
  }

  // --- animations ---
  async anim(type, side, extra) {
    const sp = R.spot[side], mon = R.mon[side];
    const on = animOn();
    const A = (elm, frames, ms, o = {}) => (on ? elm.animate(frames, { duration: ms, easing: "ease-out", ...o }).finished : Promise.resolve());
    const dirX = side === 0 ? 1 : -1;
    switch (type) {
      case "sendout": {
        const m = this.b.mon(side);
        drawMon(mon, m);
        mon.style.opacity = "1";
        R.info[side].classList.add("show");
        this.renderInfo(side, true);
        if (side === 1 && !this.b.wild) {
          await A(R.trainer, [{ transform: "translateX(0)", opacity: 1 }, { transform: "translateX(120%)", opacity: 0 }], 350);
          R.trainer.style.opacity = "0";
        }
        sfx("throw");
        await A(mon, [{ transform: "scale(0.1)", filter: "brightness(4)", opacity: 0.3 }, { transform: "scale(1.08)", filter: "brightness(1.6)", opacity: 1 }, { transform: "scale(1)", filter: "none" }], 420);
        if (m.shiny) { this.sparkle(side, "#ffe066"); await sleep(on ? 300 : 0); }
        break;
      }
      case "recall":
        await A(mon, [{ transform: "scale(1)", filter: "none" }, { transform: "scale(0.1)", filter: "brightness(4)", opacity: 0 }], 320);
        mon.style.opacity = "0";
        break;
      case "attack": {
        const move = extra?.move;
        if (move && move.cat === "X") { await this.anim("status", side, extra); break; }
        await A(mon, [{ transform: "translate(0,0)" }, { transform: `translate(${dirX * 18}%, ${-dirX * 6}%)` }, { transform: "translate(0,0)" }], 260);
        break;
      }
      case "hit": {
        const eff = extra?.eff ?? 1;
        sfx(eff > 1 ? "superhit" : eff < 1 ? "weakhit" : "hit");
        const color = TYPE_COLORS[extra?.move?.type] || "#fff";
        this.burst(side, color, eff > 1 ? 16 : 10);
        await A(mon, [{ opacity: 1 }, { opacity: 0.1 }, { opacity: 1 }, { opacity: 0.1 }, { opacity: 1 }], 420, { easing: "steps(5)" });
        if (extra?.crit && on) R.root.animate([{ transform: "translate(0,0)" }, { transform: "translate(-6px,3px)" }, { transform: "translate(5px,-3px)" }, { transform: "translate(0,0)" }], { duration: 220 });
        break;
      }
      case "status": {
        const st = extra?.st;
        const color = st ? STATUS_COLOR[st] || "#c8a0ff" : TYPE_COLORS[extra?.move?.type] || "#c8a0ff";
        if (st) sfx("status");
        this.sparkle(side, color);
        await A(mon, [{ filter: "none" }, { filter: `drop-shadow(0 0 14px ${color}) brightness(1.3)` }, { filter: "none" }], 520);
        this.renderInfo(side, false);
        break;
      }
      case "stat": {
        sfx(extra?.up ? "stat" : "statdown");
        const arrows = el("div", "statfx " + (extra?.up ? "up" : "down"), extra?.up ? "▲▲▲" : "▼▼▼");
        sp.appendChild(arrows);
        await A(arrows, [{ transform: `translateY(${extra?.up ? 30 : -30}px)`, opacity: 0 }, { opacity: 1 }, { transform: `translateY(${extra?.up ? -30 : 30}px)`, opacity: 0 }], 600);
        arrows.remove();
        break;
      }
      case "faint":
        sfx("faint");
        await A(mon, [{ transform: "translateY(0)", opacity: 1 }, { transform: "translateY(60%)", opacity: 0 }], 500, { easing: "ease-in" });
        mon.style.opacity = "0";
        R.info[side].classList.remove("show");
        break;
      case "throw": {
        sfx("throw");
        const orb = R.orb;
        orb.style.opacity = "1";
        await A(orb, [{ transform: "translate(-260%, 420%) scale(1.4) rotate(0)" }, { transform: "translate(-120%, -60%) scale(1.6) rotate(360deg)", offset: 0.6 }, { transform: "translate(0, 0) scale(1.6) rotate(720deg)" }], 600, { easing: "linear" });
        await A(mon, [{ transform: "scale(1)", filter: "brightness(1)" }, { transform: "scale(0.05)", filter: "brightness(5)", opacity: 0 }], 300);
        mon.style.opacity = "0";
        await A(orb, [{ transform: "translateY(0) scale(1.6)" }, { transform: "translateY(260%) scale(1.6)" }], 300, { easing: "ease-in", fill: "forwards" });
        orb.style.transform = "translateY(260%) scale(1.6)";
        break;
      }
      case "shake":
        await sleep(on ? 350 : 0);
        sfx("shake");
        await A(R.orb, [{ transform: "translateY(260%) scale(1.6) rotate(0)" }, { transform: "translateY(260%) scale(1.6) rotate(-25deg)" }, { transform: "translateY(260%) scale(1.6) rotate(20deg)" }, { transform: "translateY(260%) scale(1.6) rotate(0)" }], 420);
        break;
      case "caught":
        await sleep(on ? 300 : 0);
        sfx("catch");
        this.sparkle(1, "#ffe066");
        R.orb.style.filter = "brightness(0.6)";
        await sleep(on ? 600 : 0);
        break;
      case "break":
        R.orb.style.opacity = "0"; R.orb.style.transform = ""; R.orb.style.filter = "";
        mon.style.opacity = "1";
        await A(mon, [{ transform: "scale(0.1)", filter: "brightness(4)" }, { transform: "scale(1)", filter: "none" }], 300);
        break;
      case "trainerback":
        R.trainer.style.opacity = "1";
        await A(R.trainer, [{ transform: "translateX(120%)", opacity: 0 }, { transform: "translateX(0)", opacity: 1 }], 400);
        break;
    }
  }

  burst(side, color, n = 10) {
    if (!animOn()) return;
    const sp = R.spot[side];
    for (let i = 0; i < n; i++) {
      const p = el("i", "particle");
      p.style.background = color;
      sp.appendChild(p);
      const a = Math.random() * Math.PI * 2, d = 30 + Math.random() * 50;
      p.animate([{ transform: "translate(-50%,-50%) scale(1)", opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d}px)) scale(0.2)`, opacity: 0 }], { duration: 450 + Math.random() * 200, easing: "ease-out" }).finished.then(() => p.remove());
    }
  }

  sparkle(side, color) {
    if (!animOn()) return;
    const sp = R.spot[side];
    for (let i = 0; i < 8; i++) {
      const p = el("i", "sparkle", "✦");
      p.style.color = color;
      p.style.left = 20 + Math.random() * 60 + "%";
      p.style.top = 20 + Math.random() * 50 + "%";
      sp.appendChild(p);
      p.animate([{ transform: "scale(0)", opacity: 0 }, { transform: "scale(1.3)", opacity: 1, offset: 0.4 }, { transform: "scale(0) translateY(-20px)", opacity: 0 }], { duration: 700, delay: i * 60 }).finished.then(() => p.remove());
    }
  }

  // --- menus in the pad area ---
  showPrompt(text) {
    const box = $("#dialog");
    box.classList.remove("hidden");
    box.classList.add("battle");
    box.querySelector(".text").textContent = text;
    box.querySelector(".next").style.visibility = "hidden";
  }

  grid(buttons, { cols = 2, cls = "", cancel = true, start = 0 } = {}) {
    // buttons: [{ html, cls, style, disabled }]
    const wrap = bmenu();
    wrap.innerHTML = "";
    wrap.className = "bmenu show " + cls;
    let sel = Math.min(start, buttons.length - 1);
    const btns = buttons.map((b, i) => {
      const e = el("button", "bbtn " + (b.cls || ""), b.html);
      if (b.style) e.setAttribute("style", b.style);
      if (b.disabled) e.classList.add("disabled");
      e.addEventListener("click", (ev) => { ev.stopPropagation(); pick(i); });
      wrap.appendChild(e);
      return e;
    });
    let back = null;
    if (cancel) {
      back = el("button", "bbtn back", "‹ Back");
      back.addEventListener("click", (ev) => { ev.stopPropagation(); pick(-1); });
      wrap.appendChild(back);
    }
    const paint = () => btns.forEach((b, i) => b.classList.toggle("sel", i === sel));
    paint();
    let resolve;
    const pick = (i) => {
      if (i >= 0 && buttons[i].disabled) { sfx("bump"); return; }
      sfx(i < 0 ? "back" : "select");
      popHandler(h);
      wrap.className = "bmenu";
      resolve(i);
    };
    const mv = (d) => { sel = (sel + d + btns.length) % btns.length; paint(); sfx("move"); };
    const h = {
      up: () => mv(-cols), down: () => mv(cols), left: () => mv(-1), right: () => mv(1),
      a: () => pick(sel), b: () => { if (cancel) pick(-1); }, menu: () => {},
    };
    pushHandler(h);
    return new Promise((r) => (resolve = r));
  }

  async moveMenu() {
    const b = this.b, me = b.mon(0), foe = b.mon(1);
    const foeTypes = SPECIES[foe.sp].t;
    const buttons = me.moves.map((mv) => {
      const M = MOVES[mv.id];
      const eff = M.cat === "X" ? null : effectiveness(M.type, foeTypes);
      const hint = eff === null ? "" : eff === 0 ? '<span class="eff no">No effect</span>' : eff > 1 ? '<span class="eff up">Super effective</span>' : eff < 1 ? '<span class="eff down">Not very effective</span>' : "";
      const cat = M.cat === "P" ? "Physical" : M.cat === "S" ? "Special" : "Status";
      const pow = M.power ? `Pow ${M.fixed ? "=Lv" : M.power}` : "—";
      return {
        html: `<span class="mname">${esc(M.name)}</span><span class="mmeta">${M.type} · ${cat}</span><span class="mmeta">${pow} · Acc ${M.acc ?? "—"} · <b>PP ${mv.pp}/${mv.max}</b></span>${hint}`,
        cls: "move" + (mv.pp <= 0 ? " empty" : ""),
        style: `--tc:${TYPE_COLORS[M.type]}`,
        disabled: mv.pp <= 0,
      };
    });
    this.showPrompt(`Choose a move for ${displayName(me)}.`);
    return this.grid(buttons, { cls: "moves", start: this.lastMove || 0 });
  }

  // --- engine interface ---
  makeUI() {
    const sc = this;
    return {
      start: async (b) => { sc.b = b; await sc.start(); },
      say: (t) => {
        const speed = game.state.options.textSpeed ?? 2;
        const k = [1.6, 1.3, 1, 0.7, 0.5][speed] || 1;
        return say(t, { battle: true, auto: Math.round(Math.min(2400, 650 + t.length * 24) * k) });
      },
      hp: (side) => sc.animateHp(side),
      anim: (type, side, extra) => sc.anim(type, side, extra),
      refresh: async () => { sc.renderInfo(0, false); sc.renderInfo(1, false); },
      chooseAction: (b) => sc.chooseAction(b),
      chooseSwitch: (b, forced) => sc.chooseSwitch(b, forced),
      learnMove: (m, mv) => sc.learnMove(m, mv),
      useItemOn: async (itemId, target) => {
        const msg = useHealItem(target, itemId);
        if (!msg) await sc.makeUI().say("It won't have any effect.");
        return msg;
      },
      xp: (m, n) => sc.animateXp(m, n),
      levelUp: (m, ev, isActive) => sc.levelUp(m, ev, isActive),
      foeSwitching: (b, next) => sc.foeSwitching(b, next),
      end: async () => {},
    };
  }

  async start() {
    const b = this.b, o = this.opts;
    build();
    this.setBackground();
    R.root.classList.remove("hidden");
    R.mon[0].style.opacity = "0";
    R.mon[1].style.opacity = "0";
    R.orb.style.opacity = "0"; R.orb.style.transform = ""; R.orb.style.filter = "";
    R.info[0].classList.remove("show"); R.info[1].classList.remove("show");
    R.lv.classList.add("hidden");
    const tg = R.trainer.getContext("2d");
    tg.clearRect(0, 0, 64, 80);
    R.trainer.style.opacity = "0";
    if (b.trainer) {
      tg.imageSmoothingEnabled = false;
      tg.drawImage(charCanvas(LOOKS[o.look] || LOOKS.ace, "down", 0), 0, 0, 64, 80);
      R.trainer.style.opacity = "1";
    } else {
      drawMon(R.mon[1], b.mon(1));
      R.mon[1].style.opacity = "1";
      R.info[1].classList.add("show");
      this.renderInfo(1, true);
    }
    markSeen(b.mon(1).sp);
    sfx("encounter");
    // screen-wipe in
    if (animOn()) await R.root.animate([{ clipPath: "circle(0% at 50% 50%)" }, { clipPath: "circle(75% at 50% 50%)" }], { duration: 450, easing: "ease-in" }).finished;
    if (!b.trainer && animOn()) await R.mon[1].animate([{ transform: "translateX(-140%)" }, { transform: "translateX(0)" }], { duration: 500, easing: "ease-out" }).finished;
    if (!b.trainer && b.mon(1).shiny) { this.sparkle(1, "#ffe066"); await sleep(400); }
  }

  async chooseAction(b) {
    const me = b.mon(0);
    // record sightings of each foe sent out
    markSeen(b.mon(1).sp);
    const st = game.state;
    if (b.wild && !st.flags.tip_catch && Object.keys(st.bag).some((id) => ITEMS[id]?.kind === "orb")) {
      st.flags.tip_catch = true;
      await say(["Tip: to catch a wild animon, first weaken it with attacks.", "Then tap Bag → Orbs and throw an orb. Lower HP, sleep or paralysis make it much easier!"], { battle: true });
    }
    for (;;) {
      this.renderInfo(0, false); this.renderInfo(1, false);
      this.showPrompt(`What will ${displayName(me)} do?`);
      const orbs = Object.entries(st.bag).filter(([id]) => ITEMS[id]?.kind === "orb").reduce((a, [, n]) => a + n, 0);
      const bagLabel = b.wild ? `Bag<small class="sublbl">Catch · ${orbs} orb${orbs === 1 ? "" : "s"}</small>` : "Bag";
      const i = await this.grid([
        { html: "Fight", cls: "act fight" }, { html: bagLabel, cls: "act bag" },
        { html: "Animon", cls: "act party" }, { html: "Run", cls: "act run" + (b.trainer ? " dim" : "") },
      ], { cancel: false, start: this.lastAct || 0 });
      this.lastAct = i;
      if (i === 0) {
        if (me.moves.every((m) => m.pp <= 0)) {
          await this.makeUI().say(`${displayName(me)} has no moves left!`);
          return { type: "move", index: -1 };
        }
        const mi = await this.moveMenu();
        if (mi >= 0) { this.lastMove = mi; return { type: "move", index: mi }; }
      } else if (i === 1) {
        const r = await this.battleBag(b);
        if (r) return r;
      } else if (i === 2) {
        const idx = await this.pickParty(b, false);
        if (idx >= 0) return { type: "switch", index: idx };
      } else if (i === 3) {
        return { type: "run" };
      }
    }
  }

  async battleBag(b) {
    hideDialog();
    const res = await bagPicker({ battle: true, wild: b.wild });
    if (!res) return null;
    const it = ITEMS[res];
    if (it.kind === "orb" || it.kind === "escape") return { type: "item", item: res };
    // pick a target from the party
    const party = game.state.party;
    const idx = await partyPicker({
      title: `Use ${it.name} on…`,
      filter: (m) => (it.kind === "revive" ? m.hp <= 0 : m.hp > 0),
    });
    if (idx < 0) return null;
    return { type: "item", item: res, target: idx, targetMon: party[idx] };
  }

  async pickParty(b, forced) {
    hideDialog();
    const party = game.state.party;
    const active = b.sides[0].active;
    for (;;) {
      const idx = await partyPicker({ title: forced ? "Choose the next animon" : "Choose an animon", forced, highlight: active });
      if (idx < 0) return -1;
      const m = party[idx];
      const opt = await choose(["Switch in", "Summary", "Cancel"], { cls: "right" });
      if (opt === 1) { await monSummary(m); continue; }
      if (opt !== 0) continue;
      if (m.hp <= 0) { await say(`${displayName(m)} has no energy left to battle!`); continue; }
      if (idx === active) { await say(`${displayName(m)} is already in battle!`); continue; }
      return idx;
    }
  }

  async chooseSwitch(b, forced) {
    return this.pickParty(b, forced);
  }

  async foeSwitching(b, next) {
    const party = game.state.party;
    const others = party.filter((m, i) => m.hp > 0 && i !== b.sides[0].active);
    if (!others.length || game.state.options.battleStyle === "set") return;
    const foeName = displayName(b.sides[1].party[next]);
    const i = await ask(`${b.trainer.title} is about to send in ${foeName}. Switch your animon?`, ["Yes", "No"], { battle: true });
    if (i !== 0) return;
    const idx = await this.pickParty(b, false);
    if (idx >= 0) await b.doSwitch(0, idx);
  }

  async learnMove(m, mv) {
    return teachMove(m, mv, { pickOnly: true, battle: true });
  }

  async animateXp(m, levels) {
    const bar = R.info[0].querySelector(".xp i");
    const fill = (to, ms) => (animOn() ? bar.animate([{ width: bar.style.width }, { width: to * 100 + "%" }], { duration: ms, easing: "linear" }).finished.then(() => (bar.style.width = to * 100 + "%")) : (bar.style.width = to * 100 + "%"));
    for (let i = 0; i < levels; i++) { await fill(1, 400); bar.style.width = "0%"; }
    await fill(xpProgress(m), 450);
  }

  async levelUp(m, ev, isActive) {
    sfx("levelup");
    if (isActive) this.renderInfo(0, false);
    const labels = ["HP", "Attack", "Defense", "Sp. Atk", "Sp. Def", "Speed"];
    R.lv.innerHTML = `<div class="lvh">${esc(displayName(m))} · Lv ${ev.lvl}</div>` + labels.map((l, i) => `<div class="lvr"><span>${l}</span><b>${ev.after[i]}</b><i>+${ev.after[i] - ev.before[i]}</i></div>`).join("");
    R.lv.classList.remove("hidden");
    await say(`${displayName(m)} grew to Lv ${ev.lvl}!`, { battle: true });
    R.lv.classList.add("hidden");
  }
}

// Runs a battle. opts: { wild, trainer, foeParty, env, look, music }
export async function runBattle(opts) {
  build();
  const st = game.state;
  const sc = new Scene(opts);
  music(opts.music || (opts.trainer ? (opts.trainer.leader || opts.trainer.elite || opts.trainer.champion ? "gym" : "trainer") : "battle"));
  document.body.classList.add("in-battle");
  const b = new Battle({
    ui: sc.makeUI(),
    wild: !!opts.wild,
    trainer: opts.trainer || null,
    env: opts.env || {},
    bag: { take: (id) => takeItem(id) },
    playerParty: st.party,
    foeParty: opts.foeParty,
    canRun: opts.canRun,
  });
  sc.b = b;
  const result = await b.run();
  if (result === "caught") markCaught(b.caught.sp);
  if (result === "win" && opts.trainer) { music("victory"); }
  await sleep(250);
  hideDialog();
  $("#dialog").classList.remove("battle");
  bmenu().className = "bmenu";
  if (animOn()) await R.root.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300 }).finished;
  R.root.classList.add("hidden");
  document.body.classList.remove("in-battle");
  // clear volatile battle-only state
  for (const m of st.party) { if (m.status === "tox") m.status = "psn"; }
  return { result, battle: b };
}

// ---------------------------------------------------------------- evolution
export async function evolutionScene(mon, toId) {
  // Menus may be open (e.g. evolving from the Bag): hide them while the scene plays.
  const covered = [...document.querySelectorAll("#sheets .sheet")];
  covered.forEach((e) => (e.style.visibility = "hidden"));
  build();
  R.spot[0].style.visibility = "hidden";
  try { return await evolutionInner(mon, toId); }
  finally { covered.forEach((e) => (e.style.visibility = "")); R.spot[0].style.visibility = ""; }
}

async function evolutionInner(mon, toId) {
  build();
  const from = SPECIES[mon.sp], to = SPECIES[toId];
  R.root.classList.remove("hidden");
  R.bg.className = "bbg evo";
  R.info[0].classList.remove("show"); R.info[1].classList.remove("show");
  R.mon[0].style.opacity = "0"; R.trainer.style.opacity = "0"; R.orb.style.opacity = "0";
  const cv = R.mon[1];
  cv.style.opacity = "1";
  drawMon(cv, mon);
  R.spot[1].classList.add("center");
  await say(`What? ${displayName(mon)} is evolving!`);
  let cancelled = false;
  const h = { b: () => { cancelled = true; }, a: () => {} };
  pushHandler(h);
  const tmp = { ...mon, sp: toId };
  const g = cv.getContext("2d");
  let delay = 420;
  for (let i = 0; i < 14 && !cancelled; i++) {
    g.clearRect(0, 0, cv.width, cv.height);
    g.drawImage(animonCanvas(i % 2 ? toId : mon.sp, cv.width, mon.shiny, true), 0, 0);
    cv.style.filter = "brightness(0) invert(1) drop-shadow(0 0 12px #fff)";
    sfx("move");
    await sleep(delay);
    delay = Math.max(70, delay * 0.82);
  }
  popHandler(h);
  cv.style.filter = "";
  if (cancelled) {
    drawMon(cv, mon);
    await say(`Huh? ${displayName(mon)} stopped evolving!`);
    R.spot[1].classList.remove("center");
    R.root.classList.add("hidden");
    hideDialog();
    return false;
  }
  const oldName = displayName(mon);
  const learn = evolve(mon, toId);
  markCaught(toId);
  drawMon(cv, tmp);
  sfx("levelup");
  if (animOn()) await cv.animate([{ filter: "brightness(5)" }, { filter: "none" }], { duration: 600 }).finished;
  await say(`Congratulations! Your ${oldName} evolved into ${to.name}!`);
  for (const mv of learn) await teachMove(mon, mv);
  R.spot[1].classList.remove("center");
  R.root.classList.add("hidden");
  hideDialog();
  void from;
  return true;
}
