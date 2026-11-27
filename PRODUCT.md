# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary: recruiters and hiring managers** at companies hiring UI/UX designers, front-end developers or software engineering interns. They arrive from a CV, LinkedIn or an application link, often with little time, and need to judge within a minute whether Hayyina is worth an interview.
- **Secondary: design/engineering peers and organisers** (campus orgs, competition juries, collaborators) who want to see the work in depth.

## Product Purpose

Hayyina Attaqiyya's personal portfolio. It exists to get her hired: to show that she designs products and also builds them, with evidence. Success = a recruiter understands her role, sees real work and its outcomes, and reaches the CV or contact without friction.

## Positioning

A Software Engineering student (Sekolah Vokasi UGM, 2024–2028) who works across UI/UX design, front-end development and brand/campaign work — the person who designs the interface and can ship it, and has led real campaigns with measurable reach.

## Operating Context

- Visitors land on the home page from links; desktop first for recruiters, but phones must work fully.
- Two reading modes are a confirmed product feature: **"the whole story"** (full scroll-told page with the laptop intro) and **"the gist"** (short-on-time mode: skips the intro, trims long reads, case studies show only TL;DR + Impact). The toggle never mentions "recruiter". `?gist` in a link opens the gist mode.
- Case studies live at `/work/[slug]` with fixed sections: TL;DR, Background, Problem, Process, Final Product, Impact, Reflections — each with its own one-sentence title.

## Capabilities and Constraints

- Stack: Next.js 15 (App Router), Tailwind 4, three / react-three-fiber, GSAP + Lenis, Motion.
- Light mode only.
- Intro: a 3D metallic laptop opens on scroll while ASCII lilies grow beside it (stem → leaves → bud → petals); its screen shows an ASCII rendering of Hayyina waving (from her own video) over a soft pink/green wash; the camera flies into the screen and the page scrolls on. There is no wave→name morph (removed at her request 2026-11-25).
- Must stay skippable and never trap the visitor; every project must be reachable without sitting through animation.
- Projects carry a status (shipped / building / won / concept / coursework) and type tags in three groups (discipline / domain / market).

## Brand Commitments

- Name: Hayyina (full: Hayyina Attaqiyya). Roles: UI/UX designer, web developer, future software engineer.
- Tone: professional and credible (2026-11-24), softened 2026-11-25 at her request: paper texture, soft whimsy pink + green washes and a 'tech and creative' layer of design-tool details are wanted, as long as nothing is tacky ("jangan norak") or generic.
- Lily is her personal motif: colored ASCII lilies that grow stem-first beside the laptop in the intro and beside the About chapter.

## Evidence on Hand

- Real: Impact Circle 2026 campaign (70K+ impressions, 35K+ reach, 200+ registrations, best post 19.9K impressions); Tech Enthusiast Day 2025 (led 12 people, 20+ Reels, 30+ school visits, 180+ team registrations); organisational experience in `src/data/experience.ts`; education and GPA 3.66 in `src/data/profile.ts`.
- Assets: waving video `raw/gallery/IMG_0378.mov`; lily reference `raw/lily.jpg`.
- Pending from Hayyina: two main UI/UX case studies (content, images), CV PDF, photos, AIESEC design files, GitHub/Behance links. Do not fabricate project outcomes, awards, metrics, testimonials or employers; keep TODO placeholders visible until real content arrives.

## Product Principles

1. Evidence before adjectives: every claim on the page points at work or a number she actually has.
2. Respect the visitor's time: the gist is always one click away, and the full story never blocks access to the work.
3. Designer who ships: the site itself is proof of craft, so its build quality is part of the pitch.
4. Soft whimsy from her own material, never tacky: personality comes from her wave and her lilies, plus the craft details of a designer's canvas, not from stock decoration.

## Accessibility & Inclusion

Respect `prefers-reduced-motion` (falls back to the gist-like static path); all content reachable by keyboard; WCAG AA contrast for text.
