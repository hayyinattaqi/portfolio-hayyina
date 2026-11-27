"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import { caseSections, gistSections, type CaseSection, type Work } from "@/data/works";
import { useGist } from "@/components/GistMode";
import { scrollToTarget } from "@/components/SmoothScroll";
import Blocks from "@/components/case/Blocks";
import { Icon } from "@/components/icons";
import { CountUp, FadeUp, SplitText } from "@/components/motion";

export default function CaseBody({ work }: { work: Work }) {
  const { gist, setGist } = useGist();
  const cs = work.caseStudy!;
  const present = useMemo(() => caseSections.filter((s) => cs.sections[s.key]), [cs]);
  const shown = useMemo(() => (gist ? present.filter((s) => gistSections.includes(s.key)) : present), [gist, present]);
  const hiddenCount = present.length - shown.length;
  const [active, setActive] = useState<string>(shown[0]?.key ?? "");

  useEffect(() => {
    const onScroll = () => {
      let current = shown[0]?.key ?? "";
      for (const s of shown) {
        const el = document.getElementById(s.key);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.35) current = s.key;
      }
      // at the very bottom, the last section wins even if it's short
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = shown.at(-1)?.key ?? current;
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [shown]);

  return (
    <section className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-12 px-4 pb-24 md:grid-cols-[200px_minmax(0,1fr)] md:gap-16 md:px-8">
      {/* phones: the section labels ride under the header as a scrollable row */}
      <nav aria-label="On this page" className="sticky top-[57px] z-30 -mx-4 border-b border-line bg-paper md:hidden">
        <ol className="flex gap-5 overflow-x-auto px-4 py-3 text-sm [scrollbar-width:none]">
          {shown.map((s) => (
            <li key={s.key} className="shrink-0">
              <a
                href={`#${s.key}`}
                aria-current={active === s.key ? "location" : undefined}
                className={`inline-flex items-center gap-1.5 ${active === s.key ? "font-semibold text-ink" : "text-ink-3"}`}
              >
                <Icon name={s.key} className="text-[15px]" />
                {s.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <nav aria-label="On this page" className="hidden md:block">
        <ol className="sticky top-28 space-y-4">
          {shown.map((s) => {
            const on = active === s.key;
            return (
              <li key={s.key}>
                <a
                  href={`#${s.key}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToTarget(`#${s.key}`);
                    history.replaceState(null, "", `#${s.key}`);
                  }}
                  aria-current={on ? "location" : undefined}
                  className={`relative flex items-center gap-2.5 text-[15px] transition-colors duration-300 ${
                    on ? "font-semibold text-ink" : "text-ink-3 hover:text-ink-2"
                  }`}
                >
                  {on && (
                    <motion.span
                      layoutId="toc-caret"
                      aria-hidden
                      className="absolute -left-4 h-4 w-0.5 rounded-full bg-lily"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <Icon name={s.key} className={`text-[17px] transition-colors duration-300 ${on ? "text-lily-ink" : ""}`} />
                  {s.label}
                </a>
              </li>
            );
          })}
        </ol>
      </nav>

      <article className="min-w-0 space-y-24 md:space-y-32">
        {shown.map((s) => {
          const sec = cs.sections[s.key] as CaseSection;
          return (
            <section key={s.key} id={s.key} aria-labelledby={`${s.key}-title`} className="scroll-mt-32 md:scroll-mt-28">
              <SplitText as="h2" id={`${s.key}-title`} text={sec.title} className="display max-w-[22ch] text-[clamp(2rem,4vw,3.25rem)] leading-[1.02]" />
              <Blocks body={sec.body} />

              {s.key === "tldr" && (
                <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-6 sm:grid-cols-4">
                  {(
                    [
                      ["role", work.role],
                      ["timeline", cs.timeline],
                      ["team", work.team],
                      ["tools", work.tools.join(", ")],
                    ] as const
                  ).map(([k, v], i) => (
                    <FadeUp key={k} delay={i * 0.07} y={14}>
                      <dt className="mono-data inline-flex items-center gap-1.5 text-ink-3">
                        <Icon name={k} className="text-[14px]" />
                        {k}
                      </dt>
                      <dd className="mt-1.5 text-sm leading-snug text-ink">{v}</dd>
                    </FadeUp>
                  ))}
                </dl>
              )}

              {sec.stats && (
                <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-3">
                  {sec.stats.map((st, k) => (
                    <FadeUp key={`${st.label}-${k}`} delay={k * 0.08} y={20} className="flex flex-col-reverse border-t border-ink pt-3">
                      <dt className="mono-data mt-2 text-ink-2">{st.label}</dt>
                      <dd className="display text-5xl tabular-nums">
                        <CountUp value={st.value} />
                      </dd>
                    </FadeUp>
                  ))}
                </dl>
              )}

              {sec.media && (
                <div className="mt-10 space-y-8">
                  {sec.media.map((m) => (
                    <figure key={m.src}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={m.src} alt={m.alt} className="w-full rounded-md border border-line" loading="lazy" />
                      {m.caption && <figcaption className="mt-3 text-sm text-ink-3">{m.caption}</figcaption>}
                    </figure>
                  ))}
                </div>
              )}
            </section>
          );
        })}

        {gist && hiddenCount > 0 && (
          <aside className="rounded-md bg-paper-2 px-6 py-6 md:px-8">
            <p className="text-2xl font-semibold tracking-[-0.02em] text-ink">That was the gist.</p>
            <p className="mt-2 text-ink-2">
              The {present
                .filter((s) => !gistSections.includes(s.key))
                .map((s) => s.label.toLowerCase())
                .join(", ")
                .replace(/, ([^,]*)$/, " and $1")}{" "}
              are one switch away.
            </p>
            <button
              onClick={() => setGist(false)}
              className="mt-5 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-transform hover:bg-lily-ink"
            >
              Read the whole story
            </button>
          </aside>
        )}
      </article>
    </section>
  );
}
