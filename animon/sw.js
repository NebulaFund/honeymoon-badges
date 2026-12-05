// Offline support: precache the game, then serve from cache and refresh in the background.
// Only touch our own caches: other apps may share this origin (e.g. a GitHub Pages user site).
const VERSION = "animon-v4";
const CORE = [
  "./", "index.html", "manifest.webmanifest", "css/game.css",
  "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png",
  "js/main.js",
  "js/data/types.js", "js/data/moves.js", "js/data/abilities.js", "js/data/items.js", "js/data/species.js", "js/data/maps.js", "js/data/where.js",
  "js/engine/audio.js", "js/engine/input.js", "js/engine/screen.js", "js/engine/sprites.js", "js/engine/tiles.js", "js/engine/world.js",
  "js/game/battle.js", "js/game/battleScene.js", "js/game/menus.js", "js/game/monster.js", "js/game/state.js", "js/game/story.js", "js/game/ui.js",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(CORE.map((u) => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith("animon-") && k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const cached = await cache.match(req, { ignoreSearch: true });
    const network = fetch(req).then((res) => {
      if (res && res.ok) cache.put(req, res.clone());
      return res;
    }).catch(() => null);
    if (cached) { e.waitUntil(network); return cached; }
    const res = await network;
    if (res) return res;
    if (req.mode === "navigate") return (await cache.match("index.html")) || Response.error();
    return new Response("", { status: 404 });
  })());
});
