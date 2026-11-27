"use client";

import { animate, motion, useInView, useReducedMotion, type Variants } from "motion/react";
import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";

/* Small, shared motion pieces:
   SplitText — a heading whose words rise out of a mask, one after another
   FadeUp    — a block that rises 32px and fades in when it enters the viewport
   CountUp   — a stat that counts up from zero, keeping its prefix, suffix and format
   All of them settle into plain, static content when the visitor prefers reduced motion. */

const EASE = [0.22, 1, 0.36, 1] as const;

const wordV: Variants = {
  hidden: { y: "105%" },
  shown: ({ i, still }: { i: number; still: boolean }) => ({
    y: "0%",
    transition: still ? { duration: 0 } : { duration: 0.85, ease: EASE, delay: i * 0.045 },
  }),
};

type Tag = "h1" | "h2" | "h3" | "p" | "span";

export function SplitText({
  text,
  as = "h2",
  className,
  id,
  delay = 0,
}: {
  text: string;
  as?: Tag;
  className?: string;
  id?: string;
  delay?: number;
}) {
  const still = !!useReducedMotion();
  const words = text.split(" ");
  const MotionTag = motion[as];
  return (
    <MotionTag
      id={id}
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
    >
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span aria-hidden className="split-word">
            <motion.span variants={wordV} custom={{ i: i + delay / 0.045, still }}>
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </MotionTag>
  );
}

export function FadeUp({
  children,
  className,
  delay = 0,
  y = 32,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "li" | "figure" | "section" | "aside";
}) {
  const MotionTag = motion[as];
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </MotionTag>
  );
}

/** "5,136" · "135.6 km" · "$300" · "2nd" → counts the number, keeps everything around it. */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduced = useReducedMotion();
  const m = value.match(/^(\D*?)(\d[\d,]*(?:\.\d+)?)(.*)$/);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (!m || reduced) return;
    const [, pre, num, post] = m;
    if (!inView) {
      // below the fold: start from zero (the server sends the real value, so there's no empty state)
      setShown(pre + "0" + post);
      return;
    }
    const target = parseFloat(num.replace(/,/g, ""));
    const decimals = num.includes(".") ? num.split(".")[1].length : 0;
    const commas = num.includes(",");
    const fmt = (n: number) => {
      const s = n.toFixed(decimals);
      return commas ? Number(s).toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) : s;
    };
    const ctl = animate(0, target, {
      duration: Math.min(1.8, 0.7 + Math.log10(target + 1) * 0.35),
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (n) => setShown(pre + fmt(n) + post),
    });
    return () => ctl.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduced, value]);

  return (
    <span ref={ref} className={className} aria-label={value}>
      <span aria-hidden>{shown}</span>
    </span>
  );
}

/* ───────── TypeText ─────────
   Text that types itself in, character by character, with a caret. Every character is in the
   page from the start (untyped ones are only transparent), so the layout never reflows, screen
   readers read the whole sentence, and a link inside it is a real link. */

export type TypeSegment = { text: string; href?: string; className?: string };

export function TypeText({
  segments,
  as = "p",
  className,
  delay = 0,
  speed = 32,
  caret = true,
  onDone,
}: {
  segments: TypeSegment[];
  as?: "p" | "h1" | "h2" | "span";
  className?: string;
  /** ms before the first character */
  delay?: number;
  /** ms per character */
  speed?: number;
  /** keep a caret after the last typed character; it hides when done unless `caret` is "stay" */
  caret?: boolean | "stay";
  onDone?: () => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduced = useReducedMotion();
  const total = segments.reduce((n, s) => n + s.text.length, 0);
  const [shown, setShown] = useState(total); // the server renders the full text
  const done = shown >= total;

  useEffect(() => {
    if (reduced) {
      setShown(total);
      return;
    }
    setShown(0);
  }, [reduced, total]);

  useEffect(() => {
    if (reduced || !inView) return;
    let n = 0;
    let timer = 0;
    const tick = () => {
      n += 1;
      setShown(n);
      if (n >= total) return onDone?.();
      // a little longer after punctuation, like a person typing
      const ch = segments.map((s) => s.text).join("")[n - 1];
      timer = window.setTimeout(tick, /[.,]/.test(ch) ? speed * 7 : speed * (0.6 + Math.random() * 0.8));
    };
    timer = window.setTimeout(tick, delay);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduced, total, delay, speed]);

  let i = 0;
  const caretAt = shown;
  const Tag = as;
  const showCaret = caret === "stay" || (caret === true && !done);
  const chars = (text: string) =>
    [...text].map((c) => {
      const k = i++;
      return (
        <Fragment key={k}>
          {showCaret && k === caretAt && <span aria-hidden className="type-caret" />}
          <span className={k < shown ? undefined : "type-ghost"}>{c}</span>
        </Fragment>
      );
    });

  return (
    <Tag ref={ref as never} className={className}>
      {segments.map((s, j) =>
        s.href ? (
          <a key={j} href={s.href} target="_blank" rel="noreferrer" className="type-link">
            {chars(s.text)}
          </a>
        ) : s.className ? (
          <span key={j} className={s.className}>
            {chars(s.text)}
          </span>
        ) : (
          <Fragment key={j}>{chars(s.text)}</Fragment>
        ),
      )}
      {showCaret && caretAt >= total && <span aria-hidden className="type-caret" />}
    </Tag>
  );
}
