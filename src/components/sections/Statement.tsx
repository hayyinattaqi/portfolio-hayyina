"use client";

import { ResumeButton } from "@/components/Resume";
import { useRef, useState } from "react";
import { useMotionValueEvent } from "motion/react";
import { profile } from "@/data/profile";
import { span, useSceneProgress } from "@/components/scene";
import { scrollToTarget } from "@/components/SmoothScroll";
import Flora from "@/components/Flora";

// Words wrapped in * are the accent phrase.
const STATEMENT = "I design interfaces people understand, *then I build them* so they actually ship.";

export default function Statement() {
  const ref = useRef<HTMLElement>(null);
  const { progress, still } = useSceneProgress(ref);
  const [p, setP] = useState(() => progress.get());
  useMotionValueEvent(progress, "change", setP);
  const shown = still ? 1 : p;

  let accent = false;
  const words = STATEMENT.split(" ").map((raw) => {
    if (raw.startsWith("*")) accent = true;
    const w = { text: raw.replaceAll("*", ""), accent };
    if (raw.endsWith("*")) accent = false;
    return w;
  });
  const accentIndex: number[] = [];
  let accentCount = 0;
  words.forEach((w, i) => {
    if (w.accent) accentIndex[i] = accentCount++;
  });

  // words fill in over the first 60% of the track; the underline is drawn once the accent is lit;
  // the facts and actions land in the last stretch
  const fill = span(shown, 0.04, 0.6);
  const scribble = span(shown, 0.5, 0.68);
  const facts = span(shown, 0.68, 0.86);

  return (
    <section id="statement" ref={ref} data-chapter="Statement" aria-label="What I do" className="scene" style={{ height: "280vh" }}>
      <div className="scene-stage flex items-center">
        {/* a faint wash keeps the chapter from sitting on bare paper */}
        <div aria-hidden className="pointer-events-none absolute -right-[10%] top-[8%] h-[60vh] w-[50vw] rounded-full bg-blush/25 blur-[90px]" />
        <div aria-hidden className="pointer-events-none absolute -left-[12%] bottom-[2%] h-[46vh] w-[40vw] rounded-full bg-leaf-tint/70 blur-[90px]" />
        <Flora variant="vine" seed={8} cols={30} rows={44} fontSize={8} flip className="absolute right-0 top-[64px] hidden opacity-75 min-[1360px]:block" />

        <div className="relative mx-auto w-full max-w-6xl px-5 py-24 md:px-8">
            <p className="display max-w-5xl text-[clamp(2.4rem,6.4vw,5.6rem)]">
              {words.map((w, i) => {
                const lit = fill * words.length > i;
                return (
                  <span key={i} className={`relative transition-colors duration-300 ${lit ? (w.accent ? "text-lily" : "text-ink") : "text-ink/15"}`}>
                    {w.text}
                    {w.accent && (
                      // a hand-drawn stroke under each accent word, drawn word by word
                      <svg
                        aria-hidden
                        viewBox="0 0 100 20"
                        preserveAspectRatio="none"
                        className="pointer-events-none absolute -bottom-[0.14em] left-[-0.04em] h-[0.26em] w-[calc(100%+0.08em)] overflow-visible"
                        style={{ clipPath: `inset(-50% ${(1 - Math.min(1, Math.max(0, scribble * accentCount - accentIndex[i]))) * 100}% -50% 0)` }}
                      >
                        <path
                          d={i % 2 ? "M2 11 C 30 5, 62 15, 98 8" : "M2 9 C 34 15, 66 4, 98 12"}
                          fill="none"
                          stroke="var(--lily)"
                          strokeWidth="3.2"
                          strokeLinecap="round"
                          vectorEffect="non-scaling-stroke"
                          opacity={0.8}
                        />
                      </svg>
                    )}{" "}
                  </span>
                );
              })}
            </p>

          <div
            className="mt-14 grid gap-10 border-t border-ink/80 pt-6 md:grid-cols-[1.3fr_1fr] md:items-end"
            style={{ opacity: still ? 1 : facts, transform: `translateY(${(1 - facts) * 12}px)` }}
          >
            <dl className="grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-4">
              {[
                ["Studying", "Software Eng., UGM"],
                ["Class of", profile.education.years.split("—")[1]?.trim() ?? profile.education.years],
                ["GPA", profile.education.gpa],
                ["Based in", profile.location.split(",")[0]],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="mono-data text-ink-3">{k}</dt>
                  <dd className="mt-1.5 text-base font-medium text-ink">{v}</dd>
                </div>
              ))}
            </dl>

            <div data-story className="flex flex-col gap-4 md:items-end">
              <p className="mono-data inline-flex items-center gap-2 text-stem">
                <span aria-hidden className="h-1.5 w-1.5 animate-pulse rounded-full bg-stem" />
                {profile.status}
              </p>
              <div className="flex flex-wrap gap-2.5">
                <button
                  onClick={() => scrollToTarget("#works")}
                  className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-lily-ink"
                >
                  See selected work
                </button>
                <ResumeButton className="rounded-full border border-ink/25 bg-paper px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink">Resume</ResumeButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
