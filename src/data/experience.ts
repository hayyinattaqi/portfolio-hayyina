// ✏️ Experience timeline + impact numbers + achievements + toolkit + gallery.

export type Experience = {
  org: string;
  role: string;
  period: string;
  blurb: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    org: "AIESEC in UGM",
    role: "Staff of Organizational Brand Management",
    period: "Feb 2026 — now",
    blurb: "Shaping how a global youth organization looks and sounds on campus.",
    points: [
      "Write, design and finalize organizational branding content.",
      "Designed internal merchandise to strengthen brand identity.",
      "Keep every published piece consistent with AIESEC's brand guidelines.",
    ],
  },
  {
    org: "Tech Enthusiast Day 2025",
    role: "Head of Marketing & Public Relations",
    period: "Jul — Nov 2025",
    blurb: "Led a 12-person team for a national tech competition festival.",
    points: [
      "Planned and supervised 20+ Instagram Reels.",
      "Ran offline campaigns across 30+ high schools in Yogyakarta.",
      "Built partnerships with 5+ media partners; 180+ teams registered.",
    ],
  },
  {
    org: "KMTEDI SV UGM",
    role: "Vice Head of Public Relations",
    period: "Jan 2024 — now",
    blurb: "From PR staff to vice head in the Electrical & Informatics student body.",
    points: [
      "Vice Coordinator of Publication for TGES 2025 — month-long live coverage.",
      "Developed creative content strategies to grow event awareness.",
    ],
  },
  {
    org: "ASSETS UGM",
    role: "Staff of Public Relations & Publication",
    period: "Oct 2024 — Dec 2025",
    blurb: "Content and copy for the Software Engineering student association.",
    points: [
      "Concepted and wrote content for feed posts and Reels.",
      "Coordinated with external stakeholders for real-time event coverage.",
    ],
  },
];

export const impactNumbers = [
  { value: 70, suffix: "K+", label: "impressions on one campaign" },
  { value: 200, suffix: "+", label: "event registrations driven" },
  { value: 12, suffix: "", label: "people led as head of marketing" },
  { value: 30, suffix: "+", label: "high schools visited" },
];

// ✏️ Add competitions, certificates, scholarships…
export const achievements = [
  { title: "cGPA 3.66 / 4.00", note: "Software Engineering, SV UGM", year: "2026", icon: "✦" },
  { title: "Highest-performing campaign post", note: "19.9K impressions · Impact Circle", year: "2026", icon: "✿" },
  { title: "TODO — competition / hackathon", note: "e.g. 1st place, UI/UX competition", year: "20XX", icon: "★" },
  { title: "TODO — certificate", note: "e.g. Google UX Design", year: "20XX", icon: "◎" },
];

// ✏️ Toolkit. `match` links a tool to projects: any work whose `tools` or `tags` contain one of
// these names shows up under that tool ("used in …"). Leave it out to match the tool's own name.
export type Tool = { name: string; match?: string[] };
export const toolkit: { side: string; title: string; note: string; items: Tool[] }[] = [
  {
    side: "design",
    title: "Design",
    note: "how it should feel",
    items: [
      { name: "Figma" },
      { name: "User research" },
      { name: "Information architecture", match: ["Kahasolusi"] },
      { name: "User flows", match: ["UI/UX Design"] },
      { name: "Wireframing" },
      { name: "Prototyping" },
      { name: "Brand & visual design", match: ["Brand & Campaign", "Graphic Design"] },
    ],
  },
  {
    side: "frontend",
    title: "Frontend",
    note: "how it comes alive",
    items: [
      { name: "HTML & CSS", match: ["Front End", "Full Stack"] },
      { name: "JavaScript / TypeScript", match: ["Front End", "Full Stack"] },
      { name: "React" },
      { name: "Next.js" },
      { name: "Vue", match: ["Vue 3"] },
      { name: "Tailwind" },
    ],
  },
  {
    side: "backend",
    title: "Backend & tools",
    note: "how it holds up",
    items: [
      { name: "Laravel" },
      { name: "REST APIs", match: ["Laravel"] },
      { name: "MySQL" },
      { name: "Docker" },
      { name: "GitHub Actions" },
      { name: "Git & GitHub", match: ["Front End", "Full Stack"] },
    ],
  },
];

// ✏️ Put images in public/gallery/ and set `src`. Tiles without `src` show a placeholder.
export type GalleryItem = { title: string; org: string; year: string; src?: string; ratio: number; tint: string };

export const gallery: GalleryItem[] = [
  { title: "Impact Circle — key visual", org: "AIESEC in UGM", year: "2026", ratio: 1.25, tint: "#fbe3e8" },
  { title: "Merch: tote bag", org: "AIESEC in UGM", year: "2026", ratio: 1, tint: "#e4ecd8" },
  { title: "TED 2025 — poster", org: "KMTEDI", year: "2025", ratio: 1.4, tint: "#fdf0d8" },
  { title: "Speaker announcement", org: "AIESEC in UGM", year: "2026", ratio: 1.25, tint: "#e8eef7" },
  { title: "TGES 2025 — live coverage", org: "KMTEDI", year: "2025", ratio: 1.78, tint: "#e4ecd8" },
  { title: "Carousel: career tips", org: "AIESEC in UGM", year: "2026", ratio: 1.25, tint: "#fbe3e8" },
  { title: "ASSETS feed series", org: "ASSETS UGM", year: "2025", ratio: 1, tint: "#f1efe9" },
  { title: "Personal: lily study", org: "Personal", year: "2026", ratio: 1.4, tint: "#fbe3e8" },
];
