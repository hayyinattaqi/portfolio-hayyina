"use client";

import { ResumeButton } from "@/components/Resume";
import { useState } from "react";
import { profile } from "@/data/profile";
import { Arrow } from "@/components/Icon";
import AsciiWaveMini from "@/components/AsciiWaveMini";
import Flora from "@/components/Flora";
import { SplitText } from "@/components/motion";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" data-chapter="Contact" className="relative overflow-hidden border-t border-line">
      <div aria-hidden className="pointer-events-none absolute -right-[8%] top-[10%] h-[50vh] w-[45vw] rounded-full bg-blush/30 blur-[100px]" />
      <div aria-hidden className="pointer-events-none absolute -left-[10%] top-[40%] h-[40vh] w-[35vw] rounded-full bg-leaf-tint/70 blur-[100px]" />
      <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-28 md:px-8 md:pt-40">
          <h2 id="contact-title" className="display wdth-in max-w-5xl text-[clamp(2.8rem,8vw,6rem)]">
            <SplitText as="span" text="Hiring for design or front-end?" /> <SplitText as="span" text="Let's talk." className="text-lily" delay={0.2} />
          </h2>
        <div className="mt-6 grid gap-12 lg:grid-cols-[1fr_340px] lg:items-start">
        <div>
        <p className="mt-6 max-w-xl text-lg text-ink-2">
          I&apos;m {profile.status.replace(" · ", " for ")}. The fastest way to reach me is email.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-full bg-ink px-6 py-3.5 text-base font-semibold text-paper transition-colors hover:bg-lily-ink"
          >
            {profile.email}
          </a>
          <button
            onClick={copy}
            className="rounded-full px-5 py-3.5 text-base text-ink ring-1 ring-inset ring-ink/25 transition-colors hover:ring-ink"
          >
            {copied ? "Copied" : "Copy email"}
          </button>
          <ResumeButton className="rounded-full px-5 py-3.5 text-base text-ink ring-1 ring-inset ring-ink/25 transition-colors hover:ring-ink">Resume</ResumeButton>
          <span role="status" aria-live="polite" className="sr-only">
            {copied ? "Email copied to clipboard" : ""}
          </span>
        </div>
        </div>

        <figure data-story className="relative">
          <figcaption aria-hidden className="mb-2 flex items-center justify-between font-mono text-[10px] text-ink-3">
            <span>
              <span className="text-lily-ink">#</span> hayyina/wave.ascii
            </span>
            <span>132 × 49 · 12fps</span>
          </figcaption>
          <div className="relative">
            <AsciiWaveMini className="block aspect-[16/10] w-full rounded-[4px]" />
            <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[4px] ring-1 ring-inset ring-ink/10" />
          </div>
          <p className="mt-2 text-sm text-ink-3">That&apos;s me, waving. Say hi back.</p>
        </figure>
        </div>

        <ul className="mt-16 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-6">
          {profile.links.map((l) => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-ink underline decoration-ink/25 hover:decoration-ink">
                {l.label} <Arrow dir="up-right" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* a strip of meadow along the bottom of the page */}
      <Flora variant="meadow" seed={31} className="relative h-[150px] w-full opacity-80 md:h-[190px]" />
      <footer className="relative border-t border-line bg-paper">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 px-5 py-6 md:flex-row md:px-8">
          <p className="text-sm text-ink-3">
            Designed &amp; built by {profile.fullName} · {profile.location}
          </p>
          <p className="mono-data text-ink-3">© {new Date().getFullYear()}</p>
        </div>
      </footer>
    </section>
  );
}
