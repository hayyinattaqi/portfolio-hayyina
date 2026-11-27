// ✏️ Edit everything here — it feeds Hero, About, Contact & metadata.
export const profile = {
  name: "Hayyina",
  fullName: "Hayyina Attaqiyya",
  pronunciation: "/ha·yi·na/",
  roles: ["ui/ux designer", "web developer", "future software engineer"],
  /** the hero, typed in: a greeting, then who she is (UGM links to the study programme) */
  hello: [{ text: "Hi, I'm " }, { text: "Hayyina", className: "text-lily" }, { text: "." }],
  intro: [
    { text: "A UI/UX designer and software developer studying Software Engineering at " },
    { text: "UGM", href: "https://trpl.sv.ugm.ac.id/" },
    { text: ". I design interfaces people understand, then build them so they actually ship." },
  ],
  tagline:
    "I'm a Software Engineering student at Universitas Gadjah Mada. I design before I code — and code what I design.",
  location: "Sleman, Yogyakarta",
  status: "open to internships · 2027",
  email: "attaqiyyahayyina@gmail.com",
  cv: "/resume.pdf", // public/resume.pdf — shown in the résumé viewer
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/hayyina-attaqiyya/" },
    { label: "GitHub", href: "https://github.com/hayyinattaqi/" },
    { label: "Instagram", href: "https://instagram.com/hayyina" },
  ],
  definitions: [
    "a software engineering student at UGM who sketches in Figma before touching the keyboard.",
    "someone who turns brand stories into 70K+ impressions — then builds the website for them.",
  ],
  seeAlso: ["matcha", "lilies", "figma at 2am", "well-kerned type"], // TODO: make it yours
  funFacts: [
    "moderated a talk show for 100+ alumni", // TODO
    "has visited 30+ high schools for one campaign",
    "collects tiny UI details like stickers",
  ],
  education: {
    school: "Sekolah Vokasi, Universitas Gadjah Mada",
    degree: "Bachelor of Applied Science, Software Engineering",
    years: "2024 — 2028",
    gpa: "3.66 / 4.00",
  },
};
