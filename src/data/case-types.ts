/* Content blocks for case studies. A section body is a list of paragraphs (strings) and blocks,
   rendered in order by components/case/Blocks.tsx. Bespoke CSS illustrations are `visual` blocks
   whose names map to components in components/case/Visuals.tsx.
   `icon` fields take a heroicon name from components/icons.tsx (outline set). */

import type { IconName } from "@/components/icons";

export type Img = { src: string; alt: string; label?: string };
export type Tone = "ok" | "warn" | "bad" | "accent" | "muted";

export type VisualName =
  | "kaha-sitemap"
  | "kaha-moderation"
  | "ipal-legend"
  | "ipal-tickets"
  | "verif-tag"
  | "verif-hash"
  | "depths-loop"
  | "depths-odds"
  | "depths-popups"
  | "apo-dashboard"
  | "apo-stockout";

/** Animated product demos (components/case/Demo.tsx, built with Stageshow). */
export type DemoName = "ipal-report" | "kaha-approve";

export type Block =
  /** numbered sub-heading inside a section: "01  Scoping to one client" */
  | { kind: "h3"; n?: string; text: string }
  | { kind: "figure"; img: Img; caption?: string; frame?: "browser" | "plain" }
  | { kind: "compare"; before: Img & { tag: string }; after: Img & { tag: string }; caption?: string }
  | { kind: "gallery"; items: (Img & { caption?: string })[]; cols?: 2 | 3; caption?: string }
  | { kind: "personas"; items: { name: string; segment: string; role: string; need: string; worry: string }[]; caption?: string }
  | {
      kind: "flow";
      steps: { label: string; note?: string; tone?: Tone; icon?: IconName }[];
      /** a side exit from step `from` (e.g. "rejected") */
      branch?: { from: number; label: string; note?: string; tone?: Tone; icon?: IconName };
      caption?: string;
    }
  | { kind: "options"; items: { title: string; note: string; verdict: "kept" | "dropped" | "added" | "changed" }[]; caption?: string }
  | { kind: "callout"; label: string; text: string; icon?: IconName }
  | { kind: "quote"; text: string; by?: string }
  | { kind: "points"; items: { title: string; text: string; icon?: IconName }[]; numbered?: boolean }
  | { kind: "chips"; label: string; items: string[] }
  | { kind: "visual"; name: VisualName; caption?: string }
  /** a looping product demo; `label` describes it for screen readers */
  | { kind: "demo"; name: DemoName; label: string; caption?: string };

export type Content = string | Block;
