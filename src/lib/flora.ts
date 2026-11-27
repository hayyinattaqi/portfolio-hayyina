/**
 * Procedural, dithered ASCII botanicals.
 *
 * A plant is painted with plain Canvas2D shapes (stems, leaves, petals, flower centres) onto one
 * hidden canvas per material, each shape filled with a greyscale gradient that stands for light.
 * Every character cell then samples its block: coverage picks the material, the light value
 * (pushed through a 4×4 Bayer matrix) picks the glyph from a density ramp, and stems and veins
 * take a slash, bar or dash that follows their direction. Nothing is stock art: it is drawn fresh
 * from a seed.
 */

export type FloraVariant = "fern" | "sprig" | "meadow" | "vine" | "grass";
type Kind = "stem" | "leaf" | "vein" | "petal" | "center";
export type FloraCell = { c: number; r: number; ch: string; color: string; at: number; kind: Kind };

/** sample block per character cell, in px. SX / SY is the glyph aspect the renderer must match. */
export const SX = 5;
export const SY = 8;
export const CELL_ASPECT = SX / SY;

type Pt = { x: number; y: number };

const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

const PALETTE = {
  stem: ["#3b5427", "#4f6b34", "#66844a"],
  leaf: ["#3d5a28", "#6e9447", "#b7d098"],
  petal: ["#a8285a", "#dd6f98", "#f6c3d5"],
  center: ["#7d2347", "#b8325f", "#d98aa6"],
};
/** dark → light */
const RAMP = {
  leaf: ["#", "%", "*", "+", "=", "-", ":"],
  petal: ["@", "%", "#", "*", "+", "=", "-", "~"],
};

function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
function ramp3(stops: string[], t: number) {
  const [a, b, c] = stops.map(hex);
  const u = Math.min(1, Math.max(0, t));
  const [p, q, k] = u < 0.5 ? [a, b, u * 2] : [b, c, (u - 0.5) * 2];
  return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(",")})`;
}

const dirChar = (dx: number, dy: number) => {
  let a = (Math.atan2(-dy, dx) * 180) / Math.PI;
  if (a < 0) a += 180;
  if (a < 22.5 || a >= 157.5) return "-";
  if (a < 67.5) return "/";
  if (a < 112.5) return "|";
  return "\\";
};

class Painter {
  ctx = {} as Record<Kind, CanvasRenderingContext2D>;
  segs: { a: Pt; b: Pt; kind: "stem" | "vein" }[] = [];
  constructor(
    public W: number,
    public H: number,
    public flip: boolean,
  ) {
    for (const k of ["stem", "leaf", "vein", "petal", "center"] as Kind[]) {
      const cv = document.createElement("canvas");
      cv.width = W;
      cv.height = H;
      this.ctx[k] = cv.getContext("2d", { willReadFrequently: true })!;
    }
  }
  X = (p: Pt): Pt => (this.flip ? { x: this.W - p.x, y: p.y } : p);
  grey = (v: number) => {
    const g = Math.round(Math.min(1, Math.max(0, v)) * 255);
    return `rgb(${g},${g},${g})`;
  };

  bezier(p0: Pt, p1: Pt, p2: Pt, p3: Pt, n = 40): Pt[] {
    const out: Pt[] = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const u = 1 - t;
      out.push({
        x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
        y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y,
      });
    }
    return out;
  }

  /** a stem that tapers from w0 at its first point to w1 at its last */
  stroke(pts: Pt[], w0: number, w1 = w0, kind: "stem" | "vein" = "stem", shade = 0.5) {
    const ctx = this.ctx[kind];
    ctx.lineCap = "round";
    ctx.strokeStyle = this.grey(shade);
    for (let i = 1; i < pts.length; i++) {
      const a = this.X(pts[i - 1]);
      const b = this.X(pts[i]);
      ctx.lineWidth = w0 + (w1 - w0) * (i / pts.length);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
      this.segs.push({ a, b, kind });
    }
  }

  /** lens-shaped blade: lit on one side, shaded on the other, with a midrib */
  blade(kind: "leaf" | "petal", base: Pt, ang: number, len: number, wid: number, opt: { bend?: number; vein?: boolean; radial?: boolean } = {}) {
    const ctx = this.ctx[kind];
    const d = { x: Math.cos(ang), y: Math.sin(ang) };
    const n = { x: -d.y, y: d.x };
    const bend = opt.bend ?? 0;
    const tip = { x: base.x + d.x * len + n.x * bend * len, y: base.y + d.y * len + n.y * bend * len };
    const mid = (s: number) => ({
      x: base.x + d.x * len * 0.48 + n.x * (wid * s + bend * len * 0.35),
      y: base.y + d.y * len * 0.48 + n.y * (wid * s + bend * len * 0.35),
    });
    const [B, T, C1, C2] = [base, tip, mid(1.25), mid(-1.25)].map(this.X);
    let g: CanvasGradient;
    if (opt.radial) {
      g = ctx.createLinearGradient(B.x, B.y, T.x, T.y);
      g.addColorStop(0, this.grey(0.12));
      g.addColorStop(0.55, this.grey(0.6));
      g.addColorStop(1, this.grey(0.97));
    } else {
      const s1 = this.X({ x: base.x + d.x * len * 0.5 + n.x * wid, y: base.y + d.y * len * 0.5 + n.y * wid });
      const s2 = this.X({ x: base.x + d.x * len * 0.5 - n.x * wid, y: base.y + d.y * len * 0.5 - n.y * wid });
      g = ctx.createLinearGradient(s1.x, s1.y, s2.x, s2.y);
      g.addColorStop(0, this.grey(0.95));
      g.addColorStop(0.5, this.grey(0.55));
      g.addColorStop(1, this.grey(0.12));
    }
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(B.x, B.y);
    ctx.quadraticCurveTo(C1.x, C1.y, T.x, T.y);
    ctx.quadraticCurveTo(C2.x, C2.y, B.x, B.y);
    ctx.fill();
    if (opt.vein && len > SY * 2.2) {
      const end = { x: base.x + (tip.x - base.x) * 0.8, y: base.y + (tip.y - base.y) * 0.8 };
      const ctl = { x: base.x + d.x * len * 0.4 + n.x * bend * len * 0.3, y: base.y + d.y * len * 0.4 + n.y * bend * len * 0.3 };
      this.stroke(
        Array.from({ length: 9 }, (_, i) => {
          const t = i / 8;
          const u = 1 - t;
          return { x: u * u * base.x + 2 * u * t * ctl.x + t * t * end.x, y: u * u * base.y + 2 * u * t * ctl.y + t * t * end.y };
        }),
        1.3,
        0.8,
        "vein",
        0.2,
      );
    }
  }

  disc(c: Pt, r: number, kind: Kind = "center") {
    const ctx = this.ctx[kind];
    const C = this.X(c);
    const g = ctx.createRadialGradient(C.x - r * 0.3, C.y - r * 0.3, r * 0.1, C.x, C.y, r);
    g.addColorStop(0, this.grey(0.85));
    g.addColorStop(1, this.grey(0.15));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(C.x, C.y, r, r, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  blossom(c: Pt, r: number, k: number, rot: number) {
    for (let i = 0; i < k; i++) this.blade("petal", c, rot + (i * Math.PI * 2) / k, r, r * 0.42, { radial: true, bend: 0.05 });
    this.disc(c, r * 0.26);
  }

  daisy(c: Pt, r: number, k: number, rot: number, tilt = 1) {
    // tilt < 1 squashes the head vertically so it reads as seen from the side
    for (let i = 0; i < k; i++) {
      const a = rot + (i * Math.PI * 2) / k;
      const len = r * (0.85 + 0.15 * Math.sin(i * 2.3));
      const dir = { x: Math.cos(a), y: Math.sin(a) * tilt };
      this.blade("petal", c, Math.atan2(dir.y, dir.x), len * Math.hypot(dir.x, dir.y), r * 0.17, { radial: true });
    }
    this.disc(c, r * 0.3);
  }

  bud(c: Pt, ang: number, len: number) {
    this.blade("petal", c, ang, len, len * 0.34, { radial: true });
    this.blade("leaf", c, ang - 0.5, len * 0.45, len * 0.16);
    this.blade("leaf", c, ang + 0.5, len * 0.45, len * 0.16);
  }
}

const along = (pts: Pt[], t: number) => {
  const i = Math.min(pts.length - 2, Math.floor(t * (pts.length - 1)));
  const a = pts[i];
  const b = pts[i + 1];
  return { p: a, ang: Math.atan2(b.y - a.y, b.x - a.x) };
};

/* ───────── compositions ───────── */

function fern(P: Painter, R: () => number) {
  const { W, H } = P;
  const rach = P.bezier(
    { x: W * 0.56, y: H * 1.02 },
    { x: W * (0.5 + R() * 0.1), y: H * 0.62 },
    { x: W * 0.22, y: H * 0.3 },
    { x: W * 0.5, y: H * 0.05 },
    60,
  );
  P.stroke(rach, 4.5, 1.6);
  const steps = 15;
  for (let s = 1; s < steps; s++) {
    const t = s / steps;
    const { p, ang } = along(rach, t);
    const L = Math.min(W * 0.42, H * 0.3) * Math.pow(1 - t, 0.85) * Math.min(1, t / 0.12) + SX;
    for (const side of [-1, 1]) {
      const a = ang + side * (0.95 + 0.12 * R());
      P.blade("leaf", p, a, L * (side > 0 ? 1 : 0.92), Math.max(SY * 0.55, L * 0.2), { bend: side * -0.12, vein: true });
    }
  }
  return { root: { x: W * 0.56, y: H }, from: "bottom" as const };
}

function sprig(P: Painter, R: () => number) {
  const { W, H } = P;
  const main = P.bezier({ x: W * 0.5, y: H * 1.02 }, { x: W * 0.56, y: H * 0.7 }, { x: W * 0.4, y: H * 0.4 }, { x: W * 0.47, y: H * 0.12 }, 50);
  P.stroke(main, 4, 1.8);
  const j = () => (R() - 0.5) * 0.14;
  const branches = [
    { t: 0.42 + j() * 0.5, to: { x: W * (0.12 + j()), y: H * (0.3 + j()) } },
    { t: 0.6 + j() * 0.5, to: { x: W * (0.86 + j()), y: H * (0.24 + j()) } },
    { t: 0.28 + j() * 0.5, to: { x: W * (0.84 + j()), y: H * (0.55 + j()) } },
  ];
  const tips: Pt[] = [main[main.length - 1]];
  for (const b of branches) {
    const { p } = along(main, b.t);
    const pts = P.bezier(p, { x: (p.x + b.to.x) / 2, y: p.y - H * 0.02 }, { x: b.to.x, y: (p.y + b.to.y) / 2 }, b.to, 30);
    P.stroke(pts, 3, 1.6);
    tips.push(b.to);
    for (let k = 1; k < 4; k++) {
      const { p: q, ang } = along(pts, k / 4.2);
      P.blade("leaf", q, ang + (k % 2 ? -0.9 : 0.9), W * 0.16, W * 0.065, { vein: true, bend: k % 2 ? 0.15 : -0.15 });
    }
  }
  for (let k = 1; k < 8; k++) {
    const { p, ang } = along(main, k / 8.4);
    P.blade("leaf", p, ang + (k % 2 ? -1.05 : 1.05), W * (0.24 - k * 0.014), W * 0.085, { vein: true, bend: k % 2 ? 0.18 : -0.18 });
  }
  tips.forEach((t, i) => {
    if (i === 2) P.bud(t, -Math.PI / 2 - 0.4, W * 0.08);
    else P.blossom(t, W * (0.085 + R() * 0.02), 5, R() * Math.PI);
  });
  return { root: { x: W * 0.5, y: H }, from: "bottom" as const };
}

function meadow(P: Painter, R: () => number) {
  const { W, H } = P;
  // grass first so the flowers sit in front of it
  for (let i = 0; i < Math.max(6, Math.round(W / 26)); i++) {
    const x = (i + R()) * (W / Math.max(6, Math.round(W / 26)));
    const lean = (R() - 0.5) * 0.7;
    P.blade("leaf", { x, y: H + 2 }, -Math.PI / 2 + lean, H * (0.18 + R() * 0.2), SX * 1.1, { bend: lean * 0.6 });
  }
  const stems = Math.max(3, Math.round(W / 70));
  for (let i = 0; i < stems; i++) {
    const x0 = W * ((i + 0.5) / stems) + (R() - 0.5) * W * 0.08;
    const top = { x: x0 + (R() - 0.5) * W * 0.12, y: H * (0.1 + R() * 0.42) };
    const pts = P.bezier({ x: x0, y: H + 2 }, { x: x0, y: H * 0.75 }, { x: top.x + (R() - 0.5) * 20, y: (H + top.y) / 2 }, top, 30);
    P.stroke(pts, 3, 1.6);
    const { p, ang } = along(pts, 0.35 + R() * 0.2);
    P.blade("leaf", p, ang + (i % 2 ? -0.8 : 0.8), H * 0.16, H * 0.045, { vein: true, bend: i % 2 ? 0.2 : -0.2 });
    const r = Math.min(W / stems, H) * (0.2 + R() * 0.08);
    if (i % 3 === 1) P.blossom(top, r * 0.9, 5, R() * Math.PI);
    else P.daisy(top, r, 12 + Math.floor(R() * 4), R() * Math.PI, 0.62 + R() * 0.3);
  }
  return { root: { x: W / 2, y: H }, from: "bottom" as const };
}

function vine(P: Painter, R: () => number) {
  const { W, H } = P;
  const pts: Pt[] = [];
  const n = 70;
  const phase = R() * Math.PI;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    pts.push({ x: W * (0.42 + 0.26 * Math.sin(t * Math.PI * 2.1 + phase) * (0.4 + t * 0.6)), y: -4 + t * H * 0.96 });
  }
  P.stroke(pts, 3.6, 1.6);
  const count = Math.round(H / 46);
  for (let k = 1; k < count; k++) {
    const t = k / count;
    const { p, ang } = along(pts, t);
    const side = k % 2 ? 1 : -1;
    const len = Math.min(W * (0.34 - t * 0.12), H * 0.16);
    P.blade("leaf", p, ang + side * 1.15, len, len * 0.5, { vein: true, bend: side * -0.2 });
    if (k % 4 === 2) P.blossom({ x: p.x - side * W * 0.16, y: p.y + H * 0.02 }, W * 0.075, 5, R());
  }
  const end = pts[pts.length - 1];
  P.bud(end, Math.PI / 2, W * 0.09);
  return { root: { x: pts[0].x, y: 0 }, from: "top" as const };
}

function grass(P: Painter, R: () => number) {
  const { W, H } = P;
  const blades = Math.round(W / 9);
  for (let i = 0; i < blades; i++) {
    const x = (i + R()) * (W / blades);
    const lean = (R() - 0.5) * 0.9;
    P.blade("leaf", { x, y: H + 2 }, -Math.PI / 2 + lean, H * (0.35 + R() * 0.6), SX * (0.9 + R() * 0.6), { bend: lean * 0.7 });
  }
  for (let i = 0; i < Math.round(W / 60); i++) {
    const x = (i + 0.3 + R() * 0.4) * (W / Math.round(W / 60));
    const top = { x: x + (R() - 0.5) * 16, y: H * (0.05 + R() * 0.3) };
    P.stroke(P.bezier({ x, y: H }, { x, y: H * 0.7 }, top, top, 20), 1.3, 1);
    P.disc(top, SX * 1.1 + R() * 2, R() > 0.5 ? "center" : "petal");
  }
  return { root: { x: W / 2, y: H }, from: "bottom" as const };
}

const COMPOSE = { fern, sprig, meadow, vine, grass };

/** Grow a botanical into a cols × rows character grid. Browser only (uses canvas). */
export function growFlora(variant: FloraVariant, cols: number, rows: number, seed = 1, flip = false): FloraCell[] {
  const W = cols * SX;
  const H = rows * SY;
  if (W < SX * 4 || H < SY * 4) return [];
  const P = new Painter(W, H, flip);
  const R = rng(seed * 7919 + cols * 31 + rows);
  const { root, from } = COMPOSE[variant](P, R);
  const rootX = flip ? W - root.x : root.x;

  const order: Kind[] = ["stem", "leaf", "vein", "petal", "center"];
  const data = Object.fromEntries(order.map((k) => [k, P.ctx[k].getImageData(0, 0, W, H).data])) as Record<Kind, Uint8ClampedArray>;
  const sample = (k: Kind, c: number, r: number) => {
    const d = data[k];
    let a = 0;
    let lit = 0;
    for (let y = r * SY; y < r * SY + SY; y++)
      for (let x = c * SX; x < c * SX + SX; x++) {
        const i = (y * W + x) * 4;
        a += d[i + 3];
        lit += d[i] * d[i + 3];
      }
    return { cov: a / (255 * SX * SY), shade: a ? lit / a / 255 : 0 };
  };
  const nearestDir = (kind: "stem" | "vein", c: number, r: number) => {
    const px = c * SX + SX / 2;
    const py = r * SY + SY / 2;
    let best = Infinity;
    let dx = 0;
    let dy = -1;
    for (const s of P.segs) {
      if (s.kind !== kind) continue;
      const mx = (s.a.x + s.b.x) / 2 - px;
      const my = (s.a.y + s.b.y) / 2 - py;
      const dd = mx * mx + my * my;
      if (dd < best) {
        best = dd;
        dx = s.b.x - s.a.x;
        dy = s.b.y - s.a.y;
      }
    }
    return dirChar(dx, dy);
  };

  const cells: FloraCell[] = [];
  const maxD = Math.hypot(Math.max(rootX, W - rootX), H);
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const s = Object.fromEntries(order.map((k) => [k, sample(k, c, r)])) as Record<Kind, { cov: number; shade: number }>;
      const dither = (BAYER[r % 4][c % 4] / 16 - 0.5) * 0.24;
      const px = c * SX + SX / 2;
      const py = r * SY + SY / 2;
      const dist = Math.hypot(px - rootX, from === "bottom" ? H - py : py) / maxD;
      let cell: Omit<FloraCell, "c" | "r" | "at"> | null = null;
      let delay = 0;

      if (s.center.cov > 0.22) {
        cell = { kind: "center", ch: s.center.cov > 0.6 ? "@" : "o", color: ramp3(PALETTE.center, s.center.shade) };
        delay = 0.1;
      } else if (s.petal.cov > 0.16) {
        const v = s.petal.shade + dither;
        const ch = s.petal.cov < 0.38 ? (v > 0.5 ? "." : ":") : RAMP.petal[Math.min(RAMP.petal.length - 1, Math.max(0, Math.floor(v * RAMP.petal.length)))];
        cell = { kind: "petal", ch, color: ramp3(PALETTE.petal, s.petal.shade * 0.9 + 0.08) };
        delay = 0.08;
      } else if (s.vein.cov > 0.22 && s.leaf.cov > 0.3) {
        cell = { kind: "vein", ch: nearestDir("vein", c, r), color: PALETTE.leaf[0] };
      } else if (s.leaf.cov > 0.13) {
        const v = s.leaf.shade + dither;
        const ch = s.leaf.cov < 0.36 ? (v > 0.5 ? "." : ",") : RAMP.leaf[Math.min(RAMP.leaf.length - 1, Math.max(0, Math.floor(v * RAMP.leaf.length)))];
        cell = { kind: "leaf", ch, color: ramp3(PALETTE.leaf, s.leaf.shade * 0.85 + 0.05) };
        delay = 0.03;
      } else if (s.stem.cov > 0.1) {
        cell = { kind: "stem", ch: nearestDir("stem", c, r), color: ramp3(PALETTE.stem, 0.3 + s.stem.cov * 0.4) };
      }
      if (cell) cells.push({ ...cell, c, r, at: Math.min(1, dist * 0.86 + delay + ((c * 13 + r * 7) % 5) * 0.004) });
    }
  return cells.sort((a, b) => a.at - b.at);
}

/** glyphs a cell may drift to when the plant "breathes" */
export const shimmerOf = (cell: FloraCell) => {
  const list = cell.kind === "leaf" ? RAMP.leaf : cell.kind === "petal" ? RAMP.petal : null;
  if (!list) return null;
  const i = list.indexOf(cell.ch);
  if (i < 0) return null;
  return list[Math.min(list.length - 1, Math.max(0, i + (Math.random() > 0.5 ? 1 : -1)))];
};
