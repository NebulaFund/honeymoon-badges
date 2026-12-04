# Animon roster: all 132 animons

Every animon in Wildmere, with types, rarity, evolutions, how to obtain it, a description, and a ready-to-use image prompt.

## How to make the artwork

1. **Generate one image per animon** with any image model (ChatGPT/DALL·E, Midjourney, Gemini, Firefly, Stable Diffusion…). Copy the prompt from that animon's section, or grab them all from `art/animons/prompts.csv`.
2. **Do evolution lines in order.** Make the first stage, then attach it as a reference image when generating the next stage. The prompts for evolved forms already say "keep it recognisably the evolved form of …". This keeps each line looking like one family.
3. **Format:** square PNG, **transparent background**, 512×512 px or larger (1024×1024 is ideal; the game scales it down). If your tool can't do transparency, generate on plain white and remove the background (remove.bg, Photoshop, Canva, or ask ChatGPT to "make the background transparent").
4. **Pose:** full body, **facing left**, feet near the bottom edge, a little empty margin around. The game mirrors it automatically for your own side of the battle.
5. **File name:** the animon's id in lowercase, e.g. `cindrel.png`. Put the files in `art/animons/` in the repo. The game picks each one up automatically and falls back to the built-in code art for any that are missing, so you can add them a few at a time.
6. **Shiny versions are automatic** (a color shift of your image), so you only need one image per animon.
7. **Avoid** asking for any existing franchise's style or characters by name, so the designs stay original.

**Shared style prefix** (already included in every prompt below; change it here if you want a different look, e.g. pixel art or watercolor, and keep it identical for all 132):

> Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo.

Midjourney users: append ` --ar 1:1 --style raw --no text, background, shadow`.

## Rarity and how to obtain

| Rarity | Meaning | Base catch rate (1st / 2nd / 3rd stage) |
|---|---|---|
| Common | Everywhere in tall grass | 190 / 120 / 60 |
| Uncommon | Less frequent, or later areas | 150 / 90 / 45 |
| Rare | Rare spawns, starters, gifts, fossils, trades | 90 / 50 / 30 |
| Epic | Very rare spawns and fossil evolutions | 45 / 30 / 15 |
| Legendary | One-of-a-kind special encounters | 6 / 6 / 6 |
| Mythic | Appears only after catching all five legends | 4 / 4 / 4 |

Ways to get animons: wild tall grass (some only at night, using your phone's clock), caves, fishing (Fishing Rod / Super Rod), starters, fossils, in-game trades, gifts, special encounters, and evolution (by level, by item, by bond, or by time of day).

## Overview

| # | Animon | File | Types | Rarity | Evolution | Obtain |
|---|---|---|---|---|---|---|
| 001 | Cindrel | `cindrel.png` | Fire | Rare | → Pyrovix (at Lv 16) | Starter |
| 002 | Pyrovix | `pyrovix.png` | Fire | Rare | → Infernyx (at Lv 36) | Evolution |
| 003 | Infernyx | `infernyx.png` | Fire / Mind | Rare | — | Evolution |
| 004 | Puddlet | `puddlet.png` | Water | Rare | → Rivotter (at Lv 16) | Starter |
| 005 | Rivotter | `rivotter.png` | Water | Rare | → Typhotter (at Lv 36) | Evolution |
| 006 | Typhotter | `typhotter.png` | Water / Brawl | Rare | — | Evolution |
| 007 | Sproutle | `sproutle.png` | Plant | Rare | → Thornhog (at Lv 16) | Starter |
| 008 | Thornhog | `thornhog.png` | Plant | Rare | → Bramblord (at Lv 36) | Evolution |
| 009 | Bramblord | `bramblord.png` | Plant / Earth | Rare | — | Evolution |
| 010 | Chirpit | `chirpit.png` | Beast / Air | Common | → Swiftail (at Lv 18) | Wild |
| 011 | Swiftail | `swiftail.png` | Beast / Air | Common | → Galeclaw (at Lv 34) | Wild, Evolution |
| 012 | Galeclaw | `galeclaw.png` | Beast / Air | Uncommon | — | Wild, Evolution |
| 013 | Hopkin | `hopkin.png` | Beast | Common | → Thumpaw (at Lv 20) | Wild |
| 014 | Thumpaw | `thumpaw.png` | Beast / Brawl | Uncommon | — | Evolution |
| 015 | Wrigglet | `wrigglet.png` | Bug | Common | → Cocoonix (at Lv 7) | Wild |
| 016 | Cocoonix | `cocoonix.png` | Bug | Common | → Luminmoth (at Lv 12) | Wild, Evolution |
| 017 | Luminmoth | `luminmoth.png` | Bug / Spirit | Uncommon | — | Evolution |
| 018 | Antling | `antling.png` | Bug | Common | → Antlord (at Lv 28) | Wild |
| 019 | Antlord | `antlord.png` | Bug / Brawl | Uncommon | — | Evolution |
| 020 | Sparkit | `sparkit.png` | Volt | Uncommon | → Voltail (with a Thunder Shard) | Wild |
| 021 | Voltail | `voltail.png` | Volt | Rare | — | Evolution |
| 022 | Mossling | `mossling.png` | Plant | Uncommon | → Lilytoad (at Lv 22) | Wild |
| 023 | Lilytoad | `lilytoad.png` | Plant / Water | Uncommon | → Bogking (at Lv 40) | Wild, Evolution |
| 024 | Bogking | `bogking.png` | Plant / Water | Rare | — | Evolution |
| 025 | Hissling | `hissling.png` | Toxic | Common | → Venomamba (at Lv 28) | Wild |
| 026 | Venomamba | `venomamba.png` | Toxic / Shadow | Uncommon | — | Evolution |
| 027 | Stinkit | `stinkit.png` | Toxic | Uncommon | → Reekon (at Lv 28) | Wild |
| 028 | Reekon | `reekon.png` | Toxic / Beast | Uncommon | — | Evolution |
| 029 | Molekin | `molekin.png` | Earth | Common | → Drillmole (at Lv 26) | Wild |
| 030 | Drillmole | `drillmole.png` | Earth / Metal | Uncommon | — | Wild, Evolution |
| 031 | Rollidil | `rollidil.png` | Earth / Rock | Uncommon | → Bouldillo (at Lv 32) | Wild |
| 032 | Bouldillo | `bouldillo.png` | Earth / Rock | Rare | — | Evolution |
| 033 | Kiddrock | `kiddrock.png` | Rock | Uncommon | → Cragoat (at Lv 32) | Wild |
| 034 | Cragoat | `cragoat.png` | Rock / Brawl | Rare | — | Wild, Evolution |
| 035 | Finnow | `finnow.png` | Water | Common | → Razorfin (at Lv 25) | Fishing |
| 036 | Razorfin | `razorfin.png` | Water / Shadow | Uncommon | — | Fishing, Evolution |
| 037 | Crabble | `crabble.png` | Water | Common | → Clawcrusher (at Lv 28) | Fishing, Wild |
| 038 | Clawcrusher | `clawcrusher.png` | Water / Metal | Uncommon | — | Evolution |
| 039 | Jellop | `jellop.png` | Water / Toxic | Common | → Medusail (at Lv 30) | Fishing |
| 040 | Medusail | `medusail.png` | Water / Toxic | Uncommon | — | Fishing, Evolution |
| 041 | Pufflet | `pufflet.png` | Water | Uncommon | → Spinepuff (with a Tide Pearl) | Wild, Fishing |
| 042 | Spinepuff | `spinepuff.png` | Water / Toxic | Rare | — | Evolution |
| 043 | Floepup | `floepup.png` | Water / Ice | Uncommon | → Glaciseal (at Lv 34) | Fishing, Wild |
| 044 | Glaciseal | `glaciseal.png` | Water / Ice | Rare | — | Fishing, Wild, Evolution |
| 045 | Octavo | `octavo.png` | Water / Mind | Rare | — | Fishing |
| 046 | Pengchill | `pengchill.png` | Ice | Uncommon | → Emperguin (at Lv 32) | Wild |
| 047 | Emperguin | `emperguin.png` | Ice / Metal | Rare | — | Wild, Evolution |
| 048 | Polcub | `polcub.png` | Ice | Uncommon | → Glacibear (at Lv 36) | Wild |
| 049 | Glacibear | `glacibear.png` | Ice / Brawl | Rare | — | Wild, Evolution |
| 050 | Flitbat | `flitbat.png` | Shadow / Air | Common | → Noctwing (at Lv 22) | Wild |
| 051 | Noctwing | `noctwing.png` | Shadow / Air | Uncommon | → Eclipsewing (with a strong bond) | Wild, Evolution |
| 052 | Eclipsewing | `eclipsewing.png` | Shadow / Air | Rare | — | Wild, Evolution |
| 053 | Hootle | `hootle.png` | Air / Mind | Uncommon | → Sageowl (at Lv 28) | Wild |
| 054 | Sageowl | `sageowl.png` | Air / Mind | Rare | — | Wild, Evolution |
| 055 | Squawk | `squawk.png` | Water / Air | Common | → Tempestern (at Lv 30) | Wild, Fishing |
| 056 | Tempestern | `tempestern.png` | Water / Air | Uncommon | — | Evolution |
| 057 | Blinkbug | `blinkbug.png` | Bug / Volt | Common | → Lumibeetle (at Lv 24) | Wild |
| 058 | Lumibeetle | `lumibeetle.png` | Bug / Volt | Uncommon | — | Evolution |
| 059 | Zapeel | `zapeel.png` | Volt / Water | Uncommon | → Voltmoray (at Lv 32) | Fishing |
| 060 | Voltmoray | `voltmoray.png` | Volt / Water | Rare | — | Fishing, Evolution |
| 061 | Sparkelope | `sparkelope.png` | Volt | Rare | → Thunderhoof (at Lv 35) | Wild |
| 062 | Thunderhoof | `thunderhoof.png` | Volt | Rare | — | Wild, Evolution |
| 063 | Joeyjab | `joeyjab.png` | Brawl | Uncommon | → Boxaroo (at Lv 30) | Wild |
| 064 | Boxaroo | `boxaroo.png` | Brawl | Rare | — | Evolution |
| 065 | Shrimpact | `shrimpact.png` | Water / Brawl | Rare | — | Fishing, Trade |
| 066 | Gorrilith | `gorrilith.png` | Brawl / Rock | Rare | — | Wild |
| 067 | Mystkit | `mystkit.png` | Mind | Uncommon | → Oraclynx (at Lv 30) | Wild |
| 068 | Oraclynx | `oraclynx.png` | Mind | Rare | — | Evolution |
| 069 | Psyfin | `psyfin.png` | Water / Mind | Rare | → Delphinox (at Lv 35) | Fishing |
| 070 | Delphinox | `delphinox.png` | Water / Mind | Rare | — | Evolution |
| 071 | Trunklet | `trunklet.png` | Mind / Earth | Rare | → Sagephant (at Lv 38) | Wild |
| 072 | Sagephant | `sagephant.png` | Mind / Earth | Rare | — | Evolution |
| 073 | Cawdle | `cawdle.png` | Shadow / Air | Common | → Ravenoir (at Lv 30) | Wild |
| 074 | Ravenoir | `ravenoir.png` | Shadow / Air | Uncommon | — | Wild, Evolution |
| 075 | Umbrakit | `umbrakit.png` | Shadow | Uncommon | → Umbrapanther (at Lv 32) | Wild |
| 076 | Umbrapanther | `umbrapanther.png` | Shadow | Rare | — | Wild, Evolution |
| 077 | Cackleena | `cackleena.png` | Shadow / Beast | Uncommon | — | Wild |
| 078 | Webbit | `webbit.png` | Bug / Shadow | Common | → Arachnight (at Lv 30) | Wild |
| 079 | Arachnight | `arachnight.png` | Bug / Shadow | Uncommon | — | Wild, Evolution |
| 080 | Scalebit | `scalebit.png` | Metal | Uncommon | → Pangolord (at Lv 30) | Wild |
| 081 | Pangolord | `pangolord.png` | Metal / Earth | Rare | — | Wild, Evolution |
| 082 | Rhinub | `rhinub.png` | Metal / Rock | Rare | → Ironhorn (at Lv 34) | Wild |
| 083 | Ironhorn | `ironhorn.png` | Metal / Rock | Rare | — | Wild, Evolution |
| 084 | Scalet | `scalet.png` | Dragon | Epic | → Drakelisk (at Lv 30) | Wild |
| 085 | Drakelisk | `drakelisk.png` | Dragon | Epic | → Skywyrm (at Lv 50) | Wild, Evolution |
| 086 | Skywyrm | `skywyrm.png` | Dragon / Air | Epic | — | Evolution |
| 087 | Axolittle | `axolittle.png` | Water / Dragon | Rare | → Axolord (at Lv 36) | Fishing |
| 088 | Axolord | `axolord.png` | Water / Dragon | Rare | — | Fishing, Evolution |
| 089 | Komodrake | `komodrake.png` | Dragon / Toxic | Rare | — | Wild |
| 090 | Fawnlet | `fawnlet.png` | Spirit | Rare | → Starhart (at Lv 34) | Wild, Gift |
| 091 | Starhart | `starhart.png` | Spirit / Plant | Rare | — | Evolution |
| 092 | Lumifoal | `lumifoal.png` | Spirit | Rare | → Celestallion (with a Moon Shard) | Wild, Trade |
| 093 | Celestallion | `celestallion.png` | Spirit / Air | Epic | — | Wild, Evolution |
| 094 | Cygnette | `cygnette.png` | Spirit / Water | Uncommon | → Swanara (at Lv 33) | Wild |
| 095 | Swanara | `swanara.png` | Spirit / Water | Rare | — | Evolution |
| 096 | Salamb | `salamb.png` | Fire | Uncommon | → Magmander (at Lv 32) | Wild |
| 097 | Magmander | `magmander.png` | Fire / Earth | Rare | — | Wild, Evolution |
| 098 | Emberpup | `emberpup.png` | Fire | Uncommon | → Scorchound (at Lv 30) | Wild, Trade |
| 099 | Scorchound | `scorchound.png` | Fire / Brawl | Rare | — | Evolution |
| 100 | Scorchant | `scorchant.png` | Fire / Bug | Uncommon | — | Wild |
| 101 | Scorpling | `scorpling.png` | Earth / Toxic | Uncommon | → Scorpex (at Lv 30) | Wild |
| 102 | Scorpex | `scorpex.png` | Earth / Toxic | Rare | — | Wild, Evolution |
| 103 | Meerlook | `meerlook.png` | Earth / Beast | Common | — | Wild |
| 104 | Mossback | `mossback.png` | Rock / Plant | Uncommon | → Terratoise (at Lv 36) | Wild |
| 105 | Terratoise | `terratoise.png` | Rock / Plant | Rare | — | Evolution |
| 106 | Mossloth | `mossloth.png` | Plant / Beast | Uncommon | → Grovesloth (at Lv 32) | Wild |
| 107 | Grovesloth | `grovesloth.png` | Plant / Beast | Rare | — | Evolution |
| 108 | Camoleaf | `camoleaf.png` | Plant | Uncommon | — | Wild |
| 109 | Beavlet | `beavlet.png` | Water / Plant | Common | → Timberdam (at Lv 26) | Wild, Fishing |
| 110 | Timberdam | `timberdam.png` | Water / Plant | Uncommon | — | Fishing, Evolution |
| 111 | Tuskling | `tuskling.png` | Beast / Earth | Common | → Warhog (at Lv 28) | Wild |
| 112 | Warhog | `warhog.png` | Beast / Earth | Uncommon | — | Wild, Evolution |
| 113 | Ringtail | `ringtail.png` | Beast / Shadow | Common | → Banditail (at Lv 26) | Wild |
| 114 | Banditail | `banditail.png` | Beast / Shadow | Uncommon | — | Evolution |
| 115 | Pridelet | `pridelet.png` | Beast | Rare | → Leonarch (at Lv 36) | Wild, Gift |
| 116 | Leonarch | `leonarch.png` | Beast / Metal | Rare | — | Evolution |
| 117 | Cubbin | `cubbin.png` | Beast | Common | → Ursmash (at Lv 32) | Wild |
| 118 | Ursmash | `ursmash.png` | Beast / Brawl | Uncommon | — | Evolution |
| 119 | Shellug | `shellug.png` | Water / Rock | Uncommon | → Spiralith (with a Tide Pearl) | Wild, Fishing |
| 120 | Spiralith | `spiralith.png` | Water / Rock | Rare | — | Fishing, Evolution |
| 121 | Koalumber | `koalumber.png` | Plant / Mind | Uncommon | — | Wild |
| 122 | Frostyak | `frostyak.png` | Ice / Beast | Uncommon | — | Wild |
| 123 | Raptorite | `raptorite.png` | Rock / Dragon | Rare | → Rexalith (at Lv 40) | Fossil |
| 124 | Rexalith | `rexalith.png` | Rock / Dragon | Epic | — | Evolution |
| 125 | Dunklet | `dunklet.png` | Rock / Water | Rare | → Ironjaw (at Lv 40) | Fossil |
| 126 | Ironjaw | `ironjaw.png` | Rock / Water | Epic | — | Evolution |
| 127 | Solmane | `solmane.png` | Fire / Spirit | Legendary | — | Special encounter |
| 128 | Noctalune | `noctalune.png` | Shadow / Mind | Legendary | — | Special encounter |
| 129 | Tempestrix | `tempestrix.png` | Volt / Air | Legendary | — | Special encounter |
| 130 | Abyssalon | `abyssalon.png` | Water / Dragon | Legendary | — | Special encounter |
| 131 | Verdastag | `verdastag.png` | Earth / Plant | Legendary | — | Special encounter |
| 132 | Primora | `primora.png` | Spirit / Beast | Mythic | — | Special encounter |

## Animon entries

### #001 Cindrel

- **File:** `art/animons/cindrel.png`
- **Types:** Fire  ·  **Rarity:** Rare
- **Evolution:** **Cindrel** → at Lv 16 → Pyrovix → at Lv 36 → Infernyx
- **Abilities:** Last Stand (Moves of its first type hit 1.5x harder when its HP is at 1/3 or lower.)
- **Base stats:** HP 45 / Atk 49 / Def 43 / SpA 60 / SpD 50 / Spe 63 (total 310)
- **Weak to:** 2× Water, Earth, Rock  ·  **Resists:** Fire, Plant, Ice, Bug, Metal, Spirit  ·  **Immune:** none
- **Where to find:** Starter: choose it at the Professor's lab in Mossbrook (the other two are gifted after you become Champion)
- **Animondex:** A fox kit whose tail tip smoulders like an ember. On cold nights it curls up and warms its paws on it.
- **Looks like:** a small orange fox kit with a cream chest, oversized pointed ears and a tail tip that burns like a candle flame

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Cindrel", a small orange fox kit with a cream chest, oversized pointed ears and a tail tip that burns like a candle flame. Elemental theme: Fire. Baby / first stage: small, round, cute proportions, big head and eyes. Detailed, distinctive design. Main colors close to #f07a3a, #fff1dc, #ffd23f.
```

### #002 Pyrovix

- **File:** `art/animons/pyrovix.png`
- **Types:** Fire  ·  **Rarity:** Rare
- **Evolution:** Cindrel → at Lv 16 → **Pyrovix** → at Lv 36 → Infernyx
- **Abilities:** Last Stand (Moves of its first type hit 1.5x harder when its HP is at 1/3 or lower.)
- **Base stats:** HP 60 / Atk 64 / Def 58 / SpA 80 / SpD 65 / Spe 78 (total 405)
- **Weak to:** 2× Water, Earth, Rock  ·  **Resists:** Fire, Plant, Ice, Bug, Metal, Spirit  ·  **Immune:** none
- **Where to find:** Evolve Cindrel at Lv 16
- **Animondex:** It dashes through dry grass without setting it alight, controlling the heat of its mane with every breath.
- **Looks like:** a lean orange fox with a collar of flickering flames around its neck and a long flaming tail

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Pyrovix", a lean orange fox with a collar of flickering flames around its neck and a long flaming tail. Elemental theme: Fire. Middle stage: adolescent, sleeker and more athletic, clearly the same creature grown up. Detailed, distinctive design. Keep it recognisably the evolved form of Cindrel (use that image as a reference). Main colors close to #e85d2a, #fff1dc, #ffd23f.
```

### #003 Infernyx

- **File:** `art/animons/infernyx.png`
- **Types:** Fire / Mind  ·  **Rarity:** Rare
- **Evolution:** Cindrel → at Lv 16 → Pyrovix → at Lv 36 → **Infernyx**
- **Abilities:** Last Stand (Moves of its first type hit 1.5x harder when its HP is at 1/3 or lower.)
- **Base stats:** HP 78 / Atk 84 / Def 74 / SpA 112 / SpD 88 / Spe 99 (total 535)
- **Weak to:** 2× Water, Earth, Rock, Shadow  ·  **Resists:** Fire, Plant, Ice, Brawl, Mind, Metal, Spirit  ·  **Immune:** none
- **Where to find:** Evolve Pyrovix at Lv 36
- **Animondex:** Its three flaming tails trace glowing sigils in the air. It is said to read intentions in the shimmer of heat.
- **Looks like:** a regal crimson fox with three flaming tails, a violet gem on its forehead and glowing golden eyes

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Infernyx", a regal crimson fox with three flaming tails, a violet gem on its forehead and glowing golden eyes. Elemental theme: Fire / Mind. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Detailed, distinctive design. Keep it recognisably the evolved form of Pyrovix (use that image as a reference). Main colors close to #d94a22, #fff1dc, #ffcf3a.
```

### #004 Puddlet

- **File:** `art/animons/puddlet.png`
- **Types:** Water  ·  **Rarity:** Rare
- **Evolution:** **Puddlet** → at Lv 16 → Rivotter → at Lv 36 → Typhotter
- **Abilities:** Last Stand (Moves of its first type hit 1.5x harder when its HP is at 1/3 or lower.)
- **Base stats:** HP 50 / Atk 55 / Def 50 / SpA 48 / SpD 52 / Spe 55 (total 310)
- **Weak to:** 2× Plant, Volt  ·  **Resists:** Fire, Water, Ice, Metal  ·  **Immune:** none
- **Where to find:** Starter: choose it at the Professor's lab in Mossbrook (the other two are gifted after you become Champion)
- **Animondex:** It floats on its back and naps in calm streams, hugging a smooth pebble it never lets go of.
- **Looks like:** a round blue otter pup with a pale belly, tiny round ears, whiskers and a flat paddle tail

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Puddlet", a round blue otter pup with a pale belly, tiny round ears, whiskers and a flat paddle tail. Elemental theme: Water. Baby / first stage: small, round, cute proportions, big head and eyes. Detailed, distinctive design. Main colors close to #5a9be0, #e8f4ff, #2f5fa8.
```

### #005 Rivotter

- **File:** `art/animons/rivotter.png`
- **Types:** Water  ·  **Rarity:** Rare
- **Evolution:** Puddlet → at Lv 16 → **Rivotter** → at Lv 36 → Typhotter
- **Abilities:** Last Stand (Moves of its first type hit 1.5x harder when its HP is at 1/3 or lower.)
- **Base stats:** HP 66 / Atk 74 / Def 64 / SpA 60 / SpD 66 / Spe 75 (total 405)
- **Weak to:** 2× Plant, Volt  ·  **Resists:** Fire, Water, Ice, Metal  ·  **Immune:** none
- **Where to find:** Evolve Puddlet at Lv 16
- **Animondex:** It trains by punching river rapids. Its pebble has been worn into a perfect fist-sized stone.
- **Looks like:** a sleek blue river otter with wave-shaped stripes on its back, standing ready to box

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Rivotter", a sleek blue river otter with wave-shaped stripes on its back, standing ready to box. Elemental theme: Water. Middle stage: adolescent, sleeker and more athletic, clearly the same creature grown up. Detailed, distinctive design. Keep it recognisably the evolved form of Puddlet (use that image as a reference). Main colors close to #3f86d6, #e8f4ff, #2a4f8f.
```

### #006 Typhotter

- **File:** `art/animons/typhotter.png`
- **Types:** Water / Brawl  ·  **Rarity:** Rare
- **Evolution:** Puddlet → at Lv 16 → Rivotter → at Lv 36 → **Typhotter**
- **Abilities:** Last Stand (Moves of its first type hit 1.5x harder when its HP is at 1/3 or lower.)
- **Base stats:** HP 90 / Atk 112 / Def 88 / SpA 72 / SpD 80 / Spe 88 (total 530)
- **Weak to:** 2× Plant, Volt, Air, Mind, Spirit  ·  **Resists:** Fire, Water, Ice, Bug, Rock, Shadow, Metal  ·  **Immune:** none
- **Where to find:** Evolve Rivotter at Lv 36
- **Animondex:** One blow from its shell gauntlets can split a breaking wave in two. It guards rivers from polluters.
- **Looks like:** a muscular deep-blue otter warrior wearing shell gauntlets on its fists, with swirling wave markings

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Typhotter", a muscular deep-blue otter warrior wearing shell gauntlets on its fists, with swirling wave markings. Elemental theme: Water / Brawl. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Detailed, distinctive design. Keep it recognisably the evolved form of Rivotter (use that image as a reference). Main colors close to #2f6fc0, #e8f4ff, #f2c14e.
```

### #007 Sproutle

- **File:** `art/animons/sproutle.png`
- **Types:** Plant  ·  **Rarity:** Rare
- **Evolution:** **Sproutle** → at Lv 16 → Thornhog → at Lv 36 → Bramblord
- **Abilities:** Last Stand (Moves of its first type hit 1.5x harder when its HP is at 1/3 or lower.)
- **Base stats:** HP 50 / Atk 52 / Def 58 / SpA 48 / SpD 56 / Spe 46 (total 310)
- **Weak to:** 2× Fire, Ice, Toxic, Air, Bug  ·  **Resists:** Water, Plant, Volt, Earth  ·  **Immune:** none
- **Where to find:** Starter: choose it at the Professor's lab in Mossbrook (the other two are gifted after you become Champion)
- **Animondex:** The leaves on its back turn toward the sun. When it is happy, a small flower blooms between them.
- **Looks like:** a tiny brown hedgehog whose quills are soft green leaf sprouts, with a pointy pink nose

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Sproutle", a tiny brown hedgehog whose quills are soft green leaf sprouts, with a pointy pink nose. Elemental theme: Plant. Baby / first stage: small, round, cute proportions, big head and eyes. Detailed, distinctive design. Main colors close to #8a6a4a, #f3e3c3, #5cc25a.
```

### #008 Thornhog

- **File:** `art/animons/thornhog.png`
- **Types:** Plant  ·  **Rarity:** Rare
- **Evolution:** Sproutle → at Lv 16 → **Thornhog** → at Lv 36 → Bramblord
- **Abilities:** Last Stand (Moves of its first type hit 1.5x harder when its HP is at 1/3 or lower.)
- **Base stats:** HP 65 / Atk 72 / Def 78 / SpA 58 / SpD 70 / Spe 62 (total 405)
- **Weak to:** 2× Fire, Ice, Toxic, Air, Bug  ·  **Resists:** Water, Plant, Volt, Earth  ·  **Immune:** none
- **Where to find:** Evolve Sproutle at Lv 16
- **Animondex:** It rolls into a thorny ball and tumbles downhill at enemies. Its thorns regrow overnight.
- **Looks like:** a stocky hedgehog covered in woody green thorns, with bramble vines curling around its legs

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Thornhog", a stocky hedgehog covered in woody green thorns, with bramble vines curling around its legs. Elemental theme: Plant. Middle stage: adolescent, sleeker and more athletic, clearly the same creature grown up. Detailed, distinctive design. Keep it recognisably the evolved form of Sproutle (use that image as a reference). Main colors close to #7a5a3c, #f3e3c3, #3fa84a.
```

### #009 Bramblord

- **File:** `art/animons/bramblord.png`
- **Types:** Plant / Earth  ·  **Rarity:** Rare
- **Evolution:** Sproutle → at Lv 16 → Thornhog → at Lv 36 → **Bramblord**
- **Abilities:** Last Stand (Moves of its first type hit 1.5x harder when its HP is at 1/3 or lower.)
- **Base stats:** HP 92 / Atk 108 / Def 108 / SpA 70 / SpD 85 / Spe 67 (total 530)
- **Weak to:** 4× Ice; 2× Fire, Air, Bug  ·  **Resists:** Earth, Rock  ·  **Immune:** Volt
- **Where to find:** Evolve Thornhog at Lv 36
- **Animondex:** Forests grow faster where it sleeps. Its thorny back has become home to tiny birds.
- **Looks like:** a huge armored hedgehog with a back of bramble thickets, curved bark horns and moss on its shoulders

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Bramblord", a huge armored hedgehog with a back of bramble thickets, curved bark horns and moss on its shoulders. Elemental theme: Plant / Earth. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Detailed, distinctive design. Keep it recognisably the evolved form of Thornhog (use that image as a reference). Main colors close to #6a4a30, #e8d4b0, #2f8f3c.
```

### #010 Chirpit

- **File:** `art/animons/chirpit.png`
- **Types:** Beast / Air  ·  **Rarity:** Common
- **Evolution:** **Chirpit** → at Lv 18 → Swiftail → at Lv 34 → Galeclaw
- **Abilities:** Keen Eyes (Its moves are 30% more accurate.); Focused (Never flinches.)
- **Base stats:** HP 40 / Atk 45 / Def 40 / SpA 35 / SpD 35 / Spe 56 (total 251)
- **Weak to:** 2× Volt, Ice, Rock  ·  **Resists:** Plant, Bug  ·  **Immune:** Earth
- **Where to find:** Whisperwood: tall grass, Lv 5–8 · Route 1: tall grass, Lv 2–4
- **Animondex:** Flocks of Chirpit wake every town in the region at dawn. They squabble loudly over crumbs.
- **Looks like:** a plump little brown sparrow with a cream belly and a tiny orange crest

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Chirpit", a plump little brown sparrow with a cream belly and a tiny orange crest. Elemental theme: Beast / Air. Baby / first stage: small, round, cute proportions, big head and eyes. Simple, friendly design with few details. Main colors close to #b07a4a, #f5e6cc, #f2a03a.
```

### #011 Swiftail

- **File:** `art/animons/swiftail.png`
- **Types:** Beast / Air  ·  **Rarity:** Common
- **Evolution:** Chirpit → at Lv 18 → **Swiftail** → at Lv 34 → Galeclaw
- **Abilities:** Keen Eyes (Its moves are 30% more accurate.); Focused (Never flinches.)
- **Base stats:** HP 63 / Atk 62 / Def 57 / SpA 50 / SpD 50 / Spe 71 (total 353)
- **Weak to:** 2× Volt, Ice, Rock  ·  **Resists:** Plant, Bug  ·  **Immune:** Earth
- **Where to find:** Route 6 — Frostback Trail: tall grass, Lv 28–32 · Route 4 — Gull Coast: tall grass, Lv 18–21 · Route 3: tall grass, Lv 14–16 · Evolve Chirpit at Lv 18
- **Animondex:** It can turn on a dime mid-flight, snatching bugs out of the air with a satisfied chirp.
- **Looks like:** a sleek swallow-like bird with a long forked tail and orange streaks on its wings

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Swiftail", a sleek swallow-like bird with a long forked tail and orange streaks on its wings. Elemental theme: Beast / Air. Middle stage: adolescent, sleeker and more athletic, clearly the same creature grown up. Simple, friendly design with few details. Keep it recognisably the evolved form of Chirpit (use that image as a reference). Main colors close to #9a6438, #f5e6cc, #e8862a.
```

### #012 Galeclaw

- **File:** `art/animons/galeclaw.png`
- **Types:** Beast / Air  ·  **Rarity:** Uncommon
- **Evolution:** Chirpit → at Lv 18 → Swiftail → at Lv 34 → **Galeclaw**
- **Abilities:** Sharp Eye (Lands critical hits more often.); Intimidate (Lowers the foe's Attack when it enters battle.)
- **Base stats:** HP 83 / Atk 90 / Def 75 / SpA 65 / SpD 70 / Spe 101 (total 484)
- **Weak to:** 2× Volt, Ice, Rock  ·  **Resists:** Plant, Bug  ·  **Immune:** Earth
- **Where to find:** Summit Pass: cave, Lv 42–46 · Evolve Swiftail at Lv 34
- **Animondex:** It rides storm winds high above the clouds and dives at blinding speed with its talons first.
- **Looks like:** a powerful hawk with bronze feathers, a sharp golden beak and a crest swept back by the wind

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Galeclaw", a powerful hawk with bronze feathers, a sharp golden beak and a crest swept back by the wind. Elemental theme: Beast / Air. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Moderately detailed design. Keep it recognisably the evolved form of Swiftail (use that image as a reference). Main colors close to #7a4a2a, #f5e6cc, #e8862a.
```

### #013 Hopkin

- **File:** `art/animons/hopkin.png`
- **Types:** Beast  ·  **Rarity:** Common
- **Evolution:** **Hopkin** → at Lv 20 → Thumpaw
- **Abilities:** Quick Feet (Speed rises 1.5x while it has a status condition.); Escape Artist (Always gets away from wild battles.)
- **Base stats:** HP 45 / Atk 55 / Def 40 / SpA 35 / SpD 40 / Spe 60 (total 275)
- **Weak to:** 2× Brawl  ·  **Resists:** none  ·  **Immune:** none
- **Where to find:** Route 3: tall grass, Lv 10–13 · Route 1: tall grass, Lv 2–4
- **Animondex:** It thumps the ground to warn its friends of danger. Its ears can hear a twig snap a mile away.
- **Looks like:** a fluffy tan bunny with very long ears and pink cheeks

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Hopkin", a fluffy tan bunny with very long ears and pink cheeks. Elemental theme: Beast. Baby / first stage: small, round, cute proportions, big head and eyes. Simple, friendly design with few details. Main colors close to #d8c0a0, #fff6ea, #f09ab0.
```

### #014 Thumpaw

- **File:** `art/animons/thumpaw.png`
- **Types:** Beast / Brawl  ·  **Rarity:** Uncommon
- **Evolution:** Hopkin → at Lv 20 → **Thumpaw**
- **Abilities:** Quick Feet (Speed rises 1.5x while it has a status condition.); Brute Force (Physical moves hit 1.2x harder.)
- **Base stats:** HP 75 / Atk 95 / Def 65 / SpA 50 / SpD 65 / Spe 90 (total 440)
- **Weak to:** 2× Brawl, Air, Mind, Spirit  ·  **Resists:** Bug, Rock, Shadow  ·  **Immune:** none
- **Where to find:** Evolve Hopkin at Lv 20
- **Animondex:** Its kicks can crack boulders. It practises its footwork for hours in quiet meadows.
- **Looks like:** an athletic upright rabbit with powerful hind legs, a red sweatband on its head and taped feet

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Thumpaw", an athletic upright rabbit with powerful hind legs, a red sweatband on its head and taped feet. Elemental theme: Beast / Brawl. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Moderately detailed design. Keep it recognisably the evolved form of Hopkin (use that image as a reference). Main colors close to #c8a880, #fff6ea, #e05a4a.
```

### #015 Wrigglet

- **File:** `art/animons/wrigglet.png`
- **Types:** Bug  ·  **Rarity:** Common
- **Evolution:** **Wrigglet** → at Lv 7 → Cocoonix → at Lv 12 → Luminmoth
- **Abilities:** Dust Coat (Ignores the extra effects of the foe's moves.)
- **Base stats:** HP 45 / Atk 30 / Def 35 / SpA 20 / SpD 20 / Spe 45 (total 195)
- **Weak to:** 2× Fire, Air, Rock  ·  **Resists:** Plant, Brawl, Earth  ·  **Immune:** none
- **Where to find:** Whisperwood: tall grass, Lv 5–7 · Route 1: tall grass, Lv 2–4
- **Animondex:** It munches leaves all day long. Its yellow spots glow faintly when it is full.
- **Looks like:** a chubby lime-green caterpillar with yellow spots and two little antennae

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Wrigglet", a chubby lime-green caterpillar with yellow spots and two little antennae. Elemental theme: Bug. Baby / first stage: small, round, cute proportions, big head and eyes. Simple, friendly design with few details. Main colors close to #8cc84a, #e8f5c8, #f2d03a.
```

### #016 Cocoonix

- **File:** `art/animons/cocoonix.png`
- **Types:** Bug  ·  **Rarity:** Common
- **Evolution:** Wrigglet → at Lv 7 → **Cocoonix** → at Lv 12 → Luminmoth
- **Abilities:** Hard Shell (Can't be hit by critical hits.)
- **Base stats:** HP 50 / Atk 20 / Def 55 / SpA 25 / SpD 25 / Spe 30 (total 205)
- **Weak to:** 2× Fire, Air, Rock  ·  **Resists:** Plant, Brawl, Earth  ·  **Immune:** none
- **Where to find:** Whisperwood: tall grass, Lv 6–8 · Evolve Wrigglet at Lv 7
- **Animondex:** Inside its silk, it dreams of flying. It shivers when touched but never wakes.
- **Looks like:** a pale silk cocoon hanging from a twig, with a sleepy face peeking out

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Cocoonix", a pale silk cocoon hanging from a twig, with a sleepy face peeking out. Elemental theme: Bug. Middle stage: adolescent, sleeker and more athletic, clearly the same creature grown up. Simple, friendly design with few details. Keep it recognisably the evolved form of Wrigglet (use that image as a reference). Main colors close to #c8b880, #f0e6c8, #8cc84a.
```

### #017 Luminmoth

- **File:** `art/animons/luminmoth.png`
- **Types:** Bug / Spirit  ·  **Rarity:** Uncommon
- **Evolution:** Wrigglet → at Lv 7 → Cocoonix → at Lv 12 → **Luminmoth**
- **Abilities:** Dust Coat (Ignores the extra effects of the foe's moves.); Calm Spirit (Status conditions are cured when it switches out.)
- **Base stats:** HP 65 / Atk 45 / Def 50 / SpA 90 / SpD 80 / Spe 70 (total 400)
- **Weak to:** 2× Fire, Toxic, Air, Rock, Metal  ·  **Resists:** Beast, Plant, Earth, Bug, Shadow, Brawl  ·  **Immune:** Dragon
- **Where to find:** Evolve Cocoonix at Lv 12
- **Animondex:** On moonless nights, Luminmoth gather over lakes. Their glowing wings guide lost travelers home.
- **Looks like:** a fluffy white moth with luminous lilac wings dusted with glowing scales

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Luminmoth", a fluffy white moth with luminous lilac wings dusted with glowing scales. Elemental theme: Bug / Spirit. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Moderately detailed design. Keep it recognisably the evolved form of Cocoonix (use that image as a reference). Main colors close to #f0e0ff, #ffffff, #b07af0.
```

### #018 Antling

- **File:** `art/animons/antling.png`
- **Types:** Bug  ·  **Rarity:** Common
- **Evolution:** **Antling** → at Lv 28 → Antlord
- **Abilities:** Brute Force (Physical moves hit 1.2x harder.); Focused (Never flinches.)
- **Base stats:** HP 45 / Atk 60 / Def 55 / SpA 25 / SpD 35 / Spe 50 (total 270)
- **Weak to:** 2× Fire, Air, Rock  ·  **Resists:** Plant, Brawl, Earth  ·  **Immune:** none
- **Where to find:** Whisperwood: tall grass, Lv 5–8 · Route 1: tall grass, Lv 3–5
- **Animondex:** It can carry fifty times its own weight. Colonies of Antling build tunnels under whole towns.
- **Looks like:** a small red ant with big mandibles and a determined expression

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Antling", a small red ant with big mandibles and a determined expression. Elemental theme: Bug. Baby / first stage: small, round, cute proportions, big head and eyes. Simple, friendly design with few details. Main colors close to #c0502a, #e8a080, #3a2a20.
```

### #019 Antlord

- **File:** `art/animons/antlord.png`
- **Types:** Bug / Brawl  ·  **Rarity:** Uncommon
- **Evolution:** Antling → at Lv 28 → **Antlord**
- **Abilities:** Brute Force (Physical moves hit 1.2x harder.); Intimidate (Lowers the foe's Attack when it enters battle.)
- **Base stats:** HP 70 / Atk 110 / Def 95 / SpA 40 / SpD 65 / Spe 80 (total 460)
- **Weak to:** 4× Air; 2× Fire, Mind, Spirit  ·  **Resists:** Plant, Brawl, Earth, Bug, Shadow  ·  **Immune:** none
- **Where to find:** Evolve Antling at Lv 28
- **Animondex:** It commands its colony with sharp clicks. It wrestles intruders to the ground with its strong forelegs.
- **Looks like:** a giant armored red ant standing on four legs, with two muscular arms and a gold crown-like crest

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Antlord", a giant armored red ant standing on four legs, with two muscular arms and a gold crown-like crest. Elemental theme: Bug / Brawl. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Moderately detailed design. Keep it recognisably the evolved form of Antling (use that image as a reference). Main colors close to #a03a20, #e8a080, #f2c14e.
```

### #020 Sparkit

- **File:** `art/animons/sparkit.png`
- **Types:** Volt  ·  **Rarity:** Uncommon
- **Evolution:** **Sparkit** → with a Thunder Shard → Voltail
- **Abilities:** Static Fur (Contact may paralyze the attacker (30%).)
- **Base stats:** HP 40 / Atk 45 / Def 38 / SpA 55 / SpD 45 / Spe 80 (total 303)
- **Weak to:** 2× Earth  ·  **Resists:** Volt, Air, Metal  ·  **Immune:** none
- **Where to find:** Whisperwood: tall grass, Lv 7–9
- **Animondex:** It stores static in its fluffy tail by rubbing against tree bark. Touching it gives a nasty zap.
- **Looks like:** a yellow squirrel with tufted ears and a huge zig-zag lightning tail

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Sparkit", a yellow squirrel with tufted ears and a huge zig-zag lightning tail. Elemental theme: Volt. Baby / first stage: small, round, cute proportions, big head and eyes. Moderately detailed design. Main colors close to #f2d03a, #fff6cc, #3a3a5a.
```

### #021 Voltail

- **File:** `art/animons/voltail.png`
- **Types:** Volt  ·  **Rarity:** Rare
- **Evolution:** Sparkit → with a Thunder Shard → **Voltail**
- **Abilities:** Static Fur (Contact may paralyze the attacker (30%).); Lightning Rod (Volt moves heal it by 1/4 of max HP instead of hurting.)
- **Base stats:** HP 65 / Atk 75 / Def 60 / SpA 100 / SpD 75 / Spe 110 (total 485)
- **Weak to:** 2× Earth  ·  **Resists:** Volt, Air, Metal  ·  **Immune:** none
- **Where to find:** Evolve Sparkit with a Thunder Shard
- **Animondex:** It glides from tree to tree on gusts of static. Thunderstorms make it giddy with energy.
- **Looks like:** a sleek golden flying squirrel with crackling lightning arcs around its giant tail

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Voltail", a sleek golden flying squirrel with crackling lightning arcs around its giant tail. Elemental theme: Volt. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Detailed, distinctive design. Keep it recognisably the evolved form of Sparkit (use that image as a reference). Main colors close to #e8c020, #fff6cc, #3a3a5a.
```

### #022 Mossling

- **File:** `art/animons/mossling.png`
- **Types:** Plant  ·  **Rarity:** Uncommon
- **Evolution:** **Mossling** → at Lv 22 → Lilytoad → at Lv 40 → Bogking
- **Abilities:** Regrowth (Restores 1/16 of max HP at the end of every turn.); Sponge (Water moves heal it by 1/4 of max HP instead of hurting.)
- **Base stats:** HP 50 / Atk 45 / Def 45 / SpA 55 / SpD 55 / Spe 50 (total 300)
- **Weak to:** 2× Fire, Ice, Toxic, Air, Bug  ·  **Resists:** Water, Plant, Volt, Earth  ·  **Immune:** none
- **Where to find:** Route 5 — Reedmarsh: tall grass, Lv 22–25 · Whisperwood: tall grass, Lv 6–9
- **Animondex:** It sits motionless in damp moss for hours. The leaf on its head droops when it is sad.
- **Looks like:** a small green frog with a single leaf growing from its head and pink cheeks

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Mossling", a small green frog with a single leaf growing from its head and pink cheeks. Elemental theme: Plant. Baby / first stage: small, round, cute proportions, big head and eyes. Moderately detailed design. Main colors close to #6ab04a, #e0f0c0, #f090b0.
```

### #023 Lilytoad

- **File:** `art/animons/lilytoad.png`
- **Types:** Plant / Water  ·  **Rarity:** Uncommon
- **Evolution:** Mossling → at Lv 22 → **Lilytoad** → at Lv 40 → Bogking
- **Abilities:** Regrowth (Restores 1/16 of max HP at the end of every turn.); Sponge (Water moves heal it by 1/4 of max HP instead of hurting.)
- **Base stats:** HP 68 / Atk 60 / Def 62 / SpA 75 / SpD 75 / Spe 60 (total 400)
- **Weak to:** 2× Toxic, Air, Bug  ·  **Resists:** Earth, Metal, Water  ·  **Immune:** none
- **Where to find:** Route 5 — Reedmarsh: tall grass, Lv 24–27 · Evolve Mossling at Lv 22
- **Animondex:** It floats in ponds disguised as a lily pad. The scent of its flower calms angry animons.
- **Looks like:** a plump frog with a pink water lily blooming on its back

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Lilytoad", a plump frog with a pink water lily blooming on its back. Elemental theme: Plant / Water. Middle stage: adolescent, sleeker and more athletic, clearly the same creature grown up. Moderately detailed design. Keep it recognisably the evolved form of Mossling (use that image as a reference). Main colors close to #4a9a4a, #e0f0c0, #f8a0c8.
```

### #024 Bogking

- **File:** `art/animons/bogking.png`
- **Types:** Plant / Water  ·  **Rarity:** Rare
- **Evolution:** Mossling → at Lv 22 → Lilytoad → at Lv 40 → **Bogking**
- **Abilities:** Regrowth (Restores 1/16 of max HP at the end of every turn.); Sponge (Water moves heal it by 1/4 of max HP instead of hurting.)
- **Base stats:** HP 90 / Atk 75 / Def 80 / SpA 95 / SpD 95 / Spe 65 (total 500)
- **Weak to:** 2× Toxic, Air, Bug  ·  **Resists:** Earth, Metal, Water  ·  **Immune:** none
- **Where to find:** Evolve Lilytoad at Lv 40
- **Animondex:** It rules over marshes with a deep croak. Every lily in its bog blooms in the same moment it sings.
- **Looks like:** a huge toad with a crown of lotus petals and reeds, sitting like a king on its throne

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Bogking", a huge toad with a crown of lotus petals and reeds, sitting like a king on its throne. Elemental theme: Plant / Water. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Detailed, distinctive design. Keep it recognisably the evolved form of Lilytoad (use that image as a reference). Main colors close to #3a7a3a, #d8ecb0, #f2c14e.
```

### #025 Hissling

- **File:** `art/animons/hissling.png`
- **Types:** Toxic  ·  **Rarity:** Common
- **Evolution:** **Hissling** → at Lv 28 → Venomamba
- **Abilities:** Poison Spines (Contact may poison the attacker (30%).); Intimidate (Lowers the foe's Attack when it enters battle.)
- **Base stats:** HP 45 / Atk 60 / Def 40 / SpA 40 / SpD 45 / Spe 60 (total 290)
- **Weak to:** 2× Earth, Mind  ·  **Resists:** Plant, Brawl, Toxic, Bug, Spirit  ·  **Immune:** none
- **Where to find:** Route 5 — Reedmarsh: tall grass, Lv 22–25 · Whisperwood: tall grass, Lv 6–9
- **Animondex:** It hides under leaves and nips at ankles. Its venom is mild but makes you itch for days.
- **Looks like:** a little purple snake with yellow bands and a mischievous grin

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Hissling", a little purple snake with yellow bands and a mischievous grin. Elemental theme: Toxic. Baby / first stage: small, round, cute proportions, big head and eyes. Simple, friendly design with few details. Main colors close to #9a5ac8, #e8d0f8, #f2d03a.
```

### #026 Venomamba

- **File:** `art/animons/venomamba.png`
- **Types:** Toxic / Shadow  ·  **Rarity:** Uncommon
- **Evolution:** Hissling → at Lv 28 → **Venomamba**
- **Abilities:** Poison Spines (Contact may poison the attacker (30%).); Intimidate (Lowers the foe's Attack when it enters battle.)
- **Base stats:** HP 70 / Atk 95 / Def 65 / SpA 65 / SpD 70 / Spe 100 (total 465)
- **Weak to:** 2× Earth, Shadow  ·  **Resists:** Plant, Toxic  ·  **Immune:** Mind
- **Where to find:** Evolve Hissling at Lv 28
- **Animondex:** The eye on its hood stares down foes while it strikes from the other side.
- **Looks like:** a long dark-violet cobra with a hood marked by a glowing yellow eye pattern

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Venomamba", a long dark-violet cobra with a hood marked by a glowing yellow eye pattern. Elemental theme: Toxic / Shadow. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Moderately detailed design. Keep it recognisably the evolved form of Hissling (use that image as a reference). Main colors close to #6a3a9a, #d8b8f0, #f2d03a.
```

### #027 Stinkit

- **File:** `art/animons/stinkit.png`
- **Types:** Toxic  ·  **Rarity:** Uncommon
- **Evolution:** **Stinkit** → at Lv 28 → Reekon
- **Abilities:** Poison Spines (Contact may poison the attacker (30%).); Escape Artist (Always gets away from wild battles.)
- **Base stats:** HP 50 / Atk 45 / Def 45 / SpA 55 / SpD 50 / Spe 55 (total 300)
- **Weak to:** 2× Earth, Mind  ·  **Resists:** Plant, Brawl, Toxic, Bug, Spirit  ·  **Immune:** none
- **Where to find:** Route 5 — Reedmarsh: tall grass, Lv 22–25 · Route 3: tall grass, Lv 11–14
- **Animondex:** Its spray smells like rotten cabbage. Luckily it only uses it when truly frightened.
- **Looks like:** a small dark-purple skunk with a white stripe and a big fluffy tail with a green tip

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Stinkit", a small dark-purple skunk with a white stripe and a big fluffy tail with a green tip. Elemental theme: Toxic. Baby / first stage: small, round, cute proportions, big head and eyes. Moderately detailed design. Main colors close to #4a3a5a, #f4f0ff, #a0e060.
```

### #028 Reekon

- **File:** `art/animons/reekon.png`
- **Types:** Toxic / Beast  ·  **Rarity:** Uncommon
- **Evolution:** Stinkit → at Lv 28 → **Reekon**
- **Abilities:** Poison Spines (Contact may poison the attacker (30%).); Guts (Attack rises 1.5x while it has a status condition.)
- **Base stats:** HP 85 / Atk 70 / Def 70 / SpA 90 / SpD 85 / Spe 75 (total 475)
- **Weak to:** 2× Earth, Mind  ·  **Resists:** Plant, Toxic, Bug, Spirit  ·  **Immune:** none
- **Where to find:** Evolve Stinkit at Lv 28
- **Animondex:** A single puff from its tail can clear a whole forest of animons for a week.
- **Looks like:** a large skunk with a huge plume-like tail that leaks green mist

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Reekon", a large skunk with a huge plume-like tail that leaks green mist. Elemental theme: Toxic / Beast. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Moderately detailed design. Keep it recognisably the evolved form of Stinkit (use that image as a reference). Main colors close to #3a2a4a, #f4f0ff, #a0e060.
```

### #029 Molekin

- **File:** `art/animons/molekin.png`
- **Types:** Earth  ·  **Rarity:** Common
- **Evolution:** **Molekin** → at Lv 26 → Drillmole
- **Abilities:** Brute Force (Physical moves hit 1.2x harder.); Forager (Sometimes finds an item after battle.)
- **Base stats:** HP 45 / Atk 60 / Def 50 / SpA 30 / SpD 40 / Spe 45 (total 270)
- **Weak to:** 2× Water, Plant, Ice  ·  **Resists:** Toxic, Rock  ·  **Immune:** Volt
- **Where to find:** Mistmere Cave: cave, Lv 18–22 · Route 3: tall grass, Lv 10–13
- **Animondex:** It digs tunnels in straight lines and gets very upset when a rock is in the way.
- **Looks like:** a chubby brown mole with big digging claws, a pink star-shaped nose and tiny eyes

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Molekin", a chubby brown mole with big digging claws, a pink star-shaped nose and tiny eyes. Elemental theme: Earth. Baby / first stage: small, round, cute proportions, big head and eyes. Simple, friendly design with few details. Main colors close to #7a5a4a, #d8b8a0, #f0a0a0.
```

### #030 Drillmole

- **File:** `art/animons/drillmole.png`
- **Types:** Earth / Metal  ·  **Rarity:** Uncommon
- **Evolution:** Molekin → at Lv 26 → **Drillmole**
- **Abilities:** Brute Force (Physical moves hit 1.2x harder.); Forager (Sometimes finds an item after battle.)
- **Base stats:** HP 70 / Atk 110 / Def 75 / SpA 45 / SpD 65 / Spe 90 (total 455)
- **Weak to:** 2× Fire, Water, Brawl, Earth  ·  **Resists:** Beast, Air, Mind, Bug, Metal, Dragon, Spirit, Rock  ·  **Immune:** Volt, Toxic
- **Where to find:** Mistmere Cave: cave, Lv 26–27 · Evolve Molekin at Lv 26
- **Animondex:** It bores through solid rock at the speed of a bicycle. Miners follow its tunnels to find ore.
- **Looks like:** a mole with a spinning steel drill for a nose and steel-plated claws

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Drillmole", a mole with a spinning steel drill for a nose and steel-plated claws. Elemental theme: Earth / Metal. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Moderately detailed design. Keep it recognisably the evolved form of Molekin (use that image as a reference). Main colors close to #5a4a4a, #c8b0a0, #a8b0c0.
```

### #031 Rollidil

- **File:** `art/animons/rollidil.png`
- **Types:** Earth / Rock  ·  **Rarity:** Uncommon
- **Evolution:** **Rollidil** → at Lv 32 → Bouldillo
- **Abilities:** Hard Shell (Can't be hit by critical hits.); Thick Hide (Takes 25% less damage from super-effective hits.)
- **Base stats:** HP 50 / Atk 60 / Def 80 / SpA 30 / SpD 50 / Spe 40 (total 310)
- **Weak to:** 4× Water, Plant; 2× Ice, Brawl, Earth, Metal  ·  **Resists:** Beast, Fire, Air, Rock, Toxic  ·  **Immune:** Volt
- **Where to find:** Mistmere Cave: cave, Lv 18–22
- **Animondex:** It curls into a perfect ball and rolls down hills for fun. It is surprisingly hard to stop.
- **Looks like:** a small sandy armadillo with banded shell plates and round ears

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Rollidil", a small sandy armadillo with banded shell plates and round ears. Elemental theme: Earth / Rock. Baby / first stage: small, round, cute proportions, big head and eyes. Moderately detailed design. Main colors close to #c8a070, #f0d8b0, #8a6a4a.
```

### #032 Bouldillo

- **File:** `art/animons/bouldillo.png`
- **Types:** Earth / Rock  ·  **Rarity:** Rare
- **Evolution:** Rollidil → at Lv 32 → **Bouldillo**
- **Abilities:** Hard Shell (Can't be hit by critical hits.); Thick Hide (Takes 25% less damage from super-effective hits.)
- **Base stats:** HP 80 / Atk 100 / Def 125 / SpA 45 / SpD 75 / Spe 55 (total 480)
- **Weak to:** 4× Water, Plant; 2× Ice, Brawl, Earth, Metal  ·  **Resists:** Beast, Fire, Air, Rock, Toxic  ·  **Immune:** Volt
- **Where to find:** Evolve Rollidil at Lv 32
- **Animondex:** When it rolls up, it is indistinguishable from a boulder. Landslides are often just Bouldillo napping.
- **Looks like:** a huge armadillo whose armor is made of fused boulders

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Bouldillo", a huge armadillo whose armor is made of fused boulders. Elemental theme: Earth / Rock. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Detailed, distinctive design. Keep it recognisably the evolved form of Rollidil (use that image as a reference). Main colors close to #a08050, #e8d0a8, #6a5a4a.
```

### #033 Kiddrock

- **File:** `art/animons/kiddrock.png`
- **Types:** Rock  ·  **Rarity:** Uncommon
- **Evolution:** **Kiddrock** → at Lv 32 → Cragoat
- **Abilities:** Brute Force (Physical moves hit 1.2x harder.); Hard Shell (Can't be hit by critical hits.)
- **Base stats:** HP 50 / Atk 65 / Def 65 / SpA 30 / SpD 40 / Spe 50 (total 300)
- **Weak to:** 2× Water, Plant, Brawl, Earth, Metal  ·  **Resists:** Beast, Fire, Toxic, Air  ·  **Immune:** none
- **Where to find:** Route 6 — Frostback Trail: tall grass, Lv 27–31 · Mistmere Cave: cave, Lv 18–22 · Route 3: tall grass, Lv 11–14
- **Animondex:** It headbutts rocks to toughen its skull. It can climb a vertical cliff without slipping.
- **Looks like:** a grey mountain goat kid with tiny stone horn nubs and a pebble on its forehead

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Kiddrock", a grey mountain goat kid with tiny stone horn nubs and a pebble on its forehead. Elemental theme: Rock. Baby / first stage: small, round, cute proportions, big head and eyes. Moderately detailed design. Main colors close to #a09888, #e8e0d0, #6a6058.
```

### #034 Cragoat

- **File:** `art/animons/cragoat.png`
- **Types:** Rock / Brawl  ·  **Rarity:** Rare
- **Evolution:** Kiddrock → at Lv 32 → **Cragoat**
- **Abilities:** Brute Force (Physical moves hit 1.2x harder.); Hard Shell (Can't be hit by critical hits.)
- **Base stats:** HP 80 / Atk 110 / Def 95 / SpA 45 / SpD 70 / Spe 80 (total 480)
- **Weak to:** 2× Water, Plant, Brawl, Earth, Mind, Metal, Spirit  ·  **Resists:** Beast, Fire, Toxic, Bug, Rock, Shadow  ·  **Immune:** none
- **Where to find:** Summit Pass: cave, Lv 42–46 · Evolve Kiddrock at Lv 32
- **Animondex:** Two Cragoat clashing horns sound like thunder in the mountains. The winner gets the highest ledge.
- **Looks like:** a muscular mountain goat with huge curled stone horns and a craggy beard

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Cragoat", a muscular mountain goat with huge curled stone horns and a craggy beard. Elemental theme: Rock / Brawl. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Detailed, distinctive design. Keep it recognisably the evolved form of Kiddrock (use that image as a reference). Main colors close to #8a8070, #e0d8c8, #5a5048.
```

### #035 Finnow

- **File:** `art/animons/finnow.png`
- **Types:** Water  ·  **Rarity:** Common
- **Evolution:** **Finnow** → at Lv 25 → Razorfin
- **Abilities:** Quick Feet (Speed rises 1.5x while it has a status condition.)
- **Base stats:** HP 40 / Atk 50 / Def 40 / SpA 40 / SpD 40 / Spe 70 (total 280)
- **Weak to:** 2× Plant, Volt  ·  **Resists:** Fire, Water, Ice, Metal  ·  **Immune:** none
- **Where to find:** Route 8 — Sunscar Dunes: Fishing Rod, Lv 35–40 · Tidecrest City: Fishing Rod, Lv 22–28 · Route 4 — Gull Coast: Fishing Rod, Lv 15–20 · Sparkport City: Fishing Rod, Lv 15–20 · Route 3: Fishing Rod, Lv 8–14; Super Rod, Lv 18–24
- **Animondex:** Schools of Finnow flash silver in the shallows. They are the first animon most anglers ever catch.
- **Looks like:** a small sky-blue minnow with a golden tail fin

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Finnow", a small sky-blue minnow with a golden tail fin. Elemental theme: Water. Baby / first stage: small, round, cute proportions, big head and eyes. Simple, friendly design with few details. Main colors close to #5ab0e0, #e0f4ff, #f2c14e.
```

### #036 Razorfin

- **File:** `art/animons/razorfin.png`
- **Types:** Water / Shadow  ·  **Rarity:** Uncommon
- **Evolution:** Finnow → at Lv 25 → **Razorfin**
- **Abilities:** Sharp Eye (Lands critical hits more often.); Intimidate (Lowers the foe's Attack when it enters battle.)
- **Base stats:** HP 70 / Atk 100 / Def 60 / SpA 60 / SpD 60 / Spe 105 (total 455)
- **Weak to:** 2× Plant, Volt, Brawl, Bug, Shadow, Spirit  ·  **Resists:** Fire, Water, Ice, Toxic, Metal  ·  **Immune:** Mind
- **Where to find:** Tidecrest City: Super Rod, Lv 28–32 · Route 4 — Gull Coast: Super Rod, Lv 25–30 · Sparkport City: Super Rod, Lv 25–30 · Route 3: Super Rod, Lv 25–28 · Evolve Finnow at Lv 25
- **Animondex:** It shoots through the water like a thrown knife. Its fins can slice fishing lines clean through.
- **Looks like:** a sleek dark-blue barracuda with razor-edged fins and a toothy grin

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Razorfin", a sleek dark-blue barracuda with razor-edged fins and a toothy grin. Elemental theme: Water / Shadow. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Moderately detailed design. Keep it recognisably the evolved form of Finnow (use that image as a reference). Main colors close to #2a5a8a, #c8e0f0, #e0e0e8.
```

### #037 Crabble

- **File:** `art/animons/crabble.png`
- **Types:** Water  ·  **Rarity:** Common
- **Evolution:** **Crabble** → at Lv 28 → Clawcrusher
- **Abilities:** Hard Shell (Can't be hit by critical hits.); Brute Force (Physical moves hit 1.2x harder.)
- **Base stats:** HP 45 / Atk 65 / Def 70 / SpA 30 / SpD 40 / Spe 40 (total 290)
- **Weak to:** 2× Plant, Volt  ·  **Resists:** Fire, Water, Ice, Metal  ·  **Immune:** none
- **Where to find:** Route 8 — Sunscar Dunes: Fishing Rod, Lv 35–40 · Route 4 — Gull Coast: tall grass, Lv 15–19; Fishing Rod, Lv 15–20 · Route 3: Fishing Rod, Lv 10–14; Super Rod, Lv 18–24
- **Animondex:** It waves its big claw to look tough. When that does not work, it scuttles sideways very fast.
- **Looks like:** a little red crab with mismatched claws, one big and one small

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Crabble", a little red crab with mismatched claws, one big and one small. Elemental theme: Water. Baby / first stage: small, round, cute proportions, big head and eyes. Simple, friendly design with few details. Main colors close to #e86a4a, #ffd8c8, #ffffff.
```

### #038 Clawcrusher

- **File:** `art/animons/clawcrusher.png`
- **Types:** Water / Metal  ·  **Rarity:** Uncommon
- **Evolution:** Crabble → at Lv 28 → **Clawcrusher**
- **Abilities:** Hard Shell (Can't be hit by critical hits.); Brute Force (Physical moves hit 1.2x harder.)
- **Base stats:** HP 70 / Atk 115 / Def 115 / SpA 45 / SpD 60 / Spe 60 (total 465)
- **Weak to:** 2× Volt, Brawl, Earth  ·  **Resists:** Beast, Water, Air, Mind, Bug, Rock, Dragon, Spirit, Ice, Metal  ·  **Immune:** Toxic
- **Where to find:** Evolve Crabble at Lv 28
- **Animondex:** Its claws can crush an anchor. Fishermen use its shed shells as shields.
- **Looks like:** a hulking crab with a steel-plated shell and two enormous hammer claws

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Clawcrusher", a hulking crab with a steel-plated shell and two enormous hammer claws. Elemental theme: Water / Metal. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Moderately detailed design. Keep it recognisably the evolved form of Crabble (use that image as a reference). Main colors close to #a8b0c0, #e8ecf4, #e86a4a.
```

### #039 Jellop

- **File:** `art/animons/jellop.png`
- **Types:** Water / Toxic  ·  **Rarity:** Common
- **Evolution:** **Jellop** → at Lv 30 → Medusail
- **Abilities:** Poison Spines (Contact may poison the attacker (30%).); Sponge (Water moves heal it by 1/4 of max HP instead of hurting.)
- **Base stats:** HP 45 / Atk 35 / Def 40 / SpA 55 / SpD 70 / Spe 55 (total 300)
- **Weak to:** 2× Volt, Earth, Mind  ·  **Resists:** Fire, Water, Ice, Brawl, Toxic, Bug, Metal, Spirit  ·  **Immune:** none
- **Where to find:** Tidecrest City: Fishing Rod, Lv 22–28 · Route 5 — Reedmarsh: Fishing Rod, Lv 20–25 · Route 4 — Gull Coast: Fishing Rod, Lv 15–20; Super Rod, Lv 22–28 · Sparkport City: Fishing Rod, Lv 15–20; Super Rod, Lv 22–28
- **Animondex:** It drifts with the currents and has no idea where it is going. It seems happy anyway.
- **Looks like:** a translucent lavender jellyfish with a happy face and short pink tentacles

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Jellop", a translucent lavender jellyfish with a happy face and short pink tentacles. Elemental theme: Water / Toxic. Baby / first stage: small, round, cute proportions, big head and eyes. Simple, friendly design with few details. Main colors close to #b8a0f0, #f0e8ff, #f07ab0.
```

### #040 Medusail

- **File:** `art/animons/medusail.png`
- **Types:** Water / Toxic  ·  **Rarity:** Uncommon
- **Evolution:** Jellop → at Lv 30 → **Medusail**
- **Abilities:** Poison Spines (Contact may poison the attacker (30%).); Sponge (Water moves heal it by 1/4 of max HP instead of hurting.)
- **Base stats:** HP 80 / Atk 60 / Def 65 / SpA 85 / SpD 110 / Spe 75 (total 475)
- **Weak to:** 2× Volt, Earth, Mind  ·  **Resists:** Fire, Water, Ice, Brawl, Toxic, Bug, Metal, Spirit  ·  **Immune:** none
- **Where to find:** Tidecrest City: Super Rod, Lv 30–33 · Route 5 — Reedmarsh: Super Rod, Lv 30–33 · Evolve Jellop at Lv 30
- **Animondex:** It raises its crest like a sail and travels hundreds of miles on the wind across the ocean.
- **Looks like:** a large violet jellyfish with a sail-like crest and long trailing stinging ribbons

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Medusail", a large violet jellyfish with a sail-like crest and long trailing stinging ribbons. Elemental theme: Water / Toxic. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Moderately detailed design. Keep it recognisably the evolved form of Jellop (use that image as a reference). Main colors close to #8a6ad8, #e8e0ff, #f07ab0.
```

### #041 Pufflet

- **File:** `art/animons/pufflet.png`
- **Types:** Water  ·  **Rarity:** Uncommon
- **Evolution:** **Pufflet** → with a Tide Pearl → Spinepuff
- **Abilities:** Poison Spines (Contact may poison the attacker (30%).); Thick Hide (Takes 25% less damage from super-effective hits.)
- **Base stats:** HP 55 / Atk 55 / Def 60 / SpA 45 / SpD 45 / Spe 40 (total 300)
- **Weak to:** 2× Plant, Volt  ·  **Resists:** Fire, Water, Ice, Metal  ·  **Immune:** none
- **Where to find:** Tidecrest City: Fishing Rod, Lv 22–28 · Route 4 — Gull Coast: tall grass, Lv 16–19; Fishing Rod, Lv 15–20
- **Animondex:** When startled it inflates to twice its size, then forgets why and slowly deflates.
- **Looks like:** a round yellow pufferfish with brown spots and tiny fins

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Pufflet", a round yellow pufferfish with brown spots and tiny fins. Elemental theme: Water. Baby / first stage: small, round, cute proportions, big head and eyes. Moderately detailed design. Main colors close to #f2d080, #fff4d8, #8a6a3a.
```

### #042 Spinepuff

- **File:** `art/animons/spinepuff.png`
- **Types:** Water / Toxic  ·  **Rarity:** Rare
- **Evolution:** Pufflet → with a Tide Pearl → **Spinepuff**
- **Abilities:** Poison Spines (Contact may poison the attacker (30%).); Barbed Hide (Attackers that make contact lose 1/8 of their max HP.)
- **Base stats:** HP 90 / Atk 90 / Def 95 / SpA 60 / SpD 70 / Spe 55 (total 460)
- **Weak to:** 2× Volt, Earth, Mind  ·  **Resists:** Fire, Water, Ice, Brawl, Toxic, Bug, Metal, Spirit  ·  **Immune:** none
- **Where to find:** Evolve Pufflet with a Tide Pearl
- **Animondex:** Its spines are coated in a venom that makes the limbs tingle for hours. Fishermen throw it back immediately.
- **Looks like:** a spiky golden pufferfish covered in purple venom-tipped spines

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Spinepuff", a spiky golden pufferfish covered in purple venom-tipped spines. Elemental theme: Water / Toxic. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Detailed, distinctive design. Keep it recognisably the evolved form of Pufflet (use that image as a reference). Main colors close to #e0b050, #fff0c8, #7a4aa0.
```

### #043 Floepup

- **File:** `art/animons/floepup.png`
- **Types:** Water / Ice  ·  **Rarity:** Uncommon
- **Evolution:** **Floepup** → at Lv 34 → Glaciseal
- **Abilities:** Blubber (Takes half damage from Fire and Ice moves.); Hard Shell (Can't be hit by critical hits.)
- **Base stats:** HP 65 / Atk 40 / Def 50 / SpA 50 / SpD 60 / Spe 40 (total 305)
- **Weak to:** 2× Plant, Volt, Brawl, Rock  ·  **Resists:** Water, Ice  ·  **Immune:** none
- **Where to find:** Frostpeak: tall grass, Lv 50–54 · Route 4 — Gull Coast: Super Rod, Lv 24–28
- **Animondex:** Its fluffy coat keeps it warm on drifting ice. It slides on its belly to get everywhere.
- **Looks like:** a fluffy white seal pup with big dark eyes and frosty whiskers

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Floepup", a fluffy white seal pup with big dark eyes and frosty whiskers. Elemental theme: Water / Ice. Baby / first stage: small, round, cute proportions, big head and eyes. Moderately detailed design. Main colors close to #e8f0f8, #ffffff, #8ab0d0.
```

### #044 Glaciseal

- **File:** `art/animons/glaciseal.png`
- **Types:** Water / Ice  ·  **Rarity:** Rare
- **Evolution:** Floepup → at Lv 34 → **Glaciseal**
- **Abilities:** Blubber (Takes half damage from Fire and Ice moves.); Hard Shell (Can't be hit by critical hits.)
- **Base stats:** HP 100 / Atk 65 / Def 80 / SpA 90 / SpD 95 / Spe 65 (total 495)
- **Weak to:** 2× Plant, Volt, Brawl, Rock  ·  **Resists:** Water, Ice  ·  **Immune:** none
- **Where to find:** Frostpeak: tall grass, Lv 52–55 · Tidecrest City: Super Rod, Lv 34–36 · Evolve Floepup at Lv 34
- **Animondex:** It sings in the polar sea, and its song freezes the water into floating platforms.
- **Looks like:** a large pale-blue seal with icicle tusks and a ridge of ice crystals along its back

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Glaciseal", a large pale-blue seal with icicle tusks and a ridge of ice crystals along its back. Elemental theme: Water / Ice. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Detailed, distinctive design. Keep it recognisably the evolved form of Floepup (use that image as a reference). Main colors close to #9ac8e8, #f0f8ff, #e8f8ff.
```

### #045 Octavo

- **File:** `art/animons/octavo.png`
- **Types:** Water / Mind  ·  **Rarity:** Rare
- **Evolution:** Does not evolve
- **Abilities:** Technician (Moves with 60 power or less hit 1.5x harder.); Keen Eyes (Its moves are 30% more accurate.)
- **Base stats:** HP 75 / Atk 70 / Def 70 / SpA 100 / SpD 85 / Spe 70 (total 470)
- **Weak to:** 2× Plant, Volt, Bug, Shadow  ·  **Resists:** Fire, Water, Ice, Brawl, Mind, Metal  ·  **Immune:** none
- **Where to find:** Tidecrest City: Super Rod, Lv 30–33 · Route 4 — Gull Coast: Super Rod, Lv 26–30 · Sparkport City: Super Rod, Lv 26–30
- **Animondex:** It solves puzzles for fun and is known to unscrew jars from the inside. It may be smarter than its trainer.
- **Looks like:** a pink octopus wearing a tiny monocle-like glowing gem over one eye, looking very clever

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Octavo", a pink octopus wearing a tiny monocle-like glowing gem over one eye, looking very clever. Elemental theme: Water / Mind. Stand-alone creature (does not evolve): balanced, mature proportions. Detailed, distinctive design. Main colors close to #d86a8a, #ffd8e4, #f2c14e.
```

### #046 Pengchill

- **File:** `art/animons/pengchill.png`
- **Types:** Ice  ·  **Rarity:** Uncommon
- **Evolution:** **Pengchill** → at Lv 32 → Emperguin
- **Abilities:** Blubber (Takes half damage from Fire and Ice moves.); Focused (Never flinches.)
- **Base stats:** HP 50 / Atk 50 / Def 45 / SpA 50 / SpD 45 / Spe 55 (total 295)
- **Weak to:** 2× Fire, Brawl, Rock, Metal  ·  **Resists:** Ice  ·  **Immune:** none
- **Where to find:** Frostpeak: tall grass, Lv 50–54 · Route 6 — Frostback Trail: tall grass, Lv 27–31
- **Animondex:** It waddles slowly on land but zips through icy water like a bullet.
- **Looks like:** a small navy penguin chick with an orange beak and frosty breath

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Pengchill", a small navy penguin chick with an orange beak and frosty breath. Elemental theme: Ice. Baby / first stage: small, round, cute proportions, big head and eyes. Moderately detailed design. Main colors close to #3a4a6a, #f4f8ff, #f2a03a.
```

### #047 Emperguin

- **File:** `art/animons/emperguin.png`
- **Types:** Ice / Metal  ·  **Rarity:** Rare
- **Evolution:** Pengchill → at Lv 32 → **Emperguin**
- **Abilities:** Blubber (Takes half damage from Fire and Ice moves.); Intimidate (Lowers the foe's Attack when it enters battle.)
- **Base stats:** HP 80 / Atk 90 / Def 90 / SpA 85 / SpD 80 / Spe 70 (total 495)
- **Weak to:** 4× Fire, Brawl; 2× Earth  ·  **Resists:** Beast, Plant, Air, Mind, Bug, Dragon, Spirit, Ice  ·  **Immune:** Toxic
- **Where to find:** Frostpeak: tall grass, Lv 52–55 · Evolve Pengchill at Lv 32
- **Animondex:** It leads great colonies across the ice. Its armored chest can withstand a blizzard's fury.
- **Looks like:** a tall emperor penguin with steel armor plates on its chest and an icy crown

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Emperguin", a tall emperor penguin with steel armor plates on its chest and an icy crown. Elemental theme: Ice / Metal. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Detailed, distinctive design. Keep it recognisably the evolved form of Pengchill (use that image as a reference). Main colors close to #2a3a5a, #f4f8ff, #c0c8d8.
```

### #048 Polcub

- **File:** `art/animons/polcub.png`
- **Types:** Ice  ·  **Rarity:** Uncommon
- **Evolution:** **Polcub** → at Lv 36 → Glacibear
- **Abilities:** Blubber (Takes half damage from Fire and Ice moves.); Guts (Attack rises 1.5x while it has a status condition.)
- **Base stats:** HP 60 / Atk 65 / Def 50 / SpA 35 / SpD 45 / Spe 45 (total 300)
- **Weak to:** 2× Fire, Brawl, Rock, Metal  ·  **Resists:** Ice  ·  **Immune:** none
- **Where to find:** Frostpeak: tall grass, Lv 50–54 · Route 6 — Frostback Trail: tall grass, Lv 27–31
- **Animondex:** It loves to roll in fresh snow. Its paws are always cold, even in summer.
- **Looks like:** a fluffy white polar bear cub with a light-blue nose

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Polcub", a fluffy white polar bear cub with a light-blue nose. Elemental theme: Ice. Baby / first stage: small, round, cute proportions, big head and eyes. Moderately detailed design. Main colors close to #f0f4f8, #ffffff, #a8c8e0.
```

### #049 Glacibear

- **File:** `art/animons/glacibear.png`
- **Types:** Ice / Brawl  ·  **Rarity:** Rare
- **Evolution:** Polcub → at Lv 36 → **Glacibear**
- **Abilities:** Blubber (Takes half damage from Fire and Ice moves.); Guts (Attack rises 1.5x while it has a status condition.)
- **Base stats:** HP 100 / Atk 120 / Def 85 / SpA 50 / SpD 70 / Spe 65 (total 490)
- **Weak to:** 2× Fire, Brawl, Air, Mind, Metal, Spirit  ·  **Resists:** Ice, Bug, Shadow  ·  **Immune:** none
- **Where to find:** Frostpeak: tall grass, Lv 52–55 · Evolve Polcub at Lv 36
- **Animondex:** It punches holes in thick ice to fish. A single swipe can topple a snowy pine.
- **Looks like:** a towering polar bear standing upright with ice crystal armor growing from its shoulders

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Glacibear", a towering polar bear standing upright with ice crystal armor growing from its shoulders. Elemental theme: Ice / Brawl. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Detailed, distinctive design. Keep it recognisably the evolved form of Polcub (use that image as a reference). Main colors close to #e0ecf4, #ffffff, #8ab8e0.
```

### #050 Flitbat

- **File:** `art/animons/flitbat.png`
- **Types:** Shadow / Air  ·  **Rarity:** Common
- **Evolution:** **Flitbat** → at Lv 22 → Noctwing → with a strong bond → Eclipsewing
- **Abilities:** Keen Eyes (Its moves are 30% more accurate.); Escape Artist (Always gets away from wild battles.)
- **Base stats:** HP 40 / Atk 45 / Def 35 / SpA 30 / SpD 40 / Spe 65 (total 255)
- **Weak to:** 2× Volt, Ice, Rock, Shadow, Spirit  ·  **Resists:** Plant, Toxic  ·  **Immune:** Earth, Mind
- **Where to find:** Mistmere Cave: cave, Lv 18–22 · Whisperwood: tall grass (night only), Lv 6–9
- **Animondex:** It hangs from cave ceilings in huge numbers. At dusk they all leave at once in a whirling cloud.
- **Looks like:** a tiny purple bat with giant ears and a cheeky little fang

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Flitbat", a tiny purple bat with giant ears and a cheeky little fang. Elemental theme: Shadow / Air. Baby / first stage: small, round, cute proportions, big head and eyes. Simple, friendly design with few details. Main colors close to #5a4a7a, #b8a8d8, #f0a0c0.
```

### #051 Noctwing

- **File:** `art/animons/noctwing.png`
- **Types:** Shadow / Air  ·  **Rarity:** Uncommon
- **Evolution:** Flitbat → at Lv 22 → **Noctwing** → with a strong bond → Eclipsewing
- **Abilities:** Keen Eyes (Its moves are 30% more accurate.); Intimidate (Lowers the foe's Attack when it enters battle.)
- **Base stats:** HP 70 / Atk 75 / Def 60 / SpA 55 / SpD 65 / Spe 90 (total 415)
- **Weak to:** 2× Volt, Ice, Rock, Shadow, Spirit  ·  **Resists:** Plant, Toxic  ·  **Immune:** Earth, Mind
- **Where to find:** Summit Pass: cave, Lv 42–46 · Route 5 — Reedmarsh: tall grass (night only), Lv 24–27 · Mistmere Cave: cave, Lv 22–24 · Evolve Flitbat at Lv 22
- **Animondex:** It flies silently and senses prey by echo. It becomes devoted to trainers who earn its trust.
- **Looks like:** a dark-violet bat with wide tattered wings and glowing pink eyes

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Noctwing", a dark-violet bat with wide tattered wings and glowing pink eyes. Elemental theme: Shadow / Air. Middle stage: adolescent, sleeker and more athletic, clearly the same creature grown up. Moderately detailed design. Keep it recognisably the evolved form of Flitbat (use that image as a reference). Main colors close to #3a2a5a, #a898c8, #f07ab0.
```

### #052 Eclipsewing

- **File:** `art/animons/eclipsewing.png`
- **Types:** Shadow / Air  ·  **Rarity:** Rare
- **Evolution:** Flitbat → at Lv 22 → Noctwing → with a strong bond → **Eclipsewing**
- **Abilities:** Sharp Eye (Lands critical hits more often.); Intimidate (Lowers the foe's Attack when it enters battle.)
- **Base stats:** HP 90 / Atk 90 / Def 80 / SpA 70 / SpD 80 / Spe 125 (total 535)
- **Weak to:** 2× Volt, Ice, Rock, Shadow, Spirit  ·  **Resists:** Plant, Toxic  ·  **Immune:** Earth, Mind
- **Where to find:** Frostpeak: tall grass (night only), Lv 54–56 · Evolve Noctwing with a strong bond
- **Animondex:** Only animons with a deep bond to their trainer become Eclipsewing. It can fly faster than sound.
- **Looks like:** a sleek midnight-black bat with a golden ring pattern on its wings like a solar eclipse

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Eclipsewing", a sleek midnight-black bat with a golden ring pattern on its wings like a solar eclipse. Elemental theme: Shadow / Air. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Detailed, distinctive design. Keep it recognisably the evolved form of Noctwing (use that image as a reference). Main colors close to #1a1a3a, #8878b8, #f2c14e.
```

### #053 Hootle

- **File:** `art/animons/hootle.png`
- **Types:** Air / Mind  ·  **Rarity:** Uncommon
- **Evolution:** **Hootle** → at Lv 28 → Sageowl
- **Abilities:** Keen Eyes (Its moves are 30% more accurate.); Wakeful (Can't fall asleep.)
- **Base stats:** HP 55 / Atk 35 / Def 40 / SpA 55 / SpD 55 / Spe 45 (total 285)
- **Weak to:** 2× Volt, Ice, Rock, Shadow  ·  **Resists:** Plant, Mind, Brawl  ·  **Immune:** Earth
- **Where to find:** Whisperwood: tall grass (night only), Lv 7–9 · Route 1: tall grass (night only), Lv 4–5
- **Animondex:** It stays awake all night, staring. Some say it can see a little bit into tomorrow.
- **Looks like:** a round fluffy owlet with huge golden eyes and tufted brows

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Hootle", a round fluffy owlet with huge golden eyes and tufted brows. Elemental theme: Air / Mind. Baby / first stage: small, round, cute proportions, big head and eyes. Moderately detailed design. Main colors close to #a88a6a, #f0e6d8, #f2c14e.
```

### #054 Sageowl

- **File:** `art/animons/sageowl.png`
- **Types:** Air / Mind  ·  **Rarity:** Rare
- **Evolution:** Hootle → at Lv 28 → **Sageowl**
- **Abilities:** Keen Eyes (Its moves are 30% more accurate.); Wakeful (Can't fall asleep.)
- **Base stats:** HP 95 / Atk 55 / Def 65 / SpA 95 / SpD 95 / Spe 70 (total 475)
- **Weak to:** 2× Volt, Ice, Rock, Shadow  ·  **Resists:** Plant, Mind, Brawl  ·  **Immune:** Earth
- **Where to find:** Frostpeak: tall grass (night only), Lv 50–54 · Route 6 — Frostback Trail: tall grass (night only), Lv 30–33 · Evolve Hootle at Lv 28
- **Animondex:** Elders of ancient villages consulted Sageowl before making big decisions. It is rarely wrong.
- **Looks like:** a wise grey owl with violet markings shaped like an open book on its chest

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Sageowl", a wise grey owl with violet markings shaped like an open book on its chest. Elemental theme: Air / Mind. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Detailed, distinctive design. Keep it recognisably the evolved form of Hootle (use that image as a reference). Main colors close to #7a6a5a, #f0e6d8, #9b5cff.
```

### #055 Squawk

- **File:** `art/animons/squawk.png`
- **Types:** Water / Air  ·  **Rarity:** Common
- **Evolution:** **Squawk** → at Lv 30 → Tempestern
- **Abilities:** Keen Eyes (Its moves are 30% more accurate.)
- **Base stats:** HP 40 / Atk 45 / Def 40 / SpA 45 / SpD 40 / Spe 65 (total 275)
- **Weak to:** 4× Volt; 2× Rock  ·  **Resists:** Fire, Water, Brawl, Bug, Metal  ·  **Immune:** Earth
- **Where to find:** Route 4 — Gull Coast: tall grass, Lv 15–19 · Sparkport City: Fishing Rod, Lv 15–20 · Route 3: tall grass, Lv 11–14
- **Animondex:** It steals snacks from beachgoers and shouts about it. Nobody likes Squawk, but everybody knows it.
- **Looks like:** a scruffy white seagull chick with a loud open beak

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Squawk", a scruffy white seagull chick with a loud open beak. Elemental theme: Water / Air. Baby / first stage: small, round, cute proportions, big head and eyes. Simple, friendly design with few details. Main colors close to #f0f4f8, #ffffff, #f2a03a.
```

### #056 Tempestern

- **File:** `art/animons/tempestern.png`
- **Types:** Water / Air  ·  **Rarity:** Uncommon
- **Evolution:** Squawk → at Lv 30 → **Tempestern**
- **Abilities:** Keen Eyes (Its moves are 30% more accurate.); Accelerate (Speed rises at the end of every turn.)
- **Base stats:** HP 65 / Atk 70 / Def 65 / SpA 90 / SpD 70 / Spe 100 (total 460)
- **Weak to:** 4× Volt; 2× Rock  ·  **Resists:** Fire, Water, Brawl, Bug, Metal  ·  **Immune:** Earth
- **Where to find:** Evolve Squawk at Lv 30
- **Animondex:** It dances through sea storms and dives into waves to catch fish. Sailors see it as a lucky sign.
- **Looks like:** an elegant tern with storm-blue wingtips and a long forked tail

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Tempestern", an elegant tern with storm-blue wingtips and a long forked tail. Elemental theme: Water / Air. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Moderately detailed design. Keep it recognisably the evolved form of Squawk (use that image as a reference). Main colors close to #d8e4f0, #ffffff, #3a6aa0.
```

### #057 Blinkbug

- **File:** `art/animons/blinkbug.png`
- **Types:** Bug / Volt  ·  **Rarity:** Common
- **Evolution:** **Blinkbug** → at Lv 24 → Lumibeetle
- **Abilities:** Static Fur (Contact may paralyze the attacker (30%).); Dust Coat (Ignores the extra effects of the foe's moves.)
- **Base stats:** HP 40 / Atk 35 / Def 40 / SpA 55 / SpD 45 / Spe 60 (total 275)
- **Weak to:** 2× Fire, Rock  ·  **Resists:** Plant, Volt, Brawl, Metal  ·  **Immune:** none
- **Where to find:** Route 5 — Reedmarsh: tall grass (night only), Lv 22–25 · Whisperwood: tall grass (night only), Lv 6–9
- **Animondex:** Swarms of Blinkbug flash in rhythm on summer nights, as if sending messages.
- **Looks like:** a small firefly with a softly glowing yellow abdomen

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Blinkbug", a small firefly with a softly glowing yellow abdomen. Elemental theme: Bug / Volt. Baby / first stage: small, round, cute proportions, big head and eyes. Simple, friendly design with few details. Main colors close to #4a4a3a, #f2e080, #f8f080.
```

### #058 Lumibeetle

- **File:** `art/animons/lumibeetle.png`
- **Types:** Bug / Volt  ·  **Rarity:** Uncommon
- **Evolution:** Blinkbug → at Lv 24 → **Lumibeetle**
- **Abilities:** Static Fur (Contact may paralyze the attacker (30%).); Lightning Rod (Volt moves heal it by 1/4 of max HP instead of hurting.)
- **Base stats:** HP 65 / Atk 60 / Def 70 / SpA 95 / SpD 75 / Spe 85 (total 450)
- **Weak to:** 2× Fire, Rock  ·  **Resists:** Plant, Volt, Brawl, Metal  ·  **Immune:** none
- **Where to find:** Evolve Blinkbug at Lv 24
- **Animondex:** Its shell stores enough electricity to light a house. Power companies would love to know its secret.
- **Looks like:** a shiny navy beetle with a crackling electric horn and glowing cyan wing-cases

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Lumibeetle", a shiny navy beetle with a crackling electric horn and glowing cyan wing-cases. Elemental theme: Bug / Volt. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Moderately detailed design. Keep it recognisably the evolved form of Blinkbug (use that image as a reference). Main colors close to #2a3a5a, #f2e080, #80f0ff.
```

### #059 Zapeel

- **File:** `art/animons/zapeel.png`
- **Types:** Volt / Water  ·  **Rarity:** Uncommon
- **Evolution:** **Zapeel** → at Lv 32 → Voltmoray
- **Abilities:** Static Fur (Contact may paralyze the attacker (30%).); Lightning Rod (Volt moves heal it by 1/4 of max HP instead of hurting.)
- **Base stats:** HP 50 / Atk 60 / Def 45 / SpA 60 / SpD 45 / Spe 60 (total 320)
- **Weak to:** 2× Plant, Earth  ·  **Resists:** Fire, Water, Ice, Air, Metal  ·  **Immune:** none
- **Where to find:** Route 5 — Reedmarsh: Fishing Rod, Lv 20–25; Super Rod, Lv 26–30 · Sparkport City: Super Rod, Lv 22–28 · Route 3: Super Rod, Lv 18–24
- **Animondex:** It gives off small shocks to stun shrimp. Wading in its river feels like pins and needles.
- **Looks like:** a slim teal eel with yellow spark-shaped spots

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Zapeel", a slim teal eel with yellow spark-shaped spots. Elemental theme: Volt / Water. Baby / first stage: small, round, cute proportions, big head and eyes. Moderately detailed design. Main colors close to #3a6a8a, #f2e080, #f2e080.
```

### #060 Voltmoray

- **File:** `art/animons/voltmoray.png`
- **Types:** Volt / Water  ·  **Rarity:** Rare
- **Evolution:** Zapeel → at Lv 32 → **Voltmoray**
- **Abilities:** Static Fur (Contact may paralyze the attacker (30%).); Lightning Rod (Volt moves heal it by 1/4 of max HP instead of hurting.)
- **Base stats:** HP 80 / Atk 95 / Def 70 / SpA 100 / SpD 75 / Spe 80 (total 500)
- **Weak to:** 2× Plant, Earth  ·  **Resists:** Fire, Water, Ice, Air, Metal  ·  **Immune:** none
- **Where to find:** Route 8 — Sunscar Dunes: Super Rod, Lv 38–42 · Route 5 — Reedmarsh: Super Rod, Lv 32–34 · Evolve Zapeel at Lv 32
- **Animondex:** It lurks in sunken ships and lights up the whole wreck when it attacks.
- **Looks like:** a long dark moray eel with glowing yellow lightning markings and a wide toothy jaw

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Voltmoray", a long dark moray eel with glowing yellow lightning markings and a wide toothy jaw. Elemental theme: Volt / Water. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Detailed, distinctive design. Keep it recognisably the evolved form of Zapeel (use that image as a reference). Main colors close to #1a4a6a, #f2e080, #f2e080.
```

### #061 Sparkelope

- **File:** `art/animons/sparkelope.png`
- **Types:** Volt  ·  **Rarity:** Rare
- **Evolution:** **Sparkelope** → at Lv 35 → Thunderhoof
- **Abilities:** Static Fur (Contact may paralyze the attacker (30%).); Quick Feet (Speed rises 1.5x while it has a status condition.)
- **Base stats:** HP 50 / Atk 60 / Def 45 / SpA 55 / SpD 45 / Spe 80 (total 335)
- **Weak to:** 2× Earth  ·  **Resists:** Volt, Air, Metal  ·  **Immune:** none
- **Where to find:** Route 8 — Sunscar Dunes: tall grass, Lv 38–41
- **Animondex:** It runs across plains so fast that sparks fly off its hooves. Herds graze where lightning strikes.
- **Looks like:** a slender golden antelope fawn with a single lightning-bolt horn

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Sparkelope", a slender golden antelope fawn with a single lightning-bolt horn. Elemental theme: Volt. Baby / first stage: small, round, cute proportions, big head and eyes. Detailed, distinctive design. Main colors close to #e8c060, #fff4d8, #4a4a6a.
```

### #062 Thunderhoof

- **File:** `art/animons/thunderhoof.png`
- **Types:** Volt  ·  **Rarity:** Rare
- **Evolution:** Sparkelope → at Lv 35 → **Thunderhoof**
- **Abilities:** Static Fur (Contact may paralyze the attacker (30%).); Quick Feet (Speed rises 1.5x while it has a status condition.)
- **Base stats:** HP 80 / Atk 100 / Def 70 / SpA 95 / SpD 70 / Spe 115 (total 530)
- **Weak to:** 2× Earth  ·  **Resists:** Volt, Air, Metal  ·  **Immune:** none
- **Where to find:** Route 8 — Sunscar Dunes: tall grass (night only), Lv 41–43 · Evolve Sparkelope at Lv 35
- **Animondex:** Its gallop sounds like rolling thunder. Wherever it runs, storms soon follow.
- **Looks like:** a majestic antelope with twin zig-zag horns and a mane of crackling electricity

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Thunderhoof", a majestic antelope with twin zig-zag horns and a mane of crackling electricity. Elemental theme: Volt. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Detailed, distinctive design. Keep it recognisably the evolved form of Sparkelope (use that image as a reference). Main colors close to #d0a840, #fff4d8, #3a3a5a.
```

### #063 Joeyjab

- **File:** `art/animons/joeyjab.png`
- **Types:** Brawl  ·  **Rarity:** Uncommon
- **Evolution:** **Joeyjab** → at Lv 30 → Boxaroo
- **Abilities:** Guts (Attack rises 1.5x while it has a status condition.); Brute Force (Physical moves hit 1.2x harder.)
- **Base stats:** HP 55 / Atk 70 / Def 50 / SpA 30 / SpD 45 / Spe 55 (total 305)
- **Weak to:** 2× Air, Mind, Spirit  ·  **Resists:** Bug, Rock, Shadow  ·  **Immune:** none
- **Where to find:** Route 3: tall grass, Lv 12–15
- **Animondex:** It shadowboxes all day long. It gets very upset if you won't spar with it.
- **Looks like:** a small orange kangaroo joey wearing oversized red boxing gloves

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Joeyjab", a small orange kangaroo joey wearing oversized red boxing gloves. Elemental theme: Brawl. Baby / first stage: small, round, cute proportions, big head and eyes. Moderately detailed design. Main colors close to #d0905a, #f8e0c0, #e05a4a.
```

### #064 Boxaroo

- **File:** `art/animons/boxaroo.png`
- **Types:** Brawl  ·  **Rarity:** Rare
- **Evolution:** Joeyjab → at Lv 30 → **Boxaroo**
- **Abilities:** Guts (Attack rises 1.5x while it has a status condition.); Brute Force (Physical moves hit 1.2x harder.)
- **Base stats:** HP 90 / Atk 115 / Def 80 / SpA 45 / SpD 70 / Spe 90 (total 490)
- **Weak to:** 2× Air, Mind, Spirit  ·  **Resists:** Bug, Rock, Shadow  ·  **Immune:** none
- **Where to find:** Evolve Joeyjab at Lv 30
- **Animondex:** Its tail is strong enough to stand on while it kicks with both feet. It has never lost a bout.
- **Looks like:** a buff kangaroo champion with red gloves and a championship belt

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Boxaroo", a buff kangaroo champion with red gloves and a championship belt. Elemental theme: Brawl. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Detailed, distinctive design. Keep it recognisably the evolved form of Joeyjab (use that image as a reference). Main colors close to #b8784a, #f8e0c0, #e05a4a.
```

### #065 Shrimpact

- **File:** `art/animons/shrimpact.png`
- **Types:** Water / Brawl  ·  **Rarity:** Rare
- **Evolution:** Does not evolve
- **Abilities:** Brute Force (Physical moves hit 1.2x harder.); Technician (Moves with 60 power or less hit 1.5x harder.)
- **Base stats:** HP 70 / Atk 125 / Def 90 / SpA 50 / SpD 70 / Spe 95 (total 500)
- **Weak to:** 2× Plant, Volt, Air, Mind, Spirit  ·  **Resists:** Fire, Water, Ice, Bug, Rock, Shadow, Metal  ·  **Immune:** none
- **Where to find:** Tidecrest City: Super Rod, Lv 30–34 · Route 4 — Gull Coast: Super Rod, Lv 28–32 · Trade a Jellop to a sailor in Tidecrest
- **Animondex:** Its punch is so fast it boils the water around it. It can see colors no other animon can.
- **Looks like:** a rainbow-colored mantis shrimp with clubbed forearms and big stalked eyes

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Shrimpact", a rainbow-colored mantis shrimp with clubbed forearms and big stalked eyes. Elemental theme: Water / Brawl. Stand-alone creature (does not evolve): balanced, mature proportions. Detailed, distinctive design. Main colors close to #f06a8a, #f8e070, #50d0a0.
```

### #066 Gorrilith

- **File:** `art/animons/gorrilith.png`
- **Types:** Brawl / Rock  ·  **Rarity:** Rare
- **Evolution:** Does not evolve
- **Abilities:** Intimidate (Lowers the foe's Attack when it enters battle.); Brute Force (Physical moves hit 1.2x harder.)
- **Base stats:** HP 105 / Atk 125 / Def 105 / SpA 45 / SpD 75 / Spe 55 (total 510)
- **Weak to:** 2× Water, Plant, Brawl, Earth, Mind, Metal, Spirit  ·  **Resists:** Beast, Fire, Toxic, Bug, Rock, Shadow  ·  **Immune:** none
- **Where to find:** Summit Pass: cave, Lv 42–46 · Route 6 — Frostback Trail: tall grass, Lv 30–33
- **Animondex:** It drums its rocky chest to settle disputes. The whole mountain trembles when it does.
- **Looks like:** a huge silverback gorilla with boulder-like rock fists and stone plates on its shoulders

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Gorrilith", a huge silverback gorilla with boulder-like rock fists and stone plates on its shoulders. Elemental theme: Brawl / Rock. Stand-alone creature (does not evolve): balanced, mature proportions. Detailed, distinctive design. Main colors close to #5a5a62, #a8a8b0, #c8c0b0.
```

### #067 Mystkit

- **File:** `art/animons/mystkit.png`
- **Types:** Mind  ·  **Rarity:** Uncommon
- **Evolution:** **Mystkit** → at Lv 30 → Oraclynx
- **Abilities:** Keen Eyes (Its moves are 30% more accurate.); Calm Spirit (Status conditions are cured when it switches out.)
- **Base stats:** HP 45 / Atk 40 / Def 40 / SpA 60 / SpD 55 / Spe 65 (total 305)
- **Weak to:** 2× Bug, Shadow  ·  **Resists:** Brawl, Mind  ·  **Immune:** none
- **Where to find:** Route 6 — Frostback Trail: tall grass, Lv 28–31
- **Animondex:** It stares at empty corners as if someone were there. Its gem glows when it senses a lie.
- **Looks like:** a lavender kitten with a pink gem on its forehead and wide, knowing eyes

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Mystkit", a lavender kitten with a pink gem on its forehead and wide, knowing eyes. Elemental theme: Mind. Baby / first stage: small, round, cute proportions, big head and eyes. Moderately detailed design. Main colors close to #b8a0d8, #f4ecff, #f070b0.
```

### #068 Oraclynx

- **File:** `art/animons/oraclynx.png`
- **Types:** Mind  ·  **Rarity:** Rare
- **Evolution:** Mystkit → at Lv 30 → **Oraclynx**
- **Abilities:** Keen Eyes (Its moves are 30% more accurate.); Calm Spirit (Status conditions are cured when it switches out.)
- **Base stats:** HP 75 / Atk 65 / Def 65 / SpA 105 / SpD 90 / Spe 100 (total 500)
- **Weak to:** 2× Bug, Shadow  ·  **Resists:** Brawl, Mind  ·  **Immune:** none
- **Where to find:** Evolve Mystkit at Lv 30
- **Animondex:** Oraclynx can see a few seconds into the future, which makes it almost impossible to hit.
- **Looks like:** an elegant violet lynx with long ear tufts, a glowing forehead gem and floating rune-like spots

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Oraclynx", an elegant violet lynx with long ear tufts, a glowing forehead gem and floating rune-like spots. Elemental theme: Mind. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Detailed, distinctive design. Keep it recognisably the evolved form of Mystkit (use that image as a reference). Main colors close to #8a6ac0, #f4ecff, #f070b0.
```

### #069 Psyfin

- **File:** `art/animons/psyfin.png`
- **Types:** Water / Mind  ·  **Rarity:** Rare
- **Evolution:** **Psyfin** → at Lv 35 → Delphinox
- **Abilities:** Calm Spirit (Status conditions are cured when it switches out.); Keen Eyes (Its moves are 30% more accurate.)
- **Base stats:** HP 60 / Atk 50 / Def 50 / SpA 65 / SpD 60 / Spe 70 (total 355)
- **Weak to:** 2× Plant, Volt, Bug, Shadow  ·  **Resists:** Fire, Water, Ice, Brawl, Mind, Metal  ·  **Immune:** none
- **Where to find:** Route 8 — Sunscar Dunes: Super Rod, Lv 38–42 · Tidecrest City: Super Rod, Lv 28–32 · Route 4 — Gull Coast: Super Rod, Lv 25–30
- **Animondex:** It talks to other animons through gentle psychic clicks. It loves to race boats.
- **Looks like:** a playful light-blue dolphin calf with a pink star mark on its forehead

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Psyfin", a playful light-blue dolphin calf with a pink star mark on its forehead. Elemental theme: Water / Mind. Baby / first stage: small, round, cute proportions, big head and eyes. Detailed, distinctive design. Main colors close to #70b0f0, #e8f4ff, #f070b0.
```

### #070 Delphinox

- **File:** `art/animons/delphinox.png`
- **Types:** Water / Mind  ·  **Rarity:** Rare
- **Evolution:** Psyfin → at Lv 35 → **Delphinox**
- **Abilities:** Calm Spirit (Status conditions are cured when it switches out.); Keen Eyes (Its moves are 30% more accurate.)
- **Base stats:** HP 90 / Atk 75 / Def 75 / SpA 100 / SpD 90 / Spe 95 (total 525)
- **Weak to:** 2× Plant, Volt, Bug, Shadow  ·  **Resists:** Fire, Water, Ice, Brawl, Mind, Metal  ·  **Immune:** none
- **Where to find:** Evolve Psyfin at Lv 35
- **Animondex:** It guides ships away from storms. Shipwrecked sailors tell of a glowing dolphin that carried them ashore.
- **Looks like:** a graceful blue dolphin with a glowing psychic halo and swirling markings

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Delphinox", a graceful blue dolphin with a glowing psychic halo and swirling markings. Elemental theme: Water / Mind. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Detailed, distinctive design. Keep it recognisably the evolved form of Psyfin (use that image as a reference). Main colors close to #4a90e0, #e8f4ff, #f070b0.
```

### #071 Trunklet

- **File:** `art/animons/trunklet.png`
- **Types:** Mind / Earth  ·  **Rarity:** Rare
- **Evolution:** **Trunklet** → at Lv 38 → Sagephant
- **Abilities:** Thick Hide (Takes 25% less damage from super-effective hits.); Calm Spirit (Status conditions are cured when it switches out.)
- **Base stats:** HP 80 / Atk 60 / Def 60 / SpA 55 / SpD 55 / Spe 30 (total 340)
- **Weak to:** 2× Water, Plant, Ice, Bug, Shadow  ·  **Resists:** Brawl, Toxic, Mind, Rock  ·  **Immune:** Volt
- **Where to find:** Route 8 — Sunscar Dunes: tall grass, Lv 38–41 · Route 6 — Frostback Trail: tall grass, Lv 28–31
- **Animondex:** It never forgets a face. It remembers every animon that was ever kind to it.
- **Looks like:** a lilac baby elephant with huge floppy ears and a curly little trunk

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Trunklet", a lilac baby elephant with huge floppy ears and a curly little trunk. Elemental theme: Mind / Earth. Baby / first stage: small, round, cute proportions, big head and eyes. Detailed, distinctive design. Main colors close to #a8a0b8, #e0dcea, #f0a0c0.
```

### #072 Sagephant

- **File:** `art/animons/sagephant.png`
- **Types:** Mind / Earth  ·  **Rarity:** Rare
- **Evolution:** Trunklet → at Lv 38 → **Sagephant**
- **Abilities:** Thick Hide (Takes 25% less damage from super-effective hits.); Calm Spirit (Status conditions are cured when it switches out.)
- **Base stats:** HP 120 / Atk 95 / Def 90 / SpA 85 / SpD 90 / Spe 45 (total 525)
- **Weak to:** 2× Water, Plant, Ice, Bug, Shadow  ·  **Resists:** Brawl, Toxic, Mind, Rock  ·  **Immune:** Volt
- **Where to find:** Evolve Trunklet at Lv 38
- **Animondex:** Herds of Sagephant walk the same paths for centuries, guided by memories passed down through generations.
- **Looks like:** an ancient violet elephant with golden-tipped tusks and a third eye mark on its brow

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Sagephant", an ancient violet elephant with golden-tipped tusks and a third eye mark on its brow. Elemental theme: Mind / Earth. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Detailed, distinctive design. Keep it recognisably the evolved form of Trunklet (use that image as a reference). Main colors close to #8a80a0, #e0dcea, #f2c14e.
```

### #073 Cawdle

- **File:** `art/animons/cawdle.png`
- **Types:** Shadow / Air  ·  **Rarity:** Common
- **Evolution:** **Cawdle** → at Lv 30 → Ravenoir
- **Abilities:** Sharp Eye (Lands critical hits more often.); Forager (Sometimes finds an item after battle.)
- **Base stats:** HP 50 / Atk 60 / Def 40 / SpA 50 / SpD 40 / Spe 65 (total 305)
- **Weak to:** 2× Volt, Ice, Rock, Shadow, Spirit  ·  **Resists:** Plant, Toxic  ·  **Immune:** Earth, Mind
- **Where to find:** Route 6 — Frostback Trail: tall grass (night only), Lv 28–32 · Route 4 — Gull Coast: tall grass (night only), Lv 16–19 · Route 3: tall grass (night only), Lv 11–14 · Route 1: tall grass (night only), Lv 3–5
- **Animondex:** It collects shiny things and hides them in odd places. Lost keys are often found in Cawdle nests.
- **Looks like:** a scruffy black crow chick with a shiny trinket in its beak

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Cawdle", a scruffy black crow chick with a shiny trinket in its beak. Elemental theme: Shadow / Air. Baby / first stage: small, round, cute proportions, big head and eyes. Simple, friendly design with few details. Main colors close to #3a3a4a, #6a6a7a, #f2c14e.
```

### #074 Ravenoir

- **File:** `art/animons/ravenoir.png`
- **Types:** Shadow / Air  ·  **Rarity:** Uncommon
- **Evolution:** Cawdle → at Lv 30 → **Ravenoir**
- **Abilities:** Sharp Eye (Lands critical hits more often.); Intimidate (Lowers the foe's Attack when it enters battle.)
- **Base stats:** HP 80 / Atk 100 / Def 65 / SpA 85 / SpD 65 / Spe 95 (total 490)
- **Weak to:** 2× Volt, Ice, Rock, Shadow, Spirit  ·  **Resists:** Plant, Toxic  ·  **Immune:** Earth, Mind
- **Where to find:** Route 7 — Ashen Road: tall grass (night only), Lv 34–37 · Evolve Cawdle at Lv 30
- **Animondex:** A flock of Ravenoir is called a 'parliament'. They seem to make decisions by vote.
- **Looks like:** a large sinister raven with a crimson-tipped crest and a cloak-like spread of feathers

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Ravenoir", a large sinister raven with a crimson-tipped crest and a cloak-like spread of feathers. Elemental theme: Shadow / Air. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Moderately detailed design. Keep it recognisably the evolved form of Cawdle (use that image as a reference). Main colors close to #1a1a2a, #4a4a6a, #c03a5a.
```

### #075 Umbrakit

- **File:** `art/animons/umbrakit.png`
- **Types:** Shadow  ·  **Rarity:** Uncommon
- **Evolution:** **Umbrakit** → at Lv 32 → Umbrapanther
- **Abilities:** Quick Feet (Speed rises 1.5x while it has a status condition.); Sharp Eye (Lands critical hits more often.)
- **Base stats:** HP 50 / Atk 60 / Def 45 / SpA 45 / SpD 45 / Spe 70 (total 315)
- **Weak to:** 2× Brawl, Bug, Shadow, Spirit  ·  **Resists:** Toxic  ·  **Immune:** Mind
- **Where to find:** Route 8 — Sunscar Dunes: tall grass (night only), Lv 38–41 · Route 7 — Ashen Road: tall grass (night only), Lv 33–36 · Route 6 — Frostback Trail: tall grass (night only), Lv 28–31 · Route 5 — Reedmarsh: tall grass (night only), Lv 23–26 · Route 4 — Gull Coast: tall grass (night only), Lv 17–20
- **Animondex:** It melts into shadows to stalk its toys. It pounces on anything that moves, including its own tail.
- **Looks like:** a black panther cub with faint shadowy spots and bright lime-green eyes

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Umbrakit", a black panther cub with faint shadowy spots and bright lime-green eyes. Elemental theme: Shadow. Baby / first stage: small, round, cute proportions, big head and eyes. Moderately detailed design. Main colors close to #3a3048, #6a5a80, #c8f060.
```

### #076 Umbrapanther

- **File:** `art/animons/umbrapanther.png`
- **Types:** Shadow  ·  **Rarity:** Rare
- **Evolution:** Umbrakit → at Lv 32 → **Umbrapanther**
- **Abilities:** Quick Feet (Speed rises 1.5x while it has a status condition.); Sharp Eye (Lands critical hits more often.)
- **Base stats:** HP 80 / Atk 105 / Def 70 / SpA 70 / SpD 70 / Spe 110 (total 505)
- **Weak to:** 2× Brawl, Bug, Shadow, Spirit  ·  **Resists:** Toxic  ·  **Immune:** Mind
- **Where to find:** Summit Pass: cave, Lv 43–46 · Evolve Umbrakit at Lv 32
- **Animondex:** You will never see it coming. Its spots are the last thing many foes remember.
- **Looks like:** a sleek shadow panther whose rosette spots shimmer like stars in the dark

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Umbrapanther", a sleek shadow panther whose rosette spots shimmer like stars in the dark. Elemental theme: Shadow. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Detailed, distinctive design. Keep it recognisably the evolved form of Umbrakit (use that image as a reference). Main colors close to #241c34, #4a3a60, #c8f060.
```

### #077 Cackleena

- **File:** `art/animons/cackleena.png`
- **Types:** Shadow / Beast  ·  **Rarity:** Uncommon
- **Evolution:** Does not evolve
- **Abilities:** Momentum (Attack rises after it knocks out a foe.); Intimidate (Lowers the foe's Attack when it enters battle.)
- **Base stats:** HP 80 / Atk 90 / Def 65 / SpA 55 / SpD 60 / Spe 85 (total 435)
- **Weak to:** 4× Brawl; 2× Bug, Shadow, Spirit  ·  **Resists:** Toxic  ·  **Immune:** Mind
- **Where to find:** Route 8 — Sunscar Dunes: tall grass, Lv 38–42 · Route 7 — Ashen Road: tall grass, Lv 33–37
- **Animondex:** Its cackle echoes across the savanna at night. Packs of Cackleena laugh before they strike.
- **Looks like:** a spotted hyena with a scruffy mane and a mischievous toothy grin

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Cackleena", a spotted hyena with a scruffy mane and a mischievous toothy grin. Elemental theme: Shadow / Beast. Stand-alone creature (does not evolve): balanced, mature proportions. Moderately detailed design. Main colors close to #8a7a5a, #d8c8a0, #3a2a20.
```

### #078 Webbit

- **File:** `art/animons/webbit.png`
- **Types:** Bug / Shadow  ·  **Rarity:** Common
- **Evolution:** **Webbit** → at Lv 30 → Arachnight
- **Abilities:** Sharp Eye (Lands critical hits more often.); Dust Coat (Ignores the extra effects of the foe's moves.)
- **Base stats:** HP 45 / Atk 55 / Def 45 / SpA 40 / SpD 45 / Spe 50 (total 280)
- **Weak to:** 2× Fire, Air, Bug, Rock, Shadow, Spirit  ·  **Resists:** Plant, Toxic, Earth  ·  **Immune:** Mind
- **Where to find:** Route 5 — Reedmarsh: tall grass (night only), Lv 22–25 · Mistmere Cave: cave, Lv 18–22 · Whisperwood: tall grass (night only), Lv 6–9
- **Animondex:** It spins webs between tree branches at night. Its webs sparkle with dew by morning.
- **Looks like:** a fuzzy purple spider with eight shiny eyes and a pink heart mark

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Webbit", a fuzzy purple spider with eight shiny eyes and a pink heart mark. Elemental theme: Bug / Shadow. Baby / first stage: small, round, cute proportions, big head and eyes. Simple, friendly design with few details. Main colors close to #4a3a5a, #a088c0, #f07ab0.
```

### #079 Arachnight

- **File:** `art/animons/arachnight.png`
- **Types:** Bug / Shadow  ·  **Rarity:** Uncommon
- **Evolution:** Webbit → at Lv 30 → **Arachnight**
- **Abilities:** Sharp Eye (Lands critical hits more often.); Intimidate (Lowers the foe's Attack when it enters battle.)
- **Base stats:** HP 75 / Atk 95 / Def 75 / SpA 70 / SpD 75 / Spe 85 (total 475)
- **Weak to:** 2× Fire, Air, Bug, Rock, Shadow, Spirit  ·  **Resists:** Plant, Toxic, Earth  ·  **Immune:** Mind
- **Where to find:** Summit Pass: cave, Lv 42–46 · Evolve Webbit at Lv 30
- **Animondex:** It guards haunted forests. Travelers who respect it are guided safely through on silver threads.
- **Looks like:** a large armored spider knight with a skull-like pattern on its abdomen

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Arachnight", a large armored spider knight with a skull-like pattern on its abdomen. Elemental theme: Bug / Shadow. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Moderately detailed design. Keep it recognisably the evolved form of Webbit (use that image as a reference). Main colors close to #2a1a3a, #8068a8, #f07ab0.
```

### #080 Scalebit

- **File:** `art/animons/scalebit.png`
- **Types:** Metal  ·  **Rarity:** Uncommon
- **Evolution:** **Scalebit** → at Lv 30 → Pangolord
- **Abilities:** Hard Shell (Can't be hit by critical hits.); Thick Hide (Takes 25% less damage from super-effective hits.)
- **Base stats:** HP 55 / Atk 60 / Def 75 / SpA 30 / SpD 50 / Spe 40 (total 310)
- **Weak to:** 2× Fire, Brawl, Earth  ·  **Resists:** Beast, Plant, Ice, Air, Mind, Bug, Rock, Metal, Dragon, Spirit  ·  **Immune:** Toxic
- **Where to find:** Route 6 — Frostback Trail: tall grass, Lv 27–31 · Mistmere Cave: cave, Lv 19–23
- **Animondex:** It curls into a ball of steel scales when frightened. Its scales are used to forge strong tools.
- **Looks like:** a tiny pangolin with shiny overlapping steel scales

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Scalebit", a tiny pangolin with shiny overlapping steel scales. Elemental theme: Metal. Baby / first stage: small, round, cute proportions, big head and eyes. Moderately detailed design. Main colors close to #9aa4b8, #e0e4ec, #6a7488.
```

### #081 Pangolord

- **File:** `art/animons/pangolord.png`
- **Types:** Metal / Earth  ·  **Rarity:** Rare
- **Evolution:** Scalebit → at Lv 30 → **Pangolord**
- **Abilities:** Hard Shell (Can't be hit by critical hits.); Thick Hide (Takes 25% less damage from super-effective hits.)
- **Base stats:** HP 85 / Atk 105 / Def 125 / SpA 50 / SpD 80 / Spe 60 (total 505)
- **Weak to:** 2× Fire, Water, Brawl, Earth  ·  **Resists:** Beast, Air, Mind, Bug, Metal, Dragon, Spirit, Rock  ·  **Immune:** Volt, Toxic
- **Where to find:** Summit Pass: cave, Lv 42–46 · Evolve Scalebit at Lv 30
- **Animondex:** It rolls into a spinning steel wheel and cuts through rock. Its armor has never been dented.
- **Looks like:** a huge pangolin with gleaming blade-edged steel scales and golden claws

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Pangolord", a huge pangolin with gleaming blade-edged steel scales and golden claws. Elemental theme: Metal / Earth. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Detailed, distinctive design. Keep it recognisably the evolved form of Scalebit (use that image as a reference). Main colors close to #7a8498, #e0e4ec, #c0a050.
```

### #082 Rhinub

- **File:** `art/animons/rhinub.png`
- **Types:** Metal / Rock  ·  **Rarity:** Rare
- **Evolution:** **Rhinub** → at Lv 34 → Ironhorn
- **Abilities:** Thick Hide (Takes 25% less damage from super-effective hits.); Brute Force (Physical moves hit 1.2x harder.)
- **Base stats:** HP 70 / Atk 75 / Def 80 / SpA 30 / SpD 45 / Spe 35 (total 335)
- **Weak to:** 4× Brawl, Earth; 2× Water  ·  **Resists:** Ice, Mind, Bug, Rock, Dragon, Spirit, Beast, Air  ·  **Immune:** Toxic
- **Where to find:** Route 7 — Ashen Road: tall grass, Lv 33–36 · Route 6 — Frostback Trail: tall grass, Lv 28–31 · Mistmere Cave: cave, Lv 20–23
- **Animondex:** It charges at anything that moves, then forgets why. Its horn grows harder every year.
- **Looks like:** a stubby grey rhino calf with a small steel horn

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Rhinub", a stubby grey rhino calf with a small steel horn. Elemental theme: Metal / Rock. Baby / first stage: small, round, cute proportions, big head and eyes. Detailed, distinctive design. Main colors close to #8a8a98, #c8c8d0, #6a6a78.
```

### #083 Ironhorn

- **File:** `art/animons/ironhorn.png`
- **Types:** Metal / Rock  ·  **Rarity:** Rare
- **Evolution:** Rhinub → at Lv 34 → **Ironhorn**
- **Abilities:** Thick Hide (Takes 25% less damage from super-effective hits.); Brute Force (Physical moves hit 1.2x harder.)
- **Base stats:** HP 105 / Atk 125 / Def 120 / SpA 45 / SpD 70 / Spe 55 (total 520)
- **Weak to:** 4× Brawl, Earth; 2× Water  ·  **Resists:** Ice, Mind, Bug, Rock, Dragon, Spirit, Beast, Air  ·  **Immune:** Toxic
- **Where to find:** Summit Pass: cave, Lv 43–46 · Evolve Rhinub at Lv 34
- **Animondex:** Its charge can knock down a castle wall. Ancient kings rode Ironhorn into battle.
- **Looks like:** a massive armored rhino with a gleaming steel horn and riveted plates

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Ironhorn", a massive armored rhino with a gleaming steel horn and riveted plates. Elemental theme: Metal / Rock. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Detailed, distinctive design. Keep it recognisably the evolved form of Rhinub (use that image as a reference). Main colors close to #6a6a7a, #c8c8d0, #c0c8d8.
```

### #084 Scalet

- **File:** `art/animons/scalet.png`
- **Types:** Dragon  ·  **Rarity:** Epic
- **Evolution:** **Scalet** → at Lv 30 → Drakelisk → at Lv 50 → Skywyrm
- **Abilities:** Focused (Never flinches.); Brute Force (Physical moves hit 1.2x harder.)
- **Base stats:** HP 45 / Atk 65 / Def 50 / SpA 50 / SpD 50 / Spe 50 (total 310)
- **Weak to:** 2× Ice, Dragon, Spirit  ·  **Resists:** Fire, Water, Plant, Volt  ·  **Immune:** none
- **Where to find:** Summit Pass: cave, Lv 40–44
- **Animondex:** It dreams of flying and jumps off rocks to practise. It always lands on its face.
- **Looks like:** a small blue baby dragon with stubby horns and tiny useless wings

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Scalet", a small blue baby dragon with stubby horns and tiny useless wings. Elemental theme: Dragon. Baby / first stage: small, round, cute proportions, big head and eyes. Highly detailed, striking design with a hint of rarity. Main colors close to #5a8af0, #e8f0ff, #f2c14e.
```

### #085 Drakelisk

- **File:** `art/animons/drakelisk.png`
- **Types:** Dragon  ·  **Rarity:** Epic
- **Evolution:** Scalet → at Lv 30 → **Drakelisk** → at Lv 50 → Skywyrm
- **Abilities:** Focused (Never flinches.); Brute Force (Physical moves hit 1.2x harder.)
- **Base stats:** HP 65 / Atk 95 / Def 75 / SpA 70 / SpD 70 / Spe 75 (total 450)
- **Weak to:** 2× Ice, Dragon, Spirit  ·  **Resists:** Fire, Water, Plant, Volt  ·  **Immune:** none
- **Where to find:** Summit Pass: cave, Lv 42–46 · Evolve Scalet at Lv 30
- **Animondex:** Its wings are almost ready. It climbs the highest peaks and glares at the sky, waiting.
- **Looks like:** a fierce young blue drake with a ridge of golden spines and wings still too small to fly

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Drakelisk", a fierce young blue drake with a ridge of golden spines and wings still too small to fly. Elemental theme: Dragon. Middle stage: adolescent, sleeker and more athletic, clearly the same creature grown up. Highly detailed, striking design with a hint of rarity. Keep it recognisably the evolved form of Scalet (use that image as a reference). Main colors close to #3a6ad8, #e8f0ff, #f2c14e.
```

### #086 Skywyrm

- **File:** `art/animons/skywyrm.png`
- **Types:** Dragon / Air  ·  **Rarity:** Epic
- **Evolution:** Scalet → at Lv 30 → Drakelisk → at Lv 50 → **Skywyrm**
- **Abilities:** Intimidate (Lowers the foe's Attack when it enters battle.); Momentum (Attack rises after it knocks out a foe.)
- **Base stats:** HP 95 / Atk 130 / Def 95 / SpA 100 / SpD 90 / Spe 100 (total 610)
- **Weak to:** 4× Ice; 2× Rock, Dragon, Spirit  ·  **Resists:** Fire, Water, Brawl, Bug, Plant  ·  **Immune:** Earth
- **Where to find:** Evolve Drakelisk at Lv 50
- **Animondex:** It circles the world in a single day. Seeing Skywyrm pass overhead is said to bring a lifetime of courage.
- **Looks like:** a magnificent sapphire dragon with vast golden-edged wings and a crown of horns

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Skywyrm", a magnificent sapphire dragon with vast golden-edged wings and a crown of horns. Elemental theme: Dragon / Air. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Highly detailed, striking design with a hint of rarity. Keep it recognisably the evolved form of Drakelisk (use that image as a reference). Main colors close to #2a50c0, #e8f0ff, #f2c14e.
```

### #087 Axolittle

- **File:** `art/animons/axolittle.png`
- **Types:** Water / Dragon  ·  **Rarity:** Rare
- **Evolution:** **Axolittle** → at Lv 36 → Axolord
- **Abilities:** Regrowth (Restores 1/16 of max HP at the end of every turn.); Sponge (Water moves heal it by 1/4 of max HP instead of hurting.)
- **Base stats:** HP 60 / Atk 50 / Def 55 / SpA 55 / SpD 60 / Spe 40 (total 320)
- **Weak to:** 2× Dragon, Spirit  ·  **Resists:** Metal, Fire, Water  ·  **Immune:** none
- **Where to find:** Route 8 — Sunscar Dunes: Super Rod, Lv 38–42 · Route 5 — Reedmarsh: Super Rod, Lv 26–30
- **Animondex:** It can regrow any lost limb overnight. It smiles constantly, even when it is upset.
- **Looks like:** a smiling pink axolotl with frilly feathery gills

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Axolittle", a smiling pink axolotl with frilly feathery gills. Elemental theme: Water / Dragon. Baby / first stage: small, round, cute proportions, big head and eyes. Detailed, distinctive design. Main colors close to #f8b0c8, #fff0f4, #f06a90.
```

### #088 Axolord

- **File:** `art/animons/axolord.png`
- **Types:** Water / Dragon  ·  **Rarity:** Rare
- **Evolution:** Axolittle → at Lv 36 → **Axolord**
- **Abilities:** Regrowth (Restores 1/16 of max HP at the end of every turn.); Sponge (Water moves heal it by 1/4 of max HP instead of hurting.)
- **Base stats:** HP 100 / Atk 85 / Def 90 / SpA 95 / SpD 95 / Spe 65 (total 530)
- **Weak to:** 2× Dragon, Spirit  ·  **Resists:** Metal, Fire, Water  ·  **Immune:** none
- **Where to find:** Route 8 — Sunscar Dunes: Super Rod, Lv 40–43 · Evolve Axolittle at Lv 36
- **Animondex:** Ancient lake dwellers worshipped it as a water dragon. It still smiles.
- **Looks like:** a large regal axolotl with violet dragon-like gill frills and a long finned tail

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Axolord", a large regal axolotl with violet dragon-like gill frills and a long finned tail. Elemental theme: Water / Dragon. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Detailed, distinctive design. Keep it recognisably the evolved form of Axolittle (use that image as a reference). Main colors close to #e880a8, #fff0f4, #8a6af0.
```

### #089 Komodrake

- **File:** `art/animons/komodrake.png`
- **Types:** Dragon / Toxic  ·  **Rarity:** Rare
- **Evolution:** Does not evolve
- **Abilities:** Poison Spines (Contact may poison the attacker (30%).); Intimidate (Lowers the foe's Attack when it enters battle.)
- **Base stats:** HP 90 / Atk 110 / Def 85 / SpA 70 / SpD 75 / Spe 70 (total 500)
- **Weak to:** 2× Ice, Earth, Mind, Dragon  ·  **Resists:** Fire, Water, Volt, Brawl, Toxic, Bug, Plant  ·  **Immune:** none
- **Where to find:** Route 8 — Sunscar Dunes: tall grass, Lv 40–43
- **Animondex:** It waits patiently for days after a single bite. Its venom is among the strongest in the region.
- **Looks like:** a heavy olive komodo dragon with a forked purple tongue and venom dripping from its jaws

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Komodrake", a heavy olive komodo dragon with a forked purple tongue and venom dripping from its jaws. Elemental theme: Dragon / Toxic. Stand-alone creature (does not evolve): balanced, mature proportions. Detailed, distinctive design. Main colors close to #6a7a4a, #c8d0a0, #a04fc4.
```

### #090 Fawnlet

- **File:** `art/animons/fawnlet.png`
- **Types:** Spirit  ·  **Rarity:** Rare
- **Evolution:** **Fawnlet** → at Lv 34 → Starhart
- **Abilities:** Calm Spirit (Status conditions are cured when it switches out.); Regrowth (Restores 1/16 of max HP at the end of every turn.)
- **Base stats:** HP 50 / Atk 45 / Def 45 / SpA 60 / SpD 60 / Spe 60 (total 320)
- **Weak to:** 2× Toxic, Metal  ·  **Resists:** Beast, Brawl, Bug, Shadow  ·  **Immune:** Dragon
- **Where to find:** Whisperwood: tall grass, Lv 8–10 · Gift from a girl in Bloomvale Town
- **Animondex:** Flowers bloom in its hoofprints. It appears to lost children and leads them out of the woods.
- **Looks like:** a gentle fawn whose white spots twinkle like tiny stars

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Fawnlet", a gentle fawn whose white spots twinkle like tiny stars. Elemental theme: Spirit. Baby / first stage: small, round, cute proportions, big head and eyes. Detailed, distinctive design. Main colors close to #e0b088, #fff4e8, #fff0a0.
```

### #091 Starhart

- **File:** `art/animons/starhart.png`
- **Types:** Spirit / Plant  ·  **Rarity:** Rare
- **Evolution:** Fawnlet → at Lv 34 → **Starhart**
- **Abilities:** Calm Spirit (Status conditions are cured when it switches out.); Regrowth (Restores 1/16 of max HP at the end of every turn.)
- **Base stats:** HP 85 / Atk 80 / Def 75 / SpA 105 / SpD 95 / Spe 90 (total 530)
- **Weak to:** 4× Toxic; 2× Fire, Ice, Air, Metal  ·  **Resists:** Beast, Water, Plant, Volt, Brawl, Earth, Shadow  ·  **Immune:** Dragon
- **Where to find:** Evolve Fawnlet at Lv 34
- **Animondex:** Its antlers shine brightest on the longest night of the year. It is the forest's quiet guardian.
- **Looks like:** a noble stag with antlers made of glowing starlight and blossoming vines

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Starhart", a noble stag with antlers made of glowing starlight and blossoming vines. Elemental theme: Spirit / Plant. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Detailed, distinctive design. Keep it recognisably the evolved form of Fawnlet (use that image as a reference). Main colors close to #c89068, #fff4e8, #fff0a0.
```

### #092 Lumifoal

- **File:** `art/animons/lumifoal.png`
- **Types:** Spirit  ·  **Rarity:** Rare
- **Evolution:** **Lumifoal** → with a Moon Shard → Celestallion
- **Abilities:** Calm Spirit (Status conditions are cured when it switches out.); Quick Feet (Speed rises 1.5x while it has a status condition.)
- **Base stats:** HP 55 / Atk 60 / Def 50 / SpA 55 / SpD 55 / Spe 70 (total 345)
- **Weak to:** 2× Toxic, Metal  ·  **Resists:** Beast, Brawl, Bug, Shadow  ·  **Immune:** Dragon
- **Where to find:** Frostpeak: tall grass, Lv 50–54 · Trade a Cawdle to the seer in Seershold
- **Animondex:** It frolics in moonlit meadows. Its horn glows gently when it is near someone kind.
- **Looks like:** a white foal with a pastel lavender mane and a tiny pearly horn

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Lumifoal", a white foal with a pastel lavender mane and a tiny pearly horn. Elemental theme: Spirit. Baby / first stage: small, round, cute proportions, big head and eyes. Detailed, distinctive design. Main colors close to #f4f0ff, #ffffff, #b8a0f0.
```

### #093 Celestallion

- **File:** `art/animons/celestallion.png`
- **Types:** Spirit / Air  ·  **Rarity:** Epic
- **Evolution:** Lumifoal → with a Moon Shard → **Celestallion**
- **Abilities:** Calm Spirit (Status conditions are cured when it switches out.); Quick Feet (Speed rises 1.5x while it has a status condition.)
- **Base stats:** HP 80 / Atk 100 / Def 75 / SpA 90 / SpD 85 / Spe 100 (total 530)
- **Weak to:** 2× Volt, Ice, Toxic, Rock, Metal  ·  **Resists:** Beast, Plant, Shadow, Brawl, Bug  ·  **Immune:** Earth, Dragon
- **Where to find:** Frostpeak: tall grass, Lv 54–56 · Evolve Lumifoal with a Moon Shard
- **Animondex:** It gallops across the night sky leaving trails of light. Shooting stars are said to be its hoofprints.
- **Looks like:** a radiant winged unicorn stallion with a flowing mane of aurora colors

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Celestallion", a radiant winged unicorn stallion with a flowing mane of aurora colors. Elemental theme: Spirit / Air. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Highly detailed, striking design with a hint of rarity. Keep it recognisably the evolved form of Lumifoal (use that image as a reference). Main colors close to #f0ecff, #ffffff, #9b8af0.
```

### #094 Cygnette

- **File:** `art/animons/cygnette.png`
- **Types:** Spirit / Water  ·  **Rarity:** Uncommon
- **Evolution:** **Cygnette** → at Lv 33 → Swanara
- **Abilities:** Calm Spirit (Status conditions are cured when it switches out.); Sponge (Water moves heal it by 1/4 of max HP instead of hurting.)
- **Base stats:** HP 50 / Atk 40 / Def 50 / SpA 60 / SpD 65 / Spe 50 (total 315)
- **Weak to:** 2× Plant, Volt, Toxic  ·  **Resists:** Beast, Fire, Water, Ice, Brawl, Bug, Shadow  ·  **Immune:** Dragon
- **Where to find:** Route 5 — Reedmarsh: tall grass, Lv 23–26
- **Animondex:** It paddles after its parents in a neat line. Its down feathers are softer than clouds.
- **Looks like:** a fluffy grey-white cygnet with a pink beak

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Cygnette", a fluffy grey-white cygnet with a pink beak. Elemental theme: Spirit / Water. Baby / first stage: small, round, cute proportions, big head and eyes. Moderately detailed design. Main colors close to #e8e8f0, #ffffff, #f0a0c0.
```

### #095 Swanara

- **File:** `art/animons/swanara.png`
- **Types:** Spirit / Water  ·  **Rarity:** Rare
- **Evolution:** Cygnette → at Lv 33 → **Swanara**
- **Abilities:** Calm Spirit (Status conditions are cured when it switches out.); Sponge (Water moves heal it by 1/4 of max HP instead of hurting.)
- **Base stats:** HP 85 / Atk 65 / Def 80 / SpA 100 / SpD 105 / Spe 75 (total 510)
- **Weak to:** 2× Plant, Volt, Toxic  ·  **Resists:** Beast, Fire, Water, Ice, Brawl, Bug, Shadow  ·  **Immune:** Dragon
- **Where to find:** Evolve Cygnette at Lv 33
- **Animondex:** Its dance on the lake at dawn is so beautiful that rivals simply stop fighting to watch.
- **Looks like:** a graceful white swan with a tiara of pearls and pastel shimmering wings

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Swanara", a graceful white swan with a tiara of pearls and pastel shimmering wings. Elemental theme: Spirit / Water. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Detailed, distinctive design. Keep it recognisably the evolved form of Cygnette (use that image as a reference). Main colors close to #f8f8ff, #ffffff, #f0a0c0.
```

### #096 Salamb

- **File:** `art/animons/salamb.png`
- **Types:** Fire  ·  **Rarity:** Uncommon
- **Evolution:** **Salamb** → at Lv 32 → Magmander
- **Abilities:** Firebrand (Immune to Fire. Being hit by Fire powers up its own Fire moves.); Ember Skin (Contact may burn the attacker (30%).)
- **Base stats:** HP 45 / Atk 55 / Def 45 / SpA 55 / SpD 45 / Spe 55 (total 300)
- **Weak to:** 2× Water, Earth, Rock  ·  **Resists:** Fire, Plant, Ice, Bug, Metal, Spirit  ·  **Immune:** none
- **Where to find:** Route 7 — Ashen Road: tall grass, Lv 32–36
- **Animondex:** It lives in warm volcanic springs. Its skin is always hot enough to fry an egg.
- **Looks like:** a little orange salamander with black spots and a flickering flame at the tip of its tail

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Salamb", a little orange salamander with black spots and a flickering flame at the tip of its tail. Elemental theme: Fire. Baby / first stage: small, round, cute proportions, big head and eyes. Moderately detailed design. Main colors close to #f0803a, #ffe0a0, #3a2a20.
```

### #097 Magmander

- **File:** `art/animons/magmander.png`
- **Types:** Fire / Earth  ·  **Rarity:** Rare
- **Evolution:** Salamb → at Lv 32 → **Magmander**
- **Abilities:** Firebrand (Immune to Fire. Being hit by Fire powers up its own Fire moves.); Ember Skin (Contact may burn the attacker (30%).)
- **Base stats:** HP 80 / Atk 95 / Def 80 / SpA 95 / SpD 70 / Spe 70 (total 490)
- **Weak to:** 4× Water; 2× Earth  ·  **Resists:** Fire, Toxic, Bug, Metal, Spirit  ·  **Immune:** Volt
- **Where to find:** Route 7 — Ashen Road: tall grass, Lv 35–37 · Evolve Salamb at Lv 32
- **Animondex:** It swims through molten lava. Cooled Magmander skin is used to make heat-proof pottery.
- **Looks like:** a large salamander with cracked black rock skin and glowing magma seeping through the cracks

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Magmander", a large salamander with cracked black rock skin and glowing magma seeping through the cracks. Elemental theme: Fire / Earth. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Detailed, distinctive design. Keep it recognisably the evolved form of Salamb (use that image as a reference). Main colors close to #c84a2a, #f8b040, #2a1a1a.
```

### #098 Emberpup

- **File:** `art/animons/emberpup.png`
- **Types:** Fire  ·  **Rarity:** Uncommon
- **Evolution:** **Emberpup** → at Lv 30 → Scorchound
- **Abilities:** Intimidate (Lowers the foe's Attack when it enters battle.); Firebrand (Immune to Fire. Being hit by Fire powers up its own Fire moves.)
- **Base stats:** HP 55 / Atk 65 / Def 45 / SpA 45 / SpD 40 / Spe 60 (total 310)
- **Weak to:** 2× Water, Earth, Rock  ·  **Resists:** Fire, Plant, Ice, Bug, Metal, Spirit  ·  **Immune:** none
- **Where to find:** Route 7 — Ashen Road: tall grass, Lv 32–36 · Trade a Hopkin to a boy in Sparkport City
- **Animondex:** It barks little puffs of smoke. It is very loyal and sleeps next to its trainer's bed.
- **Looks like:** a red puppy with charcoal paws and a tail that flickers like a campfire

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Emberpup", a red puppy with charcoal paws and a tail that flickers like a campfire. Elemental theme: Fire. Baby / first stage: small, round, cute proportions, big head and eyes. Moderately detailed design. Main colors close to #d8603a, #ffe0c0, #3a2a20.
```

### #099 Scorchound

- **File:** `art/animons/scorchound.png`
- **Types:** Fire / Brawl  ·  **Rarity:** Rare
- **Evolution:** Emberpup → at Lv 30 → **Scorchound**
- **Abilities:** Intimidate (Lowers the foe's Attack when it enters battle.); Firebrand (Immune to Fire. Being hit by Fire powers up its own Fire moves.)
- **Base stats:** HP 85 / Atk 110 / Def 70 / SpA 70 / SpD 65 / Spe 90 (total 490)
- **Weak to:** 2× Water, Earth, Air, Mind  ·  **Resists:** Fire, Plant, Ice, Shadow, Metal, Bug  ·  **Immune:** none
- **Where to find:** Evolve Emberpup at Lv 30
- **Animondex:** Its howl can be heard across three valleys. It protects its pack with fearsome flaming tackles.
- **Looks like:** a muscular fire hound with a blazing mane and charcoal-black armored paws

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Scorchound", a muscular fire hound with a blazing mane and charcoal-black armored paws. Elemental theme: Fire / Brawl. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Detailed, distinctive design. Keep it recognisably the evolved form of Emberpup (use that image as a reference). Main colors close to #b8402a, #ffd0a0, #2a1a1a.
```

### #100 Scorchant

- **File:** `art/animons/scorchant.png`
- **Types:** Fire / Bug  ·  **Rarity:** Uncommon
- **Evolution:** Does not evolve
- **Abilities:** Ember Skin (Contact may burn the attacker (30%).); Brute Force (Physical moves hit 1.2x harder.)
- **Base stats:** HP 65 / Atk 85 / Def 75 / SpA 60 / SpD 60 / Spe 75 (total 420)
- **Weak to:** 4× Rock; 2× Water, Air  ·  **Resists:** Ice, Brawl, Bug, Metal, Spirit, Plant  ·  **Immune:** none
- **Where to find:** Route 7 — Ashen Road: tall grass, Lv 33–36
- **Animondex:** Colonies of Scorchant build their nests in volcanic vents. Their bite feels like a hot coal.
- **Looks like:** a fiery red-orange ant with glowing ember-like mandibles

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Scorchant", a fiery red-orange ant with glowing ember-like mandibles. Elemental theme: Fire / Bug. Stand-alone creature (does not evolve): balanced, mature proportions. Moderately detailed design. Main colors close to #e8502a, #f8b040, #2a1a1a.
```

### #101 Scorpling

- **File:** `art/animons/scorpling.png`
- **Types:** Earth / Toxic  ·  **Rarity:** Uncommon
- **Evolution:** **Scorpling** → at Lv 30 → Scorpex
- **Abilities:** Poison Spines (Contact may poison the attacker (30%).); Hard Shell (Can't be hit by critical hits.)
- **Base stats:** HP 45 / Atk 60 / Def 60 / SpA 30 / SpD 40 / Spe 50 (total 285)
- **Weak to:** 2× Water, Ice, Earth, Mind  ·  **Resists:** Brawl, Bug, Rock, Spirit, Toxic  ·  **Immune:** Volt
- **Where to find:** Route 8 — Sunscar Dunes: tall grass, Lv 37–41
- **Animondex:** It buries itself in the sand with only its tail showing. Desert travelers check their boots twice.
- **Looks like:** a small sandy scorpion with a purple stinger tip

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Scorpling", a small sandy scorpion with a purple stinger tip. Elemental theme: Earth / Toxic. Baby / first stage: small, round, cute proportions, big head and eyes. Moderately detailed design. Main colors close to #c8a060, #f0e0b0, #a04fc4.
```

### #102 Scorpex

- **File:** `art/animons/scorpex.png`
- **Types:** Earth / Toxic  ·  **Rarity:** Rare
- **Evolution:** Scorpling → at Lv 30 → **Scorpex**
- **Abilities:** Poison Spines (Contact may poison the attacker (30%).); Hard Shell (Can't be hit by critical hits.)
- **Base stats:** HP 75 / Atk 105 / Def 100 / SpA 50 / SpD 70 / Spe 80 (total 480)
- **Weak to:** 2× Water, Ice, Earth, Mind  ·  **Resists:** Brawl, Bug, Rock, Spirit, Toxic  ·  **Immune:** Volt
- **Where to find:** Route 8 — Sunscar Dunes: tall grass, Lv 40–43 · Evolve Scorpling at Lv 30
- **Animondex:** Its armor is hard as rock and its stinger can pierce steel. It rules the dunes at night.
- **Looks like:** a giant armored desert scorpion with crushing pincers and a glowing violet stinger

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Scorpex", a giant armored desert scorpion with crushing pincers and a glowing violet stinger. Elemental theme: Earth / Toxic. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Detailed, distinctive design. Keep it recognisably the evolved form of Scorpling (use that image as a reference). Main colors close to #8a6a3a, #e0c890, #a04fc4.
```

### #103 Meerlook

- **File:** `art/animons/meerlook.png`
- **Types:** Earth / Beast  ·  **Rarity:** Common
- **Evolution:** Does not evolve
- **Abilities:** Keen Eyes (Its moves are 30% more accurate.); Forager (Sometimes finds an item after battle.)
- **Base stats:** HP 60 / Atk 65 / Def 55 / SpA 45 / SpD 55 / Spe 80 (total 360)
- **Weak to:** 2× Water, Plant, Ice, Brawl  ·  **Resists:** Toxic, Rock  ·  **Immune:** Volt
- **Where to find:** Route 8 — Sunscar Dunes: tall grass, Lv 37–41 · Route 4 — Gull Coast: tall grass, Lv 15–19
- **Animondex:** It stands guard on tall rocks and yelps at the first sign of danger. It takes its job very seriously.
- **Looks like:** a sandy meerkat standing upright on lookout with dark rings around its eyes

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Meerlook", a sandy meerkat standing upright on lookout with dark rings around its eyes. Elemental theme: Earth / Beast. Stand-alone creature (does not evolve): balanced, mature proportions. Simple, friendly design with few details. Main colors close to #d8b080, #f8e8c8, #6a4a2a.
```

### #104 Mossback

- **File:** `art/animons/mossback.png`
- **Types:** Rock / Plant  ·  **Rarity:** Uncommon
- **Evolution:** **Mossback** → at Lv 36 → Terratoise
- **Abilities:** Hard Shell (Can't be hit by critical hits.); Regrowth (Restores 1/16 of max HP at the end of every turn.)
- **Base stats:** HP 65 / Atk 60 / Def 80 / SpA 40 / SpD 55 / Spe 25 (total 325)
- **Weak to:** 2× Ice, Brawl, Bug, Metal  ·  **Resists:** Beast, Volt  ·  **Immune:** none
- **Where to find:** Route 5 — Reedmarsh: tall grass, Lv 23–26
- **Animondex:** It moves so slowly that moss grows on its shell. Small bugs live their whole lives on its back.
- **Looks like:** a little tortoise with a stony shell covered in soft green moss and tiny mushrooms

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Mossback", a little tortoise with a stony shell covered in soft green moss and tiny mushrooms. Elemental theme: Rock / Plant. Baby / first stage: small, round, cute proportions, big head and eyes. Moderately detailed design. Main colors close to #8a7a5a, #e0d4b0, #5ab04a.
```

### #105 Terratoise

- **File:** `art/animons/terratoise.png`
- **Types:** Rock / Plant  ·  **Rarity:** Rare
- **Evolution:** Mossback → at Lv 36 → **Terratoise**
- **Abilities:** Hard Shell (Can't be hit by critical hits.); Regrowth (Restores 1/16 of max HP at the end of every turn.)
- **Base stats:** HP 105 / Atk 100 / Def 125 / SpA 60 / SpD 85 / Spe 40 (total 515)
- **Weak to:** 2× Ice, Brawl, Bug, Metal  ·  **Resists:** Beast, Volt  ·  **Immune:** none
- **Where to find:** Evolve Mossback at Lv 36
- **Animondex:** It is mistaken for a hill until it stands up. Some villages were built near sleeping Terratoise.
- **Looks like:** a giant tortoise carrying a rocky hill on its back with a small tree growing on top

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Terratoise", a giant tortoise carrying a rocky hill on its back with a small tree growing on top. Elemental theme: Rock / Plant. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Detailed, distinctive design. Keep it recognisably the evolved form of Mossback (use that image as a reference). Main colors close to #6a5a40, #d8c8a0, #3a9a3a.
```

### #106 Mossloth

- **File:** `art/animons/mossloth.png`
- **Types:** Plant / Beast  ·  **Rarity:** Uncommon
- **Evolution:** **Mossloth** → at Lv 32 → Grovesloth
- **Abilities:** Regrowth (Restores 1/16 of max HP at the end of every turn.); Calm Spirit (Status conditions are cured when it switches out.)
- **Base stats:** HP 70 / Atk 55 / Def 60 / SpA 50 / SpD 55 / Spe 20 (total 310)
- **Weak to:** 2× Fire, Ice, Brawl, Toxic, Air, Bug  ·  **Resists:** Water, Plant, Volt, Earth  ·  **Immune:** none
- **Where to find:** Route 5 — Reedmarsh: tall grass, Lv 23–26
- **Animondex:** It sleeps 20 hours a day. Moss grows in its fur, which keeps it hidden from predators.
- **Looks like:** a sleepy sloth with moss growing in its fur and a lazy smile

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Mossloth", a sleepy sloth with moss growing in its fur and a lazy smile. Elemental theme: Plant / Beast. Baby / first stage: small, round, cute proportions, big head and eyes. Moderately detailed design. Main colors close to #8a9a6a, #d8e0c0, #5ab04a.
```

### #107 Grovesloth

- **File:** `art/animons/grovesloth.png`
- **Types:** Plant / Beast  ·  **Rarity:** Rare
- **Evolution:** Mossloth → at Lv 32 → **Grovesloth**
- **Abilities:** Regrowth (Restores 1/16 of max HP at the end of every turn.); Calm Spirit (Status conditions are cured when it switches out.)
- **Base stats:** HP 110 / Atk 95 / Def 90 / SpA 70 / SpD 85 / Spe 30 (total 480)
- **Weak to:** 2× Fire, Ice, Brawl, Toxic, Air, Bug  ·  **Resists:** Water, Plant, Volt, Earth  ·  **Immune:** none
- **Where to find:** Evolve Mossloth at Lv 32
- **Animondex:** When it finally wakes up, it is surprisingly strong. Its slow swipes carry the weight of a falling tree.
- **Looks like:** a large sloth draped in vines and flowers, hanging from a branch with long curved claws

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Grovesloth", a large sloth draped in vines and flowers, hanging from a branch with long curved claws. Elemental theme: Plant / Beast. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Detailed, distinctive design. Keep it recognisably the evolved form of Mossloth (use that image as a reference). Main colors close to #6a7a4a, #d0dcb0, #e870a0.
```

### #108 Camoleaf

- **File:** `art/animons/camoleaf.png`
- **Types:** Plant  ·  **Rarity:** Uncommon
- **Evolution:** Does not evolve
- **Abilities:** Sharp Eye (Lands critical hits more often.); Technician (Moves with 60 power or less hit 1.5x harder.)
- **Base stats:** HP 65 / Atk 70 / Def 65 / SpA 75 / SpD 75 / Spe 85 (total 435)
- **Weak to:** 2× Fire, Ice, Toxic, Air, Bug  ·  **Resists:** Water, Plant, Volt, Earth  ·  **Immune:** none
- **Where to find:** Route 5 — Reedmarsh: tall grass, Lv 23–26
- **Animondex:** It changes color to match any leaf. You have probably walked past dozens without noticing.
- **Looks like:** a leaf-green chameleon with a curled tail and swiveling eyes, its skin patterned like leaves

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Camoleaf", a leaf-green chameleon with a curled tail and swiveling eyes, its skin patterned like leaves. Elemental theme: Plant. Stand-alone creature (does not evolve): balanced, mature proportions. Moderately detailed design. Main colors close to #5ab04a, #d8f0a0, #f2c14e.
```

### #109 Beavlet

- **File:** `art/animons/beavlet.png`
- **Types:** Water / Plant  ·  **Rarity:** Common
- **Evolution:** **Beavlet** → at Lv 26 → Timberdam
- **Abilities:** Brute Force (Physical moves hit 1.2x harder.); Forager (Sometimes finds an item after battle.)
- **Base stats:** HP 55 / Atk 60 / Def 55 / SpA 35 / SpD 45 / Spe 40 (total 290)
- **Weak to:** 2× Toxic, Air, Bug  ·  **Resists:** Earth, Metal, Water  ·  **Immune:** none
- **Where to find:** Route 5 — Reedmarsh: tall grass, Lv 22–26; Fishing Rod, Lv 20–25 · Route 4 — Gull Coast: tall grass, Lv 15–19 · Route 3: tall grass, Lv 11–14; Fishing Rod, Lv 10–14
- **Animondex:** It gnaws on everything. Its teeth never stop growing, so it never stops chewing.
- **Looks like:** a chubby brown beaver kit with big buck teeth and a flat paddle tail

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Beavlet", a chubby brown beaver kit with big buck teeth and a flat paddle tail. Elemental theme: Water / Plant. Baby / first stage: small, round, cute proportions, big head and eyes. Simple, friendly design with few details. Main colors close to #9a6a3a, #e0c090, #f8f8f8.
```

### #110 Timberdam

- **File:** `art/animons/timberdam.png`
- **Types:** Water / Plant  ·  **Rarity:** Uncommon
- **Evolution:** Beavlet → at Lv 26 → **Timberdam**
- **Abilities:** Brute Force (Physical moves hit 1.2x harder.); Forager (Sometimes finds an item after battle.)
- **Base stats:** HP 85 / Atk 95 / Def 85 / SpA 50 / SpD 65 / Spe 60 (total 440)
- **Weak to:** 2× Toxic, Air, Bug  ·  **Resists:** Earth, Metal, Water  ·  **Immune:** none
- **Where to find:** Route 5 — Reedmarsh: Super Rod, Lv 28–32 · Evolve Beavlet at Lv 26
- **Animondex:** It builds dams that reshape whole rivers. Engineers study its designs.
- **Looks like:** a big beaver carpenter standing upright, wearing a leaf hard hat and carrying a log

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Timberdam", a big beaver carpenter standing upright, wearing a leaf hard hat and carrying a log. Elemental theme: Water / Plant. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Moderately detailed design. Keep it recognisably the evolved form of Beavlet (use that image as a reference). Main colors close to #7a4a2a, #e0c090, #f8f8f8.
```

### #111 Tuskling

- **File:** `art/animons/tuskling.png`
- **Types:** Beast / Earth  ·  **Rarity:** Common
- **Evolution:** **Tuskling** → at Lv 28 → Warhog
- **Abilities:** Thick Hide (Takes 25% less damage from super-effective hits.); Brute Force (Physical moves hit 1.2x harder.)
- **Base stats:** HP 55 / Atk 65 / Def 50 / SpA 30 / SpD 40 / Spe 45 (total 285)
- **Weak to:** 2× Water, Plant, Ice, Brawl  ·  **Resists:** Toxic, Rock  ·  **Immune:** Volt
- **Where to find:** Route 7 — Ashen Road: tall grass, Lv 32–35 · Route 3: tall grass, Lv 10–13 · Route 1: tall grass, Lv 3–5
- **Animondex:** It roots around in the mud for truffles. A Tuskling's nose can find food under a foot of soil.
- **Looks like:** a striped wild boar piglet with tiny tusks and a muddy snout

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Tuskling", a striped wild boar piglet with tiny tusks and a muddy snout. Elemental theme: Beast / Earth. Baby / first stage: small, round, cute proportions, big head and eyes. Simple, friendly design with few details. Main colors close to #b07a6a, #f0d0c0, #f8f0e0.
```

### #112 Warhog

- **File:** `art/animons/warhog.png`
- **Types:** Beast / Earth  ·  **Rarity:** Uncommon
- **Evolution:** Tuskling → at Lv 28 → **Warhog**
- **Abilities:** Thick Hide (Takes 25% less damage from super-effective hits.); Brute Force (Physical moves hit 1.2x harder.)
- **Base stats:** HP 90 / Atk 105 / Def 80 / SpA 40 / SpD 60 / Spe 65 (total 440)
- **Weak to:** 2× Water, Plant, Ice, Brawl  ·  **Resists:** Toxic, Rock  ·  **Immune:** Volt
- **Where to find:** Route 8 — Sunscar Dunes: tall grass, Lv 38–42 · Route 7 — Ashen Road: tall grass, Lv 34–37 · Evolve Tuskling at Lv 28
- **Animondex:** It charges headfirst at any problem. Surprisingly, this solves most of them.
- **Looks like:** a huge bristly warthog with long curved tusks and a mohawk mane

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Warhog", a huge bristly warthog with long curved tusks and a mohawk mane. Elemental theme: Beast / Earth. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Moderately detailed design. Keep it recognisably the evolved form of Tuskling (use that image as a reference). Main colors close to #8a5a4a, #e0c0b0, #f8f0e0.
```

### #113 Ringtail

- **File:** `art/animons/ringtail.png`
- **Types:** Beast / Shadow  ·  **Rarity:** Common
- **Evolution:** **Ringtail** → at Lv 26 → Banditail
- **Abilities:** Forager (Sometimes finds an item after battle.); Quick Feet (Speed rises 1.5x while it has a status condition.)
- **Base stats:** HP 50 / Atk 55 / Def 45 / SpA 45 / SpD 45 / Spe 60 (total 300)
- **Weak to:** 4× Brawl; 2× Bug, Shadow, Spirit  ·  **Resists:** Toxic  ·  **Immune:** Mind
- **Where to find:** Route 3: tall grass (night only), Lv 11–14 · Route 1: tall grass (night only), Lv 3–5
- **Animondex:** It sneaks into campsites to steal snacks. It washes everything before eating, even the wrappers.
- **Looks like:** a little grey raccoon with a black bandit mask and a striped tail

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Ringtail", a little grey raccoon with a black bandit mask and a striped tail. Elemental theme: Beast / Shadow. Baby / first stage: small, round, cute proportions, big head and eyes. Simple, friendly design with few details. Main colors close to #8a8a98, #e8e8f0, #2a2a3a.
```

### #114 Banditail

- **File:** `art/animons/banditail.png`
- **Types:** Beast / Shadow  ·  **Rarity:** Uncommon
- **Evolution:** Ringtail → at Lv 26 → **Banditail**
- **Abilities:** Forager (Sometimes finds an item after battle.); Quick Feet (Speed rises 1.5x while it has a status condition.)
- **Base stats:** HP 75 / Atk 85 / Def 65 / SpA 70 / SpD 65 / Spe 90 (total 450)
- **Weak to:** 4× Brawl; 2× Bug, Shadow, Spirit  ·  **Resists:** Toxic  ·  **Immune:** Mind
- **Where to find:** Evolve Ringtail at Lv 26
- **Animondex:** It has never been caught red-handed. Its sack holds things that went missing years ago.
- **Looks like:** a sly raccoon thief standing upright with a mask and a sack of stolen treasures

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Banditail", a sly raccoon thief standing upright with a mask and a sack of stolen treasures. Elemental theme: Beast / Shadow. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Moderately detailed design. Keep it recognisably the evolved form of Ringtail (use that image as a reference). Main colors close to #6a6a78, #e0e0e8, #1a1a2a.
```

### #115 Pridelet

- **File:** `art/animons/pridelet.png`
- **Types:** Beast  ·  **Rarity:** Rare
- **Evolution:** **Pridelet** → at Lv 36 → Leonarch
- **Abilities:** Intimidate (Lowers the foe's Attack when it enters battle.); Momentum (Attack rises after it knocks out a foe.)
- **Base stats:** HP 55 / Atk 65 / Def 45 / SpA 45 / SpD 45 / Spe 60 (total 315)
- **Weak to:** 2× Brawl  ·  **Resists:** none  ·  **Immune:** none
- **Where to find:** Route 8 — Sunscar Dunes: tall grass, Lv 38–41 · Gift from a breeder in Cinderpeak
- **Animondex:** Its roar is still a squeak, but it practises daily. Older animons humor it kindly.
- **Looks like:** a golden lion cub with a fluffy tuft of a mane just starting to grow

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Pridelet", a golden lion cub with a fluffy tuft of a mane just starting to grow. Elemental theme: Beast. Baby / first stage: small, round, cute proportions, big head and eyes. Detailed, distinctive design. Main colors close to #e0a850, #f8e8c0, #a8603a.
```

### #116 Leonarch

- **File:** `art/animons/leonarch.png`
- **Types:** Beast / Metal  ·  **Rarity:** Rare
- **Evolution:** Pridelet → at Lv 36 → **Leonarch**
- **Abilities:** Intimidate (Lowers the foe's Attack when it enters battle.); Momentum (Attack rises after it knocks out a foe.)
- **Base stats:** HP 95 / Atk 115 / Def 85 / SpA 70 / SpD 80 / Spe 90 (total 535)
- **Weak to:** 4× Brawl; 2× Fire, Earth  ·  **Resists:** Beast, Plant, Ice, Air, Mind, Bug, Rock, Metal, Dragon, Spirit  ·  **Immune:** Toxic
- **Where to find:** Evolve Pridelet at Lv 36
- **Animondex:** Its steel mane rings like a bell when it roars. Every animon on the plains bows to it.
- **Looks like:** a majestic lion with a mane of polished steel blades and a regal crown-like crest

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Leonarch", a majestic lion with a mane of polished steel blades and a regal crown-like crest. Elemental theme: Beast / Metal. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Detailed, distinctive design. Keep it recognisably the evolved form of Pridelet (use that image as a reference). Main colors close to #d09840, #f8e8c0, #c0c8d8.
```

### #117 Cubbin

- **File:** `art/animons/cubbin.png`
- **Types:** Beast  ·  **Rarity:** Common
- **Evolution:** **Cubbin** → at Lv 32 → Ursmash
- **Abilities:** Guts (Attack rises 1.5x while it has a status condition.); Forager (Sometimes finds an item after battle.)
- **Base stats:** HP 65 / Atk 65 / Def 50 / SpA 30 / SpD 45 / Spe 40 (total 295)
- **Weak to:** 2× Brawl  ·  **Resists:** none  ·  **Immune:** none
- **Where to find:** Whisperwood: tall grass, Lv 6–9
- **Animondex:** It raids beehives and pays for it with stings all over its nose. It never learns.
- **Looks like:** a round brown bear cub with honey on its nose

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Cubbin", a round brown bear cub with honey on its nose. Elemental theme: Beast. Baby / first stage: small, round, cute proportions, big head and eyes. Simple, friendly design with few details. Main colors close to #8a5a3a, #d8b090, #f2c14e.
```

### #118 Ursmash

- **File:** `art/animons/ursmash.png`
- **Types:** Beast / Brawl  ·  **Rarity:** Uncommon
- **Evolution:** Cubbin → at Lv 32 → **Ursmash**
- **Abilities:** Guts (Attack rises 1.5x while it has a status condition.); Brute Force (Physical moves hit 1.2x harder.)
- **Base stats:** HP 110 / Atk 120 / Def 85 / SpA 45 / SpD 70 / Spe 55 (total 485)
- **Weak to:** 2× Brawl, Air, Mind, Spirit  ·  **Resists:** Bug, Rock, Shadow  ·  **Immune:** none
- **Where to find:** Evolve Cubbin at Lv 32
- **Animondex:** It can uproot a tree with one paw. Even so, it shares honey with smaller animons.
- **Looks like:** a massive brown bear standing upright with a scar over one eye and huge claws

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Ursmash", a massive brown bear standing upright with a scar over one eye and huge claws. Elemental theme: Beast / Brawl. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Moderately detailed design. Keep it recognisably the evolved form of Cubbin (use that image as a reference). Main colors close to #6a3a2a, #c8a080, #f2c14e.
```

### #119 Shellug

- **File:** `art/animons/shellug.png`
- **Types:** Water / Rock  ·  **Rarity:** Uncommon
- **Evolution:** **Shellug** → with a Tide Pearl → Spiralith
- **Abilities:** Hard Shell (Can't be hit by critical hits.); Sponge (Water moves heal it by 1/4 of max HP instead of hurting.)
- **Base stats:** HP 50 / Atk 40 / Def 75 / SpA 55 / SpD 60 / Spe 20 (total 300)
- **Weak to:** 4× Plant; 2× Volt, Brawl, Earth  ·  **Resists:** Beast, Ice, Toxic, Air, Fire  ·  **Immune:** none
- **Where to find:** Route 4 — Gull Coast: tall grass, Lv 16–19; Super Rod, Lv 22–28
- **Animondex:** It slides along tide pools leaving a sparkling trail. Its shell sings when wind blows through it.
- **Looks like:** a little blue snail with a peach spiral shell and curious eye stalks

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Shellug", a little blue snail with a peach spiral shell and curious eye stalks. Elemental theme: Water / Rock. Baby / first stage: small, round, cute proportions, big head and eyes. Moderately detailed design. Main colors close to #a8c0d0, #f0f4f8, #e8a060.
```

### #120 Spiralith

- **File:** `art/animons/spiralith.png`
- **Types:** Water / Rock  ·  **Rarity:** Rare
- **Evolution:** Shellug → with a Tide Pearl → **Spiralith**
- **Abilities:** Hard Shell (Can't be hit by critical hits.); Sponge (Water moves heal it by 1/4 of max HP instead of hurting.)
- **Base stats:** HP 85 / Atk 60 / Def 120 / SpA 95 / SpD 90 / Spe 30 (total 480)
- **Weak to:** 4× Plant; 2× Volt, Brawl, Earth  ·  **Resists:** Beast, Ice, Toxic, Air, Fire  ·  **Immune:** none
- **Where to find:** Tidecrest City: Super Rod, Lv 32–35 · Evolve Shellug with a Tide Pearl
- **Animondex:** Its crystal shell refracts sunlight into rainbows. Treasure hunters dream of finding one.
- **Looks like:** a large snail with a gleaming crystal spiral shell studded with gems

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Spiralith", a large snail with a gleaming crystal spiral shell studded with gems. Elemental theme: Water / Rock. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Detailed, distinctive design. Keep it recognisably the evolved form of Shellug (use that image as a reference). Main colors close to #7898b0, #e8f0f4, #c07a3a.
```

### #121 Koalumber

- **File:** `art/animons/koalumber.png`
- **Types:** Plant / Mind  ·  **Rarity:** Uncommon
- **Evolution:** Does not evolve
- **Abilities:** Regrowth (Restores 1/16 of max HP at the end of every turn.); Calm Spirit (Status conditions are cured when it switches out.)
- **Base stats:** HP 95 / Atk 70 / Def 70 / SpA 75 / SpD 90 / Spe 30 (total 430)
- **Weak to:** 4× Bug; 2× Fire, Ice, Toxic, Air, Shadow  ·  **Resists:** Water, Plant, Volt, Brawl, Earth, Mind  ·  **Immune:** none
- **Where to find:** Route 5 — Reedmarsh: tall grass, Lv 24–27
- **Animondex:** Its dreams can be seen floating above its head as soft bubbles. It is almost never fully awake.
- **Looks like:** a drowsy grey koala hugging a eucalyptus branch, with a leaf stuck on its head

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Koalumber", a drowsy grey koala hugging a eucalyptus branch, with a leaf stuck on its head. Elemental theme: Plant / Mind. Stand-alone creature (does not evolve): balanced, mature proportions. Moderately detailed design. Main colors close to #a8a8b0, #e8e8f0, #3a3a40.
```

### #122 Frostyak

- **File:** `art/animons/frostyak.png`
- **Types:** Ice / Beast  ·  **Rarity:** Uncommon
- **Evolution:** Does not evolve
- **Abilities:** Blubber (Takes half damage from Fire and Ice moves.); Thick Hide (Takes 25% less damage from super-effective hits.)
- **Base stats:** HP 95 / Atk 90 / Def 80 / SpA 55 / SpD 70 / Spe 55 (total 445)
- **Weak to:** 4× Brawl; 2× Fire, Rock, Metal  ·  **Resists:** Ice  ·  **Immune:** none
- **Where to find:** Frostpeak: tall grass, Lv 50–54 · Route 6 — Frostback Trail: tall grass, Lv 28–32
- **Animondex:** It carries supplies for mountain villages through blizzards. It always knows the way home.
- **Looks like:** a shaggy white yak with frost in its long fur and curved blue horns

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Frostyak", a shaggy white yak with frost in its long fur and curved blue horns. Elemental theme: Ice / Beast. Stand-alone creature (does not evolve): balanced, mature proportions. Moderately detailed design. Main colors close to #e0e8f0, #ffffff, #8a9ab0.
```

### #123 Raptorite

- **File:** `art/animons/raptorite.png`
- **Types:** Rock / Dragon  ·  **Rarity:** Rare
- **Evolution:** **Raptorite** → at Lv 40 → Rexalith
- **Abilities:** Sharp Eye (Lands critical hits more often.); Momentum (Attack rises after it knocks out a foe.)
- **Base stats:** HP 60 / Atk 85 / Def 60 / SpA 45 / SpD 50 / Spe 80 (total 380)
- **Weak to:** 2× Ice, Brawl, Earth, Metal, Dragon, Spirit  ·  **Resists:** Beast, Volt, Toxic, Air, Fire  ·  **Immune:** none
- **Where to find:** Revive an Amber Fossil (found in Mistmere Cave) at the Fossil Lab in Cliffton
- **Animondex:** Revived from amber. It is clever and hunts in pairs, communicating with clicks.
- **Looks like:** a small amber-brown raptor dinosaur with a sickle claw and stripes

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Raptorite", a small amber-brown raptor dinosaur with a sickle claw and stripes. Elemental theme: Rock / Dragon. Baby / first stage: small, round, cute proportions, big head and eyes. Detailed, distinctive design. Main colors close to #a86a4a, #e8c8a0, #f2c14e.
```

### #124 Rexalith

- **File:** `art/animons/rexalith.png`
- **Types:** Rock / Dragon  ·  **Rarity:** Epic
- **Evolution:** Raptorite → at Lv 40 → **Rexalith**
- **Abilities:** Intimidate (Lowers the foe's Attack when it enters battle.); Momentum (Attack rises after it knocks out a foe.)
- **Base stats:** HP 95 / Atk 130 / Def 95 / SpA 70 / SpD 75 / Spe 85 (total 550)
- **Weak to:** 2× Ice, Brawl, Earth, Metal, Dragon, Spirit  ·  **Resists:** Beast, Volt, Toxic, Air, Fire  ·  **Immune:** none
- **Where to find:** Evolve Raptorite at Lv 40
- **Animondex:** Its roar shook the ancient world. Scientists still argue about how it was ever wiped out.
- **Looks like:** a towering armored tyrant dinosaur with rocky plates and a golden-spiked spine

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Rexalith", a towering armored tyrant dinosaur with rocky plates and a golden-spiked spine. Elemental theme: Rock / Dragon. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Highly detailed, striking design with a hint of rarity. Keep it recognisably the evolved form of Raptorite (use that image as a reference). Main colors close to #7a4a3a, #e0c090, #f2c14e.
```

### #125 Dunklet

- **File:** `art/animons/dunklet.png`
- **Types:** Rock / Water  ·  **Rarity:** Rare
- **Evolution:** **Dunklet** → at Lv 40 → Ironjaw
- **Abilities:** Hard Shell (Can't be hit by critical hits.); Brute Force (Physical moves hit 1.2x harder.)
- **Base stats:** HP 60 / Atk 80 / Def 90 / SpA 45 / SpD 55 / Spe 50 (total 380)
- **Weak to:** 4× Plant; 2× Volt, Brawl, Earth  ·  **Resists:** Beast, Ice, Toxic, Air, Fire  ·  **Immune:** none
- **Where to find:** Revive a Plate Fossil (found in Mistmere Cave) at the Fossil Lab in Cliffton
- **Animondex:** Revived from a fossil plate. It bites anything shiny, including its own reflection.
- **Looks like:** a small armored prehistoric fish with a plated head and jaw blades

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Dunklet", a small armored prehistoric fish with a plated head and jaw blades. Elemental theme: Rock / Water. Baby / first stage: small, round, cute proportions, big head and eyes. Detailed, distinctive design. Main colors close to #6a6a7a, #c8c8d0, #f2c14e.
```

### #126 Ironjaw

- **File:** `art/animons/ironjaw.png`
- **Types:** Rock / Water  ·  **Rarity:** Epic
- **Evolution:** Dunklet → at Lv 40 → **Ironjaw**
- **Abilities:** Hard Shell (Can't be hit by critical hits.); Brute Force (Physical moves hit 1.2x harder.)
- **Base stats:** HP 95 / Atk 125 / Def 130 / SpA 65 / SpD 75 / Spe 60 (total 550)
- **Weak to:** 4× Plant; 2× Volt, Brawl, Earth  ·  **Resists:** Beast, Ice, Toxic, Air, Fire  ·  **Immune:** none
- **Where to find:** Evolve Dunklet at Lv 40
- **Animondex:** It was the apex hunter of ancient seas. Its jaw plates can snap a ship's anchor chain.
- **Looks like:** a colossal prehistoric armored fish with guillotine-like bony jaws

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Ironjaw", a colossal prehistoric armored fish with guillotine-like bony jaws. Elemental theme: Rock / Water. Final stage: powerful, confident and impressive, clearly the fully evolved form of the same line. Highly detailed, striking design with a hint of rarity. Keep it recognisably the evolved form of Dunklet (use that image as a reference). Main colors close to #4a4a5a, #b8b8c8, #f2c14e.
```

### #127 Solmane

- **File:** `art/animons/solmane.png`
- **Types:** Fire / Spirit  ·  **Rarity:** Legendary
- **Evolution:** Does not evolve
- **Abilities:** Radiant (Heals 1/8 of max HP each turn and can't be poisoned or burned.)
- **Base stats:** HP 105 / Atk 115 / Def 95 / SpA 125 / SpD 100 / Spe 100 (total 640)
- **Weak to:** 2× Water, Toxic, Earth, Rock  ·  **Resists:** Beast, Fire, Plant, Ice, Brawl, Shadow, Spirit, Bug  ·  **Immune:** Dragon
- **Where to find:** Special encounter in Cinderpeak Town, Lv 60
- **Animondex:** It is said to pull the sun above the horizon each morning. Where it walks, winter ends.
- **Looks like:** a legendary golden lion whose mane is a blazing corona of sunlight

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Solmane", a legendary golden lion whose mane is a blazing corona of sunlight. Elemental theme: Fire / Spirit.  Majestic legendary creature with a subtle magical aura and ornate details; awe-inspiring. Main colors close to #f8b030, #fff4c0, #ff6a2a.
```

### #128 Noctalune

- **File:** `art/animons/noctalune.png`
- **Types:** Shadow / Mind  ·  **Rarity:** Legendary
- **Evolution:** Does not evolve
- **Abilities:** Overawe (Lowers the foe's Attack and Sp. Atk when it enters battle.)
- **Base stats:** HP 100 / Atk 125 / Def 90 / SpA 110 / SpD 95 / Spe 120 (total 640)
- **Weak to:** 4× Bug, Shadow; 2× Spirit  ·  **Resists:** Toxic  ·  **Immune:** Mind
- **Where to find:** Special encounter in Frostpeak, Lv 60 (appears only at night)
- **Animondex:** It howls the moon into the sky. On nights without a moon, Noctalune is said to be hunting.
- **Looks like:** a legendary midnight-blue wolf with a crescent moon on its forehead and a starry mane

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Noctalune", a legendary midnight-blue wolf with a crescent moon on its forehead and a starry mane. Elemental theme: Shadow / Mind.  Majestic legendary creature with a subtle magical aura and ornate details; awe-inspiring. Main colors close to #2a2a5a, #8a8ad8, #e8e8ff.
```

### #129 Tempestrix

- **File:** `art/animons/tempestrix.png`
- **Types:** Volt / Air  ·  **Rarity:** Legendary
- **Evolution:** Does not evolve
- **Abilities:** Accelerate (Speed rises at the end of every turn.)
- **Base stats:** HP 95 / Atk 110 / Def 85 / SpA 125 / SpD 90 / Spe 135 (total 640)
- **Weak to:** 2× Ice, Rock  ·  **Resists:** Plant, Brawl, Air, Bug, Metal  ·  **Immune:** Earth
- **Where to find:** Special encounter in Route 4 — Gull Coast, Lv 60
- **Animondex:** Its wingbeats create thunderstorms. It nests in the eye of a hurricane that never moves.
- **Looks like:** a legendary storm eagle with thundercloud feathers and lightning crackling across its wings

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Tempestrix", a legendary storm eagle with thundercloud feathers and lightning crackling across its wings. Elemental theme: Volt / Air.  Majestic legendary creature with a subtle magical aura and ornate details; awe-inspiring. Main colors close to #3a3a6a, #f2e080, #80f0ff.
```

### #130 Abyssalon

- **File:** `art/animons/abyssalon.png`
- **Types:** Water / Dragon  ·  **Rarity:** Legendary
- **Evolution:** Does not evolve
- **Abilities:** Overawe (Lowers the foe's Attack and Sp. Atk when it enters battle.)
- **Base stats:** HP 130 / Atk 100 / Def 110 / SpA 120 / SpD 110 / Spe 70 (total 640)
- **Weak to:** 2× Dragon, Spirit  ·  **Resists:** Metal, Fire, Water  ·  **Immune:** none
- **Where to find:** Special encounter in Tidecrest City, Lv 60
- **Animondex:** It sleeps at the bottom of the ocean. When it surfaces, the tides of the whole world shift.
- **Looks like:** a legendary deep-sea whale-dragon with bioluminescent markings and a fin like a crown

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Abyssalon", a legendary deep-sea whale-dragon with bioluminescent markings and a fin like a crown. Elemental theme: Water / Dragon.  Majestic legendary creature with a subtle magical aura and ornate details; awe-inspiring. Main colors close to #1a3a6a, #80c0e8, #f2e080.
```

### #131 Verdastag

- **File:** `art/animons/verdastag.png`
- **Types:** Earth / Plant  ·  **Rarity:** Legendary
- **Evolution:** Does not evolve
- **Abilities:** Regrowth (Restores 1/16 of max HP at the end of every turn.)
- **Base stats:** HP 115 / Atk 125 / Def 115 / SpA 90 / SpD 110 / Spe 85 (total 640)
- **Weak to:** 4× Ice; 2× Fire, Air, Bug  ·  **Resists:** Earth, Rock  ·  **Immune:** Volt
- **Where to find:** Special encounter in Whisperwood, Lv 60
- **Animondex:** The first forest grew from its antlers. Every tree in the region is said to be its descendant.
- **Looks like:** a legendary colossal stag whose antlers are an entire living tree full of leaves and blossoms

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Verdastag", a legendary colossal stag whose antlers are an entire living tree full of leaves and blossoms. Elemental theme: Earth / Plant.  Majestic legendary creature with a subtle magical aura and ornate details; awe-inspiring. Main colors close to #6a5030, #e8d8b0, #4ac04a.
```

### #132 Primora

- **File:** `art/animons/primora.png`
- **Types:** Spirit / Beast  ·  **Rarity:** Mythic
- **Evolution:** Does not evolve
- **Abilities:** Radiant (Heals 1/8 of max HP each turn and can't be poisoned or burned.)
- **Base stats:** HP 110 / Atk 110 / Def 110 / SpA 110 / SpD 110 / Spe 110 (total 660)
- **Weak to:** 2× Toxic, Metal  ·  **Resists:** Beast, Bug, Shadow  ·  **Immune:** Dragon
- **Where to find:** Special encounter in Mossbrook Town, Lv 50 (appears after you catch all five legends)
- **Animondex:** The very first animon. Every animon alive today carries a trace of Primora within it.
- **Looks like:** a mythical small pearly-white creature, part cat part fox, with long ears, three ribbon-like tails and a cyan forehead gem

**Image prompt:**

```text
Original creature design for a cozy monster-collecting game. Clean cel-shaded 2D digital illustration, bold dark-brown outlines, soft two-tone shading, vibrant but harmonious colors, expressive eyes, appealing chunky silhouette. Single creature, full body, three-quarter view facing LEFT, standing on an invisible ground line, centered with a small margin. Transparent background (or plain flat white), no ground shadow, no text, no border, no logo. Subject: "Primora", a mythical small pearly-white creature, part cat part fox, with long ears, three ribbon-like tails and a cyan forehead gem. Elemental theme: Spirit / Beast.  Mythical, ethereal creature with a soft glowing aura; serene and otherworldly. Main colors close to #f8f0ff, #ffffff, #f0a0e0.
```
