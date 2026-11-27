"use client";

import Link from "next/link";
import { forwardRef, type CSSProperties, type ReactNode } from "react";
import { statusMeta, tagGroupOf, works, type TagGroup, type Work, type WorkTag } from "@/data/works";
import { tintFor } from "@/lib/tint";
import Flora from "@/components/Flora";
import type { FloraVariant } from "@/lib/flora";

export function StatusBadge({ work, className }: { work: Pick<Work, "status" | "statusLabel">; className?: string }) {
  const meta = statusMeta[work.status];
  return (
    <span className={`mono-data inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] ${meta.tone} ${className ?? ""}`}>
      <span aria-hidden className={`h-1.5 w-1.5 rounded-full bg-current ${work.status === "building" ? "blink" : ""}`} />
      {work.statusLabel ?? meta.label}
    </span>
  );
}

const tagTone: Record<TagGroup, string> = {
  discipline: "text-ink ring-ink/30",
  domain: "text-lily-ink ring-lily/45",
  market: "text-ink-3 ring-line",
};

/** Type tags (UI/UX Design, Fintech, B2B…): square-cornered labels, one tone per group. */
export function TypeTags({ tags, className }: { tags: WorkTag[]; className?: string }) {
  const order: TagGroup[] = ["discipline", "domain", "market"];
  const sorted = [...tags].sort((a, b) => order.indexOf(tagGroupOf(a)) - order.indexOf(tagGroupOf(b)));
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className ?? ""}`} aria-label="Project type">
      {sorted.map((t) => (
        <li
          key={t}
          className={`rounded-[3px] bg-paper px-1.5 py-[4px] font-mono text-[10px] uppercase leading-none ring-1 ring-inset ${tagTone[tagGroupOf(t)]}`}
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

export const hrefFor = (w: Work) => (w.caseStudy ? `/work/${w.slug}` : w.link?.href);

/** Each work gets its own plant on its card until a real cover is added. */
const PLANTS: FloraVariant[] = ["sprig", "meadow", "grass", "sprig", "meadow", "grass", "sprig", "meadow", "grass"];
const plantFor = (w: Work): FloraVariant => PLANTS[Math.max(0, works.indexOf(w)) % PLANTS.length];

/** The face of a playing card: art in the middle, index pips in two corners, the facts beneath. */
export function CardFace({ work, index }: { work: Work; index: number }) {
  const no = String(index + 1).padStart(2, "0");
  return (
    <div className="flex h-full flex-col rounded-[6px] bg-[#fffdf8] p-[3.2cqw] ring-1 ring-inset ring-ink/[0.07]">
      <div className="relative min-h-0 flex-1 overflow-hidden rounded-[3px]" style={{ background: tintFor(work.accent) }}>
        {work.cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={work.cover} alt="" className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <Flora variant={plantFor(work)} seed={index + 3} flip={index % 2 === 1} fontSize={7} story={false} breathe={false} grow={false} className="absolute inset-0 grid place-items-center" />
        )}
        <span aria-hidden className={`absolute left-[3cqw] top-[2.4cqw] font-mono text-[clamp(9px,3.4cqw,13px)] leading-tight text-ink-2 rounded-[3px] px-[0.35em] py-[0.1em] ${work.cover ? "bg-[#fffdf8]/90" : ""}`}>
          {no}
          <br />
          <span className="text-lily-ink">{work.glyph}</span>
        </span>
        <span aria-hidden className={`mono-data absolute right-[3cqw] top-[2.4cqw] !text-[clamp(9px,3.1cqw,11px)] text-ink-3 rounded-[3px] px-[0.35em] py-[0.1em] ${work.cover ? "bg-[#fffdf8]/90" : ""}`}>
          {work.year}
        </span>
        <span aria-hidden className={`absolute bottom-[2.4cqw] right-[3cqw] rotate-180 font-mono text-[clamp(9px,3.4cqw,13px)] leading-tight text-ink-2 rounded-[3px] px-[0.35em] py-[0.1em] ${work.cover ? "bg-[#fffdf8]/90" : ""}`}>
          {no}
          <br />
          <span className="text-lily-ink">{work.glyph}</span>
        </span>
      </div>
      <div className="flex items-end justify-between gap-2 pt-[3cqw]">
        <div className="min-w-0">
          <p className="truncate text-[clamp(14px,6cqw,22px)] font-semibold leading-tight tracking-[-0.015em] text-ink transition-colors group-hover:text-lily-ink">
            {work.title}
          </p>
          <p className="mono-data mt-1 truncate !text-[clamp(9px,3.1cqw,11px)] text-ink-3">
            {work.role}
          </p>
        </div>
        <StatusBadge work={work} className="@max-[250px]:hidden" />
      </div>
    </div>
  );
}

type CardLinkProps = { work: Work; className?: string; style?: CSSProperties; children: ReactNode } & Omit<
  React.HTMLAttributes<HTMLElement>,
  "className" | "style" | "children"
>;

/** Card wrapper: a case-study link, an outbound link, or a plain card when there is nowhere to go. */
export const CardLink = forwardRef<HTMLElement, CardLinkProps>(function CardLink({ work, className, style, children, ...rest }, ref) {
  const href = hrefFor(work);
  const cls = `group @container block ${className ?? ""}`;
  const label = `${work.title}, ${work.role}, ${work.year}${href ? "" : " (no link yet)"}`;
  if (href && work.caseStudy)
    return (
      <Link ref={ref as React.Ref<HTMLAnchorElement>} href={href} className={cls} style={style} aria-label={label} {...rest}>
        {children}
      </Link>
    );
  if (href)
    return (
      <a ref={ref as React.Ref<HTMLAnchorElement>} href={href} target="_blank" rel="noreferrer" className={cls} style={style} aria-label={label} {...rest}>
        {children}
      </a>
    );
  return (
    <div ref={ref as React.Ref<HTMLDivElement>} className={cls} style={style} aria-label={label} role="group" {...rest}>
      {children}
    </div>
  );
});
