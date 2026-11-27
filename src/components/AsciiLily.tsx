"use client";

import { useEffect, useRef } from "react";
import type { MotionValue } from "motion/react";

/**
 * Colored ASCII lily (public/ascii/lily.json, made by scripts/image_to_ascii_color.py).
 * With `stem`, a procedural stem + two leaves are grown underneath the flower head, and the
 * bloom runs stem → leaves → bud → petals as `progress` goes 0 → 1.
 * Without `stem`, only the head blooms, from the stamens outward.
 */

type LilyData = { cols: number; rows: number; cx: number; cy: number; chars: string; palette: string[]; colors: string };
/** c/r are grid units; `at` is when (0..1 of progress) the cell appears; `bud` cells pass through a green bud phase. */
type Cell = { c: number; r: number; ch: string; color: string; at: number; bud: boolean; hideAt?: number };

const ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
const BUD = "#4f6b34";
const STEM = ["#3f5a2a", "#4f6b34", "#5f7d3e"];
const LEAF = { rib: "#3f5a2a", body: "#6a8f45", edge: "#9ab878" };
const CELL_ASPECT = 0.6; // glyph width / height
const STEM_SHARE = 0.4; // how much of the progress the stem + leaves use

function buildCells(data: LilyData, withStem: boolean, stemLength: number) {
  const rows = data.chars.split("\n");
  const ox = data.cx * data.cols;
  const oy = data.cy * data.rows;
  const flower = new Set<string>();
  const head: (Cell & { d: number; ang: number })[] = [];
  let maxD = 0;
  rows.forEach((line, r) => {
    for (let c = 0; c < line.length; c++) {
      if (line[c] === " ") continue;
      flower.add(`${c},${r}`);
      // distance in glyph-height units so the bloom front is round, not stretched
      const d = Math.hypot((c - ox) * CELL_ASPECT, r - oy);
      maxD = Math.max(maxD, d);
      head.push({
        c,
        r,
        ch: line[c],
        color: data.palette[ALPHABET.indexOf(data.colors[r * data.cols + c])] ?? "#141414",
        at: 0,
        bud: true,
        d,
        ang: Math.atan2(r - oy, (c - ox) * CELL_ASPECT),
      });
    }
  });

  const start = withStem ? STEM_SHARE : 0;
  const cells: Cell[] = head.map((h) => ({
    ...h,
    // a little angular wobble makes the petals open unevenly, like a real flower
    at: start + (1 - start) * 0.92 * (h.d / maxD) * (0.9 + 0.1 * Math.sin(h.ang * 5)),
  }));

  let totalRows = data.rows;
  if (withStem) {
    const extra = Math.round(data.rows * stemLength);
    totalRows = data.rows + extra;
    const by = totalRows - 1; // stem base (bottom row)
    const bx = ox + data.cols * 0.05;
    const kx = ox - data.cols * 0.09; // bezier control: a gentle S-less bow
    const ky = (oy + by) / 2;
    const point = (t: number) => {
      // t = 0 at the base, 1 where the stem meets the flower
      const u = 1 - t;
      return {
        x: u * u * bx + 2 * u * t * kx + t * t * ox,
        y: u * u * by + 2 * u * t * ky + t * t * oy,
      };
    };
    const seen = new Set<string>();
    const headAt = new Map(cells.map((h) => [`${h.c},${h.r}`, h.at]));
    const add = (cell: Cell) => {
      const key = `${cell.c},${cell.r}`;
      if (seen.has(key)) return;
      seen.add(key);
      // behind a petal: visible while the stem grows, covered once that petal opens
      if (flower.has(key)) cell.hideAt = headAt.get(key);
      cells.push(cell);
    };

    // stem: two glyphs wide, character follows the slope
    for (let i = 0; i <= 400; i++) {
      const t = i / 400;
      const p = point(t);
      const q = point(Math.min(1, t + 0.01));
      const slope = (q.x - p.x) / Math.max(0.0001, p.y - q.y); // columns per row, + = leaning right going up
      const ch = Math.abs(slope) < 0.18 ? "|" : slope > 0 ? "/" : "\\";
      const r = Math.round(p.y);
      for (const dc of [0, 1]) {
        add({ c: Math.round(p.x) + dc - 1, r, ch: dc ? ch : ch === "|" ? "|" : ch, color: STEM[(r + dc) % STEM.length], at: t * STEM_SHARE * 0.8, bud: false });
      }
    }

    // two leaves unfurl from the stem as it passes them
    const leaves = [
      { t: 0.22, dir: -1, len: data.cols * 0.3, lift: 0.75, width: 4.4 },
      { t: 0.46, dir: 1, len: data.cols * 0.24, lift: 0.95, width: 3.6 },
    ];
    for (const lf of leaves) {
      const base = point(lf.t);
      // direction in grid units: sideways and up; columns are narrower than rows
      const dx = lf.dir * 1;
      const dy = -lf.lift * CELL_ASPECT;
      const n = Math.hypot(dx, dy);
      const ux = dx / n, uy = dy / n;
      const lenCols = lf.len;
      for (let i = 0; i <= 160; i++) {
        const u = i / 160;
        // centre line curls upward toward the tip
        const cx = base.x + ux * lenCols * u;
        const cy = base.y + uy * lenCols * u * CELL_ASPECT - u * u * lenCols * 0.12;
        const half = lf.width * Math.sin(Math.PI * Math.min(1, u * 1.05));
        for (let k = -Math.ceil(half); k <= Math.ceil(half); k++) {
          const r = Math.round(cy + k * 0.45);
          const c = Math.round(cx - k * ux * 0.3);
          const edge = Math.abs(k) >= half - 0.6;
          const rib = k === 0;
          add({
            c,
            r,
            ch: rib ? (lf.dir < 0 ? "\\" : "/") : edge ? (k < 0 ? ":" : "=") : u > 0.8 ? "+" : Math.abs(k) < half * 0.5 ? "%" : "*",
            color: rib ? LEAF.rib : edge ? LEAF.edge : LEAF.body,
            at: lf.t * STEM_SHARE * 0.8 + u * 0.12,
            bud: false,
          });
        }
      }
    }
  }
  return { cells, cols: data.cols, rows: totalRows, origin: { x: ox / data.cols, y: oy / totalRows } };
}

export default function AsciiLily({
  progress,
  className,
  stem = false,
  stemLength = 0.95,
  flip = false,
  label = "A pink stargazer lily drawn in colored text characters",
}: {
  progress: MotionValue<number>;
  className?: string;
  stem?: boolean;
  /** stem height as a share of the flower head's height */
  stemLength?: number;
  flip?: boolean;
  label?: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let built: ReturnType<typeof buildCells> | null = null;
    let raf = 0;
    let disposed = false;
    let w = 0, h = 0, cellW = 0, cellH = 0, mono = "ui-monospace, monospace";
    const ctx = canvas.current!.getContext("2d")!;

    const layout = () => {
      if (!built) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = wrap.current!.clientWidth;
      cellW = w / built.cols;
      cellH = cellW / CELL_ASPECT;
      h = cellH * built.rows;
      canvas.current!.width = w * dpr;
      canvas.current!.height = h * dpr;
      canvas.current!.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      raf = 0;
      if (!built) return;
      const p = progress.get();
      ctx.clearRect(0, 0, w, h);
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.font = `600 ${cellH * 0.82}px ${mono}`;
      const front = p * 1.1;
      for (const cell of built.cells) {
        const local = (front - cell.at) / 0.1; // <0 hidden, 0..1 arriving, >1 settled
        if (local <= 0) continue;
        if (cell.hideAt !== undefined && front - cell.hideAt > 0) continue;
        const x = cell.c * cellW + cellW / 2;
        const y = cell.r * cellH;
        if (cell.bud && local < 0.5) {
          ctx.globalAlpha = Math.min(1, local / 0.2);
          ctx.fillStyle = BUD;
          ctx.fillText(local < 0.25 ? "." : ":", x, y);
        } else {
          ctx.globalAlpha = Math.min(1, local / 0.35);
          ctx.fillStyle = cell.color;
          ctx.fillText(cell.ch, x, y);
        }
      }
      ctx.globalAlpha = 1;
      // the plant straightens and the head opens a touch as it blooms
      const e = 1 - Math.pow(1 - Math.min(1, p), 3);
      const sx = flip ? -1 : 1;
      canvas.current!.style.transform = stem
        ? `scaleX(${sx}) rotate(${(1 - e) * -4 * sx}deg)`
        : `scaleX(${sx}) scale(${0.9 + 0.1 * e}) rotate(${(1 - e) * -7}deg)`;
    };
    const request = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };

    (async () => {
      const res = await fetch("/ascii/lily.json", { cache: "force-cache" });
      if (!res.ok || disposed) return;
      built = buildCells((await res.json()) as LilyData, stem, stemLength);
      mono = getComputedStyle(document.body).getPropertyValue("--font-martian").trim() || mono;
      try {
        await document.fonts.load(`16px ${mono}`);
      } catch {
        /* fallback mono is fine */
      }
      if (disposed) return;
      layout();
      request();
    })();

    const unsub = progress.on("change", request);
    const ro = new ResizeObserver(() => {
      layout();
      request();
    });
    ro.observe(wrap.current!);

    return () => {
      disposed = true;
      unsub();
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [progress, stem, flip, stemLength]);

  return (
    <div ref={wrap} className={className} role="img" aria-label={label}>
      <canvas ref={canvas} className={`block w-full ${stem ? "origin-bottom" : "origin-center"}`} />
    </div>
  );
}
