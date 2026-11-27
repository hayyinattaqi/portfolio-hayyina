"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { filters, works, type Work } from "@/data/works";
import { features } from "@/data/features";
import FeaturedCard from "@/components/FeaturedCard";
import { FadeUp, SplitText } from "@/components/motion";
import { useGist } from "@/components/GistMode";
import { CardFace, CardLink, StatusBadge, TypeTags, hrefFor } from "@/components/WorkCard";
import { Arrow } from "@/components/Icon";
import Flora from "@/components/Flora";

export { StatusBadge, TypeTags };

/* ───────── selected work ─────────
   The projects with a case study, as big hover cards (components/FeaturedCard.tsx). */

function Featured() {
  const list = works.filter((w) => features[w.slug]);
  return (
    <section id="works" aria-labelledby="works-title" data-chapter="Selected work" className="relative pb-24 pt-28 md:pb-32 md:pt-36">
      <Flora variant="fern" seed={7} cols={30} rows={56} fontSize={8} className="absolute left-0 top-40 hidden opacity-60 min-[1360px]:block" />
      <div className="mx-auto w-full max-w-[868px] px-4 md:px-0">
        <SplitText as="h2" id="works-title" text="Selected work" className="display wdth-in text-[clamp(2.4rem,5.4vw,4.6rem)]" />
        <FadeUp delay={0.15}>
          <p className="mt-3 max-w-xl text-lg text-ink-2">Web and interface projects, from research to a shipped screen.</p>
        </FadeUp>
        <ul className="mt-12 flex flex-col gap-6" aria-label="Selected projects">
          {list.map((w, i) => (
            <li key={w.slug}>
              <FeaturedCard work={w} feature={features[w.slug]} index={i} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────── everything: list or cards ───────── */

type View = "list" | "cards";

function ViewToggle({ view, setView }: { view: View; setView: (v: View) => void }) {
  return (
    <div role="radiogroup" aria-label="View as" className="relative flex rounded-full p-1 ring-1 ring-inset ring-line">
      {(["list", "cards"] as View[]).map((v) => (
        <button
          key={v}
          role="radio"
          aria-checked={view === v}
          onClick={() => setView(v)}
          className={`relative z-10 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm transition-colors ${view === v ? "text-paper" : "text-ink-2 hover:text-ink"}`}
        >
          {view === v && (
            <motion.span layoutId="view-pill" className="absolute inset-0 -z-10 rounded-full bg-ink" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
          )}
          <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4">
            {v === "list" ? (
              <path d="M1 3h12M1 7h12M1 11h12" />
            ) : (
              <>
                <rect x="1" y="1.5" width="5" height="4.5" rx="0.8" />
                <rect x="8" y="1.5" width="5" height="4.5" rx="0.8" />
                <rect x="1" y="8" width="5" height="4.5" rx="0.8" />
                <rect x="8" y="8" width="5" height="4.5" rx="0.8" />
              </>
            )}
          </svg>
          {v === "list" ? "List" : "Cards"}
        </button>
      ))}
    </div>
  );
}

function Row({ w }: { w: Work }) {
  const href = hrefFor(w);
  const row = (
    <div className="grid grid-cols-[3.5rem_1fr_auto] items-baseline gap-x-4 gap-y-2 py-5 md:grid-cols-[4.5rem_minmax(0,1.3fr)_minmax(0,1fr)_9rem_1.5rem] md:items-center">
      <span className="mono-data text-ink-3">{w.year}</span>
      <span className="min-w-0">
        <span className="block text-xl font-semibold tracking-[-0.01em] text-ink transition-colors group-hover:text-lily-ink">{w.title}</span>
        <span className="mt-1 block truncate text-sm text-ink-3">{w.role}</span>
      </span>
      <TypeTags tags={w.tags} className="col-span-3 col-start-2 md:col-span-1 md:col-start-auto" />
      <span className="col-start-3 row-start-1 md:col-start-auto md:row-start-auto">
        <StatusBadge work={w} />
      </span>
      <span aria-hidden className="hidden text-ink-4 transition-[color,transform] group-hover:translate-x-1 group-hover:text-ink md:block">
        {href ? <Arrow dir={w.caseStudy ? "right" : "up-right"} /> : null}
      </span>
    </div>
  );
  if (!href) return row;
  return w.caseStudy ? (
    <Link href={href} className="group block">
      {row}
    </Link>
  ) : (
    <a href={href} target="_blank" rel="noreferrer" className="group block">
      {row}
    </a>
  );
}

const DEAL_TILT = [-7, 5, -3, 8, -5, 4, -8, 6];

function Index() {
  const { gist } = useGist();
  const [view, setView] = useState<View>("cards");
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  useEffect(() => setView(gist ? "list" : "cards"), [gist]);
  const count = (f: (typeof filters)[number]) => (f === "All" ? works.length : works.filter((w) => w.tags.includes(f)).length);
  const list = works.filter((w) => filter === "All" || w.tags.includes(filter));

  return (
    <div className="relative z-10 border-t border-ink bg-paper">
      <Flora variant="vine" seed={12} cols={32} rows={60} fontSize={8} flip className="absolute right-0 top-0 hidden opacity-70 min-[1360px]:block" />
      <div className="relative mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SplitText as="h3" text="Everything I've made" className="display text-[clamp(1.8rem,3.4vw,2.8rem)]" />
            <p className="mt-2 text-ink-2">Design, code, campaigns and coursework: {works.length} projects.</p>
          </div>
          <ViewToggle view={view} setView={setView} />
        </div>

        <div className="mt-8 flex flex-wrap gap-1.5" role="group" aria-label="Filter by discipline">
          {filters.map((c) => (
            <button
              key={c}
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
              className={`rounded-full px-3 py-1.5 text-sm transition-colors ${
                filter === c ? "bg-ink text-paper" : "text-ink-2 ring-1 ring-inset ring-line hover:text-ink hover:ring-ink/30"
              }`}
            >
              {c} <span className="mono-data opacity-60">{count(c)}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {view === "list" ? (
            <motion.ul
              key="list"
              className="mt-10 border-t border-line"
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
            >
              <AnimatePresence initial={false} mode="popLayout">
                {list.map((w, i) => (
                  <motion.li
                    key={w.slug}
                    layout
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0, transition: { delay: i * 0.035, duration: 0.4, ease: [0.22, 1, 0.36, 1] } }}
                    exit={{ opacity: 0, transition: { duration: 0.15 } }}
                    className="border-b border-line"
                  >
                    <Row w={w} />
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          ) : (
            <motion.ul
              key="cards"
              className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
            >
              <AnimatePresence initial={false} mode="popLayout">
                {list.map((w, i) => (
                  <motion.li
                    key={w.slug}
                    layout
                    // dealt from a pile: each card arrives tilted and settles flat
                    initial={{ opacity: 0, y: -40, rotate: DEAL_TILT[i % 8], scale: 0.92 }}
                    animate={{ opacity: 1, y: 0, rotate: 0, scale: 1, transition: { delay: i * 0.05, type: "spring", stiffness: 260, damping: 26 } }}
                    exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.15 } }}
                  >
                    <CardLink
                      work={w}
                      className="aspect-[1.22] rounded-[6px] shadow-[0_14px_30px_-22px_rgba(40,30,20,0.45),0_2px_4px_-2px_rgba(40,30,20,0.12)] transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1.5"
                    >
                      <CardFace work={w} index={works.indexOf(w)} />
                    </CardLink>
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function Works() {
  return (
    <>
      <Featured />
      <Index />
    </>
  );
}
