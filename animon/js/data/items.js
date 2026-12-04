// Items. kind: orb | heal | status | pp | revive | escape | repel | evo | held | key | disc | candy | fossil
export const ITEMS = {
  // Capture orbs
  snareorb:  { name: "Snare Orb", kind: "orb", price: 200, rate: 1, desc: "A basic orb for catching wild animons." },
  superorb:  { name: "Super Orb", kind: "orb", price: 600, rate: 1.5, desc: "A better orb with a higher catch rate." },
  hyperorb:  { name: "Hyper Orb", kind: "orb", price: 1200, rate: 2, desc: "A high-grade orb with an excellent catch rate." },
  duskorb:   { name: "Dusk Orb", kind: "orb", price: 1000, rate: 1, special: "dusk", desc: "Works 3x better at night or in caves." },
  swiftorb:  { name: "Swift Orb", kind: "orb", price: 1000, rate: 1, special: "swift", desc: "Works 4x better on the first turn of a battle." },
  netorb:    { name: "Net Orb", kind: "orb", price: 1000, rate: 1, special: "net", desc: "Works 3x better on Water and Bug animons." },
  primeorb:  { name: "Prime Orb", kind: "orb", price: 0, rate: 255, desc: "Never fails. There are only a few in the world." },

  // Healing (amounts are larger than usual because animons are bulkier)
  salve:     { name: "Herbal Salve", kind: "heal", price: 300, amount: 50, desc: "Restores 50 HP." },
  supersalve:{ name: "Super Salve", kind: "heal", price: 700, amount: 120, desc: "Restores 120 HP." },
  hypersalve:{ name: "Hyper Salve", kind: "heal", price: 1500, amount: 300, desc: "Restores 300 HP." },
  maxsalve:  { name: "Max Salve", kind: "heal", price: 2500, amount: 9999, desc: "Fully restores HP." },
  goldberry: { name: "Golden Berry", kind: "heal", price: 400, amount: 80, held: true, desc: "Restores 80 HP. If held, eaten automatically below half HP." },
  revive:    { name: "Revive Leaf", kind: "revive", price: 2000, frac: 0.5, desc: "Revives a fainted animon with half its HP." },
  maxrevive: { name: "Phoenix Plume", kind: "revive", price: 0, frac: 1, desc: "Revives a fainted animon with full HP." },
  antidote:  { name: "Antidote", kind: "status", price: 150, cures: ["psn", "tox"], desc: "Cures poison." },
  burngel:   { name: "Burn Gel", kind: "status", price: 200, cures: ["brn"], desc: "Cures a burn." },
  nervetonic:{ name: "Nerve Tonic", kind: "status", price: 200, cures: ["par"], desc: "Cures paralysis." },
  wakebell:  { name: "Wake Bell", kind: "status", price: 200, cures: ["slp"], desc: "Wakes a sleeping animon." },
  thawtea:   { name: "Thaw Tea", kind: "status", price: 200, cures: ["frz"], desc: "Thaws a frozen animon." },
  cureall:   { name: "Cure-All", kind: "status", price: 600, cures: ["psn", "tox", "brn", "par", "slp", "frz"], desc: "Cures any status condition." },
  etherdrop: { name: "Ether Drop", kind: "pp", price: 1200, amount: 10, desc: "Restores 10 PP to every move of one animon." },
  maxether:  { name: "Max Ether", kind: "pp", price: 3000, amount: 99, desc: "Fully restores PP of every move of one animon." },
  smokepellet:{ name: "Smoke Pellet", kind: "escape", price: 300, desc: "Guarantees escape from a wild battle." },
  calmincense:{ name: "Calm Incense", kind: "repel", price: 400, steps: 150, desc: "Keeps weaker wild animons away for 150 steps." },
  strongincense:{ name: "Strong Incense", kind: "repel", price: 700, steps: 300, desc: "Keeps weaker wild animons away for 300 steps." },
  levelcandy:{ name: "Level Candy", kind: "candy", price: 0, desc: "Raises an animon's level by 1." },

  // Evolution items
  embershard:  { name: "Ember Shard", kind: "evo", price: 2500, desc: "A warm shard. Makes certain animons evolve." },
  tidepearl:   { name: "Tide Pearl", kind: "evo", price: 2500, desc: "A pearl that hums like the sea. Makes certain animons evolve." },
  leafcharm:   { name: "Leaf Charm", kind: "evo", price: 2500, desc: "A charm of living leaves. Makes certain animons evolve." },
  thundershard:{ name: "Thunder Shard", kind: "evo", price: 2500, desc: "A shard that crackles. Makes certain animons evolve." },
  frostcrystal:{ name: "Frost Crystal", kind: "evo", price: 2500, desc: "Never melts. Makes certain animons evolve." },
  moonshard:   { name: "Moon Shard", kind: "evo", price: 3000, desc: "Glows faintly at night. Makes certain animons evolve." },
  sunshard:    { name: "Sun Shard", kind: "evo", price: 3000, desc: "Warm as noon. Makes certain animons evolve." },
  duskshard:   { name: "Dusk Shard", kind: "evo", price: 3000, desc: "Dark and cool. Makes certain animons evolve." },
  dragonscale: { name: "Dragon Scale", kind: "evo", price: 0, desc: "A shed scale full of power. Makes certain animons evolve." },

  // Held items
  berrypouch:  { name: "Berry Pouch", kind: "held", price: 0, desc: "Held: restores 1/16 of max HP every turn." },
  swiftfeather:{ name: "Swift Feather", kind: "held", price: 3000, desc: "Held: 20% chance to move first." },
  powerband:   { name: "Power Band", kind: "held", price: 3000, desc: "Held: physical moves hit 1.1x harder." },
  wiselens:    { name: "Wise Lens", kind: "held", price: 3000, desc: "Held: special moves hit 1.1x harder." },
  expcharm:    { name: "Exp Charm", kind: "held", price: 4000, desc: "Held: earns 1.5x experience." },
  bondbell:    { name: "Bond Bell", kind: "held", price: 2000, desc: "Held: bond grows twice as fast." },

  // Fossils (revived at the Fossil Lab in Cliffton)
  amberfossil: { name: "Amber Fossil", kind: "fossil", price: 0, desc: "Amber holding an ancient claw. Can be revived." },
  platefossil: { name: "Plate Fossil", kind: "fossil", price: 0, desc: "A slab of armored jaw. Can be revived." },

  // Key items
  rod:         { name: "Fishing Rod", kind: "key", price: 0, desc: "Face water and press A to fish." },
  superrod:    { name: "Super Rod", kind: "key", price: 0, desc: "A strong rod that hooks rarer animons." },
  dexkey:      { name: "Animondex", kind: "key", price: 0, desc: "Records every animon you see and catch." },
  lantern:     { name: "Lantern", kind: "key", price: 0, desc: "Lights up dark caves." },
};

// Skill Discs teach a move. Compatibility: the move's type matches one of the
// animon's types or its coverage types, or the move is Beast-type / universal.
export const DISCS = [
  ["d01", "guard"], ["d02", "hibernate"], ["d03", "bodyslam"], ["d04", "inferno"],
  ["d05", "hydrobeam"], ["d06", "petalstorm"], ["d07", "arcbolt"], ["d08", "glacierray"],
  ["d09", "bricksmash"], ["d10", "toxicwave"], ["d11", "quake"], ["d12", "airblade"],
  ["d13", "psystorm"], ["d14", "crossslash"], ["d15", "rockfall"], ["d16", "shadeorb"],
  ["d17", "ironram"], ["d18", "drakeclaw"], ["d19", "moonbeam"], ["d20", "battlecry"],
  ["d21", "scheme"], ["d22", "wyrmdance"], ["d23", "wispburn"], ["d24", "staticwave"],
];
export const UNIVERSAL_MOVES = new Set(["guard", "hibernate"]);
for (const [id, move] of DISCS) {
  ITEMS["disc_" + id] = { name: `Disc ${id.slice(1)}`, kind: "disc", price: 0, move, desc: "" };
}
