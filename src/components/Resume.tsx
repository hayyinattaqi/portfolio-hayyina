"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Arrow } from "@/components/Icon";
import { profile } from "@/data/profile";

/**
 * Résumé viewer: the CV arrives as a letter folded in thirds, unfolds (top panel, then
 * bottom panel), keeps its faint creases, and only then offers "Download resume".
 * Mounted once (layout); any <ResumeButton> opens it.
 *
 * Assets: public/resume.pdf (download) and public/resume/page-1.jpg (what the paper shows),
 * rendered by scripts/pdf_to_image.py.
 */

const EVENT = "resume:open";
const IMAGE = "/resume/page-1.jpg";

export function ResumeButton({ className, children = "Resume", tabIndex }: { className?: string; children?: ReactNode; tabIndex?: number }) {
  return (
    <button type="button" aria-haspopup="dialog" tabIndex={tabIndex} onClick={() => window.dispatchEvent(new Event(EVENT))} className={className}>
      {children}
    </button>
  );
}

type Stage = "closed" | "enter" | "folded" | "open" | "closing";

export default function ResumeModal() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [stage, setStage] = useState<Stage>("closed");
  const timers = useRef<number[]>([]);
  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));
  const clear = () => {
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
  };

  const open = useCallback(() => {
    clear();
    dialog.current?.showModal();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return setStage("open");
    setStage("enter");
    later(() => setStage("folded"), 30); // the folded letter arrives…
    later(() => setStage("open"), 420); // …then unfolds
  }, []);

  const close = useCallback(() => {
    clear();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      dialog.current?.close();
      return setStage("closed");
    }
    setStage("closing");
    later(() => {
      dialog.current?.close();
      setStage("closed");
    }, 780);
  }, []);

  useEffect(() => {
    window.addEventListener(EVENT, open);
    return () => {
      window.removeEventListener(EVENT, open);
      clear();
    };
  }, [open]);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="resume-title"
      className="resume-dialog"
      data-stage={stage}
      onCancel={(e) => {
        e.preventDefault(); // Esc: fold it away first
        close();
      }}
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div className="flex h-full w-full flex-col items-center justify-center gap-5 p-4" onClick={(e) => e.target === e.currentTarget && close()}>
        <h2 id="resume-title" className="sr-only">
          Résumé of {profile.fullName}
        </h2>

        <div className="resume-stage">
          <div className="resume-paper" data-stage={stage}>
            {[0, 1, 2].map((i) => (
              <div key={i} className={`resume-panel resume-panel-${i}`}>
                <div className="resume-face" style={{ backgroundImage: `url(${IMAGE})`, backgroundPosition: `0 ${i * 50}%` }} />
                <div className="resume-face resume-back" />
                <div className="resume-shade" />
              </div>
            ))}
            {/* the real text for assistive tech; the image is decorative */}
            <a href="/resume.pdf" target="_blank" rel="noreferrer" className="sr-only">
              Open the résumé PDF
            </a>
          </div>
        </div>

        <div className="resume-actions flex flex-wrap items-center justify-center gap-2.5">
          <a
            href="/resume.pdf"
            download="Hayyina-Attaqiyya-Resume.pdf"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-lily-ink"
          >
            Download resume <Arrow dir="down" />
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-paper px-5 py-3 text-sm text-ink ring-1 ring-inset ring-ink/20 transition-colors hover:ring-ink"
          >
            Open PDF <Arrow dir="up-right" />
          </a>
          <button
            type="button"
            onClick={close}
            className="rounded-full px-5 py-3 text-sm text-paper/90 ring-1 ring-inset ring-paper/40 transition-colors hover:ring-paper"
          >
            Close
          </button>
        </div>
      </div>
    </dialog>
  );
}
