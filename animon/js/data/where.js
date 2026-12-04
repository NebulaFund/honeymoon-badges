// Where each animon can be found: wild tables, special encounters, gifts, trades and evolutions.
import { MAPS } from "./maps.js";
import { SPECIES, DEX } from "./species.js";
import { evoMethodText } from "./species.js";

export const GIFTS = {
  cindrel: "Starter: choose it at the Professor's lab in Mossbrook (the other two are gifted after you become Champion)",
  puddlet: "Starter: choose it at the Professor's lab in Mossbrook (the other two are gifted after you become Champion)",
  sproutle: "Starter: choose it at the Professor's lab in Mossbrook (the other two are gifted after you become Champion)",
  raptorite: "Revive an Amber Fossil (found in Mistmere Cave) at the Fossil Lab in Cliffton",
  dunklet: "Revive a Plate Fossil (found in Mistmere Cave) at the Fossil Lab in Cliffton",
  fawnlet: "Gift from a girl in Bloomvale Town",
  emberpup: "Trade a Hopkin to a boy in Sparkport City",
  shrimpact: "Trade a Jellop to a sailor in Tidecrest",
  lumifoal: "Trade a Cawdle to the seer in Seershold",
  pridelet: "Gift from a breeder in Cinderpeak",
};

const KIND = { grass: "tall grass", cave: "cave", fish: "Fishing Rod", superfish: "Super Rod" };

export function whereToFind(spId) {
  const out = [];
  const wild = new Map(); // map name -> set of descriptions
  for (const m of Object.values(MAPS)) {
    for (const [kind, rows] of Object.entries(m.enc || {})) {
      for (const r of rows) {
        if (r[0] !== spId) continue;
        const when = r[4] ? ` (${r[4]} only)` : "";
        const key = m.name;
        if (!wild.has(key)) wild.set(key, new Set());
        wild.get(key).add(`${KIND[kind]}${when}, Lv ${r[1]}–${r[2]}`);
      }
    }
    for (const s of m.statics || []) {
      if (s.sp !== spId) continue;
      let cond = "";
      if (s.showIf === "night") cond = " (appears only at night)";
      if (s.showIf === "legends5") cond = " (appears after you catch all five legends)";
      out.push(`Special encounter in ${m.name}, Lv ${s.lvl}${cond}`);
    }
  }
  for (const [name, set] of wild) out.unshift(`${name}: ${[...set].join("; ")}`);
  if (GIFTS[spId]) out.push(GIFTS[spId]);
  const sp = SPECIES[spId];
  if (sp.pre) out.push(`Evolve ${SPECIES[sp.pre].name} ${evoMethodText(SPECIES[sp.pre].evo)}`);
  return out;
}

// One-word summary of how an animon is obtained, for tables.
export function obtainSummary(spId) {
  const sp = SPECIES[spId];
  const tags = [];
  for (const m of Object.values(MAPS)) {
    for (const [kind, rows] of Object.entries(m.enc || {})) if (rows.some((r) => r[0] === spId)) tags.push(kind === "fish" || kind === "superfish" ? "Fishing" : "Wild");
    if ((m.statics || []).some((s) => s.sp === spId)) tags.push("Special encounter");
  }
  if (GIFTS[spId]) tags.push(GIFTS[spId].startsWith("Starter") ? "Starter" : GIFTS[spId].startsWith("Revive") ? "Fossil" : GIFTS[spId].startsWith("Trade") ? "Trade" : "Gift");
  if (sp.pre) tags.push("Evolution");
  return [...new Set(tags)].join(", ");
}

export { DEX };
