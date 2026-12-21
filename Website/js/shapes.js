import * as T from '../vendor/three.min.js';
import { solid } from './solid.js';

/* One glass shape and one set of colours per project, by article id.
   film: the three colours of the light. ground: the page background (also in css/site.css). */

const TAU = Math.PI * 2;
const at = (x = 0, y = 0, z = 0, turn = 0) => new T.Matrix4().makeRotationZ(turn).setPosition(x, y, z);
const circle = (cx, cy, r, n = 24) => Array.from({ length: n }, (_, i) => [cx + Math.cos((i / n) * TAU) * r, cy + Math.sin((i / n) * TAU) * r]);
const oval = (a, b, n = 48) => Array.from({ length: n }, (_, i) => [Math.cos((i / n) * TAU) * a, Math.sin((i / n) * TAU) * b]);
function arc(cx, cy, r, from, to, n) {
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = from + ((to - from) * i) / n;
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
  });
}
function card(w, h, r) {
  const x = w / 2 - r;
  const y = h / 2 - r;
  const q = Math.PI / 2;
  return [...arc(x, y, r, 0, q, 6), ...arc(-x, y, r, q, 2 * q, 6), ...arc(-x, -y, r, 2 * q, 3 * q, 6), ...arc(x, -y, r, 3 * q, 4 * q, 6)];
}

/* BoardGames Analyzer: a pawn */
function pawn() {
  const profile = [
    [0, -1.6], [0.92, -1.6], [1.0, -1.56], [1.04, -1.46], [1.04, -1.34], [1.0, -1.24], [0.88, -1.18], [0.76, -1.1], [0.66, -0.96],
    [0.54, -0.66], [0.45, -0.3], [0.4, 0.06], [0.38, 0.3], [0.52, 0.36], [0.64, 0.4], [0.69, 0.47], [0.64, 0.54], [0.5, 0.58], [0.36, 0.62],
    ...arc(0, 1.14, 0.63, -0.96, Math.PI / 2, 22),
  ].map(([x, y]) => new T.Vector2(Math.max(0, x), y));
  return [{ geometry: new T.LatheGeometry(profile, 72), matrix: at() }];
}

/* Talent_AI: a stack of résumés, the best one in front */
function sheets(seg) {
  const w = 1.9;
  const h = 2.5;
  const fold = 0.55;
  const page = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2 - fold], [w / 2 - fold, h / 2], [-w / 2, h / 2]];
  const line = (y, long) => card(long, 0.13, 0.06).map(([x, v]) => [x - (1.3 - long) / 2, v + y]);
  const top = solid([page, line(0.35, 0.9), line(-0.05, 1.3), line(-0.45, 1.3), line(-0.85, 0.75)], 0.12, seg, { bevel: 0.04, lip: 0.05 }).geometry;
  const back = solid([page], 0.12, seg, { bevel: 0.04, lip: 0.05 }).geometry;
  return [
    { geometry: back, matrix: at(0.62, 0.42, -0.95) },
    { geometry: back, matrix: at(0.16, 0.12, -0.35) },
    { geometry: top, matrix: at(-0.4, -0.28, 0.4) },
  ];
}

/* JourneySet: seven bars, one for each day of the week */
function week(seg) {
  const days = [1.3, 2.0, 1.6, 2.7, 2.1, 3.1, 2.4];
  return days.map((h, i) => ({
    geometry: solid([card(0.38, h, 0.19)], 0.3, seg, { bevel: 0.06, lip: 0.07 }).geometry,
    matrix: at((i - 3) * 0.5, h / 2 - 1.55),
  }));
}

/* PX Mart Finder: a shelf of boxes with the one you want pulled out */
function shelf(seg) {
  const item = solid([card(0.86, 0.86, 0.14)], 0.5, seg, { bevel: 0.06, lip: 0.09 }).geometry;
  return Array.from({ length: 9 }, (_, i) => ({
    geometry: item,
    matrix: at(((i % 3) - 1) * 1.02, (1 - Math.floor(i / 3)) * 1.02, i === 5 ? 1.15 : 0),
  }));
}

/* Three Frogs */
function frogs(seg) {
  // The outer edge of a wide head and two round eyes, measured from the middle outwards
  const eyes = [[-0.44, 0.46], [0.44, 0.46]];
  const outline = Array.from({ length: 96 }, (_, i) => {
    const a = (i / 96) * TAU;
    const dx = Math.cos(a);
    const dy = Math.sin(a);
    let r = 1 / Math.hypot(dx / 0.86, dy / 0.56);
    for (const [x, y] of eyes) {
      const along = dx * x + dy * y;
      const inside = 0.3 * 0.3 - (x * x + y * y - along * along);
      if (inside > 0 && along > 0) r = Math.max(r, along + Math.sqrt(inside));
    }
    return [dx * r, dy * r];
  });
  const smile = [...arc(0, 0.12, 0.46, Math.PI * 1.2, Math.PI * 1.8, 12), ...arc(0, 0.12, 0.38, Math.PI * 1.8, Math.PI * 1.2, 12)];
  const head = solid([outline, circle(-0.44, 0.48, 0.12, 16), circle(0.44, 0.48, 0.12, 16), smile], 0.42, seg, { bevel: 0.05, lip: 0.1 }).geometry;
  return [
    { geometry: head, matrix: at(0, 0.76, 0) },
    { geometry: head, matrix: at(-0.95, -0.72, 0.2, 0.08) },
    { geometry: head, matrix: at(0.95, -0.72, 0.2, -0.08) },
  ];
}

/* Taiwan Fare Finder: a ticket with a torn-off stub */
function ticket(seg) {
  const w = 1.7;
  const h = 0.95;
  const notch = 0.85;
  const r = 0.2;
  const q = Math.PI / 2;
  const outline = [
    ...arc(w - r, h - r, r, 0, q, 6),
    ...arc(notch, h, 0.24, 0, -Math.PI, 12),
    ...arc(-w + r, h - r, r, q, 2 * q, 6),
    ...arc(-w + r, -h + r, r, 2 * q, 3 * q, 6),
    ...arc(notch, -h, 0.24, Math.PI, 0, 12),
    ...arc(w - r, -h + r, r, 3 * q, 4 * q, 6),
  ];
  const dots = [-0.4, -0.13, 0.13, 0.4].map((y) => circle(notch, y, 0.065, 14));
  const lines = [[0.3, 1.5], [-0.05, 1.5], [-0.4, 0.85]].map(([y, long]) => card(long, 0.14, 0.065).map(([x, v]) => [x - 0.5 - (1.5 - long) / 2, v + y]));
  return [{ geometry: solid([outline, ...dots, ...lines], 0.22, seg, { bevel: 0.045, lip: 0.08 }).geometry, matrix: at(0, 0, 0, 0.22) }];
}

/* Prambanan Batik: kawung, the four-petal batik pattern */
function kawung(seg) {
  const petal = solid([oval(0.98, 0.6), oval(0.5, 0.13, 28)], 0.4, seg, { bevel: 0.06, lip: 0.12 }).geometry;
  const petals = [0, 1, 2, 3].map((i) => {
    const a = Math.PI / 4 + (i * Math.PI) / 2;
    return { geometry: petal, matrix: at(Math.cos(a) * 1.16, Math.sin(a) * 1.16, 0, a) };
  });
  const seed = solid([circle(0, 0, 0.2, 28)], 0.4, seg, { bevel: 0.05, lip: 0.1 }).geometry;
  return [...petals, { geometry: seed, matrix: at() }];
}

export const PROJECTS = {
  'p-boardgames': { build: pawn, ground: '#05060f', film: [[0.1, 0.2, 1], [0.5, 0.14, 1], [0.2, 0.78, 1]] },
  'p-talent': { build: sheets, ground: '#0a0616', film: [[0.4, 0.08, 1], [0.72, 0.26, 1], [0.3, 0.45, 1]] },
  'p-journeyset': { build: week, ground: '#030d13', film: [[0, 0.5, 0.8], [0.04, 0.3, 1], [0.15, 1, 0.78]] },
  'p-pxmart': { build: shelf, ground: '#110609', film: [[1, 0.1, 0.2], [0.85, 0.12, 0.5], [1, 0.5, 0.35]] },
  'p-frogs': { build: frogs, ground: '#040e09', film: [[0.03, 0.7, 0.26], [0.05, 0.45, 0.6], [0.7, 1, 0.3]] },
  'p-fare': { build: ticket, ground: '#110805', film: [[1, 0.32, 0.05], [1, 0.14, 0.2], [1, 0.75, 0.2]] },
  'p-batik': { build: kawung, ground: '#0f0a04', film: [[0.95, 0.52, 0.08], [0.65, 0.24, 0.05], [1, 0.85, 0.42]] },
};
