/**
 * Draws the Riptide currents used behind the page. The colors are read from src/styles/tokens.css.
 * Run it by hand after changing those colors or a shape below; the build uses the committed files.
 *   node scripts/riptide.mjs            all of them
 *   node scripts/riptide.mjs hero-wide  just one
 */
import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const out = path.join(root, "src", "assets", "riptide");
const tokens = await readFile(path.join(root, "src", "styles", "tokens.css"), "utf8");
const color = (name) => {
  const hex = tokens.match(new RegExp(`--riptide-${name}:\\s*#([0-9a-fA-F]{6})`))[1];
  return [0, 2, 4].map((k) => parseInt(hex.slice(k, k + 2), 16));
};
const [mist, surf, ocean, cobalt, abyss, foam] = ["mist", "surf", "ocean", "cobalt", "abyss", "foam"].map(color);
const mix = (a, b, f) => a.map((v, k) => v + (b[k] - v) * f);

/* Smooth noise, about -1 to 1 */
const hash = (x, y) => {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
};
const ease = (t) => t * t * t * (t * (t * 6 - 15) + 10);
const noise = (x, y) => {
  const i = Math.floor(x), j = Math.floor(y), u = ease(x - i), v = ease(y - j);
  const a = hash(i, j), b = hash(i + 1, j), c = hash(i, j + 1), d = hash(i + 1, j + 1);
  return 2 * (a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v) - 1;
};
const bell = (d, w) => Math.exp(-(d * d) / (w * w));
const step = (a, b, x) => ease(Math.max(0, Math.min(1, (x - a) / (b - a))));

const DEEP = [[0, abyss], [0.13, mix(abyss, cobalt, 0.16)], [0.34, cobalt], [0.5, ocean], [0.7, surf], [0.95, mist], [1, mist]];
const SHALLOW = [[0, foam], [0.5, mix(foam, mist, 0.7)], [0.8, mist], [1, mix(mist, surf, 0.16)]];

/* Each piece: size, ramp, the current's angle, and how bright it is at a point.
   x and y run 0 to 1; d is the distance across the main current, bent by the noise. */
const ART = {
  "hero-wide": {
    w: 1800, h: 1100, ramp: DEEP, angle: 47, quality: 86,
    light: (x, y, bend) => {
      const d = y - (0.91 - 1.42 * x + 0.3 * x * x) + bend * 0.13;
      return 0.7 * bell(d < 0 ? d * 1.05 : d * 1.7, 0.25) + 0.22 * bell(d, d < 0 ? 0.42 : 0.3) + 0.42 * bell(d + 0.52, 0.2) + 0.13 * bell(d - 0.62, 0.16);
    },
  },
  "hero-tall": {
    w: 860, h: 2000, ramp: DEEP, angle: 58, quality: 86,
    light: (x, y, bend) => {
      const d = y - (0.45 - 0.42 * x) + bend * 0.055;
      return 0.7 * bell(d < 0 ? d : d * 1.6, 0.17) + 0.22 * bell(d, d < 0 ? 0.26 : 0.18) + 0.3 * bell(d + 0.32, 0.1) + 0.13 * bell(d - 0.42, 0.09);
    },
  },
  // The 404: its words are at the top left, so the light stays low
  lost: {
    w: 1500, h: 1300, ramp: DEEP, angle: 34, quality: 86,
    light: (x, y, bend) => {
      const d = y - (1.1 - 0.36 * x) + bend * 0.1;
      return 0.7 * bell(d < 0 ? d * 1.3 : d, 0.2) + 0.22 * bell(d, 0.26) + 0.12 * bell(d + 0.62, 0.12);
    },
  },
  shallows: {
    w: 1200, h: 2000, ramp: SHALLOW, angle: 52, quality: 96,
    light: (x, y, bend) => 0.42 + 0.5 * Math.sin((y * 1.7 + x * 0.95) * 6.283 + bend * 1.8),
  },
  undertow: {
    w: 1800, h: 520, ramp: DEEP, angle: 20, quality: 86,
    light: (x, y, bend) => 1.02 - 1.22 * step(0.02, 0.74, y + (x - 0.5) * 0.34 + bend * 0.17),
  },
};

async function draw(name) {
  const { w, h, ramp, angle, light, quality } = ART[name];
  const px = Buffer.alloc(w * h * 3), unit = 1000, turn = (angle * Math.PI) / 180, c = Math.cos(turn), s = Math.sin(turn);
  for (let j = 0, k = 0; j < h; j++) {
    for (let i = 0; i < w; i++) {
      const u = (i * c - j * s) / unit, v = (i * s + j * c) / unit; // along the current, and across it
      const swell = noise(u * 1.5 + 7, v * 1.9 + 3), curl = noise(u * 3.4 + 21, v * 4.2 + swell * 1.3);
      const bend = swell * 0.75 + curl * 0.35;
      const silk = v + swell * 0.13 + curl * 0.055;
      const streaks = noise(u * 1.1, silk * 13) * 0.5 + noise(u * 1.7 + 5, silk * 34) * 0.32 + noise(u * 2.6 + 9, silk * 85) * 0.2;
      const base = light(i / w, j / h, bend);
      const t = Math.max(0, Math.min(1, base + streaks * (0.05 + 0.36 * Math.max(0, Math.min(1, base * 1.3)))));
      let n = 0;
      while (n < ramp.length - 2 && t > ramp[n + 1][0]) n++;
      const f = (t - ramp[n][0]) / (ramp[n + 1][0] - ramp[n][0]), grain = (hash(i, j + 9999) - 0.5) * 3;
      for (let q = 0; q < 3; q++) px[k++] = Math.max(0, Math.min(255, ramp[n][1][q] + (ramp[n + 1][1][q] - ramp[n][1][q]) * f + grain));
    }
  }
  const file = path.join(out, `${name}.webp`);
  const { size } = await sharp(px, { raw: { width: w, height: h, channels: 3 } }).webp({ quality, effort: 6 }).toFile(file);
  console.log(`${path.relative(root, file)} ${Math.round(size / 1024)} KB`);
}

await mkdir(out, { recursive: true });
for (const name of process.argv.length > 2 ? process.argv.slice(2) : Object.keys(ART)) await draw(name);
