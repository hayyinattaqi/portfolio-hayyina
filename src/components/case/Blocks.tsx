"use client";

import type { Block, Content, Img, Tone } from "@/data/case-types";
import Visual from "@/components/case/Visuals";
import Demo from "@/components/case/Demo";
import { Arrow } from "@/components/Icon";
import { Icon, type IconName } from "@/components/icons";
import { FadeUp, SplitText } from "@/components/motion";

/* ───────── shared bits ───────── */

export const toneCls: Record<Tone, string> = {
  ok: "bg-stem-tint text-stem ring-stem/25",
  warn: "bg-[#fbf1dc] text-[#8a5a00] ring-[#e0b45a]/50",
  bad: "bg-lily-tint text-lily-ink ring-lily/30",
  accent: "bg-ink text-paper ring-ink",
  muted: "bg-paper-2 text-ink-2 ring-line",
};

/** "# slug/name" frame label that sits above media, like a selected frame in a design file */
function FrameLabel({ img, right }: { img: Img; right?: string }) {
  const path = img.label ?? img.src.replace(/^\/works\//, "").replace(/\.\w+$/, "");
  return (
    <div aria-hidden className="mb-2 flex items-center justify-between gap-4 font-mono text-[10px] text-ink-3">
      <span className="truncate">
        <span className="text-lily-ink">#</span> {path}
      </span>
      {right && <span className="shrink-0">{right}</span>}
    </div>
  );
}

function Shot({ img, frame = "plain", className }: { img: Img; frame?: "browser" | "plain"; className?: string }) {
  const pic = (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={img.src} alt={img.alt} loading="lazy" className="block w-full" />
  );
  if (frame === "browser")
    return (
      <div className={`overflow-hidden rounded-[6px] bg-paper ring-1 ring-inset ring-ink/10 ${className ?? ""}`}>
        <div aria-hidden className="flex items-center gap-1.5 border-b border-line bg-paper-2 px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-ink/15" />
          <span className="h-2 w-2 rounded-full bg-ink/15" />
          <span className="h-2 w-2 rounded-full bg-ink/15" />
        </div>
        {pic}
      </div>
    );
  return <div className={`relative overflow-hidden rounded-[4px] ring-1 ring-inset ring-ink/10 ${className ?? ""}`}>{pic}</div>;
}

const Caption = ({ children }: { children?: string }) =>
  children ? <figcaption className="mt-3 max-w-[60ch] text-sm leading-relaxed text-ink-3">{children}</figcaption> : null;

const VERDICT_ICON: Record<"kept" | "dropped" | "added" | "changed", IconName> = {
  kept: "check",
  dropped: "x",
  added: "plus",
  changed: "refresh",
};

/* ───────── blocks ───────── */

function BlockView({ b }: { b: Block }) {
  switch (b.kind) {
    case "h3":
      return (
        <h3 className="flex items-baseline gap-3 pt-6 text-2xl font-semibold tracking-[-0.015em] text-ink">
          {b.n && <span className="mono-data text-lily-ink">{b.n}</span>}
          <SplitText as="span" text={b.text} />
        </h3>
      );

    case "figure":
      return (
        <figure className="py-4">
          <FrameLabel img={b.img} />
          <Shot img={b.img} frame={b.frame} />
          <Caption>{b.caption}</Caption>
        </figure>
      );

    case "compare":
      return (
        <figure className="py-4">
          <div className="grid gap-5 md:grid-cols-2">
            {[b.before, b.after].map((im, i) => (
              <div key={im.src}>
                <div className="mb-2 flex items-center gap-2">
                  <span className={`mono-data inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] ring-1 ring-inset ${i ? toneCls.ok : toneCls.muted}`}>
                    <Icon name={i ? "check" : "history"} className="text-[13px]" />
                    {im.tag}
                  </span>
                </div>
                <Shot img={im} />
              </div>
            ))}
          </div>
          <Caption>{b.caption}</Caption>
        </figure>
      );

    case "gallery":
      return (
        <figure className="py-4">
          <div className={`grid items-start gap-4 ${b.cols === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
            {b.items.map((im) => (
              <div key={im.src}>
                <Shot img={im} />
                {im.caption && <p className="mt-2 text-sm text-ink-3">{im.caption}</p>}
              </div>
            ))}
          </div>
          <Caption>{b.caption}</Caption>
        </figure>
      );

    case "personas":
      return (
        <figure className="py-4">
          <div className="grid gap-4 sm:grid-cols-2">
            {b.items.map((p) => (
              <div key={p.name} className="rounded-[6px] bg-paper p-5 ring-1 ring-inset ring-line">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-paper-2 text-xl text-ink-2">
                      <Icon name="user" />
                    </span>
                    <div>
                    <p className="font-semibold text-ink">{p.name}</p>
                    <p className="text-sm text-ink-3">{p.role}</p>
                    </div>
                  </div>
                  <span className="mono-data shrink-0 rounded-full bg-paper-2 px-2.5 py-1 text-[11px] text-ink-2">{p.segment}</span>
                </div>
                <dl className="mt-4 space-y-3 border-t border-line pt-4 text-[15px] leading-snug">
                  <div>
                    <dt className="mono-data inline-flex items-center gap-1.5 text-stem">
                      <Icon name="check" className="text-[14px]" /> needs
                    </dt>
                    <dd className="mt-1 text-ink">{p.need}</dd>
                  </div>
                  <div>
                    <dt className="mono-data inline-flex items-center gap-1.5 text-lily-ink">
                      <Icon name="warn" className="text-[14px]" /> worries
                    </dt>
                    <dd className="mt-1 text-ink-2">{p.worry}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
          <Caption>{b.caption}</Caption>
        </figure>
      );

    case "flow":
      return (
        <figure className="py-4">
          <ol
            className="grid items-start gap-y-7 md:gap-x-9 md:[grid-template-columns:repeat(var(--n),minmax(0,1fr))]"
            style={{ ["--n" as string]: b.steps.length }}
          >
            {b.steps.map((s, i) => (
              <FadeUp as="li" key={s.label} delay={i * 0.09} y={16} className="relative">
                <div className={`rounded-[6px] px-3.5 py-2.5 ring-1 ring-inset ${toneCls[s.tone ?? "muted"]}`}>
                  <p className="flex items-center gap-1.5 text-[15px] font-semibold leading-tight">
                    {s.icon && <Icon name={s.icon} className="text-[17px]" />}
                    {s.label}
                  </p>
                  {s.note && <p className="mt-1 text-[13px] leading-snug opacity-80">{s.note}</p>}
                </div>
                {b.branch?.from === i && (
                  <div className="ml-4 flex items-stretch">
                    <span aria-hidden className="w-px bg-ink/25" />
                    <div className="pl-3 pt-2">
                      <span className={`inline-block rounded-[6px] px-3 py-1.5 text-[13px] ring-1 ring-inset ${toneCls[b.branch.tone ?? "bad"]}`}>
                        {b.branch.icon && <Icon name={b.branch.icon} className="-mt-0.5 mr-1 align-middle text-[15px]" />}
                        <span className="font-semibold">{b.branch.label}</span>
                        {b.branch.note && <span className="opacity-80"> · {b.branch.note}</span>}
                      </span>
                    </div>
                  </div>
                )}
                {i < b.steps.length - 1 && (
                  <span aria-hidden className="absolute -bottom-[1.6rem] left-5 text-ink-4 md:-right-[1.85rem] md:bottom-auto md:left-auto md:top-[1.05rem]">
                    <span className="md:hidden">
                      <Arrow dir="down" />
                    </span>
                    <span className="hidden md:block">
                      <Arrow dir="right" />
                    </span>
                  </span>
                )}
              </FadeUp>
            ))}
          </ol>
          <Caption>{b.caption}</Caption>
        </figure>
      );

    case "options":
      return (
        <figure className="py-4">
          <ul className="divide-y divide-line border-y border-line">
            {b.items.map((o) => (
              <li key={o.title} className="grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[9rem_1fr]">
                <span
                  className={`mono-data inline-flex h-fit w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] ring-1 ring-inset ${
                    o.verdict === "dropped" ? toneCls.muted : o.verdict === "kept" ? toneCls.ok : toneCls.bad
                  }`}
                >
                  <Icon name={VERDICT_ICON[o.verdict]} className="text-[13px]" />
                  {o.verdict}
                </span>
                <div>
                  <p className={`font-semibold ${o.verdict === "dropped" ? "text-ink-3 line-through decoration-ink/30" : "text-ink"}`}>{o.title}</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-ink-2">{o.note}</p>
                </div>
              </li>
            ))}
          </ul>
          <Caption>{b.caption}</Caption>
        </figure>
      );

    case "callout":
      return (
        <aside className="my-2 border-l-2 border-lily py-1 pl-5">
          <p className="mono-data inline-flex items-center gap-1.5 text-lily-ink">
            <Icon name={b.icon ?? "bulb"} className="text-[15px]" />
            {b.label}
          </p>
          <p className="mt-2 text-xl font-semibold leading-snug tracking-[-0.01em] text-ink">{b.text}</p>
        </aside>
      );

    case "quote":
      return (
        <blockquote className="my-2 border-t border-ink pt-5">
          <p className="display text-[clamp(1.5rem,2.6vw,2.1rem)] leading-[1.1]">“{b.text}”</p>
          {b.by && <footer className="mono-data mt-3 text-ink-3">{b.by}</footer>}
        </blockquote>
      );

    case "points":
      return (
        <ul className="grid gap-x-8 gap-y-6 py-2 sm:grid-cols-2">
          {b.items.map((p, i) => (
            <FadeUp as="li" key={p.title} delay={(i % 2) * 0.08 + Math.floor(i / 2) * 0.05} y={20} className="flex gap-3.5 border-t border-ink pt-4">
              {p.icon && (
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[6px] bg-lily-tint text-[19px] text-lily-ink">
                  <Icon name={p.icon} />
                </span>
              )}
              <div className="min-w-0">
                <p className="flex items-baseline gap-2 font-semibold text-ink">
                  {b.numbered && <span className="mono-data text-lily-ink">{String(i + 1).padStart(2, "0")}</span>}
                  {p.title}
                </p>
                <p className="mt-1 text-[15px] leading-relaxed text-ink-2">{p.text}</p>
              </div>
            </FadeUp>
          ))}
        </ul>
      );

    case "chips":
      return (
        <div className="flex flex-wrap items-center gap-2 py-1">
          <span className="mono-data mr-1 inline-flex items-center gap-1.5 text-ink-3">
            <Icon name="tools" className="text-[14px]" />
            {b.label}
          </span>
          {b.items.map((c) => (
            <span key={c} className="rounded-[3px] bg-paper px-2 py-1 font-mono text-[11px] text-ink ring-1 ring-inset ring-ink/25">
              {c}
            </span>
          ))}
        </div>
      );

    case "demo":
      return (
        <figure className="py-4">
          <Demo name={b.name} label={b.label} />
          <Caption>{b.caption}</Caption>
        </figure>
      );

    case "visual":
      return (
        <figure className="py-4">
          <Visual name={b.name} />
          <Caption>{b.caption}</Caption>
        </figure>
      );
  }
}

/** Paragraphs and blocks in order. Paragraphs keep a reading measure; blocks may use the full column. */
export default function Blocks({ body }: { body: Content[] }) {
  return (
    <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink">
      {body.map((c, i) =>
        typeof c === "string" ? (
          <FadeUp key={i} y={18}>
            <p className="max-w-[66ch]">{c}</p>
          </FadeUp>
        ) : c.kind === "points" || c.kind === "flow" || c.kind === "h3" ? (
          // these animate their own parts
          <BlockView key={i} b={c} />
        ) : (
          <FadeUp key={i}>
            <BlockView b={c} />
          </FadeUp>
        ),
      )}
    </div>
  );
}
