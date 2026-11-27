"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { experience } from "@/data/experience";
import Flora from "@/components/Flora";
import { FadeUp, SplitText } from "@/components/motion";

export default function Experience() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 60%"] });
  const line = useSpring(scrollYProgress, { stiffness: 160, damping: 30, mass: 0.4 });

  return (
    <section id="experience" aria-labelledby="exp-title" data-chapter="Experience" className="relative overflow-hidden border-t border-line">
      <Flora variant="fern" seed={14} cols={32} rows={70} fontSize={8} flip className="absolute right-0 bottom-0 hidden opacity-65 min-[1360px]:block" />
      <Flora variant="vine" seed={3} cols={30} rows={48} fontSize={8} className="absolute left-0 top-0 hidden opacity-60 min-[1360px]:block" />
      <div className="relative mx-auto max-w-6xl px-5 py-28 md:px-8 md:py-40">
          <SplitText as="h2" id="exp-title" text="Experience" className="display wdth-in text-[clamp(2.6rem,6vw,5rem)]" />
        <FadeUp delay={0.1}>
          <p className="mt-4 max-w-xl text-lg text-ink-2">Leading people and shipping campaigns, alongside my degree.</p>
        </FadeUp>

        <div className="mt-16 grid gap-16 lg:grid-cols-[1fr_17rem]">
          <ol ref={listRef} className="relative">
            {/* the timeline draws itself as you read down it */}
            <span aria-hidden className="absolute bottom-2 left-[5px] top-2 w-px bg-line" />
            <motion.span
              aria-hidden
              className="absolute bottom-2 left-[5px] top-2 w-px origin-top bg-ink"
              style={{ scaleY: line }}
            />
            {experience.map((e) => (
              <li key={e.org + e.role} className="relative grid gap-x-10 gap-y-3 pb-14 pl-9 last:pb-0 md:grid-cols-[11rem_1fr]">
                <span aria-hidden className="absolute left-0 top-2 h-[11px] w-[11px] rounded-full border border-ink bg-paper" />
                <p className="mono-data pt-1 text-ink-3">{e.period}</p>
                <div>
                  <h3 className="text-2xl font-semibold tracking-[-0.015em] text-ink">{e.role}</h3>
                  <p className="mt-1 text-ink-2">{e.org}</p>
                  <p className="mt-4 max-w-[60ch] leading-relaxed text-ink">{e.blurb}</p>
                  <ul className="mt-3 max-w-[60ch] space-y-1.5 text-ink-2">
                    {e.points.map((pt) => (
                      <li key={pt} className="grid grid-cols-[1rem_1fr]">
                        <span aria-hidden className="text-ink-4">–</span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>

        </div>
      </div>
    </section>
  );
}
