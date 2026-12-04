// Procedural 16x16 pixel-art tiles, buildings and characters for the overworld.
export const TS = 16;

// Tile legend (one character per tile in map strings)
//  .  ground (grass / sand / snow / ash depending on theme)
//  ,  tall grass (wild encounters)       "  flowers
//  *  snowy tall grass (same as ,)
//  #  tree (solid)                       =  dirt path
//  ~  water (solid, fishable)            s  sand
//  ^  cliff / rock wall (solid)          o  boulder (solid)
//  _  cave floor (encounters in caves)   X  cave wall (solid)
//  v  ledge (hop down only)              b  bridge
//  f  fence (solid)                      w  wooden floor
//  W  interior wall (solid)              G  gym floor
//  k  counter (solid)                    c  carpet
//  l  lava (solid)                       ' ' void (solid)
//  P  building footprint (solid, drawn by the building object)
const SOLID = new Set(["#", "~", "^", "o", "X", "f", "W", "k", "l", " ", "P"]);
export const isSolidTile = (ch) => SOLID.has(ch) || ch === undefined;
export const isGrass = (ch) => ch === "," || ch === "*";
export const isWater = (ch) => ch === "~";

const THEMES = {
  town:     { ground: "#86c46c", ground2: "#78b860", grass: "#4f9e48", grass2: "#3c8a3c", tree: "#3a8a46", tree2: "#2c6e38" },
  route:    { ground: "#86c46c", ground2: "#78b860", grass: "#4f9e48", grass2: "#3c8a3c", tree: "#3a8a46", tree2: "#2c6e38" },
  forest:   { ground: "#6aae5c", ground2: "#5ea052", grass: "#3e8a3e", grass2: "#2e7432", tree: "#2e7a3e", tree2: "#215c2e" },
  beach:    { ground: "#86c46c", ground2: "#78b860", grass: "#5aa64e", grass2: "#468e40", tree: "#3a9a50", tree2: "#2c7a40" },
  marsh:    { ground: "#7aa860", ground2: "#6c9a56", grass: "#4a8a50", grass2: "#3a7444", tree: "#3a7a4a", tree2: "#2a5e38" },
  mountain: { ground: "#a8b088", ground2: "#9aa27a", grass: "#6e9a58", grass2: "#5a8448", tree: "#3e7a4a", tree2: "#2e5e3a" },
  snow:     { ground: "#eef4fa", ground2: "#dfe8f2", grass: "#b8d4e4", grass2: "#98bcd4", tree: "#3e7a6a", tree2: "#2e5e52" },
  volcano:  { ground: "#8a7a72", ground2: "#7c6c64", grass: "#9a6a4a", grass2: "#7a523a", tree: "#5a4a3a", tree2: "#3e3228" },
  desert:   { ground: "#ecd49a", ground2: "#e0c68a", grass: "#c8b060", grass2: "#a89448", tree: "#6a9a50", tree2: "#4e7a3c" },
  cave:     { ground: "#8a7a6a", ground2: "#7c6c5c", grass: "#7a6a5a", grass2: "#6a5a4a", tree: "#4a4038", tree2: "#3a302a" },
  gym:      { ground: "#d8d0c0", ground2: "#ccc4b4", grass: "#4f9e48", grass2: "#3c8a3c", tree: "#3a8a46", tree2: "#2c6e38" },
  league:   { ground: "#4a3a6a", ground2: "#40325e", grass: "#4f9e48", grass2: "#3c8a3c", tree: "#3a8a46", tree2: "#2c6e38" },
};

const hash = (x, y) => { let h = (x * 374761393 + y * 668265263) ^ 0x5bf03635; h = (h ^ (h >> 13)) * 1274126177; return (h ^ (h >> 16)) >>> 0; };

const tileCache = new Map();
function mk(w = TS, h = TS) { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; }

function px(g, col, x, y, w = 1, h = 1) { g.fillStyle = col; g.fillRect(x, y, w, h); }

function drawGround(g, th, v) {
  px(g, th.ground, 0, 0, TS, TS);
  const r = (n) => hash(v * 7 + n, n * 3 + v) % 16;
  for (let i = 0; i < 6; i++) px(g, th.ground2, r(i), r(i + 9), 1, 1);
  if (v % 3 === 0) { px(g, th.ground2, r(20), r(21), 2, 1); }
}

function drawTileInto(g, ch, theme, v, frame, accent) {
  const th = THEMES[theme] || THEMES.route;
  switch (ch) {
    case ".": drawGround(g, th, v); break;
    case "\"": {
      drawGround(g, th, v);
      const cols = ["#f06a7a", "#f8e060", "#ffffff", "#c88af0"];
      const c = cols[v % cols.length];
      for (const [x, y] of [[3, 3], [11, 5], [6, 10], [13, 12]]) { px(g, c, x, y, 2, 2); px(g, "#f8d040", x + (v % 2), y + (v % 2), 1, 1); }
      break;
    }
    case ",": {
      px(g, th.grass, 0, 0, TS, TS);
      for (let i = 0; i < 4; i++) {
        const bx = (i % 2) * 8 + ((v + i) % 2), by = Math.floor(i / 2) * 8 + 1;
        px(g, th.grass2, bx + 1, by + 3, 6, 4);
        px(g, th.grass2, bx + 1, by + 1, 1, 2); px(g, th.grass2, bx + 3, by, 1, 3); px(g, th.grass2, bx + 5, by + 1, 1, 2);
        px(g, shadeHex(th.grass, 0.25), bx + 2, by + 2, 1, 2); px(g, shadeHex(th.grass, 0.25), bx + 4, by + 1, 1, 2);
      }
      break;
    }
    case "#": {
      drawGround(g, th, v);
      px(g, "#6a4a2a", 6, 11, 4, 5);
      px(g, th.tree2, 1, 2, 14, 10); px(g, th.tree2, 2, 1, 12, 12); px(g, th.tree2, 3, 0, 10, 13);
      px(g, th.tree, 2, 2, 12, 8); px(g, th.tree, 3, 1, 10, 9);
      px(g, shadeHex(th.tree, 0.25), 4, 2, 4, 3); px(g, shadeHex(th.tree, 0.25), 9, 4, 2, 2);
      if (theme === "snow") { px(g, "#ffffff", 4, 1, 7, 2); px(g, "#ffffff", 3, 3, 3, 1); }
      if (theme === "desert") { g.clearRect(0, 0, 0, 0); }
      break;
    }
    case "=": {
      px(g, theme === "desert" ? "#d8b878" : theme === "snow" ? "#c8d0dc" : theme === "volcano" ? "#6a5a52" : "#dcc08a", 0, 0, TS, TS);
      const d = theme === "snow" ? "#b0bac8" : theme === "volcano" ? "#5a4a44" : "#c8aa74";
      for (let i = 0; i < 5; i++) px(g, d, hash(v, i) % 15, hash(i, v) % 15, 2, 1);
      break;
    }
    case "~": {
      px(g, "#3f86d6", 0, 0, TS, TS);
      const o = frame % 2 ? 4 : 0;
      for (const [x, y] of [[1 + o, 3], [9 - o, 7], [3 + o, 12]]) { px(g, "#7ab8f0", x, y, 5, 1); px(g, "#2f6eb8", x + 1, y + 1, 4, 1); }
      break;
    }
    case "s": {
      px(g, "#ecd9a0", 0, 0, TS, TS);
      for (let i = 0; i < 6; i++) px(g, "#d8c088", hash(v + 3, i) % 16, hash(i, v + 5) % 16, 1, 1);
      break;
    }
    case "^": {
      const base = theme === "snow" ? "#b8c4d4" : theme === "volcano" ? "#4a3e3a" : theme === "desert" ? "#c09a68" : "#a08a6a";
      px(g, base, 0, 0, TS, TS);
      px(g, shadeHex(base, -0.25), 0, 10, TS, 6);
      px(g, shadeHex(base, 0.2), 0, 0, TS, 2);
      for (const [x, y] of [[3, 4], [10, 6], [6, 12]]) px(g, shadeHex(base, -0.35), x, y, 4, 1);
      break;
    }
    case "o": {
      drawGround(g, th, v);
      px(g, "#7a7a80", 2, 4, 12, 10); px(g, "#9a9aa2", 3, 3, 10, 9); px(g, "#b8b8c0", 4, 4, 4, 3); px(g, "#5a5a62", 2, 13, 12, 2);
      break;
    }
    case "_": {
      px(g, th.ground, 0, 0, TS, TS);
      for (let i = 0; i < 5; i++) px(g, th.ground2, hash(v, i) % 15, hash(i + 2, v) % 15, 2, 1);
      break;
    }
    case "X": {
      px(g, "#3a3230", 0, 0, TS, TS); px(g, "#4e4440", 1, 1, 14, 9); px(g, "#5e5450", 3, 2, 6, 3); px(g, "#2a2422", 0, 12, TS, 4);
      break;
    }
    case "v": {
      drawGround(g, th, v);
      px(g, shadeHex(th.ground, -0.35), 0, 11, TS, 3); px(g, shadeHex(th.ground, 0.15), 0, 10, TS, 1);
      break;
    }
    case "b": {
      px(g, "#3f86d6", 0, 0, TS, TS);
      px(g, "#a8784a", 0, 1, TS, 14);
      for (let y = 1; y < 15; y += 4) px(g, "#8a5e38", 0, y + 3, TS, 1);
      px(g, "#6a4a2a", 0, 0, TS, 1); px(g, "#6a4a2a", 0, 15, TS, 1);
      break;
    }
    case "f": {
      drawGround(g, th, v);
      px(g, "#a8784a", 0, 6, TS, 2); px(g, "#a8784a", 0, 10, TS, 2); px(g, "#8a5e38", 2, 4, 2, 10); px(g, "#8a5e38", 12, 4, 2, 10);
      break;
    }
    case "w": { px(g, "#d8b080", 0, 0, TS, TS); for (let y = 0; y < 16; y += 4) px(g, "#c09a6a", 0, y, TS, 1); px(g, "#c09a6a", (v * 5) % 16, 0, 1, 4); break; }
    case "W": { px(g, "#e8dcc8", 0, 0, TS, TS); px(g, "#c8b898", 0, 12, TS, 4); px(g, "#f4ecdc", 0, 0, TS, 2); break; }
    case "k": { px(g, "#d8b080", 0, 0, TS, TS); px(g, "#a86a4a", 0, 2, TS, 12); px(g, "#c88a6a", 0, 2, TS, 3); break; }
    case "c": { px(g, accent || "#c84a5a", 0, 0, TS, TS); px(g, shadeHex(accent || "#c84a5a", 0.25), 1, 1, 14, 1); px(g, shadeHex(accent || "#c84a5a", 0.25), 1, 14, 14, 1); break; }
    case "G": {
      const a = accent || "#c8c0b0";
      px(g, shadeHex(a, 0.55), 0, 0, TS, TS);
      px(g, shadeHex(a, 0.4), 0, 0, 8, 8); px(g, shadeHex(a, 0.4), 8, 8, 8, 8);
      break;
    }
    case "l": {
      px(g, "#e8502a", 0, 0, TS, TS);
      const o = frame % 2 ? 3 : 0;
      px(g, "#f8a03a", 2 + o, 3, 5, 2); px(g, "#f8a03a", 9 - o, 9, 5, 2); px(g, "#ffd060", 4 + o, 4, 2, 1);
      break;
    }
    case "P": drawGround(g, th, v); break;
    case " ": px(g, "#000", 0, 0, TS, TS); break;
    default: drawGround(g, th, v);
  }
}

export function shadeHex(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, gg = (n >> 8) & 255, b = n & 255;
  if (amt >= 0) { r += (255 - r) * amt; gg += (255 - gg) * amt; b += (255 - b) * amt; }
  else { r *= 1 + amt; gg *= 1 + amt; b *= 1 + amt; }
  return "#" + [r, gg, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
}

export function tileCanvas(ch, theme, x, y, frame, accent) {
  if (ch === "*") ch = ",";
  const animated = ch === "~" || ch === "l";
  const v = hash(x, y) % 4;
  const key = `${ch}|${theme}|${v}|${animated ? frame % 2 : 0}|${accent || ""}`;
  let c = tileCache.get(key);
  if (!c) { c = mk(); drawTileInto(c.getContext("2d"), ch, theme, v, frame, accent); tileCache.set(key, c); }
  return c;
}

// ---------- buildings ----------
const BUILDING_STYLE = {
  center: { roof: "#e0505a", wall: "#f4ece0", sign: "#e0505a" },
  house:  { roof: "#4a7ad0", wall: "#f4ece0" },
  house2: { roof: "#4aa86a", wall: "#f0e4d0" },
  house3: { roof: "#c0784a", wall: "#f4ece0" },
  lab:    { roof: "#8a94a8", wall: "#f4f4f8" },
  gym:    { roof: "#f2a03a", wall: "#e8e0d4" },
  league: { roof: "#6a4ef0", wall: "#efe6ff" },
  shop:   { roof: "#3d8ef0", wall: "#f4ece0" },
};
const bCache = new Map();
export function buildingCanvas(b) {
  const key = `${b.kind}|${b.w}|${b.h}|${b.color || ""}`;
  if (bCache.has(key)) return bCache.get(key);
  const W = b.w * TS, H = b.h * TS;
  const c = mk(W, H), g = c.getContext("2d");
  const st = { ...(BUILDING_STYLE[b.kind] || BUILDING_STYLE.house) };
  if (b.color) st.roof = b.color;
  const roofH = Math.round(H * 0.5);
  // walls
  px(g, st.wall, 1, roofH - 2, W - 2, H - roofH + 2);
  px(g, shadeHex(st.wall, -0.15), 1, H - 3, W - 2, 3);
  // roof
  px(g, shadeHex(st.roof, -0.3), 0, roofH - 3, W, 3);
  px(g, st.roof, 0, 2, W, roofH - 4);
  px(g, shadeHex(st.roof, 0.2), 2, 0, W - 4, 3);
  for (let x = 2; x < W - 2; x += 4) px(g, shadeHex(st.roof, -0.12), x, 4, 1, roofH - 8);
  // windows
  const doorX = (b.door ?? Math.floor(b.w / 2)) * TS;
  for (let x = 6; x < W - 10; x += 22) {
    if (Math.abs(x + 4 - (doorX + 8)) < 14) continue;
    px(g, "#5a7ab0", x, roofH + 4, 9, 7); px(g, "#a8d0f8", x + 1, roofH + 5, 7, 5); px(g, "#ffffff", x + 2, roofH + 6, 2, 2);
  }
  // door
  px(g, "#5a3a2a", doorX + 3, H - 13, 10, 13); px(g, "#7a5a3a", doorX + 4, H - 12, 8, 12); px(g, "#f2c14e", doorX + 10, H - 6, 1, 2);
  // emblems
  if (b.kind === "center") {
    px(g, "#ffffff", W / 2 - 6, 4, 12, 10); px(g, st.sign, W / 2 - 1, 5, 2, 8); px(g, st.sign, W / 2 - 4, 8, 8, 2);
  } else if (b.kind === "gym" || b.kind === "league") {
    px(g, "#ffffff", W / 2 - 7, 3, 14, 11);
    px(g, b.kind === "league" ? "#f2c14e" : st.roof, W / 2 - 4, 5, 8, 7);
    px(g, "#ffffff", W / 2 - 1, 7, 2, 3);
  } else if (b.kind === "lab") {
    px(g, "#ffffff", W / 2 - 6, 4, 12, 9); px(g, "#3d8ef0", W / 2 - 3, 6, 6, 5);
  } else if (b.kind === "shop") {
    px(g, "#ffffff", W / 2 - 6, 4, 12, 9); px(g, "#3d8ef0", W / 2 - 4, 6, 8, 2); px(g, "#3d8ef0", W / 2 - 4, 9, 8, 2);
  }
  bCache.set(key, c);
  return c;
}

// ---------- characters ----------
// look: { skin, hair, shirt, pants, hat, hatColor, dress }
const cCache = new Map();
export function charCanvas(look, dir, frame) {
  const key = JSON.stringify(look) + dir + frame;
  if (cCache.has(key)) return cCache.get(key);
  const c = mk(16, 20), g = c.getContext("2d");
  const skin = look.skin || "#f4c8a0", hair = look.hair || "#5a3a2a", shirt = look.shirt || "#4a7ad0", pants = look.pants || "#3a3a5a";
  const step = frame % 2;
  // shadow
  g.fillStyle = "rgba(0,0,0,0.25)"; g.fillRect(3, 18, 10, 2);
  // legs
  if (dir === "left" || dir === "right") {
    px(g, pants, 6, 14, 4, 4);
    if (step) { px(g, pants, 4, 15, 3, 3); px(g, pants, 9, 15, 3, 3); }
    px(g, "#3a2a22", step ? 4 : 6, 18, 3, 1); px(g, "#3a2a22", step ? 9 : 7, 18, 3, 1);
  } else {
    px(g, pants, 5, 14, 3, step ? 3 : 4); px(g, pants, 8, 14, 3, step ? 4 : 3);
    px(g, "#3a2a22", 5, step ? 17 : 18, 3, 1); px(g, "#3a2a22", 8, step ? 18 : 17, 3, 1);
  }
  // body
  if (look.dress) { px(g, shirt, 4, 9, 8, 7); px(g, shadeHex(shirt, -0.2), 3, 14, 10, 2); }
  else px(g, shirt, 4, 9, 8, 6);
  px(g, shadeHex(shirt, -0.25), 4, 9, 8, 1);
  // arms
  if (dir === "left") px(g, skin, 5, 11, 2, 3); else if (dir === "right") px(g, skin, 9, 11, 2, 3);
  else { px(g, skin, 3, 10 + step, 1, 3); px(g, skin, 12, 11 - step, 1, 3); }
  // head
  px(g, skin, 4, 2, 8, 7);
  px(g, hair, 4, 1, 8, 3);
  if (dir === "up") px(g, hair, 4, 1, 8, 7);
  else if (dir === "left") { px(g, hair, 8, 1, 4, 6); px(g, "#2b2233", 5, 5, 1, 2); }
  else if (dir === "right") { px(g, hair, 4, 1, 4, 6); px(g, "#2b2233", 10, 5, 1, 2); }
  else { px(g, "#2b2233", 6, 5, 1, 2); px(g, "#2b2233", 9, 5, 1, 2); px(g, hair, 4, 1, 1, 5); px(g, hair, 11, 1, 1, 5); }
  if (look.longhair && dir !== "up") { px(g, hair, dir === "right" ? 4 : 11, 4, 1, 5); if (dir === "down") px(g, hair, 4, 4, 1, 5); }
  if (look.longhair && dir === "up") px(g, hair, 4, 8, 8, 2);
  if (look.hat) {
    const hc = look.hatColor || "#e0505a";
    px(g, hc, 3, 0, 10, 3);
    if (dir === "down") px(g, shadeHex(hc, -0.3), 3, 3, 10, 1);
    else if (dir === "left") px(g, shadeHex(hc, -0.2), 1, 2, 4, 1);
    else if (dir === "right") px(g, shadeHex(hc, -0.2), 11, 2, 4, 1);
    px(g, "#ffffff", 7, 0, 2, 2);
  }
  if (look.beard && dir !== "up") px(g, look.hair || "#ddd", 5, 7, 6, 2);
  cCache.set(key, c);
  return c;
}

export const LOOKS = {
  player:   { hair: "#3a2a22", shirt: "#e0505a", pants: "#3a4a7a", hat: true, hatColor: "#e0505a" },
  rival:    { hair: "#2a3a6a", shirt: "#3a3a4a", pants: "#2a2a3a", skin: "#e8b890" },
  prof:     { hair: "#c8c8c8", shirt: "#f4f4f4", pants: "#6a6a7a", beard: true },
  mom:      { hair: "#8a4a2a", shirt: "#f0a0b0", pants: "#6a5a8a", longhair: true, dress: true },
  nurse:    { hair: "#f0a0c0", shirt: "#ffffff", pants: "#f0a0c0", longhair: true, dress: true },
  clerk:    { hair: "#4a3a2a", shirt: "#3d8ef0", pants: "#2a3a5a" },
  youngster:{ hair: "#5a3a2a", shirt: "#f2c14e", pants: "#3a6ad0", hat: true, hatColor: "#3a6ad0" },
  lass:     { hair: "#c86a3a", shirt: "#f070b0", pants: "#f070b0", longhair: true, dress: true },
  bugcatcher:{ hair: "#3a2a22", shirt: "#8ac84a", pants: "#c8a860", hat: true, hatColor: "#f2e080" },
  hiker:    { hair: "#5a3a2a", shirt: "#a86a3a", pants: "#6a5a3a", beard: true, hat: true, hatColor: "#6a5a3a" },
  fisher:   { hair: "#3a3a3a", shirt: "#4aa8a0", pants: "#3a4a5a", hat: true, hatColor: "#e8d890" },
  swimmer:  { hair: "#f2c14e", shirt: "#3d8ef0", pants: "#3d8ef0", skin: "#e8b080" },
  ace:      { hair: "#2a2a3a", shirt: "#ffffff", pants: "#c84a3a" },
  acef:     { hair: "#6a3a8a", shirt: "#ffffff", pants: "#3a6ad0", longhair: true },
  scientist:{ hair: "#4a4a5a", shirt: "#f4f4f8", pants: "#4a4a5a" },
  elder:    { hair: "#e8e8e8", shirt: "#8a6ab0", pants: "#5a4a6a", beard: true },
  kid:      { hair: "#f2c14e", shirt: "#56b84a", pants: "#3a4a7a" },
  guard:    { hair: "#2a2a2a", shirt: "#3a5a8a", pants: "#2a3a5a", hat: true, hatColor: "#2a3a5a" },
  sailor:   { hair: "#3a2a22", shirt: "#ffffff", pants: "#2a3a7a", hat: true, hatColor: "#ffffff" },
  mystic:   { hair: "#9b5cff", shirt: "#5a3a8a", pants: "#3a2a5a", longhair: true, dress: true },
  ranger:   { hair: "#5a3a2a", shirt: "#4a8a4a", pants: "#5a4a3a", hat: true, hatColor: "#4a6a3a" },
  punk:     { hair: "#f0559a", shirt: "#2a2a2a", pants: "#4a4a5a" },
  // gym leaders
  bruna:    { hair: "#8a5a3a", shirt: "#c8a070", pants: "#5a4a3a", longhair: true },
  wren:     { hair: "#6ab0f0", shirt: "#e8f4ff", pants: "#4a6a9a" },
  volta:    { hair: "#f5c518", shirt: "#2a2a3a", pants: "#f5c518", longhair: true },
  ivy:      { hair: "#3a8a3a", shirt: "#f8a0c8", pants: "#3a6a3a", longhair: true, dress: true },
  marina:   { hair: "#1a4a8a", shirt: "#3d8ef0", pants: "#e8f4ff", longhair: true },
  lumen:    { hair: "#f0e0ff", shirt: "#9b5cff", pants: "#4a3a6a" },
  ignatius: { hair: "#e0402a", shirt: "#3a2a2a", pants: "#6a2a1a", beard: true },
  sable:    { hair: "#c8a060", shirt: "#a87a4a", pants: "#5a4a3a", hat: true, hatColor: "#c8a060" },
  elite:    { hair: "#2a2a3a", shirt: "#6a4ef0", pants: "#2a2a3a" },
  elitef:   { hair: "#f0f0f0", shirt: "#f0559a", pants: "#2a2a3a", longhair: true, dress: true },
  champion: { hair: "#f2c14e", shirt: "#2a2a3a", pants: "#2a2a3a", hat: false },
};

// A tiny 16x16 animon icon for the overworld (static encounters)
export function orbCanvas() {
  const key = "orb";
  if (cCache.has(key)) return cCache.get(key);
  const c = mk(16, 16), g = c.getContext("2d");
  px(g, "#2b2233", 4, 3, 8, 10); px(g, "#2b2233", 3, 4, 10, 8);
  px(g, "#e0505a", 4, 4, 8, 4); px(g, "#ffffff", 4, 8, 8, 4); px(g, "#2b2233", 4, 8, 8, 1);
  px(g, "#ffffff", 7, 7, 2, 2); px(g, "#ffb0b8", 5, 5, 2, 1);
  cCache.set(key, c);
  return c;
}

export function signCanvas() {
  const key = "sign";
  if (cCache.has(key)) return cCache.get(key);
  const c = mk(16, 16), g = c.getContext("2d");
  px(g, "#6a4a2a", 7, 9, 2, 7); px(g, "#a8784a", 2, 3, 12, 7); px(g, "#8a5e38", 2, 9, 12, 1); px(g, "#d8b080", 4, 5, 8, 1); px(g, "#d8b080", 4, 7, 6, 1);
  cCache.set(key, c);
  return c;
}
