"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Design-tool chrome for the long scroll, desktop only and story mode only:
 *  - a ruler down the left edge whose ticks travel with the page, with a lily marker at mid-viewport;
 *  - a small status bar (bottom-left): current chapter, an ASCII progress bar and live coordinates.
 * Chapters come from `[data-chapter]` sections in document order.
 */
type ScrollState = { show: boolean; chapter: string; index: number; count: number; pct: number; y: number; vw: number; vh: number };

function useScrollState(onFrame?: (y: number) => void) {
  const [state, setState] = useState<ScrollState>({ show: false, chapter: "", index: 0, count: 0, pct: 0, y: 0, vw: 0, vh: 0 });
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const sections = [...document.querySelectorAll<HTMLElement>("[data-chapter]")].filter((s) => s.offsetParent !== null || s.getClientRects().length);
      const mid = window.innerHeight * 0.45;
      let idx = 0;
      sections.forEach((s, i) => {
        if (s.getBoundingClientRect().top < mid) idx = i;
      });
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      const intro = document.getElementById("intro");
      const pastIntro = !intro || intro.getBoundingClientRect().bottom < window.innerHeight * 0.5;
      setState({
        show: pastIntro,
        chapter: sections[idx]?.dataset.chapter ?? "",
        index: idx,
        count: sections.length,
        pct: max > 0 ? y / max : 0,
        y,
        vw: window.innerWidth,
        vh: window.innerHeight,
      });
      onFrame?.(y);
    };
    const req = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", req, { passive: true });
    window.addEventListener("resize", req);
    return () => {
      window.removeEventListener("scroll", req);
      window.removeEventListener("resize", req);
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return state;
}

/** Compact status for the header band: chapter, ASCII progress bar, percentage. */
export function StatusChip() {
  const s = useScrollState();
  const cells = 14;
  const filled = Math.round(s.pct * cells);
  return (
    <p
      data-story
      aria-hidden
      className={`hidden items-center gap-3 font-mono text-[10px] leading-none text-ink-2 transition-opacity duration-500 xl:flex ${s.show ? "opacity-100" : "opacity-0"}`}
    >
      <span className="inline-flex items-center gap-1.5 text-ink">
        <span className="h-1.5 w-1.5 rounded-full bg-lily" />
        {s.chapter}
      </span>
      <span>
        [<span className="text-leaf">{"#".repeat(filled)}</span>
        <span className="text-ink-4">{".".repeat(cells - filled)}</span>] {String(Math.round(s.pct * 100)).padStart(3, "0")}%
      </span>
    </p>
  );
}

export default function Inspector() {
  const ruler = useRef<HTMLDivElement>(null);
  const state = useScrollState((y) => {
    if (ruler.current) ruler.current.style.backgroundPositionY = `${-y}px`;
  });

  return (
    <div data-story aria-hidden className="pointer-events-none hidden lg:block">
      {/* ruler */}
      <div
        ref={ruler}
        className={`fixed bottom-0 left-0 top-0 z-40 w-[14px] border-r border-line bg-paper transition-opacity duration-500 ${state.show ? "opacity-100" : "opacity-0"}`}
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, var(--ink-4) 0 1px, transparent 1px 8px), repeating-linear-gradient(to bottom, var(--ink-3) 0 1px, transparent 1px 80px)",
          backgroundSize: "5px 100%, 10px 100%",
          backgroundRepeat: "repeat-y",
          backgroundPosition: "right 0 top 0, right 0 top 0",
        }}
      >
        <span className="absolute left-[14px] top-[45%] -translate-y-1/2 whitespace-nowrap border-y border-r border-lily bg-paper px-1 py-px font-mono text-[9px] leading-none text-lily-ink">
          {Math.round(state.y + state.vh * 0.45).toLocaleString("en-US")}
        </span>
        <span className="absolute right-0 top-[45%] h-px w-[14px] bg-lily" />
      </div>

    </div>
  );
}
