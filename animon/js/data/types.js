// The 17 Animon types and their matchups.
// CHART[attacker][defender] = multiplier; anything not listed is 1x.

export const TYPES = [
  "Beast", "Fire", "Water", "Plant", "Volt", "Ice", "Brawl", "Toxic", "Earth",
  "Air", "Mind", "Bug", "Rock", "Shadow", "Metal", "Dragon", "Spirit",
];

export const TYPE_COLORS = {
  Beast: "#b8a88a", Fire: "#f2683c", Water: "#3d8ef0", Plant: "#56b84a",
  Volt: "#f5c518", Ice: "#79d6e8", Brawl: "#c2452f", Toxic: "#a04fc4",
  Earth: "#c99a4b", Air: "#8fa8f0", Mind: "#f0559a", Bug: "#9bb520",
  Rock: "#b09a5a", Shadow: "#5a4a78", Metal: "#9aa4b8", Dragon: "#6a4ef0",
  Spirit: "#f2a6e0",
};

const S = 2, H = 0.5, Z = 0;
export const CHART = {
  Beast:  { Rock: H, Metal: H, Spirit: H },
  Fire:   { Plant: S, Ice: S, Bug: S, Metal: S, Fire: H, Water: H, Rock: H, Dragon: H },
  Water:  { Fire: S, Earth: S, Rock: S, Water: H, Plant: H, Dragon: H },
  Plant:  { Water: S, Earth: S, Rock: S, Fire: H, Plant: H, Toxic: H, Air: H, Bug: H, Dragon: H, Metal: H },
  Volt:   { Water: S, Air: S, Volt: H, Plant: H, Dragon: H, Earth: Z },
  Ice:    { Plant: S, Earth: S, Air: S, Dragon: S, Fire: H, Water: H, Ice: H, Metal: H },
  Brawl:  { Beast: S, Ice: S, Rock: S, Metal: S, Shadow: S, Toxic: H, Air: H, Mind: H, Bug: H, Spirit: H },
  Toxic:  { Plant: S, Spirit: S, Toxic: H, Earth: H, Rock: H, Shadow: H, Metal: Z },
  Earth:  { Fire: S, Volt: S, Toxic: S, Rock: S, Metal: S, Plant: H, Bug: H, Air: Z },
  Air:    { Plant: S, Brawl: S, Bug: S, Volt: H, Rock: H, Metal: H },
  Mind:   { Brawl: S, Toxic: S, Mind: H, Metal: H, Shadow: Z },
  Bug:    { Plant: S, Mind: S, Shadow: S, Fire: H, Brawl: H, Toxic: H, Air: H, Spirit: H, Metal: H },
  Rock:   { Fire: S, Ice: S, Air: S, Bug: S, Brawl: H, Earth: H, Metal: H },
  Shadow: { Mind: S, Shadow: S, Brawl: H, Spirit: H },
  Metal:  { Ice: S, Rock: S, Spirit: S, Fire: H, Water: H, Volt: H, Metal: H },
  Dragon: { Dragon: S, Metal: H, Spirit: Z },
  Spirit: { Brawl: S, Dragon: S, Shadow: S, Fire: H, Toxic: H, Metal: H },
};

export function effectiveness(moveType, defTypes) {
  let m = 1;
  for (const t of defTypes) {
    const v = CHART[moveType]?.[t];
    if (v !== undefined) m *= v;
  }
  return m;
}

// Summaries used by the Animondex and the type guide.
export function weaknessesOf(defTypes) {
  const out = { x4: [], x2: [], half: [], quarter: [], immune: [] };
  for (const atk of TYPES) {
    const m = effectiveness(atk, defTypes);
    if (m >= 4) out.x4.push(atk);
    else if (m >= 2) out.x2.push(atk);
    else if (m === 0) out.immune.push(atk);
    else if (m <= 0.25) out.quarter.push(atk);
    else if (m < 1) out.half.push(atk);
  }
  return out;
}

export function strongAgainst(atkType) {
  return Object.entries(CHART[atkType] || {}).filter(([, v]) => v > 1).map(([k]) => k);
}
