// ASCII clip engine.
// A clip is a list of text frames. The real one is generated from your video by
// scripts/video_to_ascii.py → public/ascii/wave.json. Until that exists we draw
// a procedural waving figure so the intro is never empty.

export type AsciiClip = { cols: number; rows: number; fps: number; frames: string[] };

export const RAMP = " .:-=+*#%@"; // light → dense (ink on white paper)

export async function loadClip(): Promise<AsciiClip> {
  try {
    const res = await fetch("/ascii/wave.json", { cache: "force-cache" });
    if (res.ok) {
      const clip = (await res.json()) as AsciiClip;
      if (clip.frames?.length) return clip;
    }
  } catch {
    /* fall through to placeholder */
  }
  return placeholderClip();
}

/* ───────── procedural placeholder: a little figure waving ───────── */

function sdCircle(px: number, py: number, cx: number, cy: number, r: number) {
  return Math.hypot(px - cx, py - cy) - r;
}
function sdSegment(px: number, py: number, ax: number, ay: number, bx: number, by: number, r: number) {
  const pax = px - ax, pay = py - ay, bax = bx - ax, bay = by - ay;
  const h = Math.max(0, Math.min(1, (pax * bax + pay * bay) / (bax * bax + bay * bay)));
  return Math.hypot(pax - bax * h, pay - bay * h) - r;
}
function sdEllipse(px: number, py: number, cx: number, cy: number, rx: number, ry: number) {
  const k = Math.hypot((px - cx) / rx, (py - cy) / ry);
  return (k - 1) * Math.min(rx, ry);
}

export function placeholderClip(cols = 108, rows = 40, frameCount = 24): AsciiClip {
  const frames: string[] = [];
  const aspect = 1.6; // laptop screen 16:10
  for (let f = 0; f < frameCount; f++) {
    const t = f / frameCount;
    const wave = Math.sin(t * Math.PI * 2) * 0.5;
    const bounce = Math.sin(t * Math.PI * 4) * 0.006;
    let out = "";
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = ((c + 0.5) / cols) * aspect;
        const y = (r + 0.5) / rows + bounce;
        const cx = aspect / 2;

        const head = sdCircle(x, y, cx, 0.3, 0.115);
        const hair = Math.min(sdEllipse(x, y, cx, 0.255, 0.13, 0.1), sdEllipse(x, y, cx, 0.36, 0.14, 0.16));
        const body = sdEllipse(x, y, cx, 0.98, 0.25, 0.48);
        const neck = sdSegment(x, y, cx, 0.4, cx, 0.52, 0.035);
        const armL = sdSegment(x, y, cx - 0.17, 0.6, cx - 0.24, 0.95, 0.04);
        const sx = cx + 0.18, sy = 0.6; // shoulder
        const ex = cx + 0.33, ey = 0.52; // elbow
        const hx = ex + Math.sin(wave) * 0.22, hy = ey - Math.cos(wave) * 0.22; // hand
        const armR = Math.min(sdSegment(x, y, sx, sy, ex, ey, 0.042), sdSegment(x, y, ex, ey, hx, hy, 0.036));
        const hand = sdCircle(x, y, hx, hy, 0.05);

        const skin = Math.min(head, neck, hand);
        const figure = Math.min(skin, body, armL, armR, hair);

        let v = 0; // density 0..1
        if (figure < 0) {
          const edge = Math.min(1, -figure / 0.03);
          v = 0.95 - edge * 0.55; // dark outline, lighter fill
          if (hair < 0 && head > -0.02 && y < 0.33) v = 0.85; // hair mass
          if (skin < 0 && hair >= 0) {
            v = 0.3 - Math.min(0.2, -skin * 1.2);
            // eyes + smile
            const eye = Math.min(sdCircle(x, y, cx - 0.045, 0.3, 0.014), sdCircle(x, y, cx + 0.045, 0.3, 0.014));
            if (eye < 0) v = 1;
            const sm = Math.abs(sdCircle(x, y, cx, 0.315, 0.05));
            if (sm < 0.008 && y > 0.335) v = 0.9;
            const blush = Math.min(sdCircle(x, y, cx - 0.07, 0.34, 0.018), sdCircle(x, y, cx + 0.07, 0.34, 0.018));
            if (blush < 0) v = 0.45;
          }
          if (skin < 0 && skin > -0.012) v = 0.9;
        }
        out += RAMP[Math.min(RAMP.length - 1, Math.floor(v * RAMP.length))];
      }
      if (r < rows - 1) out += "\n";
    }
    frames.push(out);
  }
  return { cols, rows, fps: 12, frames };
}

/* ───────── drawing ───────── */

export type DrawOpts = { ink?: string; paper?: string; dim?: number; font?: string; wash?: number };

/* ───────── soft colour wash behind the ASCII ─────────
   Pink + green blobs drawn on a tiny canvas and scaled up: the upscale *is* the blur,
   so it costs almost nothing per frame. `t` is seconds, for a slow drift. */
let washCanvas: HTMLCanvasElement | null = null;
const WASH_BLOBS = [
  { c: "246,190,208", a: 0.85, x: 0.22, y: 0.3, r: 0.55, sx: 0.07, sy: 0.05, ph: 0 },
  { c: "200,222,176", a: 0.8, x: 0.82, y: 0.72, r: 0.6, sx: 0.06, sy: 0.06, ph: 2.1 },
  { c: "251,214,224", a: 0.7, x: 0.7, y: 0.18, r: 0.42, sx: 0.05, sy: 0.07, ph: 4.2 },
  { c: "222,236,206", a: 0.65, x: 0.15, y: 0.85, r: 0.45, sx: 0.06, sy: 0.04, ph: 1.3 },
];
export function paintWash(ctx: CanvasRenderingContext2D, w: number, h: number, t: number, paper = "#fbfaf7") {
  if (!washCanvas) {
    washCanvas = document.createElement("canvas");
    washCanvas.width = 48;
    washCanvas.height = 30;
  }
  const wc = washCanvas.getContext("2d")!;
  const W = washCanvas.width, H = washCanvas.height;
  wc.fillStyle = paper;
  wc.fillRect(0, 0, W, H);
  for (const b of WASH_BLOBS) {
    const x = (b.x + Math.sin(t * 0.25 + b.ph) * b.sx) * W;
    const y = (b.y + Math.cos(t * 0.2 + b.ph) * b.sy) * H;
    const r = b.r * W;
    const g = wc.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${b.c},${b.a})`);
    g.addColorStop(1, `rgba(${b.c},0)`);
    wc.fillStyle = g;
    wc.fillRect(0, 0, W, H);
  }
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(washCanvas, 0, 0, w, h);
  ctx.restore();
}

/** Draw one frame so it fully covers w×h (centered, cropped like object-fit: cover). */
export function drawFrame(ctx: CanvasRenderingContext2D, clip: AsciiClip, frame: string, w: number, h: number, opts: DrawOpts = {}) {
  const { ink = "#141414", paper = "#ffffff", dim = 0, font = "ui-monospace, monospace", wash } = opts;
  if (wash !== undefined) paintWash(ctx, w, h, wash, paper);
  else {
    ctx.fillStyle = paper;
    ctx.fillRect(0, 0, w, h);
  }
  const cell = cellSize(clip, w, h);
  const ox = (w - cell.w * clip.cols) / 2;
  const oy = (h - cell.h * clip.rows) / 2;
  ctx.fillStyle = ink;
  ctx.font = `${cell.h * 0.86}px ${font}`;
  ctx.textBaseline = "top";
  ctx.textAlign = "center";
  const lines = frame.split("\n");
  for (let r = 0; r < lines.length; r++) {
    const line = lines[r];
    for (let c = 0; c < line.length; c++) {
      const ch = line[c];
      if (ch !== " ") ctx.fillText(ch, ox + c * cell.w + cell.w / 2, oy + r * cell.h);
    }
  }
  if (dim > 0) {
    ctx.fillStyle = `rgba(16,16,18,${dim})`;
    ctx.fillRect(0, 0, w, h);
  }
}

export function cellSize(clip: AsciiClip, w: number, h: number) {
  // keep cell aspect ~0.6 (monospace) while covering the area
  const byW = w / clip.cols;
  const byH = h / clip.rows;
  const ch = Math.max(byH, byW / 0.6);
  return { w: ch * 0.6, h: ch };
}

/** Positions of the non-space characters of a frame, laid out to cover w×h. */
export function framePoints(clip: AsciiClip, frame: string, w: number, h: number) {
  const cell = cellSize(clip, w, h);
  const ox = (w - cell.w * clip.cols) / 2;
  const oy = (h - cell.h * clip.rows) / 2;
  const pts: { x: number; y: number; ch: string }[] = [];
  frame.split("\n").forEach((line, r) => {
    for (let c = 0; c < line.length; c++) {
      if (line[c] !== " ") pts.push({ x: ox + c * cell.w + cell.w / 2, y: oy + r * cell.h, ch: line[c] });
    }
  });
  return { pts, cell };
}

/** Font size (px) at which `lines` fill a w×h box the way textPoints lays them out. */
export function fitTextSize(ctx: CanvasRenderingContext2D, lines: string[], w: number, h: number, font: string) {
  let size = Math.min(w / 7.5, h / (lines.length * 1.6));
  ctx.font = font.replace("{size}", `${size}px`);
  const widest = Math.max(...lines.map((l) => ctx.measureText(l).width));
  if (widest > w * 0.88) size *= (w * 0.88) / widest;
  return size;
}

/** Rasterize a string and return grid points where the glyphs are filled. */
export function textPoints(lines: string[], w: number, h: number, cellW: number, cellH: number, font: string) {
  const off = document.createElement("canvas");
  off.width = Math.ceil(w);
  off.height = Math.ceil(h);
  const ctx = off.getContext("2d")!;
  ctx.fillStyle = "#000";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const size = fitTextSize(ctx, lines, w, h, font);
  ctx.font = font.replace("{size}", `${size}px`);
  const lh = size * 1.1;
  lines.forEach((l, i) => ctx.fillText(l, w / 2, h / 2 + (i - (lines.length - 1) / 2) * lh));
  const data = ctx.getImageData(0, 0, off.width, off.height).data;
  const pts: { x: number; y: number }[] = [];
  for (let y = 0; y < h; y += cellH) {
    for (let x = 0; x < w; x += cellW) {
      const i = (Math.floor(y + cellH / 2) * off.width + Math.floor(x + cellW / 2)) * 4 + 3;
      if (data[i] > 128) pts.push({ x: x + cellW / 2, y });
    }
  }
  return pts;
}
