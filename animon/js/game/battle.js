// Battle engine. Pure game logic; everything visual goes through `ui`
// (an object of async callbacks), so the same code drives the real battle
// screen and the headless balance simulator.
import { SPECIES } from "../data/species.js";
import { MOVES } from "../data/moves.js";
import { ITEMS } from "../data/items.js";
import { effectiveness } from "../data/types.js";
import { displayName, xpReward, addXp, addBond, makeMove } from "./monster.js";

const STRUGGLE = { id: "struggle", name: "Struggle", type: "None", cat: "P", power: 50, acc: null, pp: 1, recoil: 0.25 };
const STAGE_KEYS = ["atk", "def", "spa", "spd", "spe", "acc", "eva"];
const STAT_IDX = { atk: 1, def: 2, spa: 3, spd: 4, spe: 5 };
const STAT_NAME = { atk: "Attack", def: "Defense", spa: "Sp. Atk", spd: "Sp. Def", spe: "Speed", acc: "accuracy", eva: "evasiveness" };
const STATUS_TEXT = {
  brn: ["was burned!", "is already burned."], psn: ["was poisoned!", "is already poisoned."],
  tox: ["was badly poisoned!", "is already poisoned."], par: ["is paralyzed! It may be unable to move!", "is already paralyzed."],
  slp: ["fell asleep!", "is already asleep."], frz: ["was frozen solid!", "is already frozen."],
};

const rand = () => Math.random();
const chance = (pct) => rand() * 100 < pct;

export function newVolatile() {
  return { st: Object.fromEntries(STAGE_KEYS.map((k) => [k, 0])), conf: 0, seeded: false, regen: false,
    protect: false, protectRun: 0, flinch: false, tox: 0, firebrand: false, firstTurn: true };
}

export function stageMul(s) { return s >= 0 ? (2 + s) / 2 : 2 / (2 - s); }
export function accMul(s) { return s >= 0 ? (3 + s) / 3 : 3 / (3 - s); }

export function effStat(mon, v, key) {
  let val = mon.stats[STAT_IDX[key]] * stageMul(v.st[key]);
  if (key === "atk" && mon.ability === "guts" && mon.status) val *= 1.5;
  if (key === "spe") {
    if (mon.status === "par") val *= 0.5;
    if (mon.ability === "quickfeet" && mon.status) val *= 1.5;
  }
  return Math.max(1, Math.floor(val));
}

function isImmune(move, def) {
  if (move.cat === "X") return false;
  if (move.type === "Earth" && def.ability === "hover") return "hover";
  if (move.type === "Water" && def.ability === "sponge") return "absorb";
  if (move.type === "Volt" && def.ability === "lightningrod") return "absorb";
  if (move.type === "Fire" && def.ability === "firebrand") return "firebrand";
  if (move.type !== "None" && effectiveness(move.type, SPECIES[def.sp].t) === 0) return "type";
  return false;
}

// Damage for one hit. opts: { crit, roll } (roll 0.85-1).
export function calcDamage(att, av, def, dv, move, opts = {}) {
  if (move.fixed === "level") return att.lvl;
  const phys = move.cat === "P";
  const crit = !!opts.crit;
  const aKey = phys ? "atk" : "spa", dKey = phys ? "def" : "spd";
  const aStage = crit ? Math.max(0, av.st[aKey]) : av.st[aKey];
  const dStage = crit ? Math.min(0, dv.st[dKey]) : dv.st[dKey];
  let A = att.stats[STAT_IDX[aKey]] * stageMul(aStage);
  if (phys && att.ability === "guts" && att.status) A *= 1.5;
  const D = def.stats[STAT_IDX[dKey]] * stageMul(dStage);
  let power = move.power;
  if (att.ability === "technician" && power <= 60) power *= 1.5;
  let dmg = Math.floor(Math.floor(Math.floor((2 * att.lvl) / 5 + 2) * power * A / D) / 50) + 2;
  const types = SPECIES[att.sp].t;
  if (types.includes(move.type)) dmg *= att.ability === "specialist" ? 2 : 1.5;
  const eff = move.type === "None" ? 1 : effectiveness(move.type, SPECIES[def.sp].t);
  dmg *= eff;
  if (crit) dmg *= 1.5;
  dmg *= opts.roll ?? (0.85 + rand() * 0.15);
  if (phys && att.status === "brn" && att.ability !== "guts") dmg *= 0.5;
  if (att.ability === "bruteforce" && phys) dmg *= 1.2;
  if (att.ability === "laststand" && move.type === types[0] && att.hp <= att.stats[0] / 3) dmg *= 1.5;
  if (att.ability === "firebrand" && av.firebrand && move.type === "Fire") dmg *= 1.5;
  if (att.held === "powerband" && phys) dmg *= 1.1;
  if (att.held === "wiselens" && !phys) dmg *= 1.1;
  if (def.ability === "thickhide" && eff > 1) dmg *= 0.75;
  if (def.ability === "blubber" && (move.type === "Fire" || move.type === "Ice")) dmg *= 0.5;
  return Math.max(1, Math.floor(dmg));
}

export class Battle {
  constructor(o) {
    this.ui = o.ui;
    this.wild = !!o.wild;
    this.trainer = o.trainer || null;
    this.env = o.env || {};
    this.bag = o.bag || null;
    this.canRun = o.canRun ?? this.wild;
    this.sides = [
      { party: o.playerParty, active: o.playerParty.findIndex((m) => m.hp > 0), v: newVolatile(), player: true },
      { party: o.foeParty, active: 0, v: newVolatile(), player: false, items: [...(this.trainer?.items || [])] },
    ];
    this.turn = 0;
    this.participants = new Set();
    this.runAttempts = 0;
    this.result = null;
    this.leveled = new Set();
    this.caught = null;
    this.forageFinds = [];
  }

  mon(side) { const s = this.sides[side]; return s.party[s.active]; }
  name(side) {
    const m = this.mon(side);
    if (side === 0) return displayName(m);
    return (this.wild ? "The wild " : "Foe ") + displayName(m);
  }
  alive(side) { return this.sides[side].party.filter((m) => m.hp > 0).length; }

  async say(t) { await this.ui.say(t); }

  async run() {
    const ui = this.ui;
    await ui.start?.(this);
    if (this.wild) await this.say(`A wild ${displayName(this.mon(1))} appeared!`);
    else {
      await this.say(this.trainer.intro || `${this.trainer.title} wants to battle!`);
      await ui.anim("sendout", 1);
      await this.say(`${this.trainer.title} sent out ${displayName(this.mon(1))}!`);
    }
    await ui.anim("sendout", 0);
    await this.say(`Go, ${displayName(this.mon(0))}!`);
    this.participants.add(this.mon(0).uid);
    await this.entryAbility(0);
    await this.entryAbility(1);

    while (!this.result) {
      this.turn++;
      if (this.turn > 200) {
        await this.say("The battle dragged on so long that both sides gave up!");
        this.result = "run";
        break;
      }
      const action = await ui.chooseAction(this);
      await this.playTurn(action);
    }
    await ui.end?.(this);
    return this.result;
  }

  async entryAbility(side) {
    const m = this.mon(side), foe = 1 - side;
    if (m.ability === "intimidate") {
      await this.say(`${this.name(side)}'s Intimidate!`);
      await this.applyStages(foe, { atk: -1 });
    } else if (m.ability === "overawe") {
      await this.say(`${this.name(side)} overawes its foe!`);
      await this.applyStages(foe, { atk: -1, spa: -1 });
    }
  }

  foeChoice() {
    const side = this.sides[1];
    const me = this.mon(1);
    // trainers heal when low
    if (this.trainer && side.items.length && me.hp < me.stats[0] * 0.25 && rand() < 0.6) {
      return { type: "item", item: side.items[0] };
    }
    return { type: "move", index: chooseAIMove(this, 1, this.trainer ? this.trainer.ai ?? 1 : 0) };
  }

  order(a0, a1) {
    // returns [first, second] sides for the two move actions
    const p = (side, act) => {
      if (act.type !== "move") return 10;
      const m = this.mon(side);
      const mv = act.index < 0 ? STRUGGLE : MOVES[m.moves[act.index].id];
      return mv.prio || 0;
    };
    const p0 = p(0, a0), p1 = p(1, a1);
    if (p0 !== p1) return p0 > p1 ? [0, 1] : [1, 0];
    let s0 = effStat(this.mon(0), this.sides[0].v, "spe"), s1 = effStat(this.mon(1), this.sides[1].v, "spe");
    if (this.mon(0).held === "swiftfeather" && chance(20)) s0 = 1e9;
    if (this.mon(1).held === "swiftfeather" && chance(20)) s1 = 1e9;
    if (s0 === s1) return rand() < 0.5 ? [0, 1] : [1, 0];
    return s0 > s1 ? [0, 1] : [1, 0];
  }

  async playTurn(action) {
    for (const s of this.sides) { s.v.protect = false; s.v.flinch = false; }
    const foeAct = this.foeChoice();

    // Non-move actions resolve first.
    if (action.type === "run") {
      if (await this.tryRun(action.pellet)) { this.result = "run"; return; }
    } else if (action.type === "switch") {
      await this.doSwitch(0, action.index);
    } else if (action.type === "item") {
      const done = await this.playerItem(action);
      if (this.result) return;
      if (done === false) { this.turn--; return; }
    }
    if (foeAct.type === "item") await this.foeItem(foeAct.item);

    const acts = [action, foeAct];
    if (action.type === "move") {
      const [first, second] = this.order(action, foeAct.type === "move" ? foeAct : { type: "item" });
      for (const side of [first, second]) {
        if (acts[side].type !== "move") continue;
        if (this.mon(side).hp <= 0 || this.mon(1 - side).hp <= 0) continue;
        await this.useMove(side, acts[side].index);
        if (await this.checkFaints()) return;
      }
    } else if (foeAct.type === "move" && this.mon(1).hp > 0 && this.mon(0).hp > 0) {
      await this.useMove(1, foeAct.index);
      if (await this.checkFaints()) return;
    }
    await this.endOfTurn();
    await this.checkFaints();
    for (const s of this.sides) s.v.firstTurn = false;
  }

  async tryRun(pellet) {
    const me = this.mon(0), foe = this.mon(1);
    if (!this.canRun) { await this.say("There's no running from a trainer battle!"); return false; }
    this.runAttempts++;
    if (pellet || me.ability === "escapeartist") { await this.say("Got away safely!"); return true; }
    const a = effStat(me, this.sides[0].v, "spe"), b = effStat(foe, this.sides[1].v, "spe");
    const odds = (a * 128 / Math.max(1, b) + 30 * this.runAttempts) / 256;
    if (a >= b || rand() < odds) { await this.say("Got away safely!"); return true; }
    await this.say("Couldn't get away!");
    return false;
  }

  async doSwitch(side, index, forced = false) {
    const s = this.sides[side];
    const old = this.mon(side);
    if (!forced && old.hp > 0) {
      if (old.ability === "calmspirit" && old.status) { old.status = null; old.sleep = 0; }
      await this.say(side === 0 ? `${displayName(old)}, come back!` : `${this.trainer.title} withdrew ${displayName(old)}.`);
      await this.ui.anim("recall", side);
    }
    s.active = index;
    s.v = newVolatile();
    s.v.firstTurn = false;
    await this.ui.anim("sendout", side);
    await this.say(side === 0 ? `Go, ${displayName(this.mon(0))}!` : `${this.trainer.title} sent out ${displayName(this.mon(1))}!`);
    if (side === 0) this.participants.add(this.mon(0).uid);
    else this.participants = new Set([this.mon(0).uid]);
    await this.entryAbility(side);
  }

  async playerItem(action) {
    const it = ITEMS[action.item];
    if (it.kind === "orb") {
      if (!this.wild) {
        await this.say("You can't catch another trainer's animon!");
        return false;
      }
      this.bag.take(action.item);
      return this.throwOrb(action.item);
    }
    if (it.kind === "escape") {
      if (!this.wild) { await this.say("It won't work in a trainer battle!"); return false; }
      this.bag.take(action.item);
      await this.say("You threw a Smoke Pellet!");
      await this.tryRun(true);
      this.result = "run";
      return true;
    }
    const target = this.sides[0].party[action.target ?? this.sides[0].active];
    const msg = this.ui.useItemOn ? await this.ui.useItemOn(action.item, target) : null;
    if (!msg) return false;
    this.bag.take(action.item);
    await this.say(`You used ${it.name}.`);
    if (target === this.mon(0)) await this.ui.hp(0);
    await this.say(msg);
    await this.ui.refresh?.();
    return true;
  }

  async foeItem(itemId) {
    const it = ITEMS[itemId];
    const side = this.sides[1];
    side.items.shift();
    const m = this.mon(1);
    m.hp = Math.min(m.stats[0], m.hp + it.amount);
    await this.say(`${this.trainer.title} used a ${it.name}!`);
    await this.ui.hp(1);
  }

  async throwOrb(itemId) {
    const it = ITEMS[itemId];
    const foe = this.mon(1);
    const sp = SPECIES[foe.sp];
    let mod = it.rate;
    if (it.special === "dusk" && (this.env.night || this.env.cave)) mod = 3;
    if (it.special === "swift" && this.turn <= 1) mod = 4;
    if (it.special === "net" && (sp.t.includes("Water") || sp.t.includes("Bug"))) mod = 3;
    await this.say(`You threw a ${it.name}!`);
    await this.ui.anim("throw", 1);
    let shakes = 4;
    if (mod < 255) {
      const M = foe.stats[0];
      const statusMod = foe.status === "slp" || foe.status === "frz" ? 2.5 : foe.status ? 1.5 : 1;
      const a = ((3 * M - 2 * foe.hp) * sp.catchRate * mod) / (3 * M) * statusMod;
      if (a < 255) {
        const b = 1048560 / Math.sqrt(Math.sqrt(16711680 / Math.max(1, a)));
        shakes = 0;
        while (shakes < 4 && rand() * 65536 < b) shakes++;
      }
    }
    for (let i = 0; i < Math.min(3, shakes); i++) await this.ui.anim("shake", 1, i);
    if (shakes >= 4) {
      await this.ui.anim("caught", 1);
      await this.say(`Gotcha! ${displayName(foe)} was caught!`);
      foe.orb = itemId;
      this.caught = foe;
      this.result = "caught";
      await this.awardXp(foe);
      return true;
    }
    await this.ui.anim("break", 1);
    await this.say(["Oh no! It broke free!", "Aww! It appeared to be caught!", "Argh! Almost had it!", "Shoot! It was so close, too!"][shakes]);
    return true;
  }

  // ---------- Moves ----------
  async useMove(side, index) {
    const ui = this.ui;
    const att = this.mon(side), def = this.mon(1 - side);
    const av = this.sides[side].v, dv = this.sides[1 - side].v;
    let move;
    if (index < 0) move = STRUGGLE;
    else move = MOVES[att.moves[index].id];

    // status checks
    if (att.status === "slp") {
      if (att.sleep > 0) {
        att.sleep--;
        await ui.anim("status", side, { st: "slp" });
        await this.say(`${this.name(side)} is fast asleep.`);
        return;
      }
      att.status = null;
      await this.say(`${this.name(side)} woke up!`);
      await ui.refresh?.();
    }
    if (att.status === "frz") {
      if (chance(20) || move.type === "Fire") {
        att.status = null;
        await this.say(`${this.name(side)} thawed out!`);
        await ui.refresh?.();
      } else { await this.say(`${this.name(side)} is frozen solid!`); return; }
    }
    if (av.flinch && att.ability !== "focused") { await this.say(`${this.name(side)} flinched and couldn't move!`); return; }
    if (av.conf > 0) {
      av.conf--;
      if (av.conf === 0) await this.say(`${this.name(side)} snapped out of its confusion!`);
      else {
        await this.say(`${this.name(side)} is confused!`);
        if (chance(33)) {
          const dmg = calcDamage(att, av, att, av, { type: "None", cat: "P", power: 40 }, {});
          att.hp = Math.max(0, att.hp - dmg);
          await ui.anim("hit", side, { eff: 1 });
          await ui.hp(side);
          await this.say("It hurt itself in its confusion!");
          return;
        }
      }
    }
    if (att.status === "par" && chance(25)) { await this.say(`${this.name(side)} is paralyzed! It can't move!`); return; }

    if (index >= 0) att.moves[index].pp = Math.max(0, att.moves[index].pp - 1);
    if (index < 0) await this.say(`${this.name(side)} has no moves left!`);
    await this.say(`${this.name(side)} used ${move.name}!`);
    av.lastMove = move.id;

    if (move.protect) {
      const ok = rand() < 1 / 3 ** av.protectRun;
      if (ok) { av.protect = true; av.protectRun++; await ui.anim("status", side, { move }); await this.say(`${this.name(side)} is guarding itself!`); }
      else { av.protectRun = 0; await this.say("But it failed!"); }
      return;
    }
    av.protectRun = 0;

    const targetsFoe = move.cat !== "X" || move.st || move.conf || move.foe || move.seed;
    if (targetsFoe && dv.protect) {
      await ui.anim("attack", side, { move });
      await this.say(`${this.name(1 - side)} protected itself!`);
      return;
    }
    if (targetsFoe && move.acc != null) {
      let acc = move.acc * accMul(av.st.acc - dv.st.eva);
      if (att.ability === "keeneyes") acc *= 1.3;
      if (!chance(acc)) {
        await ui.anim("attack", side, { move, miss: true });
        await this.say(`${this.name(side)}'s attack missed!`);
        return;
      }
    }

    if (move.cat === "X") { await this.statusMove(side, move); return; }

    const imm = isImmune(move, def);
    if (imm) {
      await ui.anim("attack", side, { move, miss: true });
      if (imm === "absorb") {
        if (def.hp < def.stats[0]) {
          def.hp = Math.min(def.stats[0], def.hp + Math.floor(def.stats[0] / 4));
          await ui.hp(1 - side);
          await this.say(`${this.name(1 - side)} absorbed the attack and restored HP!`);
        } else await this.say(`${this.name(1 - side)} absorbed the attack!`);
      } else if (imm === "firebrand") {
        dv.firebrand = true;
        await this.say(`${this.name(1 - side)}'s Firebrand took in the flames!`);
      } else if (imm === "hover") await this.say(`${this.name(1 - side)} is floating out of reach!`);
      else await this.say(`It doesn't affect ${this.name(1 - side)}...`);
      return;
    }

    let hits = 1;
    if (move.hits) {
      const [a, b] = move.hits;
      if (a === b) hits = a;
      else { const r = rand(); hits = r < 0.35 ? 2 : r < 0.7 ? 3 : r < 0.85 ? 4 : 5; hits = Math.max(a, Math.min(b, hits)); }
      if (att.ability === "technician" && b >= 5) hits = Math.max(hits, 4);
    }
    const eff = move.type === "None" ? 1 : effectiveness(move.type, SPECIES[def.sp].t);
    let total = 0, landed = 0, critAny = false;
    await ui.anim("attack", side, { move });
    for (let h = 0; h < hits && def.hp > 0 && att.hp > 0; h++) {
      const cs = (move.crit || 0) + (att.ability === "sharpeye" ? 1 : 0);
      const crit = def.ability !== "hardshell" && !move.fixed && rand() < [1 / 24, 1 / 8, 1 / 2, 1][Math.min(3, cs)];
      const dmg = Math.min(def.hp, calcDamage(att, av, def, dv, move, { crit }));
      def.hp -= dmg; total += dmg; landed++;
      if (crit) critAny = true;
      await ui.anim("hit", 1 - side, { eff, crit, move });
      await ui.hp(1 - side);
      if (crit && hits > 1) await this.say("A critical hit!");
      // contact abilities
      if (move.cat === "P" && att.hp > 0) await this.contactEffects(side, def);
    }
    if (critAny && hits === 1) await this.say("A critical hit!");
    if (!move.fixed) {
      if (eff > 1) await this.say("It's super effective!");
      else if (eff < 1) await this.say("It's not very effective...");
    }
    if (hits > 1) await this.say(`Hit ${landed} time${landed > 1 ? "s" : ""}!`);

    if (move.drain && total > 0 && att.hp > 0) {
      const heal = Math.max(1, Math.floor(total * move.drain));
      att.hp = Math.min(att.stats[0], att.hp + heal);
      await ui.hp(side);
      await this.say(`${this.name(1 - side)} had its energy drained!`);
    }
    if (move.recoil && total > 0 && att.hp > 0) {
      const r = move.id === "struggle" ? att.stats[0] / 4 : total * move.recoil;
      att.hp = Math.max(0, att.hp - Math.max(1, Math.floor(r)));
      await ui.hp(side);
      await this.say(`${this.name(side)} is hurt by recoil!`);
    }
    if (def.hp <= 0 && att.hp > 0 && att.ability === "momentum") {
      await this.applyStages(side, { atk: 1 });
    }
    if (move.type === "Fire" && def.status === "frz" && def.hp > 0) {
      def.status = null;
      await this.say(`${this.name(1 - side)} thawed out!`);
      await ui.refresh?.();
    }
    // secondary effects
    const shielded = def.ability === "dustcoat";
    if (def.hp > 0 && !shielded) {
      if (move.st && chance(move.stc ?? 100)) await this.inflict(1 - side, move.st, true);
      if (move.conf && chance(move.conf)) await this.confuse(1 - side, true);
      if (move.flinch && chance(move.flinch)) dv.flinch = true; // only matters if the foe hasn't moved yet
      if (move.foe && chance(move.chance ?? 100)) await this.applyStages(1 - side, move.foe, true);
    }
    if (move.self && att.hp > 0 && chance(move.chance ?? 100)) await this.applyStages(side, move.self, true);
    await this.berryCheck(1 - side);
    await this.berryCheck(side);
  }

  async contactEffects(side, def) {
    const att = this.mon(side);
    const ab = def.ability;
    if (ab === "staticfur" && !att.status && chance(30)) await this.inflict(side, "par", true, `${this.name(1 - side)}'s Static Fur`);
    else if (ab === "emberskin" && !att.status && chance(30)) await this.inflict(side, "brn", true, `${this.name(1 - side)}'s Ember Skin`);
    else if (ab === "poisonspines" && !att.status && chance(30)) await this.inflict(side, "psn", true, `${this.name(1 - side)}'s Poison Spines`);
    else if (ab === "barbedhide") {
      att.hp = Math.max(0, att.hp - Math.max(1, Math.floor(att.stats[0] / 8)));
      await this.ui.hp(side);
      await this.say(`${this.name(side)} was hurt by ${this.name(1 - side)}'s Barbed Hide!`);
    }
  }

  async berryCheck(side) {
    const m = this.mon(side);
    if (m.hp > 0 && m.held === "goldberry" && m.hp < m.stats[0] / 2) {
      m.held = null;
      m.hp = Math.min(m.stats[0], m.hp + ITEMS.goldberry.amount);
      await this.ui.hp(side);
      await this.say(`${this.name(side)} ate its Golden Berry and restored HP!`);
    }
  }

  canHaveStatus(side, st) {
    const m = this.mon(side);
    const t = SPECIES[m.sp].t;
    if (m.status) return false;
    if ((st === "brn") && (t.includes("Fire") || m.ability === "radiant")) return false;
    if ((st === "psn" || st === "tox") && (t.includes("Toxic") || t.includes("Metal") || m.ability === "radiant")) return false;
    if (st === "par" && t.includes("Volt")) return false;
    if (st === "frz" && t.includes("Ice")) return false;
    if (st === "slp" && m.ability === "wakeful") return false;
    return true;
  }

  async inflict(side, st, quiet = false, source = null) {
    const m = this.mon(side);
    if (!this.canHaveStatus(side, st)) {
      if (!quiet) await this.say(m.status ? `${this.name(side)} ${STATUS_TEXT[m.status === "tox" ? "psn" : m.status][1]}` : `It doesn't affect ${this.name(side)}...`);
      return false;
    }
    m.status = st;
    if (st === "slp") m.sleep = 1 + Math.floor(rand() * 3);
    if (st === "tox") this.sides[side].v.tox = 0;
    await this.ui.anim("status", side, { st });
    await this.ui.refresh?.();
    await this.say(`${source ? source + ": " : ""}${this.name(side)} ${STATUS_TEXT[st][0]}`);
    return true;
  }

  async confuse(side, quiet = false) {
    const v = this.sides[side].v;
    if (v.conf > 0) { if (!quiet) await this.say(`${this.name(side)} is already confused!`); return false; }
    v.conf = 2 + Math.floor(rand() * 4);
    await this.ui.anim("status", side, { st: "conf" });
    await this.say(`${this.name(side)} became confused!`);
    return true;
  }

  async applyStages(side, changes, quiet = false) {
    const v = this.sides[side].v;
    let any = false;
    for (const [k, d] of Object.entries(changes)) {
      const before = v.st[k];
      const after = Math.max(-6, Math.min(6, before + d));
      if (after === before) {
        if (!quiet) await this.say(`${this.name(side)}'s ${STAT_NAME[k]} won't go any ${d > 0 ? "higher" : "lower"}!`);
        continue;
      }
      v.st[k] = after;
      any = true;
      await this.ui.anim("stat", side, { up: d > 0 });
      const mag = Math.abs(after - before) >= 2 ? (d > 0 ? " sharply" : " harshly") : "";
      await this.say(`${this.name(side)}'s ${STAT_NAME[k]}${mag} ${d > 0 ? "rose" : "fell"}!`);
    }
    return any;
  }

  async statusMove(side, move) {
    const me = this.mon(side);
    const v = this.sides[side].v, fv = this.sides[1 - side].v;
    let did = false;
    await this.ui.anim("status", move.self || move.heal || move.rest || move.regen ? side : 1 - side, { move });
    if (move.heal) {
      if (me.hp >= me.stats[0]) { await this.say(`${this.name(side)}'s HP is already full!`); return; }
      me.hp = Math.min(me.stats[0], me.hp + Math.floor(me.stats[0] * move.heal));
      await this.ui.hp(side);
      await this.say(`${this.name(side)} restored its HP!`);
      did = true;
    }
    if (move.rest) {
      if (me.hp >= me.stats[0] || me.ability === "wakeful") { await this.say("But it failed!"); return; }
      me.hp = me.stats[0]; me.status = "slp"; me.sleep = 2;
      await this.ui.hp(side); await this.ui.refresh?.();
      await this.say(`${this.name(side)} went into hibernation and became healthy!`);
      did = true;
    }
    if (move.regen) {
      if (v.regen) { await this.say("But it failed!"); return; }
      v.regen = true; did = true;
      await this.say(`${this.name(side)} surrounded itself with a veil of water!`);
    }
    if (move.seed) {
      if (fv.seeded || SPECIES[this.mon(1 - side).sp].t.includes("Plant")) { await this.say(`It doesn't affect ${this.name(1 - side)}...`); return; }
      fv.seeded = true; did = true;
      await this.say(`${this.name(1 - side)} was seeded!`);
    }
    if (move.st) did = (await this.inflict(1 - side, move.st)) || did;
    if (move.conf) did = (await this.confuse(1 - side)) || did;
    if (move.self) did = (await this.applyStages(side, move.self)) || did;
    if (move.foe) did = (await this.applyStages(1 - side, move.foe)) || did;
    if (!did && !move.st && !move.conf && !move.self && !move.foe) await this.say("But nothing happened!");
  }

  async endOfTurn() {
    for (const side of [0, 1]) {
      const m = this.mon(side), v = this.sides[side].v, foe = this.mon(1 - side);
      if (m.hp <= 0) continue;
      const max = m.stats[0];
      const hurt = async (n, msg) => { m.hp = Math.max(0, m.hp - Math.max(1, Math.floor(n))); await this.ui.hp(side); await this.say(msg); };
      const heal = async (n, msg) => { if (m.hp >= max) return; m.hp = Math.min(max, m.hp + Math.max(1, Math.floor(n))); await this.ui.hp(side); if (msg) await this.say(msg); };
      if (m.status === "brn") await hurt(max / 16, `${this.name(side)} is hurt by its burn!`);
      if (m.status === "psn" && m.hp > 0) await hurt(max / 8, `${this.name(side)} is hurt by poison!`);
      if (m.status === "tox" && m.hp > 0) { v.tox = Math.min(15, v.tox + 1); await hurt(max * v.tox / 16, `${this.name(side)} is hurt by poison!`); }
      if (v.seeded && m.hp > 0 && foe.hp > 0) {
        const n = Math.min(m.hp, Math.max(1, Math.floor(max / 8)));
        m.hp -= n; await this.ui.hp(side);
        foe.hp = Math.min(foe.stats[0], foe.hp + n); await this.ui.hp(1 - side);
        await this.say(`${this.name(side)}'s health is sapped by the seed!`);
      }
      if (m.hp <= 0) continue;
      if (v.regen) await heal(max / 16, `${this.name(side)} restored a little HP with its water veil.`);
      if (m.ability === "regrowth") await heal(max / 16, `${this.name(side)} regrew some HP.`);
      if (m.ability === "radiant") await heal(max / 8, `${this.name(side)} shines and restores HP.`);
      if (m.held === "berrypouch") await heal(max / 16, `${this.name(side)} snacked from its Berry Pouch.`);
      if (m.ability === "accelerate" && v.st.spe < 6) await this.applyStages(side, { spe: 1 }, true);
    }
  }

  // Returns true if the battle is over.
  async checkFaints() {
    const foe = this.mon(1), me = this.mon(0);
    if (foe.hp <= 0) {
      await this.ui.anim("faint", 1);
      await this.say(`${this.name(1)} fainted!`);
      await this.awardXp(foe);
      if (this.alive(1) === 0) {
        if (this.trainer) {
          await this.ui.anim("trainerback", 1);
          await this.say(`You defeated ${this.trainer.title}!`);
          if (this.trainer.lose) await this.say(this.trainer.lose);
        }
        this.result = "win";
        return true;
      }
      // trainer sends next
      const next = this.pickFoeReplacement();
      if (me.hp > 0) await this.ui.foeSwitching?.(this, next);
      await this.doSwitch(1, next, true);
    }
    if (me.hp <= 0) {
      await this.ui.anim("faint", 0);
      await this.say(`${displayName(me)} fainted!`);
      addBond(me, -5);
      this.participants.delete(me.uid);
      if (this.alive(0) === 0) {
        this.result = "lose";
        return true;
      }
      const idx = await this.ui.chooseSwitch(this, true);
      await this.doSwitch(0, idx, true);
    }
    return false;
  }

  pickFoeReplacement() {
    const party = this.sides[1].party;
    const ai = this.trainer?.ai ?? 1;
    const alive = party.map((m, i) => [m, i]).filter(([m]) => m.hp > 0);
    if (ai >= 2) {
      const me = this.mon(0);
      let best = alive[0][1], bestScore = -1e9;
      for (const [m, i] of alive) {
        let sc = 0;
        for (const t of SPECIES[m.sp].t) sc += Math.log2(effectiveness(t, SPECIES[me.sp].t) || 0.25);
        for (const t of SPECIES[me.sp].t) sc -= Math.log2(effectiveness(t, SPECIES[m.sp].t) || 0.25);
        if (sc > bestScore) { bestScore = sc; best = i; }
      }
      return best;
    }
    return alive[0][1];
  }

  async awardXp(foe) {
    const party = this.sides[0].party;
    const isTrainer = !!this.trainer;
    for (const m of party) {
      if (m.hp <= 0 || m.lvl >= 100) continue;
      const fought = this.participants.has(m.uid);
      let xp = xpReward(foe, m.lvl, isTrainer);
      if (!fought) xp = Math.floor(xp / 2);
      if (fought) addBond(m, 1);
      const isActive = m === this.mon(0);
      const before = m.lvl;
      if (fought) await this.say(`${displayName(m)} gained ${xp} XP!`);
      const levels = addXp(m, xp);
      if (isActive) await this.ui.xp?.(m, levels.length);
      if (!fought && levels.length) await this.say(`${displayName(m)} also gained XP and grew!`);
      for (const ev of levels) {
        this.leveled.add(m.uid);
        if (isActive) await this.ui.hp(0);
        await this.ui.levelUp?.(m, ev, isActive);
        for (const mv of ev.learn) await this.teach(m, mv);
      }
      if (m.lvl !== before) await this.ui.refresh?.();
    }
  }

  async teach(m, mv) {
    if (m.moves.some((x) => x.id === mv)) return;
    if (m.moves.length < 4) {
      m.moves.push(makeMove(mv));
      await this.say(`${displayName(m)} learned ${MOVES[mv].name}!`);
      return;
    }
    const idx = await this.ui.learnMove(m, mv);
    if (idx >= 0) {
      const old = m.moves[idx];
      m.moves[idx] = makeMove(mv);
      await this.say(`${displayName(m)} forgot ${MOVES[old.id].name} and learned ${MOVES[mv].name}!`);
    } else await this.say(`${displayName(m)} did not learn ${MOVES[mv].name}.`);
  }
}

// ---------- AI ----------
export function chooseAIMove(battle, side, level) {
  const me = battle.mon(side), foe = battle.mon(1 - side);
  const v = battle.sides[side].v, fv = battle.sides[1 - side].v;
  const usable = me.moves.map((m, i) => [m, i]).filter(([m]) => m.pp > 0);
  if (!usable.length) return -1;
  if (level <= 0) {
    // wild animons: mostly random, slight preference for damaging moves
    const dmg = usable.filter(([m]) => MOVES[m.id].cat !== "X");
    const pool = dmg.length && rand() < 0.7 ? dmg : usable;
    return pool[Math.floor(rand() * pool.length)][1];
  }
  const noise = level === 1 ? 40 : level === 2 ? 15 : 6;
  let best = usable[0][1], bestScore = -1e9;
  for (const [slot, i] of usable) {
    const mv = MOVES[slot.id];
    let score = 0;
    if (mv.cat !== "X") {
      if (isImmune(mv, foe)) score = -100;
      else {
        const d = calcDamage(me, v, foe, fv, mv, { roll: 0.925 }) * (mv.hits ? 3 : 1);
        const acc = (mv.acc ?? 100) / 100;
        score = Math.min(d, foe.hp) / foe.stats[0] * 100 * acc;
        if (d >= foe.hp) score += 40 + (mv.prio ? 20 : 0);
        if (mv.recoil && me.hp < me.stats[0] * 0.3) score -= 15;
      }
    } else {
      if (mv.st) score = battle.canHaveStatus(1 - side, mv.st) ? (mv.st === "slp" ? 45 : 32) : -60;
      if (mv.conf) score = fv.conf ? -60 : 22;
      if (mv.foe) { const k = Object.keys(mv.foe)[0]; score = fv.st[k] > -2 ? 16 : -30; }
      if (mv.self) { const k = Object.keys(mv.self)[0]; score = v.st[k] < 2 && me.hp > me.stats[0] * 0.5 ? 26 : -20; }
      if (mv.heal) score = me.hp < me.stats[0] * 0.4 ? 60 : me.hp < me.stats[0] * 0.65 ? 18 : -60;
      if (mv.rest) score = me.hp < me.stats[0] * 0.35 && !me.status ? 55 : -60;
      if (mv.protect) score = v.protectRun ? -40 : 6;
      if (mv.seed) score = fv.seeded ? -60 : 30;
      if (mv.regen) score = v.regen ? -60 : 20;
    }
    score += rand() * noise;
    if (score > bestScore) { bestScore = score; best = i; }
  }
  return best;
}
