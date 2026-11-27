"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let lenis: Lenis | null = null;

/** Scroll to an element id or pixel offset, smoothly when Lenis is running. */
export function scrollToTarget(target: string | number, opts: { immediate?: boolean; duration?: number } = {}) {
  const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : null;
  const y = typeof target === "number" ? target : el ? el.getBoundingClientRect().top + window.scrollY : 0;
  if (lenis) lenis.scrollTo(y, { immediate: opts.immediate, duration: opts.duration ?? 1.2 });
  else window.scrollTo({ top: y, behavior: opts.immediate ? "auto" : "smooth" });
}

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 0.9 });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis?.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  return <>{children}</>;
}
