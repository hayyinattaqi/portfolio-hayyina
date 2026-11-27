"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, type CSSProperties } from "react";
import type { Work } from "@/data/works";
import type { Feature, ShotPose, Sticker, StickerPose } from "@/data/features";
import { SolidIcon } from "@/components/icons";

/* A featured project card (inspired by xiaoyanghu.com/#project): title, blurb and pills on top, screens
   below. On hover a colour wash rises from the bottom, the screens grow and shift, and stickers that
   were tucked in at the edges grow, turn and land on the corners. All motion is CSS (.fc in globals.css). */

const shotVars = (rest: ShotPose, hover: ShotPose) =>
  ({
    "--t0": rest[0],
    "--l0": rest[1],
    "--w0": rest[2],
    "--r0": `${rest[3] ?? 0}deg`,
    "--t1": hover[0],
    "--l1": hover[1],
    "--w1": hover[2],
    "--r1": `${hover[3] ?? 0}deg`,
  }) as CSSProperties;

const stickerVars = (rest: StickerPose, hover: StickerPose) =>
  ({
    "--x0": rest[0],
    "--y0": rest[1],
    "--r0": `${rest[2]}deg`,
    "--s0": rest[3] ?? 0.25,
    "--x1": hover[0],
    "--y1": hover[1],
    "--r1": `${hover[2]}deg`,
    "--s1": hover[3] ?? 1,
  }) as CSSProperties;

function StickerFace({ s }: { s: Sticker }) {
  switch (s.kind) {
    case "logo":
      return (
        <span className={`stk stk-logo ${s.mono ? "font-mono" : ""}`}>
          {s.icon && <SolidIcon name={s.icon} className="stk-accent" />}
          {s.text}
        </span>
      );
    case "note":
      return (
        <span className="stk stk-note">
          <span className="block">{s.lines[0]}</span>
          <span className="stk-accent block">{s.lines[1]}</span>
        </span>
      );
    case "icon":
      return (
        <span className="stk stk-icon">
          <SolidIcon name={s.icon} />
        </span>
      );
    case "badge":
      return (
        <span className={`stk stk-badge ${s.tone === "warn" ? "stk-warn" : ""}`}>
          {s.icon && <SolidIcon name={s.icon} className="stk-badge-icon" />}
          <span className="flex flex-col items-start">
            <span className="stk-badge-text">{s.text}</span>
            {s.sub && <span className="stk-badge-sub font-mono">{s.sub}</span>}
          </span>
        </span>
      );
  }
}

/** A muted, looping product demo that only plays while it's on screen; a still poster under reduced motion. */
function DemoVideo({ src, poster, className, style }: { src: string; poster: string; className: string; style: CSSProperties }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const v = ref.current;
    if (!v || reduced) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.2 });
    io.observe(v);
    return () => io.disconnect();
  }, [reduced]);
  if (reduced)
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={poster} alt="" className={className} style={style} />;
  return <video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata" aria-hidden className={className} style={style} />;
}

export default function FeaturedCard({ work, feature: f, index }: { work: Work; feature: Feature; index: number }) {
  const href = work.caseStudy ? `/work/${work.slug}` : (work.link?.href ?? "#");
  const style = { "--wash-1": f.wash[0], "--wash-2": f.wash[1] } as CSSProperties;

  return (
    <motion.div
      className="fc-wrap"
      data-cursor="view"
      initial={{ opacity: 0, y: 56 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link href={href} className="fc" style={style} aria-label={`${f.headline}. ${work.role}, ${work.year}.`}>
        <div className="fc-text">
          <h3 className="fc-title">{f.headline}</h3>
          <p className="fc-blurb">{f.blurb}</p>
          <ul className="fc-pills" aria-label="About this project">
            {f.pills.map((p) => (
              <li key={p} className="fc-pill">
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="fc-stage" aria-hidden>
          <div className="fc-layer">
            {f.shots.map((s) => (
              s.video ? (
                <DemoVideo key={s.src} src={s.video} poster={s.src} className="fc-shot" style={shotVars(s.rest, s.hover)} />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={s.src} src={s.src} alt="" loading={index > 1 ? "lazy" : "eager"} className="fc-shot" style={shotVars(s.rest, s.hover)} />
              )
            ))}
            {f.stickers.map((s, i) => (
              <span key={i} className={`fc-sticker ${s.phone === false ? "fc-no-phone" : ""}`} style={stickerVars(s.rest, s.hover)}>
                <StickerFace s={s} />
              </span>
            ))}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
