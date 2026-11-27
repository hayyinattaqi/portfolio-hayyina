"use client";

import { useEffect, useRef } from "react";

const RAMP = " .:-=+*#%@";

type Props = {
  cols?: number;
  rows?: number;
  petals?: number;
  tone?: "strawberry" | "matcha" | "lily";
  stem?: boolean;
  className?: string;
  delay?: number;
};

const TONES = {
  strawberry: { petal: [239, 159, 179], deep: [217, 112, 140] },
  lily: { petal: [246, 196, 208], deep: [233, 146, 170] },
  matcha: { petal: [176, 196, 150], deep: [95, 122, 73] },
};
const STEM = [143, 168, 116];

/** A procedural ASCII lily. Blooms when it scrolls into view, sways on hover. */
export default function AsciiFlower({ cols = 34, rows = 22, petals = 6, tone = "strawberry", stem = true, className, delay = 0 }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cellW = 7.2, cellH = 12;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = cols * cellW * dpr;
    canvas.height = rows * cellH * dpr;
    canvas.style.aspectRatio = `${cols * cellW} / ${rows * cellH}`;
    ctx.scale(dpr, dpr);
    ctx.font = `${cellH * 0.95}px ui-monospace, monospace`;
    ctx.textBaseline = "top";

    const c = TONES[tone];
    let bloom = reduced ? 1 : 0;
    let target = reduced ? 1 : 0;
    let hover = 0, hoverTarget = 0;
    let raf = 0, running = false;
    const seed = Math.random() * 10;

    const draw = (t: number) => {
      ctx.clearRect(0, 0, cols * cellW, rows * cellH);
      const headRows = stem ? rows * 0.66 : rows;
      const cx = cols / 2, cy = headRows / 2;
      const sway = Math.sin(t * 2.2 + seed) * 0.12 * hover;
      for (let r = 0; r < rows; r++) {
        for (let col = 0; col < cols; col++) {
          const dx = (col + 0.5 - cx) * 0.6; // char aspect
          const dy = r + 0.5 - cy;
          const dist = Math.hypot(dx, dy) / (headRows / 2);
          const ang = Math.atan2(dy, dx) + sway + seed;
          const petal = Math.pow(Math.abs(Math.cos((ang * petals) / 2)), 0.7);
          const radius = (0.28 + 0.7 * petal) * bloom;
          let v = 0;
          let rgb = c.petal;
          if (dist < radius) {
            const edge = 1 - dist / radius;
            v = 0.25 + (1 - edge) * 0.55; // denser at petal tips/edges
            // vein down the middle of each petal
            if (petal > 0.97 && dist > 0.15) v = 0.85;
            if (dist < 0.17 * bloom) {
              v = 0.95;
              rgb = c.deep;
            }
          } else if (stem && r >= headRows * 0.8) {
            const stemX = cx + Math.sin(r * 0.35 + seed) * 0.6;
            if (Math.abs(col + 0.5 - stemX) < 0.7 && bloom > 0.3) {
              v = 0.6;
              rgb = STEM;
            }
            // a leaf
            const ly = r - headRows * 1.08, lx = col - cx - 3;
            if (ly > 0 && ly < 4 && lx > 0 && lx < 7 - ly * 1.4 && bloom > 0.6) {
              v = 0.45;
              rgb = STEM;
            }
          }
          if (v > 0.05) {
            const ch = RAMP[Math.min(RAMP.length - 1, Math.floor(v * RAMP.length))];
            ctx.fillStyle = `rgb(${rgb[0]},${rgb[1]},${rgb[2]})`;
            ctx.fillText(ch, col * cellW, r * cellH);
          }
        }
      }
    };

    const loop = (now: number) => {
      const t = now / 1000;
      bloom += (target - bloom) * 0.05;
      hover += (hoverTarget - hover) * 0.08;
      draw(t);
      const settled = Math.abs(target - bloom) < 0.002 && Math.abs(hoverTarget - hover) < 0.002 && hoverTarget === 0;
      if (settled) {
        bloom = target;
        hover = 0;
        draw(t);
        running = false;
        return;
      }
      raf = requestAnimationFrame(loop);
    };
    const kick = () => {
      if (reduced) return draw(0);
      if (!running) {
        running = true;
        raf = requestAnimationFrame(loop);
      }
    };

    draw(0);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setTimeout(() => {
            target = 1;
            kick();
          }, delay);
        }
      },
      { threshold: 0.3 },
    );
    io.observe(canvas);
    const enter = () => { hoverTarget = 1; kick(); };
    const leave = () => { hoverTarget = 0; kick(); };
    canvas.addEventListener("pointerenter", enter);
    canvas.addEventListener("pointerleave", leave);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      canvas.removeEventListener("pointerenter", enter);
      canvas.removeEventListener("pointerleave", leave);
    };
  }, [cols, rows, petals, tone, stem, delay]);

  return <canvas ref={ref} aria-hidden className={className} style={{ width: "100%", height: "auto" }} />;
}
