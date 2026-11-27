"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { gallery, type GalleryItem } from "@/data/experience";
import { SectionHeader } from "@/components/ui";

const orgs = ["All", ...Array.from(new Set(gallery.map((g) => g.org)))];

function Tile({ item, onOpen, i }: { item: GalleryItem; onOpen: () => void; i: number }) {
  const rot = [-2, 1.5, -1, 2.5, -1.5, 1][i % 6];
  return (
    <motion.button
      layout
      onClick={onOpen}
      initial={{ opacity: 0, y: 30, rotate: rot }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ rotate: 0, scale: 1.03, zIndex: 5 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="relative mb-6 block w-full break-inside-avoid rounded-md bg-white p-2 text-left shadow-[0_10px_28px_-16px_rgba(46,58,44,0.45)]"
      aria-label={`Open ${item.title}`}
    >
      {/* washi tape */}
      <span
        aria-hidden
        className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-[-4deg] rounded-sm opacity-80"
        style={{ background: i % 2 ? "rgba(239,159,179,.55)" : "rgba(143,168,116,.5)" }}
      />
      {item.src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={item.src} alt={item.title} loading="lazy" className="w-full rounded-sm" style={{ aspectRatio: `1 / ${item.ratio}` }} />
      ) : (
        <div className="grid w-full place-items-center rounded-sm" style={{ aspectRatio: `1 / ${item.ratio}`, background: item.tint }}>
          <span className="font-mono text-xs text-ink-faint">your design here</span>
        </div>
      )}
      <div className="flex items-baseline justify-between gap-2 px-1 pb-1 pt-2">
        <span className="text-sm text-ink">{item.title}</span>
        <span className="shrink-0 font-mono text-[10px] text-ink-faint">{item.year}</span>
      </div>
    </motion.button>
  );
}

export default function Playground() {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState<GalleryItem | null>(null);
  const list = gallery.filter((g) => filter === "All" || g.org === filter);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section id="playground" data-story className="relative scroll-mt-24 overflow-hidden border-t border-line bg-paper-warm py-24 md:py-36">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <SectionHeader
          index="04"
          label="playground"
          title={
            <>
              the <span className="italic text-strawberry-deep">scrapbook</span>
            </>
          }
          note="Graphic design for campaigns, organizations and fun — posters, carousels, merch and late-night experiments."
        />

        <div className="mb-10 flex flex-wrap gap-2">
          {orgs.map((o) => (
            <button
              key={o}
              onClick={() => setFilter(o)}
              className={`rounded-full px-4 py-2 font-mono text-xs ring-1 transition-all ${
                filter === o ? "bg-strawberry text-ink ring-strawberry" : "text-ink-soft ring-line hover:-translate-y-0.5 hover:text-ink"
              }`}
            >
              {o.toLowerCase()}
            </button>
          ))}
        </div>

        <motion.div layout className="columns-2 gap-6 md:columns-3 lg:columns-4">
          {list.map((g, i) => (
            <Tile key={g.title} item={g} i={i} onOpen={() => setOpen(g)} />
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] grid place-items-center bg-ink/40 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
            aria-label={open.title}
          >
            <motion.figure
              initial={{ scale: 0.9, rotate: -3, y: 20 }}
              animate={{ scale: 1, rotate: 0, y: 0 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              className="max-h-[88vh] w-full max-w-2xl overflow-auto rounded-lg bg-white p-3"
              onClick={(e) => e.stopPropagation()}
            >
              {open.src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={open.src} alt={open.title} className="w-full rounded" />
              ) : (
                <div className="grid w-full place-items-center rounded" style={{ aspectRatio: `1 / ${open.ratio}`, background: open.tint }}>
                  <span className="font-mono text-sm text-ink-faint">your design here</span>
                </div>
              )}
              <figcaption className="flex items-center justify-between px-1 pt-3">
                <span>
                  <span className="font-serif text-2xl italic text-ink">{open.title}</span>
                  <span className="ml-3 font-mono text-xs text-ink-soft">
                    {open.org} · {open.year}
                  </span>
                </span>
                <button onClick={() => setOpen(null)} className="rounded-full px-3 py-1 font-mono text-xs text-ink-soft ring-1 ring-line hover:text-ink">
                  close ✕
                </button>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
