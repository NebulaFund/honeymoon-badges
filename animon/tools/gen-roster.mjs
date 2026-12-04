// Generates ANIMONS.md (the full roster with art prompts) and art/animons/prompts.csv.
// Run: node tools/gen-roster.mjs
import { writeFileSync } from "node:fs";
import { DEX, SPECIES, RARITY, evolutionChain, evoMethodText } from "../js/data/species.js";
import { ABILITIES } from "../js/data/abilities.js";
import { weaknessesOf } from "../js/data/types.js";
import { whereToFind, obtainSummary } from "../js/data/where.js";

const root = new URL("..", import.meta.url).pathname;

export const STYLE =
  "Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, " +
  "bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, " +
  "appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, " +
  "centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo.";

const STAGE_FEEL = [
  "Baby / first stage: small, round, cute proportions, big head and eyes.",
  "Middle stage: adolescent, sleeker and more athletic, clearly the same creature grown up.",
  "Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line.",
];
const RARITY_FEEL = {
  C: "Simple, friendly design with few details.",
  U: "Moderately detailed design.",
  R: "Detailed, distinctive design.",
  E: "Highly detailed, striking design with a hint of rarity.",
  L: "Majestic legendary creature with a subtle magical aura and ornate details; awe-inspiring.",
  M: "Mythical, ethereal creature with a soft glowing aura; serene and otherworldly.",
};

function palette(sp) {
  const hex = (sp.a.match(/#[0-9a-fA-F]{6}/g) || []).slice(0, 3);
  return hex;
}

function stageInfo(sp) {
  const chain = evolutionChain(sp.id);
  const idx = chain.findIndex((s) => s.id === sp.id);
  if (chain.length === 1) return { idx: 2, single: true, chain };
  if (chain.length === 2) return { idx: idx === 0 ? 0 : 2, chain };
  return { idx, chain };
}

export function promptFor(sp) {
  const { idx, single, chain } = stageInfo(sp);
  const feel = single ? (["L", "M"].includes(sp.r) ? "" : "Stand-alone creature (does not evolve): balanced, mature proportions.") : STAGE_FEEL[idx];
  const types = sp.t.join(" / ");
  const pal = palette(sp);
  const ref = sp.pre ? ` Keep it recognisably the evolved form of ${SPECIES[sp.pre].name} (use that image as a reference).` : "";
  return `${STYLE} Subject: "${sp.name}", ${sp.look}. Elemental theme: ${types}. ${feel} ${RARITY_FEEL[sp.r]}${ref}` +
    (pal.length ? ` Main colors close to ${pal.join(", ")}.` : "");
}

function chainText(sp) {
  const chain = evolutionChain(sp.id);
  if (chain.length === 1) return "Does not evolve";
  return chain.map((s, i) => (i === 0 ? (s.id === sp.id ? `**${s.name}**` : s.name) : `→ ${evoMethodText(chain[i - 1].evo)} → ${s.id === sp.id ? `**${s.name}**` : s.name}`)).join(" ");
}

function weakText(sp) {
  const w = weaknessesOf(sp.t);
  const parts = [];
  if (w.x4.length) parts.push(`4× ${w.x4.join(", ")}`);
  if (w.x2.length) parts.push(`2× ${w.x2.join(", ")}`);
  const res = [...w.half, ...w.quarter];
  return { weak: parts.join("; ") || "none", resist: res.join(", ") || "none", immune: w.immune.join(", ") || "none" };
}

const lines = [];
const P = (s = "") => lines.push(s);
P("# Animon roster: all 132 animons");
P();
P("Every animon in Wildmere, with types, rarity, evolutions, how to obtain it, a description, and a ready-to-use image prompt.");
P();
P("## How to make the artwork");
P();
P("1. **Generate one image per animon** with any image model (ChatGPT/DALL·E, Midjourney, Gemini, Firefly, Stable Diffusion…). Copy the prompt from that animon's section, or grab them all from `art/animons/prompts.csv`.");
P("2. **Do evolution lines in order.** Make the first stage, then attach it as a reference image when generating the next stage. The prompts for evolved forms already say \"keep it recognisably the evolved form of …\". This keeps each line looking like one family.");
P("3. **Format:** square PNG, **transparent background**, 512×512 px or larger (1024×1024 is ideal; the game scales it down). If your tool can't do transparency, generate on plain white and remove the background (remove.bg, Photoshop, Canva, or ask ChatGPT to \"make the background transparent\").");
P("4. **Pose:** full body, **facing left**, feet near the bottom edge, a little empty margin around. The game mirrors it automatically for your own side of the battle.");
P("5. **File name:** the animon's id in lowercase, e.g. `cindrel.png`. Put the files in `art/animons/` in the repo. The game picks each one up automatically and falls back to the built-in code art for any that are missing, so you can add them a few at a time.");
P("6. **Shiny versions are automatic** (a color shift of your image), so you only need one image per animon.");
P("7. **Avoid** asking for any existing franchise's style or characters by name, so the designs stay original.");
P();
P("**Shared style prefix** (already included in every prompt below; change it here if you want a different look, e.g. pixel art or watercolor, and keep it identical for all 132):");
P();
P("> " + STYLE);
P();
P("Midjourney users: append ` --ar 1:1 --style raw --no text, background, shadow`.");
P();
P("## Rarity and how to obtain");
P();
P("| Rarity | Meaning | Base catch rate (1st / 2nd / 3rd stage) |");
P("|---|---|---|");
for (const [k, r] of Object.entries(RARITY)) P(`| ${r.name} | ${{ C: "Everywhere in tall grass", U: "Less frequent, or later areas", R: "Rare spawns, starters, gifts, fossils, trades", E: "Very rare spawns and fossil evolutions", L: "One-of-a-kind special encounters", M: "Appears only after catching all five legends" }[k]} | ${r.catch.join(" / ")} |`);
P();
P("Ways to get animons: wild tall grass (some only at night, using your phone's clock), caves, fishing (Fishing Rod / Super Rod), starters, fossils, in-game trades, gifts, special encounters, and evolution (by level, by item, by bond, or by time of day).");
P();
P("## Overview");
P();
P("| # | Animon | File | Types | Rarity | Evolution | Obtain |");
P("|---|---|---|---|---|---|---|");
for (const sp of DEX) {
  const evo = sp.evo ? `→ ${SPECIES[sp.evo.to].name} (${evoMethodText(sp.evo)})` : "—";
  P(`| ${String(sp.n).padStart(3, "0")} | ${sp.name} | \`${sp.id}.png\` | ${sp.t.join(" / ")} | ${RARITY[sp.r].name} | ${evo} | ${obtainSummary(sp.id)} |`);
}
P();
P("## Animon entries");
for (const sp of DEX) {
  const w = weakText(sp);
  P();
  P(`### #${String(sp.n).padStart(3, "0")} ${sp.name}`);
  P();
  P(`- **File:** \`art/animons/${sp.id}.png\``);
  P(`- **Types:** ${sp.t.join(" / ")}  ·  **Rarity:** ${RARITY[sp.r].name}`);
  P(`- **Evolution:** ${chainText(sp)}`);
  P(`- **Abilities:** ${sp.ab.map((a) => `${ABILITIES[a].name} (${ABILITIES[a].desc})`).join("; ")}`);
  P(`- **Base stats:** HP ${sp.s[0]} / Atk ${sp.s[1]} / Def ${sp.s[2]} / SpA ${sp.s[3]} / SpD ${sp.s[4]} / Spe ${sp.s[5]} (total ${sp.s.reduce((a, b) => a + b, 0)})`);
  P(`- **Weak to:** ${w.weak}  ·  **Resists:** ${w.resist}  ·  **Immune:** ${w.immune}`);
  P(`- **Where to find:** ${whereToFind(sp.id).join(" · ") || "—"}`);
  P(`- **Animondex:** ${sp.dex}`);
  P(`- **Looks like:** ${sp.look}`);
  P();
  P("**Image prompt:**");
  P();
  P("```text");
  P(promptFor(sp));
  P("```");
}
writeFileSync(root + "ANIMONS.md", lines.join("\n") + "\n");

const csvEsc = (s) => `"${String(s).replace(/"/g, '""')}"`;
const csv = ["number,id,file,name,types,rarity,evolves_from,prompt"];
for (const sp of DEX) csv.push([sp.n, sp.id, `${sp.id}.png`, sp.name, sp.t.join("/"), RARITY[sp.r].name, sp.pre ? SPECIES[sp.pre].name : "", promptFor(sp)].map(csvEsc).join(","));
writeFileSync(root + "art/animons/prompts.csv", csv.join("\n") + "\n");
console.log(`Wrote ANIMONS.md (${lines.length} lines) and art/animons/prompts.csv (${DEX.length} rows)`);
