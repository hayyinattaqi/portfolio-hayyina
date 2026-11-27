"use client";

import { motion } from "motion/react";
import { useRef, type ReactNode } from "react";

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({ index, label, title, note }: { index: string; label: string; title: ReactNode; note?: ReactNode }) {
  return (
    <Reveal className="mb-10 md:mb-14">
      <p className="section-label">
        <span className="text-strawberry-deep">{index}</span> / {label}
      </p>
      <h2 className="mt-3 font-serif text-5xl leading-[0.95] text-ink md:text-7xl">{title}</h2>
      {note && <p className="mt-4 max-w-xl text-ink-soft">{note}</p>}
    </Reveal>
  );
}

/** Tilts its child toward the pointer. */
export function Tilt({ children, className, max = 7 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * max}deg) rotateX(${-y * max}deg) translateY(-4px)`;
  };
  const reset = () => {
    if (ref.current) ref.current.style.transform = "";
  };
  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className={className}
      style={{ transition: "transform 300ms cubic-bezier(.22,1,.36,1)", transformStyle: "preserve-3d" }}
    >
      {children}
    </div>
  );
}

/** Repeating ASCII texture used for placeholder covers. */
export function AsciiTexture({ glyph, tint, className }: { glyph: string; tint: string; className?: string }) {
  const row = `${glyph} · ${glyph} : ${glyph} . `.repeat(18);
  return (
    <div className={`relative overflow-hidden ${className ?? ""}`} style={{ background: tint }} aria-hidden>
      <div className="absolute inset-0 select-none whitespace-pre font-mono text-[11px] leading-[16px] text-ink/10">
        {Array.from({ length: 48 }, (_, i) => (
          <div key={i} style={{ transform: `translateX(${(i % 2) * -12}px)` }}>
            {row}
          </div>
        ))}
      </div>
      <div className="absolute inset-0 grid place-items-center">
        <span className="rounded-full bg-paper px-3 py-1.5 font-mono text-xs text-ink-3 ring-1 ring-inset ring-line">cover pending</span>
      </div>
    </div>
  );
}
