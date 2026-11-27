"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionValueEvent, useTransform } from "motion/react";
import AsciiLily from "@/components/AsciiLily";
import { span, useSceneProgress } from "@/components/scene";
import { ResumeButton } from "@/components/Resume";
import { scrollToTarget } from "@/components/SmoothScroll";

function Actions({ hidden }: { hidden?: boolean }) {
  return (
    <div className="mt-8 flex flex-wrap gap-2.5">
      <button
        tabIndex={hidden ? -1 : undefined}
        onClick={() => scrollToTarget("#works")}
        className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-lily-ink"
      >
        See selected work
      </button>
      <ResumeButton
        tabIndex={hidden ? -1 : undefined}
        className="rounded-full border border-ink/25 px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink"
      >
        Resume
      </ResumeButton>
    </div>
  );
}

const beats = [
  {
    label: "Who",
    title: "A software engineering student who sketches before she codes.",
    body: "I study Software Engineering at Sekolah Vokasi, Universitas Gadjah Mada. Most of my projects start in Figma with the people who will use them, and end in a browser.",
  },
  {
    label: "How I work",
    title: "Design and code in one head.",
    body: "Research, flows and interface design first; then I build the same thing in React and Next.js. Knowing both sides means fewer handoff gaps and designs that survive implementation.",
  },
  {
    label: "Beyond the screen",
    title: "I've also run the campaign around the product.",
    body: "As Head of Marketing for Tech Enthusiast Day I led a 12-person team; my Impact Circle campaign for AIESEC reached 35K+ accounts and brought in 200+ registrations.",
  },
];

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const { progress, still } = useSceneProgress(ref);
  const bloom = useTransform(progress, (p) => span(p, 0.0, 0.7));
  const [p, setP] = useState(() => progress.get());
  useMotionValueEvent(progress, "change", setP);
  // the first value doesn't fire a change event (e.g. landing exactly at the top)
  useEffect(() => setP(progress.get()), [progress]);
  const active = still ? -1 : Math.min(beats.length - 1, Math.floor(span(p, 0.08, 0.95) * beats.length));

  return (
    <section id="about" ref={ref} aria-labelledby="about-title" data-chapter="About" className="scene scroll-mt-20" style={{ height: "340vh" }}>
      <div className="scene-stage">
        <div className="mx-auto grid h-full max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-[1.05fr_1fr] md:gap-16 md:px-8">
          <div className="relative md:order-2">
            <div aria-hidden className="pointer-events-none absolute left-[10%] top-[8%] h-[55%] w-[80%] rounded-full bg-blush/30 blur-[80px]" />
            <div aria-hidden className="pointer-events-none absolute bottom-[6%] left-[20%] h-[40%] w-[50%] rounded-full bg-leaf-tint/80 blur-[70px]" />
            <AsciiLily stem stemLength={0.55} progress={bloom} className="relative mx-auto w-[min(100%,46svh)]" />
          </div>

          <div className="relative md:order-1">
            <h2 id="about-title" className="sr-only">
              About Hayyina
            </h2>

            {/* scrolling story: one beat at a time; the gist shows them all */}
            <div className={still ? "space-y-12" : "relative min-h-[27rem]"}>
              {beats.map((b, i) => {
                const on = still || i === active;
                return (
                  <article
                    key={b.label}
                    aria-hidden={!on && !still ? true : undefined}
                    className={`${still ? "" : "absolute inset-x-0 top-0"} transition-[opacity,transform,filter] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
                      on ? "translate-y-0 opacity-100 blur-0" : `${i < active ? "-translate-y-4" : "translate-y-4"} pointer-events-none opacity-0 blur-[2px]`
                    }`}
                  >
                    <h3 className="display text-[clamp(2rem,4.2vw,3.5rem)]">{b.title}</h3>
                    <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-ink-2">{b.body}</p>
                    {!still && <Actions hidden={!on} />}
                  </article>
                );
              })}
            </div>

            {still && <Actions />}

            {!still && (
              <ol aria-hidden className="mt-8 flex gap-2">
                {beats.map((b, i) => (
                  <li key={b.label} className="h-0.5 w-10 overflow-hidden bg-line">
                    <span
                      className="block h-full bg-ink transition-transform duration-500"
                      style={{ transform: `scaleX(${i < active ? 1 : i === active ? 1 : 0})`, transformOrigin: "left" }}
                    />
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
