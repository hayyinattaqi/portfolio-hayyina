"use client";

import { useEffect, useRef } from "react";
import { drawFrame, loadClip } from "@/lib/ascii";

/**
 * A small looping copy of the intro's ASCII wave, on the same pink/green wash: the page's
 * sign-off. Plays only while on screen; one still frame with reduced motion.
 */
export default function AsciiWaveMini({ className }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = canvas.current!;
    const ctx = c.getContext("2d")!;
    let raf = 0;
    let visible = false;
    let disposed = false;
    let last = -1;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cleanup = () => {};

    (async () => {
      const clip = await loadClip();
      const mono = getComputedStyle(document.body).getPropertyValue("--font-martian").trim() || "ui-monospace, monospace";
      if (disposed) return;
      const size = () => {
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        c.width = c.clientWidth * dpr;
        c.height = c.clientHeight * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        last = -1;
      };
      size();
      const paint = (now: number) => {
        const fi = reduced ? Math.floor(clip.frames.length * 0.45) : Math.floor((now / 1000) * clip.fps) % clip.frames.length;
        if (fi !== last) {
          drawFrame(ctx, clip, clip.frames[fi], c.clientWidth, c.clientHeight, { paper: "#fbfaf7", ink: "#26262a", font: mono, wash: now / 1000 });
          last = fi;
        }
      };
      const loop = (now: number) => {
        if (disposed) return;
        if (visible) paint(now);
        raf = requestAnimationFrame(loop);
      };
      paint(performance.now());
      if (!reduced) raf = requestAnimationFrame(loop);
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
      io.observe(c);
      const ro = new ResizeObserver(size);
      ro.observe(c);
      cleanup = () => {
        io.disconnect();
        ro.disconnect();
      };
    })();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      cleanup();
    };
  }, []);

  return <canvas ref={canvas} aria-hidden className={className} />;
}
