"use client";

import { useEffect, useRef } from "react";
import { CELL_ASPECT, growFlora, shimmerOf, type FloraCell, type FloraVariant } from "@/lib/flora";

type Props = {
  variant: FloraVariant;
  seed?: number;
  /** fixed grid size; omit both to fill the parent box */
  cols?: number;
  rows?: number;
  fontSize?: number;
  flip?: boolean;
  /** grow root → tip the first time it scrolls into view */
  grow?: boolean;
  /** a few glyphs drift now and then, like leaves in a breeze */
  breathe?: boolean;
  /** decoration: hidden in "the gist" */
  story?: boolean;
  className?: string;
  style?: React.CSSProperties;
};

/** A dithered ASCII plant drawn to a canvas (see lib/flora.ts). Always decorative. */
export default function Flora({
  variant,
  seed = 1,
  cols,
  rows,
  fontSize = 10,
  flip = false,
  grow = true,
  breathe = true,
  story = true,
  className,
  style,
}: Props) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const fixed = cols != null && rows != null;

  useEffect(() => {
    const el = box.current!;
    const cv = canvas.current!;
    const ctx = cv.getContext("2d")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cells: FloraCell[] = [];
    let glyph = new Map<FloraCell, string>();
    let cw = 6;
    let ch = 9.6;
    let shown = 0; // how many cells (sorted by `at`) are drawn
    let progress = grow && !reduced ? 0 : 1;
    let visible = false;
    let raf = 0;
    let timer = 0;
    let cancelled = false;

    const font = () => {
      const fam = getComputedStyle(document.body).getPropertyValue("--font-martian").trim() || "ui-monospace, monospace";
      return `${fontSize}px ${fam}`;
    };

    const paint = (cell: FloraCell) => {
      const g = glyph.get(cell) ?? cell.ch;
      ctx.fillStyle = cell.color;
      ctx.fillText(g, cell.c * cw, cell.r * ch + (ch - fontSize) / 2);
    };
    const drawUpTo = (p: number) => {
      while (shown < cells.length && cells[shown].at <= p) paint(cells[shown++]);
    };

    const build = () => {
      ctx.font = font();
      cw = ctx.measureText("M").width || fontSize * 0.6;
      ch = cw / CELL_ASPECT;
      const nc = fixed ? cols! : Math.floor(el.clientWidth / cw);
      const nr = fixed ? rows! : Math.floor(el.clientHeight / ch);
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.max(1, Math.round(nc * cw * dpr));
      cv.height = Math.max(1, Math.round(nr * ch * dpr));
      cv.style.width = `${nc * cw}px`;
      cv.style.height = `${nr * ch}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = font();
      ctx.textBaseline = "top";
      cells = growFlora(variant, nc, nr, seed, flip);
      glyph = new Map();
      shown = 0;
      ctx.clearRect(0, 0, cv.width, cv.height);
      drawUpTo(progress);
    };

    const animateGrow = () => {
      const t0 = performance.now();
      const dur = 2400;
      const step = (now: number) => {
        const t = Math.min(1, (now - t0) / dur);
        progress = 1 - Math.pow(1 - t, 3);
        drawUpTo(progress);
        if (t < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };

    const tick = () => {
      if (!visible || progress < 1 || !cells.length) return;
      for (let k = 0; k < 5; k++) {
        const cell = cells[Math.floor(Math.random() * cells.length)];
        const next = glyph.has(cell) ? null : shimmerOf(cell);
        if (next) glyph.set(cell, next);
        else glyph.delete(cell);
        ctx.clearRect(cell.c * cw, cell.r * ch, cw + 0.5, ch);
        paint(cell);
      }
    };

    document.fonts.ready.then(() => {
      if (cancelled) return;
      build();
      if (breathe && !reduced) timer = window.setInterval(tick, 160);
    });

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible && progress === 0) animateGrow();
      },
      { threshold: 0.12 },
    );
    io.observe(el);

    let ro: ResizeObserver | null = null;
    if (!fixed) {
      let w = el.clientWidth;
      let h = el.clientHeight;
      ro = new ResizeObserver(() => {
        if (Math.abs(el.clientWidth - w) < 8 && Math.abs(el.clientHeight - h) < 8) return;
        w = el.clientWidth;
        h = el.clientHeight;
        build();
      });
      ro.observe(el);
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      clearInterval(timer);
      io.disconnect();
      ro?.disconnect();
    };
  }, [variant, seed, cols, rows, fontSize, flip, grow, breathe, fixed]);

  return (
    <div
      ref={box}
      aria-hidden
      data-story={story ? "" : undefined}
      className={`pointer-events-none select-none ${className ?? ""}`}
      style={style}
    >
      <canvas ref={canvas} className="block" />
    </div>
  );
}
