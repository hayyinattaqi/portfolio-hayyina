"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useTransform } from "motion/react";
import { gallery, type GalleryItem } from "@/data/experience";
import { useSceneProgress } from "@/components/scene";
import Flora from "@/components/Flora";
import { FadeUp, SplitText } from "@/components/motion";

/** Graphic-design gallery: the page pins and the strip travels sideways. Story-only (hidden in the gist). */
export default function Gallery() {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [overflow, setOverflow] = useState(0);
  const [open, setOpen] = useState<GalleryItem | null>(null);
  const { progress, still } = useSceneProgress(ref);
  const x = useTransform(progress, (p) => -p * overflow);

  useEffect(() => {
    const measure = () => setOverflow(Math.max(0, (track.current?.scrollWidth ?? 0) - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track.current!);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const show = (g: GalleryItem) => {
    setOpen(g);
    dialog.current?.showModal();
  };

  return (
    <section
      id="gallery"
      data-story
      ref={ref}
      aria-labelledby="gallery-title"
      data-chapter="Graphic design"
      className="scene border-t border-line"
      style={{ height: still ? "auto" : `calc(100svh + ${overflow}px)` }}
    >
      <div className="scene-stage flex flex-col justify-center">
        <Flora variant="grass" seed={17} className="absolute inset-x-0 bottom-0 h-[90px] opacity-55" />
        <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
            <SplitText as="h2" id="gallery-title" text="Graphic design" className="display wdth-in text-[clamp(2.4rem,5vw,4.2rem)]" />
          <FadeUp delay={0.1}>
            <p className="mt-3 max-w-xl text-lg text-ink-2">Campaign visuals, posters and merch for the organisations I work with.</p>
          </FadeUp>
        </div>

        <motion.div
          ref={track}
          style={{ x: still ? 0 : x }}
          className={`mt-10 flex w-max items-end gap-5 px-5 md:gap-7 md:px-[max(2rem,calc((100vw-72rem)/2+2rem))] ${still ? "max-w-full overflow-x-auto pb-4" : ""}`}
        >
          {gallery.map((g, i) => (
            <button
              key={g.title}
              onClick={() => show(g)}
              style={{ ["--tilt" as string]: `${[-1.6, 1.1, -0.6, 1.8, -1.2, 0.7, -1.9, 1.3][i % 8]}deg` }}
              className="group w-[min(62vw,300px)] shrink-0 rotate-[var(--tilt)] bg-paper p-2.5 pb-3 text-left shadow-[0_14px_30px_-20px_rgba(40,30,20,0.45),0_2px_4px_-2px_rgba(40,30,20,0.15)] transition-[rotate,translate] duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1.5 hover:rotate-0 md:w-[320px]"
              aria-label={`Open ${g.title}`}
            >
              {g.src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={g.src}
                  alt={g.title}
                  loading="lazy"
                  className="w-full object-cover"
                  style={{ aspectRatio: `1 / ${Math.min(g.ratio, 1.4)}` }}
                />
              ) : (
                <div
                  className="grid w-full place-items-center bg-paper-2 ring-1 ring-inset ring-line"
                  style={{ aspectRatio: `1 / ${Math.min(g.ratio, 1.4)}` }}
                >
                  <span className="mono-data text-ink-4">design pending</span>
                </div>
              )}
              <span className="mt-3 flex items-baseline justify-between gap-3">
                <span className="text-sm font-medium text-ink">{g.title}</span>
                <span className="mono-data shrink-0 text-ink-3">{g.year}</span>
              </span>
              <span className="block text-sm text-ink-3">{g.org}</span>
            </button>
          ))}
        </motion.div>
      </div>

      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        className="m-auto max-h-[90vh] w-[min(92vw,760px)] rounded-md bg-paper p-0 backdrop:bg-ink/50"
      >
        {open && (
          <figure className="p-3">
            {open.src ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={open.src} alt={open.title} className="w-full rounded-[4px]" />
            ) : (
              <div className="grid w-full place-items-center rounded-[4px] bg-paper-2" style={{ aspectRatio: `1 / ${open.ratio}` }}>
                <span className="mono-data text-ink-3">design pending</span>
              </div>
            )}
            <figcaption className="flex items-center justify-between gap-4 px-1 pt-3">
              <span>
                <span className="font-semibold text-ink">{open.title}</span>
                <span className="mono-data ml-3 text-ink-3">
                  {open.org} · {open.year}
                </span>
              </span>
              <button
                onClick={() => dialog.current?.close()}
                className="rounded-full px-3 py-1.5 text-sm text-ink-2 ring-1 ring-inset ring-line hover:text-ink"
              >
                Close
              </button>
            </figcaption>
          </figure>
        )}
      </dialog>
    </section>
  );
}
