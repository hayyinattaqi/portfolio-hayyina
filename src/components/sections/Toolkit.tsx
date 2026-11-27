"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { toolkit, type Tool } from "@/data/experience";
import { works, type Work } from "@/data/works";
import { StatusBadge, hrefFor } from "@/components/WorkCard";
import Flora from "@/components/Flora";
import { FadeUp, SplitText } from "@/components/motion";

const usedIn = (t: Tool): Work[] => {
  const keys = t.match ?? [t.name];
  return works.filter((w) => keys.some((k) => w.tools.includes(k) || (w.tags as string[]).includes(k) || w.title === k));
};

/** Toolkit as a pipeline: design → frontend → backend. Every tool points at the projects it was used in. */
export default function Toolkit() {
  const lineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: lineRef, offset: ["start 85%", "start 35%"] });
  const line = useSpring(scrollYProgress, { stiffness: 160, damping: 30, mass: 0.4 });
  const [active, setActive] = useState<{ tool: Tool; side: string } | null>(null);
  const [pinned, setPinned] = useState(false);
  const projects = useMemo(() => (active ? usedIn(active.tool) : []), [active]);

  const enter = (tool: Tool, side: string) => !pinned && setActive({ tool, side });
  const leave = () => !pinned && setActive(null);
  const toggle = (tool: Tool, side: string) => {
    if (pinned && active?.tool === tool) {
      setPinned(false);
      setActive(null);
    } else {
      setPinned(true);
      setActive({ tool, side });
    }
  };

  return (
    <section id="toolkit" aria-labelledby="toolkit-title" data-chapter="Toolkit" className="relative overflow-hidden border-t border-line">
      <Flora variant="sprig" seed={21} cols={34} rows={56} fontSize={8} flip className="absolute right-0 bottom-0 hidden opacity-80 min-[1360px]:block" />
      <Flora variant="fern" seed={5} cols={32} rows={50} fontSize={8} className="absolute left-0 top-10 hidden opacity-60 min-[1360px]:block" />

      <div className="relative mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
        <SplitText as="h2" id="toolkit-title" text="Toolkit" className="display wdth-in text-[clamp(2.2rem,4.4vw,3.6rem)]" />
        <FadeUp delay={0.1}>
          <p className="mt-3 max-w-xl text-lg text-ink-2">
          Design first, then the code that ships it. Point at a tool to see the projects behind it.
          </p>
        </FadeUp>

        <div ref={lineRef} className="relative mt-14">
          {/* the pipeline: one rule through all three stages, drawn as you arrive */}
          <span aria-hidden className="absolute left-0 right-0 top-[5px] hidden h-px bg-line md:block" />
          <motion.span aria-hidden className="absolute left-0 right-0 top-[5px] hidden h-px origin-left bg-ink md:block" style={{ scaleX: line }} />

          <div className="grid gap-x-10 gap-y-12 md:grid-cols-3">
            {toolkit.map((group, gi) => (
              <div key={group.side} className="relative border-t border-ink pt-8 md:border-t-0">
                <span aria-hidden className="absolute left-0 top-0 hidden h-[11px] w-[11px] rounded-full border border-ink bg-paper md:block" />
                {gi < toolkit.length - 1 && (
                  <svg aria-hidden width="10" height="11" viewBox="0 0 10 11" className="absolute -right-[22px] top-0 hidden text-ink md:block">
                    <path d="M1 1l7 4.5L1 10" fill="none" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                )}
                <h3 className="text-2xl font-semibold tracking-[-0.015em] text-ink">{group.title}</h3>
                <p className="mt-1 text-ink-3">{group.note}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {group.items.map((tool) => {
                    const on = active?.tool === tool;
                    const dim = active && active.tool !== tool;
                    return (
                      <li key={tool.name}>
                        <button
                          onPointerEnter={(e) => e.pointerType === "mouse" && enter(tool, group.side)}
                          onPointerLeave={(e) => e.pointerType === "mouse" && leave()}
                          onFocus={() => enter(tool, group.side)}
                          onBlur={leave}
                          onClick={() => toggle(tool, group.side)}
                          aria-pressed={on && pinned}
                          aria-controls="toolkit-readout"
                          className={`inline-flex items-baseline gap-1.5 rounded-full px-3.5 py-2 text-[15px] transition-[background-color,color,box-shadow,opacity] duration-200 ${
                            on ? "bg-ink text-paper" : "text-ink ring-1 ring-inset ring-line hover:ring-ink/40"
                          } ${dim ? "opacity-45" : ""}`}
                        >
                          {tool.name}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* readout: where the tool under the pointer was used */}
        <div id="toolkit-readout" aria-live="polite" className="mt-14 min-h-[7.5rem] border-t border-ink pt-5">
          <AnimatePresence mode="wait" initial={false}>
            {active ? (
              <motion.div
                key={active.tool.name}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-4 md:grid-cols-[14rem_1fr]"
              >
                <p className="mono-data pt-1 text-ink-3">
                  <span className="text-ink">{active.tool.name}</span>
                  <br />
                  {projects.length ? "used in" : "practice & coursework"}
                </p>
                {projects.length ? (
                  <ul className="flex flex-wrap gap-x-8 gap-y-3">
                    {projects.map((w) => {
                      const href = hrefFor(w);
                      const inner = (
                        <>
                          <span className="font-semibold text-ink transition-colors group-hover:text-lily-ink">{w.title}</span>
                          <span className="text-sm text-ink-3">{w.role}</span>
                          <StatusBadge work={w} className="self-start" />
                        </>
                      );
                      return (
                        <li key={w.slug}>
                          {href ? (
                            w.caseStudy ? (
                              <Link href={href} className="group flex flex-col gap-1">
                                {inner}
                              </Link>
                            ) : (
                              <a href={href} target="_blank" rel="noreferrer" className="group flex flex-col gap-1">
                                {inner}
                              </a>
                            )
                          ) : (
                            <span className="flex flex-col gap-1">{inner}</span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <p className="text-ink-2">Not in a listed project yet; I use it in class and side work.</p>
                )}
              </motion.div>
            ) : (
              <motion.p key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mono-data pt-1 text-ink-3">
                point at a tool to see where I used it · click to pin it
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
