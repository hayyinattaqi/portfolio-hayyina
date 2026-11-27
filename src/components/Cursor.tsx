"use client";

import { useEffect, useRef } from "react";

/* A speech-bubble cursor ("View project") that follows the mouse over anything marked
   data-cursor="view". Mouse only: touch and keyboard users never see it, and the link text
   still says where it goes. Follows the pointer on a rAF, and re-checks the element under it on
   scroll, because the page can move under a still mouse. */

const LABELS: Record<string, string> = { view: "View project" };

export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const el = ref.current!;
    let x = -1;
    let y = -1;
    let target: Element | null = null;
    let recheck = false;
    let queued = false;
    let current: string | undefined;

    const frame = () => {
      queued = false;
      if (x < 0) return;
      if (recheck) target = document.elementFromPoint(x, y);
      recheck = false;
      const v = (target?.closest("[data-cursor]") as HTMLElement | null)?.dataset.cursor;
      if (v !== current) {
        current = v;
        if (v && label.current) label.current.textContent = LABELS[v] ?? v;
        el.classList.toggle("is-on", !!v);
        document.documentElement.classList.toggle("cursor-custom", !!v);
      }
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    const queue = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(frame);
      }
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      target = e.target as Element;
      recheck = false;
      queue();
    };
    const onScroll = () => {
      if (x < 0) return;
      recheck = true;
      queue();
    };
    const onLeave = () => {
      x = y = -1;
      current = undefined;
      el.classList.remove("is-on");
      document.documentElement.classList.remove("cursor-custom");
    };
    addEventListener("pointermove", onMove, { passive: true });
    addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      removeEventListener("pointermove", onMove);
      removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.documentElement.classList.remove("cursor-custom");
    };
  }, []);

  return (
    <div ref={ref} aria-hidden className="cursor-bubble">
      <svg viewBox="0 0 20 20" className="cursor-arrow">
        <path d="M5.75 18 2.62 2.04 17 9.92l-7.08 2.05Z" fill="#141414" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" />
      </svg>
      <span ref={label} className="cursor-label">
        View project
      </span>
    </div>
  );
}
