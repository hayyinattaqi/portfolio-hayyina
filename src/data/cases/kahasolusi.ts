import type { CaseStudy } from "@/data/works";

const img = (name: string, alt: string) => ({ src: `/works/kahasolusi/${name}.webp`, alt });

export const kahasolusi: CaseStudy = {
  timeline: "Aug — Dec 2025",
  sections: {
    tldr: {
      title: "A software house that pitched with slides, given a home on the web",
      body: [
        "Kahasolusi had years of work for universities, government offices and private companies, but no website: every pitch started from a slide deck. As the UI/UX designer in a team of four, I designed their company profile and the CMS behind it, from FigJam sticky notes to a high-fidelity Figma prototype the developers built from.",
        "It's live at kahasolusi.com, with a CMS so the Kahasolusi team can keep it up to date without a developer.",
      ],
    },
    background: {
      title: "The brief: a shop window that also sells",
      body: [
        "Kahasolusi (PT Kaha Solusi Indonesia) is a software house and IT consultancy in Sleman, Yogyakarta. They build websites, mobile apps and custom software, and consult on IT, for universities, central and regional government, and private companies.",
        "Until this project, their story lived in scattered places: a pitch deck, separate documents, WhatsApp and email threads. A prospective client had no official page to check their track record, and every update meant editing files by hand.",
        "So the brief had two halves. A public site that shows every project properly and works as a marketing tool, and a CMS so the team can keep it current without calling a developer.",
      ],
    },
    problem: {
      title: "Three kinds of client, one question: can I trust you?",
      body: [
        "I started with who actually decides to hire a software house. The answer split along the lines Kahasolusi already sells to: academic institutions, government offices and the private sector, which itself ranges from researchers on a grant to companies with an IT department. I wrote a persona for each.",
        {
          kind: "personas",
          items: [
            {
              name: "Prof. Rahmat Prasetyo",
              segment: "academic",
              role: "Head of IT, a university in Central Java",
              need: "A vendor that has worked with universities before, and support that answers after launch.",
              worry: "Old systems going down mid-semester, and student data leaking.",
            },
            {
              name: "Ratnasari Dewi",
              segment: "government",
              role: "Head of IT, a regional government office",
              need: "A government portfolio, and a team that understands regulation and procurement.",
              worry: "Public backlash if the project fails; vendors who don't get bureaucracy.",
            },
            {
              name: "dr. Amelia Rahardjo",
              segment: "researcher",
              role: "Doctor and PhD researcher",
              need: "A tool for sensitive medical data, at a researcher's budget.",
              worry: "A vendor who misreads medical terms, or leaks patient data.",
            },
            {
              name: "Budi Santoso",
              segment: "private",
              role: "IT Manager, a private company in Jakarta",
              need: "Clear specs, a fixed timeline and a partner for the long run.",
              worry: "Vendors who all promise the same thing; surprise costs.",
            },
          ],
          caption: "Summarised from my persona sheet.",
        },
        "Four different jobs, but the same underlying question: show me you've done this before, for someone like me.",
        { kind: "callout", label: "North star", icon: "sparkles", text: "How might we let a client find proof that Kahasolusi has solved a problem like theirs, in a couple of clicks?" },
        { kind: "figure", img: img("personas", "Four persona cards: an academic IT head, a government IT head, a doctor-researcher and a private-company IT manager"), caption: "The original persona sheet, made in Figma." },
      ],
    },
    process: {
      title: "From sticky notes to a working prototype",
      body: [
        { kind: "h3", n: "01", text: "Splitting features by who uses them" },
        "In FigJam I broke the brief into sticky notes: one colour for what visitors see, another for what admins manage. It made a quiet rule visible early. Every piece of public content needs an admin screen behind it, or it goes stale the week after launch.",
        { kind: "figure", img: img("feature-breakdown", "FigJam board with red sticky notes for public features and cyan notes for admin features"), caption: "My feature breakdown in FigJam. Public features in red, admin features in cyan." },

        { kind: "h3", n: "02", text: "Organising the site around proof" },
        "Alongside the team's requirements document (SRS), I turned the features into an information architecture. The portfolio got the most depth: a filter for the three client types, and a project page that reads like a short case study, with client, system, tech stack, problem, solution and a gallery.",
        { kind: "visual", name: "kaha-sitemap", caption: "Information architecture of the public site and the CMS." },

        { kind: "h3", n: "03", text: "Wireframes first, then a design system" },
        "I wireframed every page in low fidelity before touching colour, so the team argued about structure, not style. Then I built a small design system (colour tokens, type scale, buttons, cards, navigation variants) and moved screen by screen into high fidelity.",
        {
          kind: "compare",
          before: { ...img("lofi-dashboard", "Low-fidelity wireframe of the CMS dashboard"), tag: "lo-fi" },
          after: { ...img("hifi-dashboard", "High-fidelity CMS dashboard with summary cards, a monthly visitor chart and visitors by province"), tag: "hi-fi" },
          caption: "The CMS dashboard. The summary cards and the visitor map were there from the first wireframe.",
        },
        {
          kind: "compare",
          before: { ...img("lofi-map", "Low-fidelity wireframe of a project map of Indonesia"), tag: "lo-fi" },
          after: { ...img("portfolio-map", "Built page showing a map of Indonesia with project locations"), tag: "built" },
          caption: "The project map: sketched in lo-fi, built as a map of where Kahasolusi has worked.",
        },

        { kind: "h3", n: "04", text: "The testimonial problem" },
        "Kahasolusi wanted clients to post reviews themselves. Great for trust, and an open door for abuse: bots, trolls, or a flood of fake one-star reviews overnight. An open form on a public site is also exactly where people try SQL injection.",
        {
          kind: "options",
          items: [
            { title: "Reviews publish instantly", verdict: "dropped", note: "Fast, but one bad night of spam would sit on the homepage until someone noticed." },
            { title: "Only admins add testimonials", verdict: "dropped", note: "Safe, but it loses the point: reviews in the client's own words." },
            { title: "Clients submit, admins approve", verdict: "kept", note: "Anyone can write; nothing appears until an admin approves it in the CMS. The form also asks for consent and a captcha." },
          ],
        },
        {
          kind: "demo",
          name: "kaha-approve",
          label: "Demo of the Kahasolusi CMS Manajemen Feedback page: a client's feedback waits with the status Menunggu, the admin approves it, the status rolls to Tayang and the quote appears in the homepage testimonial card; Urungkan undoes it.",
          caption: "The review flow I designed: a client's review waits in the CMS, one approval puts it on the homepage, and undo is one click away.",
        },
      ],
    },
    product: {
      title: "One site for clients, one CMS for the team",
      body: [
        "The public site leads with what the personas asked for: projects filtered by sector, the stack Kahasolusi works with, the team's experience, and a way to get in touch on every page (form, WhatsApp, email, LinkedIn).",
        { kind: "figure", frame: "browser", img: img("portfolio-grid", "Portfolio page with sector tabs and project cards"), caption: "The portfolio, filtered by sector: academic, government, private." },
        { kind: "figure", frame: "browser", img: img("testimonial-form", "Review form with name, company, email, message, consent checkbox and captcha"), caption: "The review form: details, message, consent and a captcha before anything is sent." },
        "Behind it, every dynamic block on the site has a home in the CMS: portfolio, technologies, clients, team, company profile, multimedia, contact CTAs and feedback. The dashboard opens with visitor analytics, including which provinces visitors come from, a direct read on where the next clients are.",
        {
          kind: "gallery",
          cols: 2,
          items: [
            { ...img("cms-portfolio", "CMS portfolio management table"), caption: "Portfolio management." },
            { ...img("cms-tech", "CMS technology management cards"), caption: "Technology management." },
          ],
        },
      ],
    },
    impact: {
      title: "From a pitch deck to a live domain",
      body: [
        "Kahasolusi now has an official home at kahasolusi.com that its own team can keep current. Every project, technology and team member is one CMS form away from the public site, and reviews arrive pre-screened.",
      ],
      stats: [
        { value: "6", label: "public pages" },
        { value: "9", label: "CMS modules" },
        { value: "1", label: "approval between a review and the homepage" },
      ],
    },
    reflections: {
      title: "A security risk is a design problem too",
      body: [
        "The testimonial flow taught me that the safest answer (admins only) and the most open one (publish instantly) can both fail someone. The right answer was a flow, not a toggle.",
        "Splitting features by who uses them, before any wireframe, paid off later: no public section shipped without a way to manage it.",
        "If I did it again, I'd test the portfolio filter with real procurement staff from each sector. 'Academic, government, private' is how Kahasolusi sorts its work; I'm not yet sure it's how clients search for it.",
      ],
    },
  },
};
