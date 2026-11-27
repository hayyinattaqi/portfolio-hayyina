"use client";

import { useScroll, useMotionValue, type MotionValue } from "motion/react";
import { useEffect, useState, type RefObject } from "react";
import { useGist } from "@/components/GistMode";

/**
 * Scroll progress (0→1) through a `.scene` track while its `.scene-stage` is pinned.
 * In "the gist" or with reduced motion the scene is flattened by CSS, so this
 * reports a constant 1 (the finished state) and components render statically.
 */
export function useSceneProgress(ref: RefObject<HTMLElement | null>): { progress: MotionValue<number>; still: boolean } {
  const { gist } = useGist();
  const [reduced, setReduced] = useState(false);
  useEffect(() => setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const done = useMotionValue(1);
  const still = gist || reduced;
  return { progress: still ? done : scrollYProgress, still };
}

export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
/** Map x from [a,b] to [0,1], clamped. */
export const span = (x: number, a: number, b: number) => clamp01((x - a) / (b - a));
