// Tiny chiptune synth: sound effects and looping background tunes, all generated in code.
import { game } from "../game/state.js";

let ctx = null, master = null, musicGain = null, sfxGain = null;
function ac() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0.5; master.connect(ctx.destination);
    musicGain = ctx.createGain(); musicGain.gain.value = 0.18; musicGain.connect(master);
    sfxGain = ctx.createGain(); sfxGain.gain.value = 0.35; sfxGain.connect(master);
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}
export function unlockAudio() { ac(); }

const NOTE = (n) => 440 * Math.pow(2, (n - 69) / 12);
function tone(freq, t0, dur, type = "square", vol = 0.3, dest = sfxGain, slideTo = null) {
  const c = ctx, o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t0);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(vol, t0 + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0008, t0 + dur);
  o.connect(g); g.connect(dest);
  o.start(t0); o.stop(t0 + dur + 0.02);
}
function noise(t0, dur, vol = 0.3) {
  const c = ctx, len = Math.floor(c.sampleRate * dur);
  const buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const s = c.createBufferSource(), g = c.createGain();
  s.buffer = buf; g.gain.value = vol; s.connect(g); g.connect(sfxGain); s.start(t0);
}

const SFX = {
  select: (t) => tone(NOTE(84), t, 0.06, "square", 0.2),
  move: (t) => tone(NOTE(79), t, 0.03, "square", 0.12),
  back: (t) => tone(NOTE(72), t, 0.06, "square", 0.18),
  bump: (t) => tone(110, t, 0.08, "square", 0.25),
  door: (t) => { tone(NOTE(60), t, 0.08, "triangle", 0.3); tone(NOTE(67), t + 0.06, 0.1, "triangle", 0.3); },
  hit: (t) => { noise(t, 0.12, 0.4); tone(180, t, 0.12, "square", 0.25, sfxGain, 60); },
  superhit: (t) => { noise(t, 0.2, 0.5); tone(260, t, 0.2, "sawtooth", 0.3, sfxGain, 50); },
  weakhit: (t) => { noise(t, 0.08, 0.25); },
  faint: (t) => tone(500, t, 0.6, "square", 0.25, sfxGain, 60),
  levelup: (t) => [72, 76, 79, 84].forEach((n, i) => tone(NOTE(n), t + i * 0.08, 0.12, "square", 0.22)),
  heal: (t) => [72, 76, 79, 84, 88].forEach((n, i) => tone(NOTE(n), t + i * 0.1, 0.2, "triangle", 0.3)),
  catch: (t) => [79, 76, 79, 84].forEach((n, i) => tone(NOTE(n), t + i * 0.12, 0.16, "square", 0.22)),
  shake: (t) => tone(NOTE(55), t, 0.08, "triangle", 0.35),
  throw: (t) => tone(300, t, 0.25, "triangle", 0.25, sfxGain, 900),
  encounter: (t) => [64, 67, 70, 73, 76].forEach((n, i) => tone(NOTE(n), t + i * 0.05, 0.08, "square", 0.2)),
  item: (t) => [76, 81, 88].forEach((n, i) => tone(NOTE(n), t + i * 0.09, 0.14, "square", 0.2)),
  badge: (t) => [72, 76, 79, 84, 79, 84, 88].forEach((n, i) => tone(NOTE(n), t + i * 0.11, 0.18, "square", 0.22)),
  stat: (t) => [70, 74, 78].forEach((n, i) => tone(NOTE(n), t + i * 0.05, 0.08, "triangle", 0.2)),
  statdown: (t) => [78, 74, 70].forEach((n, i) => tone(NOTE(n), t + i * 0.05, 0.08, "triangle", 0.2)),
  status: (t) => tone(NOTE(60), t, 0.25, "sawtooth", 0.15, sfxGain, NOTE(48)),
  ledge: (t) => tone(NOTE(67), t, 0.1, "triangle", 0.25, sfxGain, NOTE(55)),
  run: (t) => [76, 72, 67].forEach((n, i) => tone(NOTE(n), t + i * 0.06, 0.08, "square", 0.15)),
};

export function sfx(name) {
  if (game.state && game.state.options && !game.state.options.sfx) return;
  if (!ac()) return;
  try { SFX[name]?.(ctx.currentTime + 0.01); } catch {}
}

// ---------- music ----------
// Each tune: bpm, melody (midi or 0 rest, in eighth notes), bass (quarter notes)
const TUNES = {
  title:   { bpm: 100, mel: [72, 0, 76, 79, 81, 79, 76, 0, 74, 0, 77, 81, 79, 0, 0, 0, 72, 0, 76, 79, 84, 83, 81, 79, 77, 76, 74, 72, 74, 0, 0, 0], bass: [48, 55, 53, 55, 48, 55, 50, 55] },
  town:    { bpm: 112, mel: [76, 74, 72, 74, 76, 76, 76, 0, 74, 74, 74, 0, 76, 79, 79, 0, 76, 74, 72, 74, 76, 76, 76, 76, 74, 74, 76, 74, 72, 0, 0, 0], bass: [48, 52, 55, 52, 50, 53, 55, 48] },
  route:   { bpm: 132, mel: [67, 72, 76, 72, 74, 77, 81, 77, 76, 79, 84, 79, 81, 79, 77, 74, 72, 76, 79, 76, 77, 81, 84, 81, 79, 77, 76, 74, 72, 0, 72, 0], bass: [48, 48, 53, 53, 55, 55, 48, 55] },
  forest:  { bpm: 104, mel: [69, 0, 72, 76, 74, 72, 69, 0, 67, 0, 71, 74, 72, 71, 69, 0, 69, 72, 76, 79, 77, 76, 74, 72, 71, 69, 71, 72, 69, 0, 0, 0], bass: [45, 45, 43, 43, 41, 41, 40, 40] },
  cave:    { bpm: 92, mel: [57, 0, 60, 0, 63, 0, 62, 60, 57, 0, 0, 0, 55, 0, 58, 60, 57, 0, 60, 0, 63, 0, 65, 63, 62, 0, 60, 0, 57, 0, 0, 0], bass: [33, 33, 36, 36, 31, 31, 33, 33] },
  battle:  { bpm: 168, mel: [76, 76, 0, 76, 0, 72, 76, 0, 79, 0, 0, 0, 67, 0, 0, 0, 72, 0, 67, 0, 64, 0, 69, 71, 70, 69, 67, 76, 79, 81, 77, 79], bass: [40, 40, 47, 47, 45, 45, 43, 43] },
  trainer: { bpm: 176, mel: [71, 74, 78, 74, 71, 74, 78, 83, 81, 78, 74, 78, 81, 0, 79, 78, 76, 79, 83, 79, 76, 79, 83, 86, 84, 83, 81, 79, 78, 76, 74, 0], bass: [47, 47, 50, 50, 52, 52, 54, 54] },
  gym:     { bpm: 150, mel: [69, 72, 76, 81, 79, 76, 72, 76, 74, 77, 81, 86, 84, 81, 77, 81, 76, 79, 83, 88, 86, 83, 79, 83, 81, 0, 81, 0, 81, 83, 84, 0], bass: [45, 45, 50, 50, 52, 52, 45, 52] },
  victory: { bpm: 140, mel: [72, 76, 79, 84, 0, 79, 84, 0, 86, 0, 84, 0, 88, 0, 0, 0, 84, 83, 81, 79, 77, 76, 74, 72, 74, 76, 77, 79, 72, 0, 0, 0], bass: [48, 53, 55, 48, 53, 55, 43, 48] },
};

let current = null, loopTimer = null, nextTime = 0, step = 0;
export function music(name) {
  if (current === name) return;
  stopMusic();
  current = name;
  if (!name || (game.state && game.state.options && !game.state.options.music)) return;
  if (!ac()) return;
  const tune = TUNES[name];
  if (!tune) return;
  const eighth = 60 / tune.bpm / 2;
  nextTime = ctx.currentTime + 0.05; step = 0;
  const schedule = () => {
    while (nextTime < ctx.currentTime + 0.4) {
      const n = tune.mel[step % tune.mel.length];
      if (n) tone(NOTE(n), nextTime, eighth * 0.9, "square", 0.22, musicGain);
      if (step % 2 === 0) {
        const b = tune.bass[(step / 2) % tune.bass.length];
        tone(NOTE(b), nextTime, eighth * 1.8, "triangle", 0.4, musicGain);
      }
      nextTime += eighth; step++;
    }
  };
  schedule();
  loopTimer = setInterval(schedule, 100);
}
export function stopMusic() { clearInterval(loopTimer); loopTimer = null; current = null; }
export function currentMusic() { return current; }
export function refreshMusic() { const c = current; current = null; music(c); }
