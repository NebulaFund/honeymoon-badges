// Story scripts: buildings, gifts, trades, shops and rival battles.
// Each script is async (G, ctx) => void. G is the game controller from main.js.
import { SPECIES } from "../data/species.js";
import { ITEMS } from "../data/items.js";
import { game, addItem, takeItem, itemCount, healParty, markCaught, dexCounts } from "./state.js";
import { createMon, displayName } from "./monster.js";
import { say, ask, yesNo, choose, sheet, el, esc } from "./ui.js";
import { sfx } from "../engine/audio.js";
import { partyPicker, shopMenu, pcMenu, monIcon, typeChips, itemLabel } from "./menus.js";

const st = () => game.state;
export const PROF = "Prof. Hazel";
export const NURSE = "Nurse Mira";

export const STARTERS = ["cindrel", "puddlet", "sproutle"];
const LINES = { cindrel: ["cindrel", "pyrovix", "infernyx"], puddlet: ["puddlet", "rivotter", "typhotter"], sproutle: ["sproutle", "thornhog", "bramblord"] };
const COUNTER = { cindrel: "puddlet", puddlet: "sproutle", sproutle: "cindrel" };
const rivalLine = () => LINES[COUNTER[st().starter] || "puddlet"];

// Building names shown while you're "inside".
export const PLACE = {
  lab: "Hazel's Lab", home: "Your House", center: "Animon Center",
  fossil_lab: "Fossil Lab", spark_trade: "House", shop_spark: "Sparkport Mart", shop_bloom: "Bloomvale Mart",
  shop_tide: "Tidecrest Mart", shop_seer: "Seershold Mart", shop_cinder: "Cinderpeak Mart", shop_dune: "Dunehaven Mart",
};

// ---------------------------------------------------------------- shops
export function basicStock() {
  const b = st().badges.length;
  const s = ["snareorb", "salve", "antidote", "burngel", "wakebell", "smokepellet"];
  if (b >= 1) s.push("nervetonic", "thawtea", "calmincense");
  if (b >= 2) s.push("superorb", "supersalve");
  if (b >= 3) s.push("revive", "cureall", "strongincense");
  if (b >= 4) s.push("etherdrop");
  if (b >= 5) s.push("hyperorb", "hypersalve");
  if (b >= 7) s.push("maxsalve");
  return s;
}
const SPECIAL = {
  shop_spark: ["thundershard", "swiftorb", "nervetonic", "swiftfeather"],
  shop_bloom: ["goldberry", "netorb", "bondbell", "cureall"],
  shop_tide: ["tidepearl", "netorb", "hypersalve", "etherdrop"],
  shop_seer: ["moonshard", "duskorb", "wiselens", "powerband"],
  shop_cinder: ["expcharm", "hyperorb", "burngel", "maxsalve"],
  shop_dune: ["maxsalve", "maxether", "hyperorb", "strongincense", "revive"],
  shop_league: ["hyperorb", "maxsalve", "hypersalve", "maxether", "revive", "cureall"],
};
function stockFor(name) {
  const set = new Set([...(SPECIAL[name] || []), ...basicStock()]);
  return [...set].filter((id) => ITEMS[id]);
}

// ---------------------------------------------------------------- helpers
async function giveOnce(flag, item, qty, lines, after) {
  const S = st();
  if (S.flags[flag]) { await say(after); return; }
  await say(lines);
  addItem(item, qty);
  S.flags[flag] = true;
  sfx("item");
  await say(`You received ${qty > 1 ? qty + " × " : ""}${itemLabel(item)}!`);
}

async function trade(G, { flag, who, want, give, lvl, nick, town }) {
  const S = st();
  const wantName = SPECIES[want].name, giveName = SPECIES[give].name;
  if (S.flags[flag]) { await say(`${who}: Thanks for the trade! ${nick} misses me sometimes, I bet.`); return; }
  const yes = (await ask(`${who}: I've always wanted a ${wantName}! Would you trade one for my ${giveName}?`)) === 0;
  if (!yes) { await say(`${who}: Aww… Come back if you change your mind.`); return; }
  if (!S.party.some((m) => m.sp === want)) { await say(`${who}: You don't have a ${wantName} with you. Bring one in your party!`); return; }
  const idx = await partyPicker({ title: `Trade which ${wantName}?`, filter: (m) => m.sp === want });
  if (idx < 0) return;
  const old = S.party[idx];
  if (old.held) addItem(old.held);
  const mon = createMon(give, lvl, { met: `Traded in ${town}` });
  mon.nick = nick;
  S.party[idx] = mon;
  markCaught(give);
  S.flags[flag] = true;
  sfx("catch");
  await say([`You sent ${displayName(old)} to ${who}.`, `${who} sent ${nick} the ${giveName} to you!`, `${who}: Take good care of ${nick}!`]);
}

export async function giveMon(G, spId, lvl, { met = "Gift", nick = null, intro = null } = {}) {
  const mon = createMon(spId, lvl, { met });
  if (intro) await say(intro);
  const firstTime = !st().dex.caught[spId];
  const where = G.addMon(mon);
  sfx("catch");
  await say(`You received ${SPECIES[spId].name}!`);
  if (firstTime && st().bag.dexkey) await say(`${SPECIES[spId].name}'s data was added to the Animondex.`);
  await G.offerNickname(mon);
  if (where === "box") await say(`Your party is full, so ${displayName(mon)} was sent to the PC box.`);
  void nick;
  return mon;
}

function chooseStarter() {
  return new Promise((resolve) => {
    const s = sheet("Choose your partner", { cls: "starters" });
    s.handler.b = () => {}; s.handler.menu = () => {};
    s.el.querySelector(".back").style.visibility = "hidden";
    s.body.appendChild(el("div", "note", "Each partner has a type advantage over one of the others. Fire beats Plant, Plant beats Water, Water beats Fire."));
    let asking = false;
    const cards = STARTERS.map((id) => {
      const sp = SPECIES[id];
      const c = el("button", "starter");
      c.appendChild(monIcon(id, 104, false, "hero"));
      c.appendChild(el("div", "sinfo", `<div class="sname">${esc(sp.name)}</div><div>${typeChips(sp.t)}</div><div class="small">${esc(sp.dex)}</div>`));
      c.addEventListener("click", async () => {
        if (asking) return;
        asking = true;
        sfx("select");
        const ok = await yesNo(`${PROF}: So you'd like ${sp.name}, the ${sp.t[0]}-type animon?`);
        asking = false;
        if (ok) { done = true; s.close(id); }
      });
      s.body.appendChild(c);
      return c;
    });
    let done = false, sel = -1;
    const paint = () => cards.forEach((c, i) => c.classList.toggle("sel", i === sel));
    Object.assign(s.handler, {
      up: () => { sel = (sel + 2) % 3; paint(); }, down: () => { sel = (sel + 1) % 3; paint(); },
      a: () => cards[Math.max(0, sel)].click(),
    });
    s.closed.then((v) => resolve(v));
  });
}

async function rivalBattle(G, n, team, ai, intro, lose, flag) {
  const r = st().rival;
  await say(intro.map((t) => `${r}: ${t}`));
  const res = await G.trainerBattle({ title: `Rival ${r}`, team, money: 60, ai, intro: `${r} wants to battle!`, lose: `${r}: ${lose}` }, "rival");
  if (res === "win") {
    st().flags[flag] = true;
    return true;
  }
  return false;
}

// ---------------------------------------------------------------- scripts
export const SCRIPTS = {
  async lab(G) {
    const S = st();
    if (!S.starter) {
      await say([
        `${PROF}: There you are, ${S.name}! Welcome to my lab.`,
        `${PROF}: Wildmere is home to more than a hundred kinds of animons. I've spent my life studying how they grow and evolve.`,
        `${PROF}: I'm too old to roam the wilds now, so I need young trainers to do it for me.`,
        `${PROF}: I have three young animons here. Choose one to be your partner!`,
      ]);
      const id = await chooseStarter();
      S.starter = id;
      const mon = createMon(id, 5, { met: "Partner from Prof. Hazel", ivs: [20, 20, 20, 20, 20, 20] });
      G.addMon(mon);
      sfx("badge");
      await say(`You received ${SPECIES[id].name}!`);
      await G.offerNickname(mon);
      addItem("dexkey"); addItem("snareorb", 5);
      sfx("item");
      await say([
        `${PROF}: And take this: an Animondex! It records every animon you see and catch.`,
        "You received the Animondex and 5 Snare Orbs!",
        `${PROF}: Weaken a wild animon in battle, then throw an orb to catch it. Rarer animons are much harder to catch!`,
      ]);
      const rs = COUNTER[id];
      await say([`${S.rival}: Hold on! Gramps said I could pick one too.`, `${S.rival}: I'll take ${SPECIES[rs].name}! Let's see whose partner is stronger. Battle me!`]);
      const res = await G.trainerBattle({ title: `Rival ${S.rival}`, team: [[rs, 5]], money: 20, ai: 0, intro: `${S.rival} wants to battle!`, lose: `${S.rival}: What?! I picked the strong one, too…` }, "rival", { noBlackout: true });
      if (res === "lose") await say(`${S.rival}: Ha! Told you I picked the best one!`);
      healParty();
      S.flags.rival1 = true;
      await say([
        `${PROF}: What a battle! I've healed both your animons.`,
        `${PROF}: There are eight Gyms in Wildmere. Earn all eight badges and you can challenge the Animon League.`,
        `${PROF}: The first Gym is in Fernvale Town, north through Route 1. Off you go!`,
        `${S.rival}: See you around, ${S.name}. Next time I won't lose!`,
        "Tip: tap MENU to see your animons, bag and Animondex. Hold B while walking to run.",
      ]);
      return;
    }
    if (S.flags.champion && !S.flags.gift_starters) {
      await say([`${PROF}: The new Champion! I'm so proud of you, ${S.name}.`, `${PROF}: These two have been waiting for a trainer as strong as you. Please take them!`]);
      for (const id of STARTERS.filter((x) => x !== S.starter)) await giveMon(G, id, 25, { met: "Gift from Prof. Hazel" });
      addItem("primeorb", 1);
      S.flags.gift_starters = true;
      sfx("item");
      await say([
        "You received a Prime Orb!",
        `${PROF}: A Prime Orb never fails. There are legends of five great animons in Wildmere… and of one more, the very first animon.`,
        `${PROF}: The gate north of Seershold is open to you now. Frostpeak waits beyond it. Some say a moonlit wolf appears there at night.`,
      ]);
      return;
    }
    const { seen, caught } = dexCounts();
    const rating = caught < 10 ? "A fine start. Keep exploring tall grass, caves and the water." : caught < 40 ? "Impressive! Remember, some animons only come out at night." : caught < 90 ? "Wonderful! Try trades, gifts and evolution items to fill the gaps." : caught < 132 ? "Astonishing! You're close to completing the Animondex!" : "You've caught every animon in Wildmere! You're a true master!";
    await say([`${PROF}: Let me see your Animondex… ${seen} seen and ${caught} caught.`, `${PROF}: ${rating}`]);
  },

  async home() {
    const S = st();
    if (!S.starter) { await say(["Mom: Good morning, sweetie!", `Mom: ${PROF} was looking for you. Her lab is the gray building just across town!`]); return; }
    await say(["Mom: Oh, welcome home! You and your animons look exhausted.", "Mom: Take a nice rest."]);
    healParty();
    S.lastHeal = { map: "mossbrook", x: 14, y: 6 };
    sfx("heal");
    await say(["Your animons are fully rested!", "Mom: Don't forget to call me… I mean, to come home sometimes!"]);
  },

  async center(G, ctx) {
    const S = st();
    for (;;) {
      const i = await ask(`${NURSE}: Welcome to the Animon Center! How can I help you?`, ["Heal my animons", "Animon storage (PC)", "Buy supplies", "Goodbye"]);
      if (i === 0) {
        await say(`${NURSE}: I'll take your animons for a moment…`, { auto: 900 });
        healParty();
        sfx("heal");
        if (ctx.building) S.lastHeal = { map: G.world.map.id, x: ctx.building.doorX, y: ctx.building.doorY + 1 };
        else S.lastHeal = { map: G.world.map.id, x: G.world.player.x, y: G.world.player.y };
        await say(`${NURSE}: Your animons are fully healed. We hope to see you again!`);
      } else if (i === 1) await pcMenu();
      else if (i === 2) await shopMenu(stockFor("center"), "Supplies");
      else { await say(`${NURSE}: Take care out there!`); return; }
    }
  },

  async fern_house() {
    const S = st();
    if (!S.flags.gift_bond) {
      await say(["I'm the Bond Sage. I can tell how close you are with your animons.", "Animons who trust you fight harder and sometimes even evolve because of it!", "Battle together, level up together, and avoid letting them faint."]);
      addItem("bondbell"); S.flags.gift_bond = true; sfx("item");
      await say(["You received a Bond Bell!", "Give it to an animon to hold. Its bond will grow twice as fast."]);
      return;
    }
    const m = S.party[0];
    const b = m.bond || 0;
    const txt = b >= 200 ? "adores you more than anything! A bond like that can change an animon." : b >= 150 ? "trusts you deeply." : b >= 100 ? "is fond of you." : b >= 50 ? "is getting used to you." : "still seems a little wary of you.";
    await say(`Bond Sage: Let me see… your ${displayName(m)} ${txt}`);
  },

  async fern_house2() {
    await giveOnce("gift_incense", "calmincense", 3,
      ["Tired of wild animons jumping out at you?", "Light some Calm Incense! Weaker wild animons will keep away for a while."],
      "Incense keeps away wild animons weaker than the first animon in your party.");
  },

  async fossil_lab(G) {
    const S = st();
    const has = ["amberfossil", "platefossil"].filter((f) => itemCount(f) > 0);
    if (!has.length) {
      await say(["Scientist: Welcome to the Fossil Lab! We bring ancient animons back to life.", "Scientist: Fossils have been found deep in Mistmere Cave. Bring me one!"]);
      return;
    }
    const opts = has.map((f) => ITEMS[f].name);
    const i = await ask("Scientist: Oh! Is that a fossil? Shall I revive it?", [...opts, "Not now"]);
    if (i < 0 || i >= has.length) return;
    const f = has[i];
    takeItem(f);
    const sp = f === "amberfossil" ? "raptorite" : "dunklet";
    await say(["Scientist: Leave it with me…", "…whirr… beep… whoosh!", `Scientist: Success! The fossil came back to life as ${SPECIES[sp].name}!`]);
    await giveMon(G, sp, 20, { met: "Revived at the Fossil Lab" });
  },

  async rod_house() {
    await giveOnce("gift_rod", "rod", 1,
      ["Fisherman: You've got the look of an angler! Ever tried fishing?", "Fisherman: Here, take my spare rod. Face any water and press A!"],
      "Fisherman: Different waters hold different animons. Try fishing everywhere!");
  },

  async cliff_house() {
    await giveOnce("gift_swift", "swiftorb", 3,
      ["Old man: When I was young, I caught animons with one throw. My secret? Throw early!", "Old man: Swift Orbs work best on the very first turn of a battle."],
      "Old man: Type matchups matter more than levels. Read your Animondex, youngster!");
  },

  async spark_trade(G) {
    await trade(G, { flag: "trade_spark", who: "Boy", want: "hopkin", give: "emberpup", lvl: 20, nick: "Sparky", town: "Sparkport" });
  },

  async spark_house() {
    await giveOnce("gift_thunder", "thundershard", 1,
      ["Engineer: Some animons evolve when exposed to a special item instead of by leveling up.", "Engineer: A Sparkit, for example, evolves when it touches a Thunder Shard. Here, have one!"],
      "Engineer: Use evolution items from your Bag on the animon you want to evolve.");
  },

  async bloom_gift(G) {
    const S = st();
    if (S.flags.gift_fawnlet) { await say("Girl: Is my little Fawnlet happy with you? I knew it would be!"); return; }
    await say(["Girl: This Fawnlet wandered out of Whisperwood and into my garden.", "Girl: It needs a trainer who'll take it on adventures. Will you?"]);
    S.flags.gift_fawnlet = true;
    await giveMon(G, "fawnlet", 25, { met: "Gift in Bloomvale" });
  },

  async bloom_house() {
    await giveOnce("gift_dusk", "duskorb", 3,
      ["Night owl: Did you know this world runs on your phone's clock?", "Night owl: After 7 PM it's night here, and different animons come out. Some even evolve only at night!"],
      "Night owl: Dusk Orbs work wonders at night and inside caves.");
  },

  async superrod_house() {
    await giveOnce("gift_superrod", "superrod", 1,
      ["Fishing guru: An Old Rod is fine for small fry. Real anglers use this!", "Fishing guru: The Super Rod hooks rarer animons in deep water."],
      "Fishing guru: The Super Rod works on every water you fish in.");
  },

  async tide_trade(G) {
    await trade(G, { flag: "trade_tide", who: "Sailor", want: "jellop", give: "shrimpact", lvl: 32, nick: "Pincher", town: "Tidecrest" });
  },

  async seer_trade(G) {
    await trade(G, { flag: "trade_seer", who: "Seer", want: "cawdle", give: "lumifoal", lvl: 36, nick: "Stardust", town: "Seershold" });
  },

  async seer_gift() {
    await giveOnce("gift_moon", "moonshard", 1,
      ["Mystic: The moon shows me a foal with a starlit mane… and a shard that glows in the dark.", "Mystic: Take this Moon Shard. You'll know when to use it."],
      "Mystic: Lumifoal evolves when it touches a Moon Shard.");
  },

  async cinder_house() {
    await giveOnce("gift_tide", "tidepearl", 1,
      ["Diver: I found this pearl at the bottom of Tidecrest bay. It hums like the sea!", "Diver: Pufflet and Shellug react to it. Take it!"],
      "Diver: Tide Pearls make certain sea animons evolve.");
  },

  async cinder_gift(G) {
    const S = st();
    if (S.flags.gift_pridelet) { await say("Breeder: That Pridelet will grow into a mighty Leonarch. Treat it well!"); return; }
    await say(["Breeder: I raise Pridelet on the volcano's warm slopes.", "Breeder: You've got badges and grit. This one wants to go with you!"]);
    S.flags.gift_pridelet = true;
    await giveMon(G, "pridelet", 35, { met: "Gift in Cinderpeak" });
  },

  async dune_house() {
    await giveOnce("gift_exp", "expcharm", 1,
      ["Traveler: The road to the League is long. Train smart!", "Traveler: An animon holding this Exp Charm earns 50% more experience."],
      "Traveler: Animons that don't battle still get half the experience. Rotate your team!");
  },

  async dune_house2() {
    await giveOnce("gift_candy", "levelcandy", 3,
      ["Grandma: You look like you could use a snack. These are my famous Level Candies!", "Grandma: Each one raises an animon's level by one."],
      "Grandma: Come back anytime, dear.");
  },

  async rival2(G, ctx) {
    const L = rivalLine();
    await rivalBattle(G, ctx.npc, [["swiftail", 19], ["hissling", 18], [L[1], 21]], 1,
      [`Hey, ${st().name}! Two badges already? Not bad.`, "But I've been training too. Let's see who's grown more!"],
      "Ugh, you got lucky! I'm heading for the next Gym. Later!", "rival2");
    await say(`${st().rival}: By the way, Sparkport's Gym Leader Volta uses Volt types. Earth types are immune to Volt moves. Just saying!`);
  },

  async rival3(G, ctx) {
    const L = rivalLine();
    await rivalBattle(G, ctx.npc, [["galeclaw", 38], ["drillmole", 37], ["venomamba", 37], [L[2], 40]], 2,
      [`${st().name}! I knew you'd make it to Seershold.`, "Six badges each… that makes this the perfect time to settle things!"],
      "Hah… you're the real deal. I'll be waiting at the League!", "rival3");
  },

  async rival4(G, ctx) {
    const L = rivalLine();
    await rivalBattle(G, ctx.npc, [["galeclaw", 50], ["drillmole", 49], ["venomamba", 49], ["voltmoray", 50], ["umbrapanther", 50], [L[2], 53]], 3,
      ["This is it. The Animon League is right over that ridge.", "Before you go in there… you have to get through ME!"],
      "…You're ready. Go show the Elite Four what you showed me.", "rival4");
  },
};

for (const k of Object.keys(SPECIAL)) {
  if (k === "shop_league") continue;
  SCRIPTS[k] = async () => {
    await say("Clerk: Welcome! Take a look around.");
    await shopMenu(stockFor(k), PLACE[k] || "Shop");
    await say("Clerk: Thank you, come again!");
  };
}
SCRIPTS.shop_league = async () => {
  await say("Clerk: Last chance to stock up before the Elite Four!");
  await shopMenu(stockFor("shop_league"), "League Shop");
};
