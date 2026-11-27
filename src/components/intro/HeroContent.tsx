"use client";

import { ResumeButton } from "@/components/Resume";
import { profile } from "@/data/profile";
import { scrollToTarget } from "@/components/SmoothScroll";
import { TypeText } from "@/components/motion";

export default function HeroContent() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-8 md:px-8 md:pb-12">
      <TypeText segments={profile.hello} className="display mb-8 text-[clamp(3rem,8vw,6rem)]" speed={70} delay={200} />
      <div className="grid items-end gap-6 border-t border-ink pt-5 md:grid-cols-[1.4fr_1fr] md:gap-12">
        <div>
          <TypeText segments={profile.intro} className="max-w-xl text-xl leading-snug text-ink md:text-2xl" speed={22} delay={1300} caret="stay" />
        </div>

        <div className="flex flex-col gap-4 md:items-end">
          <p className="mono-data inline-flex items-center gap-2 text-stem">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-stem" />
            {profile.status}
          </p>
          <div className="flex flex-wrap gap-2.5">
            <button
              onClick={() => scrollToTarget("#works")}
              className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-lily-ink"
            >
              See selected work
            </button>
            <ResumeButton className="rounded-full border border-ink/25 px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink">Resume</ResumeButton>
          </div>
        </div>
      </div>
    </div>
  );
}
