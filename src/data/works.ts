// ✏️ Every project you've made goes here. Add `caseStudy` to give it a full /work/[slug] page.
// Long case studies live in data/cases/<slug>.ts.
import type { Content } from "@/data/case-types";
import { kahasolusi } from "@/data/cases/kahasolusi";
import { ipalGis } from "@/data/cases/ipal-gis";
import { verifasli } from "@/data/cases/verifasli";
import { depths } from "@/data/cases/depths";
import { apotrack } from "@/data/cases/apotrack";

export type WorkStatus = "shipped" | "building" | "won" | "concept" | "coursework";

/* ───────── type tags ─────────
   Three groups, each with its own look. Add new tags to the right group, then use them in `tags`.
   Works are filtered by their discipline tags. */
export const tagGroups = {
  discipline: ["UI/UX Design", "Front End", "Full Stack", "Mobile", "Graphic Design", "Brand & Campaign"],
  domain: ["Fintech", "Web3", "GIS", "HealthTech", "EdTech", "Events", "Social Impact"],
  market: ["B2B", "B2C", "B2G"],
} as const;

export type TagGroup = keyof typeof tagGroups;
export type WorkTag = (typeof tagGroups)[TagGroup][number];

export const tagGroupOf = (tag: WorkTag): TagGroup =>
  (Object.keys(tagGroups) as TagGroup[]).find((g) => (tagGroups[g] as readonly string[]).includes(tag))!;

/* ───────── case study ─────────
   Each section has a short nav LABEL (fixed, shown in the sidebar) and its own TITLE —
   one sentence that tells the story of that section, e.g.
   "Started with messy documentation, ended with one source of truth".
   Only `tldr` is required; leave a section out and it disappears from the page and the sidebar. */
export const caseSections = [
  { key: "tldr", label: "TL;DR" },
  { key: "background", label: "Background" },
  { key: "problem", label: "Problem" },
  { key: "process", label: "Process" },
  { key: "product", label: "Final Product" },
  { key: "impact", label: "Impact" },
  { key: "reflections", label: "Reflections" },
] as const;

export type CaseKey = (typeof caseSections)[number]["key"];

/** Sections still shown in "the gist" mode. */
export const gistSections: CaseKey[] = ["tldr", "impact"];

export type CaseSection = {
  title: string;
  /** paragraphs (strings) and visual blocks, in reading order — see data/case-types.ts */
  body: Content[];
  stats?: { value: string; label: string }[];
  /** images in /public — e.g. { src: "/works/<slug>/flow.png", alt: "…", caption: "…" } */
  media?: { src: string; alt: string; caption?: string }[];
};

export type Work = {
  slug: string;
  title: string;
  summary: string;
  year: string;
  tags: WorkTag[];
  status: WorkStatus;
  statusLabel?: string; // e.g. "won 1st place"
  role: string;
  team: string;
  tools: string[];
  link?: { label: string; href: string };
  cover?: string; // e.g. "/works/impact-circle/cover.png" (public folder)
  accent: "matcha" | "strawberry" | "sage" | "lily";
  glyph: string; // ascii glyph shown on placeholder covers
  featured?: boolean;
  caseStudy?: CaseStudy;
};

export type CaseStudy = {
  timeline: string;
  sections: { tldr: CaseSection } & Partial<Record<Exclude<CaseKey, "tldr">, CaseSection>>;
};

export const statusMeta: Record<WorkStatus, { label: string; tone: string }> = {
  shipped: { label: "shipped", tone: "bg-stem-tint text-stem" },
  building: { label: "building", tone: "bg-paper-2 text-ink-2" },
  won: { label: "won", tone: "bg-lily-tint text-lily-ink" },
  concept: { label: "concept", tone: "bg-paper-2 text-ink-3" },
  coursework: { label: "coursework", tone: "bg-paper-2 text-ink-3" },
};

export const works: Work[] = [
  {
    slug: "depths",
    title: "Depths",
    summary:
      "A push-your-luck roguelike where every floor is resolved on-chain: one wallet popup per run, and it still feels like a game. 2nd place at Monad Blitz.",
    year: "2026",
    tags: ["Full Stack", "Web3", "B2C"],
    status: "won",
    statusLabel: "won 2nd place",
    role: "Full-Stack Developer",
    team: "3 people · Aditya, Daffa & me",
    tools: ["Next.js", "TypeScript", "Solidity", "wagmi", "viem", "Claude Code"],
    link: { label: "Play it live", href: "https://depths-monad.vercel.app" },
    cover: "/works/depths/cover.webp",
    accent: "lily",
    glyph: "▼",
    caseStudy: depths,
  },
  {
    slug: "ipal-gis",
    title: "IPAL GIS",
    summary:
      "A public map of Yogyakarta's wastewater network where anyone can report a problem, and a CMS where officers take every report through to a documented repair.",
    year: "2026",
    tags: ["UI/UX Design", "GIS", "B2G"],
    status: "shipped",
    role: "UI/UX Designer",
    team: "4 people · client: BPALPJK, Dinas PUP-ESDM DIY",
    tools: ["Figma", "FigJam"],
    link: { label: "See it live", href: "https://bpalpjk.jogjaprov.go.id/ipal/map" },
    cover: "/works/ipal-gis/cover.webp",
    accent: "matcha",
    glyph: "◎",
    caseStudy: ipalGis,
  },
  {
    slug: "kahasolusi",
    title: "Kahasolusi",
    summary:
      "Company profile and CMS for a Yogyakarta software house that used to pitch with slides, designed from sticky notes to a working prototype.",
    year: "2025",
    tags: ["UI/UX Design", "B2B"],
    status: "shipped",
    role: "UI/UX Designer",
    team: "4 people · client: PT Kaha Solusi Indonesia",
    tools: ["Figma", "FigJam", "Maze"],
    link: { label: "See it live", href: "https://kahasolusi.com" },
    cover: "/works/kahasolusi/cover.webp",
    accent: "strawberry",
    glyph: "◆",
    caseStudy: kahasolusi,
  },
  {
    slug: "verifasli",
    title: "VerifAsli",
    summary:
      "On-chain ownership tags that make stolen phones, laptops and bikes hard to resell. My first hackathon and first web3 dApp, built solo.",
    year: "2026",
    tags: ["Full Stack", "Web3", "B2C"],
    status: "shipped",
    role: "Full-Stack Developer",
    team: "Solo · GirlsMeetTech Build Week Vol.2",
    tools: ["Solidity", "ethers.js", "Remix", "Claude"],
    link: { label: "See it live", href: "https://verifasli.website" },
    cover: "/works/verifasli/cover.webp",
    accent: "sage",
    glyph: "◈",
    caseStudy: verifasli,
  },
  {
    slug: "apotrack",
    title: "Apotrack",
    summary:
      "Clinic medicine inventory by batch: stock in and out with guards, and one dashboard for what's expiring, expired or running low.",
    year: "2026",
    tags: ["Full Stack", "HealthTech", "B2B"],
    status: "building",
    role: "Full-Stack Developer",
    team: "Solo · coursework",
    tools: ["Vue 3", "Laravel 12", "MySQL", "Docker"],
    link: { label: "GitHub", href: "https://github.com/hayyinattaqi/uts-pl-24-540113-SV-24777" },
    cover: "/works/apotrack/obat-keluar.webp",
    accent: "sage",
    glyph: "+",
    caseStudy: apotrack,
  },
  {
    slug: "impact-circle-2026",
    title: "Impact Circle 2026",
    summary:
      "Brand & marketing campaign for AIESEC in UGM's career seminar — 15+ designs, 70K+ impressions, 200+ registrations.",
    year: "2026",
    tags: ["Brand & Campaign", "Graphic Design", "Events"],
    status: "shipped",
    role: "Brand & Marketing OC",
    team: "AIESEC in UGM",
    tools: ["Figma", "Canva", "Instagram"],
    accent: "lily",
    glyph: "◎",
    caseStudy: {
      timeline: "April — May 2026",
      sections: {
        tldr: {
          title: "A one-day seminar, campaigned into 200+ registrations",
          body: [
            "I designed 15+ pieces for AIESEC in UGM's career seminar as one visual system. The campaign reached 35K+ accounts and brought in 200+ registrations.",
          ],
        },
        background: {
          title: "The brief",
          body: [
            "Impact Circle is an offline career seminar by AIESEC in UGM. The campaign had to turn a one-day event into something students actually wanted to show up for — in about two months.",
          ],
        },
        process: {
          title: "TODO — e.g. “One system, fifteen pieces”",
          body: [
            "Built a visual system around AIESEC's brand guidelines so 15+ promotional pieces could feel like one campaign.",
            "Planned content around the audience's questions (what will I get, who's speaking, why now) rather than around the event schedule.",
            "Worked with cross-functional teams to keep timing and branding consistent across every channel.",
          ],
        },
        product: {
          title: "TODO — what we shipped",
          body: ["TODO — add your best designs here with a short note on each."],
        },
        impact: {
          title: "TODO — the result in one line",
          body: ["The highest-performing post alone reached 19.9K impressions, 7.7K reach, 288 likes and 102 shares."],
          stats: [
            { value: "70K+", label: "impressions" },
            { value: "35K+", label: "accounts reached" },
            { value: "200+", label: "registrations" },
          ],
        },
        reflections: {
          title: "TODO — what running a real campaign taught you",
          body: ["TODO — what did running a real campaign teach you about designing for people?"],
        },
      },
    },
  },
  {
    slug: "tech-enthusiast-day-2025",
    title: "Tech Enthusiast Day 2025",
    summary:
      "Led a 12-person marketing team for a national tech competition: 20+ Reels, 30+ school visits, 180+ team registrations.",
    year: "2025",
    tags: ["Brand & Campaign", "Events", "EdTech"],
    status: "shipped",
    role: "Head of Marketing & PR",
    team: "12 people",
    tools: ["Figma", "CapCut", "Instagram"],
    accent: "sage",
    glyph: "▲",
  },
];

/** Web & interface work: the cards dealt in the Works deck. */
export const deckWorks = works.filter((w) =>
  w.tags.some((t) => t === "UI/UX Design" || t === "Front End" || t === "Full Stack"),
);

/** Discipline filters that actually have work behind them, in tagGroups order. */
export const filters: ("All" | WorkTag)[] = [
  "All",
  ...tagGroups.discipline.filter((t) => works.some((w) => w.tags.includes(t))),
];
