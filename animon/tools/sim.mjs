// Headless balance simulator: runs AI-vs-AI 1v1 battles at equal levels and
// reports how many turns they last. Usage: node tools/sim.mjs [level] [battles]
import { DEX, SPECIES } from "../js/data/species.js";
import { createMon } from "../js/game/monster.js";
import { Battle, chooseAIMove } from "../js/game/battle.js";

const LVL = +(process.argv[2] || 30), N = +(process.argv[3] || 400);
const pool = DEX.filter((s) => s.r !== "L" && s.r !== "M");
function headlessUI() {
  return {
    say: async () => {}, hp: async () => {}, anim: async () => {}, refresh: async () => {},
    chooseAction: async (b) => ({ type: "move", index: chooseAIMove(b, 0, 2) }),
    chooseSwitch: async (b) => b.sides[0].party.findIndex((m) => m.hp > 0),
    learnMove: async () => -1,
  };
}
const turns = [], firstKO = [];
let wins = 0;
for (let i = 0; i < N; i++) {
  // pick fully evolved-ish of similar stage for fairness
  const a = pool[Math.floor(Math.random() * pool.length)], b = pool[Math.floor(Math.random() * pool.length)];
  const p = [createMon(a.id, LVL)], f = [createMon(b.id, LVL)];
  const battle = new Battle({ ui: headlessUI(), playerParty: p, foeParty: f, trainer: { title: "T", ai: 2 } });
  await battle.run();
  turns.push(battle.turn);
}
turns.sort((x, y) => x - y);
const avg = turns.reduce((a, b) => a + b, 0) / turns.length;
console.log(`Lv${LVL} 1v1 battles: avg ${avg.toFixed(1)} turns, median ${turns[turns.length >> 1]}, p10 ${turns[Math.floor(N * 0.1)]}, p90 ${turns[Math.floor(N * 0.9)]}`);
