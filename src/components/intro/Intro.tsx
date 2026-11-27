"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useMotionValue } from "motion/react";
import { drawFrame, loadClip, type AsciiClip } from "@/lib/ascii";
import { Arrow } from "@/components/Icon";
import { scrollToTarget } from "@/components/SmoothScroll";
import AsciiLily from "@/components/AsciiLily";
import HeroContent from "./HeroContent";
import { useGist } from "@/components/GistMode";
import { TypeText } from "@/components/motion";
import { profile } from "@/data/profile";

const LaptopCanvas = dynamic(() => import("./LaptopCanvas"), { ssr: false });

const SCREEN_PX = { w: 1600, h: 1000 };
const SEEN_KEY = "hayyina:intro-seen";
const PAPER = "#fbfaf7";
const INK = "#26262a";

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const smooth = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/**
 * Story mode: a closed laptop on paper. Scrolling opens it (two ASCII lilies grow beside it,
 * stem first), the screen is already playing her ASCII wave over a soft pink/green wash,
 * the camera flies into the screen until the wave fills the viewport, and the page simply
 * scrolls on. The gist and reduced motion get a plain, static hero instead.
 */
export default function Intro() {
  const wrap = useRef<HTMLElement>(null);
  const overlay = useRef<HTMLCanvasElement>(null);
  const threeWrap = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  const liliesRef = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const textureVersion = useRef(0);
  const bloom = useMotionValue(0);
  const bloomLate = useMotionValue(0);

  const [screenCanvas, setScreenCanvas] = useState<HTMLCanvasElement | null>(null);
  const [prefersReduced, setReduced] = useState<boolean | null>(null);
  const { gist, ready } = useGist();
  const still = prefersReduced === null || !ready ? null : prefersReduced || gist;
  const [threeActive, setThreeActive] = useState(true);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const c = document.createElement("canvas");
    c.width = SCREEN_PX.w;
    c.height = SCREEN_PX.h;
    setScreenCanvas(c);
  }, []);

  useEffect(() => {
    if (still !== false || !screenCanvas) return;
    let raf = 0;
    let disposed = false;
    let clip: AsciiClip;
    const sctx = screenCanvas.getContext("2d")!;
    const octx = overlay.current!.getContext("2d")!;
    let vw = 0, vh = 0, dpr = 1;
    let lastFrame = -1, lastOverlayFrame = -1, lastDim = -1, lastThree = true;
    let mono = "ui-monospace, monospace";

    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      vw = window.innerWidth;
      vh = window.innerHeight;
      overlay.current!.width = vw * dpr;
      overlay.current!.height = vh * dpr;
      octx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lastOverlayFrame = -1;
    };

    const loop = (now: number) => {
      if (disposed) return;
      const el = wrap.current!;
      const rect = el.getBoundingClientRect();
      const total = rect.height - vh;
      const p = clamp(total > 0 ? -rect.top / total : 1);
      progress.current = p;
      const t = now / 1000;
      const fi = Math.floor(t * clip.fps) % clip.frames.length;

      // 1) lilies grow while the lid opens, then step back as the camera dives in
      // the stems are already planted when the page loads; scrolling grows them on
      bloom.set(0.22 + 0.78 * smooth(0.0, 0.42, p));
      bloomLate.set(0.18 + 0.82 * smooth(0.06, 0.46, p));
      if (liliesRef.current) liliesRef.current.style.opacity = String(1 - smooth(0.46, 0.62, p));

      // 2) the laptop screen: wakes the moment the lid lifts, wave already playing
      const dim = Math.round((1 - smooth(0.03, 0.13, p)) * 20) / 20;
      if (p < 0.88 && (fi !== lastFrame || dim !== lastDim)) {
        drawFrame(sctx, clip, clip.frames[fi], SCREEN_PX.w, SCREEN_PX.h, { paper: PAPER, ink: INK, dim: dim * 0.97, font: mono, wash: t });
        textureVersion.current++;
        lastDim = dim;
      }
      lastFrame = fi;

      // 3) hand-off from 3D to a crisp full-viewport 2D canvas; then the page just scrolls on
      const hand = smooth(0.8, 0.86, p);
      if (threeWrap.current) threeWrap.current.style.opacity = String(1 - hand);
      overlay.current!.style.opacity = String(hand);
      const wantThree = p < 0.9 && rect.bottom > 0;
      if (wantThree !== lastThree) {
        lastThree = wantThree;
        setThreeActive(wantThree);
      }
      if (hand > 0 && rect.bottom > 0 && fi !== lastOverlayFrame) {
        drawFrame(octx, clip, clip.frames[fi], vw, vh, { paper: PAPER, ink: INK, font: mono, wash: t });
        lastOverlayFrame = fi;
      }

      // 4) chrome
      if (hintRef.current) hintRef.current.style.opacity = String(1 - smooth(0, 0.06, p));
      if (skipRef.current) {
        const s = 1 - smooth(0.85, 0.92, p);
        skipRef.current.style.opacity = String(s);
        skipRef.current.style.pointerEvents = s > 0.2 ? "auto" : "none";
      }
      if (p > 0.995) {
        try { sessionStorage.setItem(SEEN_KEY, "1"); } catch { /* private mode */ }
      }
      raf = requestAnimationFrame(loop);
    };

    (async () => {
      clip = await loadClip();
      mono = getComputedStyle(document.body).getPropertyValue("--font-martian").trim() || mono;
      try { await document.fonts.load(`20px ${mono}`); } catch { /* fallback font is fine */ }
      if (disposed) return;
      resize();
      window.addEventListener("resize", resize);
      // returning visitor this session → land at the end of the intro
      let seen = false;
      try { seen = sessionStorage.getItem(SEEN_KEY) === "1"; } catch { /* ignore */ }
      if (seen && window.scrollY < 10) {
        const el = wrap.current!;
        scrollToTarget(el.offsetTop + el.offsetHeight - window.innerHeight, { immediate: true });
      }
      raf = requestAnimationFrame(loop);
    })();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [still, screenCanvas, bloom, bloomLate]);

  const skip = () => scrollToTarget("#about", { duration: 1.4 });

  return (
    <section
      id="intro"
      ref={wrap}
      aria-label="Intro"
      data-chapter="Intro"
      className={`relative ${prefersReduced ? "intro-static" : ""}`}
      style={{ height: "300vh" }}
    >
      <div className="intro-stage sticky top-0 h-svh w-full overflow-hidden">
        <h1 className="sr-only">Hayyina Attaqiyya, UI/UX designer and software developer</h1>

        {/* lilies grow beside the laptop (behind the 3D canvas) */}
        <div ref={liliesRef} aria-hidden className="intro-chrome pointer-events-none absolute inset-0">
          <AsciiLily
            stem
            progress={bloom}
            label=""
            className="absolute bottom-[3%] left-[-3%] w-[46vw] max-w-[520px] md:-bottom-[6%] md:left-[2%] md:w-[30vw]"
          />
          <AsciiLily
            stem
            flip
            progress={bloomLate}
            label=""
            className="absolute bottom-[1%] right-[-3%] w-[38vw] max-w-[380px] opacity-90 md:-bottom-[10%] md:right-[3%] md:w-[22vw]"
          />
        </div>

        {still === false && screenCanvas && (
          <div ref={threeWrap} className="intro-chrome absolute inset-0" aria-hidden>
            <LaptopCanvas progress={progress} screenCanvas={screenCanvas} textureVersion={textureVersion} active={threeActive} />
          </div>
        )}

        <canvas ref={overlay} aria-hidden className="intro-chrome pointer-events-none absolute inset-0 h-full w-full opacity-0" />

        {/* name + scroll cue while the laptop is closed */}
        <div ref={hintRef} className="intro-chrome pointer-events-none absolute inset-x-0 top-[9%] px-5 text-center">
          <TypeText segments={profile.hello} className="display text-4xl text-ink md:text-6xl" speed={70} delay={400} />
          <TypeText
            segments={profile.intro}
            className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-ink-2 md:text-xl"
            speed={24}
            delay={1700}
            caret="stay"
          />
          <p className="mt-6 inline-flex items-center gap-1.5 text-sm text-ink-3">
            Scroll to open <Arrow dir="down" className="blink" />
          </p>
        </div>

        <button
          ref={skipRef}
          onClick={skip}
          className="intro-chrome absolute bottom-5 right-4 z-20 inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-4 py-2 text-sm text-ink-2 transition-colors hover:border-ink hover:text-ink md:bottom-8 md:right-8"
        >
          Skip intro <Arrow dir="right" />
        </button>
      </div>

      {/* the gist / reduced motion: a plain hero, no animation */}
      <div className="intro-hero">
        <HeroContent />
      </div>
    </section>
  );
}
