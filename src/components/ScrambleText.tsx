"use client";

import { useEffect, useRef, useState } from "react";

const GLYPHS = "!<>-_\\/[]{}—=+*^?#░▒▓@%&";

/** Text that decodes from random glyphs. Cycles through `words` if more than one is given. */
export default function ScrambleText({
  words,
  interval = 2600,
  className,
  trigger = "auto",
}: {
  words: string[];
  interval?: number;
  className?: string;
  trigger?: "auto" | "hover";
}) {
  const [text, setText] = useState(words[0]);
  const idx = useRef(0);
  const raf = useRef(0);
  const current = useRef(words[0]);

  const scrambleTo = (target: string) => {
    cancelAnimationFrame(raf.current);
    const from = current.current;
    const len = Math.max(from.length, target.length);
    const queue = Array.from({ length: len }, (_, i) => {
      const start = Math.floor(Math.random() * 12);
      return { from: from[i] ?? "", to: target[i] ?? "", start, end: start + 8 + Math.floor(Math.random() * 14) };
    });
    let frame = 0;
    const step = () => {
      let out = "";
      let done = 0;
      for (const q of queue) {
        if (frame >= q.end) {
          done++;
          out += q.to;
        } else if (frame >= q.start) {
          out += q.to === " " ? " " : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        } else out += q.from;
      }
      setText(out);
      current.current = out;
      frame++;
      if (done < queue.length) raf.current = requestAnimationFrame(step);
    };
    step();
  };

  useEffect(() => {
    if (trigger !== "auto" || words.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      idx.current = (idx.current + 1) % words.length;
      scrambleTo(words[idx.current]);
    }, interval);
    return () => {
      clearInterval(id);
      cancelAnimationFrame(raf.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [words, interval, trigger]);

  return (
    <span
      className={className}
      aria-label={words.join(", ")}
      onMouseEnter={trigger === "hover" ? () => scrambleTo(words[0]) : undefined}
    >
      <span aria-hidden>{text}</span>
    </span>
  );
}
