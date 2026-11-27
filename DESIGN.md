---
name: Hayyina Attaqiyya Portfolio
description: A designer's canvas made of characters. Her own material in ASCII on paper, inspected like a design file.
colors:
  paper: "#fbfaf7"
  paper-2: "#f3f2ee"
  ink: "#141414"
  ink-2: "#4a4a4d"
  ink-3: "#6b6b70"
  ink-4: "#a3a3a8"
  line: "#e5e3dd"
  lily: "#d4447a"
  lily-ink: "#b8325f"
  lily-tint: "#fbe9f0"
  blush: "#f6bed0"
  leaf: "#7a9a55"
  leaf-tint: "#e6eedb"
  stem: "#4f6b34"
  stem-tint: "#edf2e6"
typography:
  display:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(2.8rem, 8vw, 6rem)"
    fontWeight: 640
    lineHeight: 0.98
    letterSpacing: "-0.025em"
    fontVariation: "\"opsz\" 96, \"wdth\" 100"
  headline:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 6vw, 5rem)"
    fontWeight: 640
    lineHeight: 0.98
    letterSpacing: "-0.025em"
    fontVariation: "\"opsz\" 96, \"wdth\" 100"
  subhead:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4vw, 3.25rem)"
    fontWeight: 640
    lineHeight: 1.02
    letterSpacing: "-0.025em"
    fontVariation: "\"opsz\" 96, \"wdth\" 100"
  title:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.33
    letterSpacing: "-0.015em"
  body-lg:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.43
  mono-data:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    letterSpacing: "0"
    fontFeature: "tnum"
  mono-tag:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "10px"
    fontWeight: 400
    lineHeight: 1
  mono-chrome:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "10px"
    fontWeight: 400
    lineHeight: 1
rounded:
  tag: "3px"
  tile: "4px"
  md: "6px"
  full: "9999px"
spacing:
  gutter: "20px"
  gutter-md: "32px"
  container: "72rem"
  section-top: "7rem"
  section-top-md: "10rem"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "12px 20px"
  button-primary-hover:
    backgroundColor: "{colors.lily-ink}"
    textColor: "{colors.paper}"
  button-outline:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "12px 20px"
  chip-filter:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "6px 12px"
  chip-filter-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.full}"
    padding: "6px 12px"
  status-shipped:
    backgroundColor: "{colors.stem-tint}"
    textColor: "{colors.stem}"
    typography: "{typography.mono-data}"
    rounded: "{rounded.full}"
    padding: "4px 10px"
  status-won:
    backgroundColor: "{colors.lily-tint}"
    textColor: "{colors.lily-ink}"
    typography: "{typography.mono-data}"
    rounded: "{rounded.full}"
    padding: "4px 10px"
  status-neutral:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.ink-3}"
    typography: "{typography.mono-data}"
    rounded: "{rounded.full}"
    padding: "4px 10px"
  tag-discipline:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.mono-tag}"
    rounded: "{rounded.tag}"
    padding: "4px 6px"
  tag-domain:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.lily-ink}"
    typography: "{typography.mono-tag}"
    rounded: "{rounded.tag}"
    padding: "4px 6px"
  tag-market:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-3}"
    typography: "{typography.mono-tag}"
    rounded: "{rounded.tag}"
    padding: "4px 6px"
  nav-pill-active:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "6px 12px"
  gist-toggle-on:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "6px 12px"
  spec-tab:
    backgroundColor: "{colors.lily-ink}"
    textColor: "#ffffff"
    typography: "{typography.mono-chrome}"
    padding: "3px 6px"
  gist-tooltip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "10px 14px"
  gallery-print:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    padding: "10px 10px 12px"
---

# Design System: Hayyina Attaqiyya Portfolio

## Overview

**Creative North Star: "A Designer's Canvas Made of Characters"**

The site is a sheet of paper on which her own material is drawn in text-mode ASCII: a waving video of her plays on a metallic laptop's screen, and stargazer lilies grow beside it stem first, then leaves, bud and petals. Around that material the page behaves like a design file being inspected: a ruler down the left edge, frame labels on covers, and a status chip in the header that names the chapter and draws progress in ASCII. Everything else is confident typesetting in one grotesque, set large and tight in near-black ink with hairline rules.

Density is low and the pacing is cinematic. Long chapters are pinned scroll scenes that scrub with the scrollbar rather than fading up on entry; design-tool annotations draw once as a heading arrives and again on hover. A reading mode, "the gist", flattens every scene into normal flow and hides the annotations, so the system always has a static, complete state.

Colour is soft. Lily pink is the one voice in type: the accent phrase per heading, focus, selection and "won" status. Blush and leaf are whimsy colours that exist only as light: a blurred pink/green wash behind the ASCII wave, faint glows behind chapters, and the lilies themselves. Stem green marks live status. Shadows belong only to physical things (the laptop, the pinned prints, the playing-card work cards, the tooltip that floats over the page); no glass, no emoji. Flowers exist only as ASCII: the photographic lilies and the procedural dithered botanicals.

**Key Characteristics:**
- Paper ground (#fbfaf7) under a fixed multiply grain; ink greys from #141414; hairlines in warm-neutral line.
- Bricolage Grotesque for everything set; Martian Mono for data, ASCII and design-tool chrome.
- ASCII as material: her waving video and her lily photograph, grown and played by scroll.
- Design-file chrome as texture: ruler, spec frames, frame labels, status chip, all story-mode only.
- Blush and leaf only as blurred light or inside the ASCII; lily is the only accent in type.
- Pinned, scroll-scrubbed scenes, each with a finished static state for the gist and reduced motion.

## Colors

A soft paper sheet with near-black ink, one pink accent taken from the lily, and pink/green light that never becomes a fill.

### Primary
- **Lily Pink** (lily): accent fills and large type only: the accent phrase in the statement and contact headings ("then I build them", "Let's talk."), the hand-drawn underline, the ruler marker line, the status chip dot, the case-study TOC caret, text selection and the 2px focus ring. Never body-size text.
- **Lily Ink** (lily-ink): the readable form of the accent (5.7:1): domain tags, "won" status text, the tooltip emphasis, the ruler readout, the `#` mark in frame labels, and the hover fill of every ink button.
- **Lily Tint** (lily-tint): ground of the "won" badge and the lily placeholder cover.

### Secondary
- **Stem Green** (stem): live status only: the availability line and its dot, "shipped" badge text, and the bud glyphs (`.` then `:`) each lily cell passes through before taking its petal colour.
- **Stem Tint** (stem-tint): ground of the "shipped" badge.

### Tertiary (whimsy light)
- **Blush** (blush): the pink in the screen wash behind the ASCII wave, the pink section glows (at 25 to 30%, blurred 80 to 100px), and the dim side card in the laptop's reflection studio.
- **Leaf** (leaf): the green family of the lilies' procedural leaves and stems, the filled cells of the status chip's ASCII progress bar, and the green side card in the laptop's reflections.
- **Leaf Tint** (leaf-tint): the green section glows (at 70 to 80%, blurred 70 to 100px) and the green blobs of the screen wash.

### Neutral
- **Paper** (paper): the page and every control's resting fill, with the `.paper-grain` layer fixed over everything (two SVG turbulence textures — a fine tooth and a slow mottle — multiply, 90%; no fibre layer: directional or thresholded fibres read as brushed metal or camouflage) so the 3D canvas and the type sit on the same sheet. Also the ground every ASCII frame is drawn on.
- **Quiet Paper** (paper-2): the active nav pill, neutral status badges, "design pending" placeholders, the gist end-note card.
- **Ink** (ink): headings, case-study body, primary buttons, the gist thumb, and the solid ink top rule that opens a structured block (the Statement facts row, works index, toolkit columns, stat cells).
- **Ink 2** (ink-2): secondary text, lead paragraphs, idle nav labels, the status chip text (8.9:1).
- **Ink 3** (ink-3): tertiary text: data labels, years, captions, frame labels, footer (5.3:1).
- **Ink 4** (ink-4): decorative only: ruler ticks, idle index arrows, the empty cells of the ASCII progress bar, placeholders, scrollbar thumb.
- **Hairline** (line): every 1px rule, divider, pill border, control ring and the ruler's edge.

Legacy theme names (`paper-warm`, `ink-soft`, `ink-faint`, `matcha`, `matcha-deep`, `sage`, `strawberry`, `strawberry-deep`, `strawberry-ink`) remain as aliases in `globals.css` so older components compile. They are not part of the system.

### Named Rules
**The ASCII Flower Rule.** Flowers and foliage only ever appear as ASCII glyphs: the photographic lilies (two beside the intro laptop, one in About) and the procedural dithered botanicals (`Flora`) at the page margins and on placeholder card art. Never as illustrations, icons or images. Lily is the only hue with a voice in type: one pink phrase per heading, never pink on body-size text; use lily-ink for anything read small.

**The Whimsy Is Light Rule.** Blush, leaf and leaf-tint appear only as blurred light (the screen wash, section glows, reflection cards) or as ASCII glyphs (the lilies, the botanicals, the progress bar). Never as a button, badge, border or text fill.

**The Greys-From-Ink Rule.** Text neutrals are steps of the ink (#141414); grounds are the paper and its quiet step. No blue-greys, no tinted greys invented per component.

**The Green Means Live Rule.** Stem green appears only where something is true right now: available for work, shipped, a bud about to open.

## Typography

**Display Font:** Bricolage Grotesque (variable, opsz and wdth axes; system-ui fallback)
**Body Font:** Bricolage Grotesque
**Label/Mono Font:** Martian Mono (ui-monospace fallback)

**Character:** One grotesque does all the talking, opened to its high optical size for display so headlines feel inked rather than typed. Martian Mono is the voice of the machine and the design tool: data, ASCII art and the inspector chrome.

### Hierarchy
- **Display** (640, clamp(2.8rem, 8vw, 6rem), 0.98): contact close and case-study titles; the gist name. Statement runs clamp(2.4rem, 6.4vw, 5.6rem).
- **Headline** (640, clamp(2.6rem, 6vw, 5rem), 0.98): chapter titles ("Selected work", "Experience") and featured-work titles. Gallery at clamp(2.4rem, 5vw, 4.2rem), Toolkit at clamp(2.2rem, 4.4vw, 3.6rem).
- **Subhead** (640, clamp(2rem, 4vw, 3.25rem), 1.02): case-study section titles and About beats (clamp(2rem, 4.2vw, 3.5rem)).
- **Title** (600, 1.5rem, -0.015em): experience roles, toolkit columns; index rows at 1.25rem / -0.01em.
- **Body large** (400, 1.125rem, 1.625): lead paragraphs (ink-2) and case-study prose (ink), 46 to 68ch.
- **Body** (400, 1rem): experience copy at 60ch, lists, fact values (500).
- **Label** (400, 0.875rem): nav, buttons (600), toggles, captions.
- **Mono data** (Martian Mono, 0.75rem, tabular numerals): years, periods, fact labels, status.
- **Mono tag** (Martian Mono, 10px, uppercase, line-height 1): type tags only.
- **Mono chrome** (Martian Mono, 10px, line-height 1; 9px on the ruler readout): frame labels, the status chip.

All display sizes use `text-wrap: balance`. Tracking never goes tighter than -0.04em (the monogram sits exactly there).

**Width entrance.** Chapter headings carry `.wdth-in`: a scroll-driven animation (`animation-timeline: view()`, entry 10% to cover 40%) that widens the face from wdth 75 at -0.03em to its resting wdth 100. Off under reduced motion and where scroll timelines are unsupported, where the heading simply rests at 100.

### Named Rules
**The One Typeface Rule.** Everything set is Bricolage Grotesque. Martian Mono appears only where the text is data, ASCII, or design-tool chrome (ruler, frame labels, the status chip). A mono heading or mono paragraph is a violation.

**The Inked Display Rule.** Display rests at weight 640, -0.025em, opsz 96, wdth 100, line-height 0.98. The only variation is the wdth 75 to 100 entrance. Do not substitute a heavier weight or a system display face.

## Layout

A single centred column of max 72rem with 20px gutters (32px from md). Chapters open with generous top space (7rem, 10rem from md) and are separated by full-bleed hairlines. Two-column splits are asymmetric (featured work 1fr / 1.15fr; About 1.05fr / 1fr; Contact 1fr / 340px, top-aligned; case study 200px sidebar / 68ch article), collapsing to one column below md (768px).

**Scroll scenes.** A long chapter is a `.scene`: a tall track (intro 300vh, Statement 280vh, About 340vh, featured work 100svh per project, Gallery a horizontal track) holding a sticky, full-viewport (100svh), overflow-hidden `.scene-stage`. Components read 0 to 1 progress and map sub-ranges to beats. Statement fills word by word (4 to 60%), draws its underline (50 to 68%), then lands the facts and the actions (68 to 86%); the CTAs live here in story mode. Featured-work panels are stacked stages with rising z-index, so each project slides over the last.

**The intro.** A closed metallic laptop on paper with name, role and "Scroll to open" above it. Scrolling opens the lid while two ASCII lilies grow beside it (already partly grown at scroll 0), the screen plays the wave over the pink/green wash, the camera flies in until the screen fills the viewport, a crisp 2D canvas takes over the full frame, and the page scrolls on. There is no wave-to-name morph.

**The Finished State Rule.** In the gist (`html[data-gist]`) and under `prefers-reduced-motion`, every scene flattens: track height auto, stage static, progress pinned at 1. The intro becomes a static HeroContent (`.intro-static` / `html[data-gist]`): name, role, tagline and actions in plain type. Every scene must render a complete, readable static state.

**Gist mode.** Set on `<html>` before first paint (from `localStorage` or `?gist`). It skips the laptop intro, hides `[data-story]` chapters and chrome (gallery, inspector, status chip, Statement CTAs, the Contact wave) and trims case studies to TL;DR and Impact. Toggling preserves the reader's position.

Responsive: the nav's section pills hide below md; the ruler shows from lg and the status chip from xl; the gist toggle shortens to "story / gist" below sm; the case-study TOC becomes a sticky horizontal row on phones.

## Elevation & Depth

Mostly flat, with depth reserved for physical things. Depth comes from pinned scenes sliding over one another, from hairline and ink rules, from tone (paper against paper-2), and from soft blurred glows of blush and leaf-tint behind chapters. Shadows exist only on objects that sit in or over the page as things.

### Shadow Vocabulary
- **Laptop contact** (three.js ContactShadows, opacity 0.28, blur 2.6, #3a3a3a): grounds the 3D laptop.
- **Pinned print** (`box-shadow: 0 14px 30px -20px rgba(40,30,20,0.45), 0 2px 4px -2px rgba(40,30,20,0.15)`): the gallery prints lying on the paper.
- **Playing card** (`box-shadow: 0 18px 34px -22px rgba(40,30,20,0.5), 0 2px 5px -2px rgba(40,30,20,0.18)`; a lighter `0 14px 30px -22px` in the index): the work cards, which are dealt, shuffled and picked up as objects.
- **Floating tooltip** (`box-shadow: 0 12px 28px -16px rgba(20,20,20,0.35)`): the gist tooltip, the one element that floats over content.

### Named Rules
**The Shadows Are Objects Rule.** Only the laptop, the gallery prints, the work cards and the gist tooltip cast shadows. Panels, buttons, navigation, covers and annotations do not; separation is a 1px line or a tone step. No backdrop blur or glass.

**The Ground Band Rule.** Fixed UI never floats over content as glass: once past the intro, the header gains an opaque paper band (64px, 76px from md) with a hairline bottom border.

## Shapes

Two shape families. Interactive controls are full pills (monogram circle, nav group and pills, gist toggle, buttons, filter chips, status badges). Surfaces and media are nearly square: 3px on type tags, 4px on covers, the Contact wave and dialog images, 6px on the gist dialog, tooltip and end-note. Gallery prints are square-cornered paper with a 10px white border. No bounding boxes: headings, covers and frames carry no selection boxes or corner handles (removed at the owner's request, 2026-11-25). Rules are 1px hairlines; a solid ink top rule marks the start of a structured block. Dots (6px status dot, 11px timeline node) are the only other circles.

## Components

### Buttons
Quiet, solid, and decisive.
- **Shape:** full pill.
- **Primary:** ink fill, paper text, semibold label (12px 20px; 14px 24px on the contact email).
- **Hover / Focus:** fill shifts to lily-ink; focus is the global 2px lily outline at 3px offset. An inline drawn arrow nudges right on hover.
- **Outline:** paper or transparent with an ink/25 ring, ink text; ring goes solid ink on hover. Resume and Copy email.

### Chips (filters)
- **Style:** pill, label size, ink-2 text with an inset hairline ring; the count follows in mono at 60%.
- **State:** active is ink fill with paper text; idle hover darkens text to ink and the ring to ink/30.

### Status badges
Mono data in a tinted pill with a 6px current-colour dot: shipped (stem on stem-tint), won (lily-ink on lily-tint), building (ink-2 on paper-2, dot blinks in steps), concept and coursework (ink-3 on paper-2).

### Type tags
Three groups, one tone each, always ordered discipline, domain, market: 3px-cornered mono 10px uppercase labels on paper with a 1px inset ring. **Discipline** is ink with an ink/30 ring; **domain** is lily-ink with a lily/45 ring; **market** is ink-3 with a hairline ring. Filters run on discipline tags only.

### Cards / Containers
The only cards are work cards. Featured work uses the big hover cards below; the index ("Everything I've made") uses playing cards: a #fffdf8 face, 6px corners, a 3.2cqw paper border, art in the middle (the cover, or a dithered botanical on the accent tint until a cover exists), a two-digit index and the work's glyph as pips in the top-left and, rotated 180°, bottom-right corners, the year in mono top-right, then title (semibold, lily-ink on hover) and role in mono with the status badge. Aspect 1.22. Sizes are set in container units so a card reads at any size.

- **Featured cards (Selected work, `FeaturedCard.tsx`, `data/features.ts`; updated 2026-11-26 at the owner's request, after xiaoyanghu.com/#project; replaces the shuffled deck):** one big card per case study, stacked in an 868px column. Card: 868 × 400 units scaled by container width, 24px corners (the one exception to the 6px rule), near-white face, hairline edge, layered soft shadow. Centred title (22px, medium), blurb (ink-2) and outlined pills on top; one or two real screenshots below, cut off by the bottom edge. On hover (600ms, cubic-bezier(.44,0,.56,1)): a wash in the project's own two colours rises from the bottom (registered custom properties), the screens grow and shift, and four die-cut stickers (white edge, soft drop; kinds: logo, note, round icon, badge) grow from tucked-in at the edges to their spots on the corners. The front screen may be a muted looping product video (`demo.mp4`, 1280×800, 15s, made with /brag-slim) that plays only on screen and falls back to its poster under reduced motion. The cursor becomes a "View project" speech bubble (mouse only). Touch and phones show the hover pose at rest, with text above and screens below. Cards rise 56px into view.
- **Everything I've made:** every project, filterable by discipline, with a List / Cards segmented toggle (ink thumb on a spring). List is the ruled index (mono year, title and role, tags, status, drawn arrow). Cards are dealt in: each arrives tilted from above and springs flat. The gist opens on List.

The only other boxed surface is the gist end-note (paper-2, 6px, 24 to 32px padding).

### Navigation
- **Header:** monogram "HA" in a 40px circle (bold, -0.04em) with the status chip beside it (from xl); section pills centre (from md, once past the intro); gist toggle right; all on the ground band.
- **Section pills:** a hairline pill group; the active item gets a paper-2 pill with an inset hairline ring that glides on a spring.
- **Gist toggle:** a segmented pill, "the whole story / the gist"; the selected side is an ink thumb sliding on a spring. A 6px-cornered paper tooltip with hairline border and caret ("short on time? here's the gist") peeks once for first-time desktop visitors.
- **Case-study TOC:** sticky sidebar of section labels in ink-3; the current one goes semibold ink with a 2px lily caret.

### Icons
**The Drawn Arrow Rule.** Navigation arrows are the site's own stroked arrow in five directions (up, down, left, right, up-right), 1em box, 1.75 stroke, round caps and joins, current colour. Up-right marks external links, right marks internal ones.

**Heroicons for meaning (2026-11-26).** Everything else that needs an icon uses Heroicons (heroicons.com) through `components/icons.tsx`, by name: the 24px outline set at stroke 1.5 in case studies (section nav, facts, callouts, point tiles on lily-tint, flow steps, verdicts, persona fields, compare tags, chips) and the solid set on featured-card stickers. No other icon set, no icon fonts.

### Design-tool chrome (signature)
Story-mode texture that makes the page read as a file being inspected. Never content; always `aria-hidden`; always hidden in the gist.
- **Inspector ruler:** a 14px paper strip fixed to the left edge (from lg, once past the intro) with a hairline right edge, minor ticks every 8px in ink-4 and major every 80px in ink-3 that travel with the page, and a lily marker at 45% of the viewport with a 9px mono readout in lily-ink.
- **Status chip:** in the header band (from xl): a lily dot and the current `[data-chapter]` name in ink, then an ASCII progress bar of 14 cells (`#` in leaf, `.` in ink-4) and a three-digit percentage.
- **Frame labels:** featured covers and the Contact wave sit like selected frames: a mono 10px ink-3 label row above (`#` in lily-ink, then the frame path, with dimensions right), and an ink/10 inset ring (no corner handles).

### Toolkit
A pipeline, not a list: three columns (Design → Frontend → Backend & tools) on one hairline that draws in ink as the section arrives, with a timeline node at each column and a drawn chevron between them. Tools are pill chips (hairline ring; ink fill when active) with a mono count of the projects that used them, matched from each work's `tools` and `tags`. Pointing at (or focusing) a chip dims the rest and fills the readout under a solid ink rule: the tool, "used in N projects", and those projects with role and status, each linking to its case study or live site. Click pins the readout; on touch, tap toggles it.

### Case-study blocks
Case studies (`data/cases/<slug>.ts`) are written as a list of paragraphs and blocks, rendered by `components/case/Blocks.tsx`. Paragraphs keep a 66ch measure; blocks use the full column. Media sit under a mono frame label (`# slug/name`) with an ink/10 inset ring; product screenshots get a slim paper browser bar (three ink/15 dots, no URL). Blocks: numbered sub-headings (mono lily-ink number), figure, before/after compare (mono tag pills: muted for before, stem for after), gallery, persona cards (needs in stem, worries in lily-ink), flow (equal-width steps with drawn arrows and an optional side exit), options considered (dropped ones struck through), callout (2px lily rule, mono label), quote, points, chips.
**Built-in-CSS visuals** (`components/case/Visuals.tsx`) explain what no screenshot can: diagrams and product recreations on a dotted "board" with a "# label" (never label them "built in css"). Inside a board, a visual may use the product's own palette (Kahasolusi teal, IPAL map colours, Depths' dark pixel panels, Apotrack's green "Kartu Stok" tokens); sample data is labelled as such.

### Product demos (2026-11-26)
UI/UX case studies end their story with a looping product demo (`components/case/Demo.tsx`, `demo` block), built with the Stageshow skill. The kit (MIT) is vendored in `components/stageshow/kit` and excluded from lint; the demos are in `components/case/demos`. The look follows andreas.vision: a white tile (14px corners) with a pixel ground in the site's pink (lily `#d4447a` solid, blush `#f6bed0` light, and checker cells, `PixelGround`; changed from per-project colours at the owner's request); the product UI inside is rebuilt from the project's own Figma file; the product window in corner bleed, one gutter in from the top and left, off the right and bottom; numbered markers with a selection ring and short design notes in English, while the product's own UI stays in Indonesian. One cursor story per demo, 13 to 18 seconds, with a visible reset (close, undo). Each ships a compact design for the phone column. Rehearse with the skill's `film.mjs --gate` in its playground; `REHEARSAL.md` beside the demos records what was checked.

### Hand-drawn underline
Each accent word in the Statement gets its own stroked SVG curve in lily (3.2 stroke, round cap, 80% opacity, non-scaling), alternating between two curve shapes and revealed word by word with scroll after the accent is lit.

### Gallery prints
Graphic-design pieces pinned to the paper in a horizontal scroll track: paper border (10px, 12px under), a small fixed tilt per item (-1.9 to 1.8deg), the pinned-print shadow, title in medium body and year in mono beneath. On hover the print straightens and lifts 6px (500ms house ease). Opens into a native dialog (6px, ink/50 backdrop).

### Section glows
Two blurred circles per chapter that need warmth (Statement, About behind the lily, Contact): one blush at 25 to 30%, one leaf-tint at 70 to 80%, blurred 70 to 100px, placed off the content's edges. Pointer-events none, decorative only.

### ASCII materials (signature)
- **The wave:** her waving video, converted by `scripts/video_to_ascii.py` into ink frames (`public/ascii/wave.json`, 12fps). Drawn in Martian Mono over `paintWash`, a slowly drifting blush and leaf-tint wash painted on a tiny canvas and upscaled as its own blur. It plays on the laptop screen as the lid lifts and ends filling the full frame. **AsciiWaveMini** replays it small and looping in Contact as the sign-off (only while on screen; one still frame under reduced motion).
- **The lilies:** her lily photograph, converted by `scripts/image_to_ascii_color.py` into coloured glyphs (`public/ascii/lily.json`) and drawn to canvas. With a stem, a procedural two-glyph stem (`|`, `/`, `\` by slope, in three greens) grows first along a gentle bow, two leaves unfurl from it, then the head blooms from the stamens outward, each cell passing through a stem-green bud. Stem cells behind a petal hide as that petal opens. `stemLength` sets the stem height, `flip` mirrors the plant, and the plant straightens a few degrees as it blooms.
- **Placeholder covers:** a repeating mono glyph texture at ink/10 with a "cover pending" pill, until a real cover exists (case-study pages). Work cards use a botanical instead.
- **Botanicals (`Flora`, `lib/flora.ts`):** procedural plants (fern, sprig, meadow, vine, grass) painted with Canvas2D shapes per material (stem, leaf, vein, petal, centre) in greyscale light, then sampled per character cell: coverage picks the material, light pushed through a 4×4 Bayer matrix picks the glyph from a density ramp, stems and veins take `|` `/` `\` `-` by direction. Leaves in three greens, petals from lily to blush. They grow root to tip once on entering view (2.4s), then a few glyphs drift now and then. Placed in the outer margins (from 1360px wide, Martian 8px, 50 to 80% opacity) and as strips along the bottom of the deck, the gallery and the page; never under body text. Decorative, `aria-hidden`, hidden in the gist (except card art).

### The laptop
A procedural seashell aluminium 2-in-1 (#ece6de) with no logos: MeshPhysicalMaterial, metalness 0.92, roughness 0.14, anisotropy 0.65 brushed along the width, clearcoat 0.5. Lit by a local drei Environment of Lightformers in a paper-toned room: crisp white bands that read as brushed-metal highlights on the closed lid, softboxes above, and dim blush and leaf side cards. A darker metal hinge barrel, a recessed keyboard deck, instanced keys and a trackpad complete it.

### Motion
Scroll-scrubbed and pinned where a chapter tells a story. Text and components reveal on entry (`components/motion.tsx`, house ease, once): headings rise word by word out of a mask (45ms stagger), paragraphs and blocks rise 18 to 32px and fade in, points and flow steps stagger, stats count up from zero keeping their prefix and suffix. Reduced motion shows everything at rest. Annotations draw once on entry and on hover. Springs for sliding indicators (stiffness 320 to 420, damping 28 to 34); the house ease is cubic-bezier(.22, 1, .36, 1) at 300 to 500ms. Smooth scrolling is Lenis.

## Do's and Don'ts

### Do:
- **Do** set every heading with the display setting (640, -0.025em, opsz 96, wdth 100), let size do the hierarchy, and give chapter headings the `.wdth-in` entrance.
- **Do** keep lily to one accent phrase per heading, focus, selection, "won" and the design-tool marks; use lily-ink for any small accent text.
- **Do** keep blush, leaf and leaf-tint as blurred light or ASCII glyphs.
- **Do** use Martian Mono for data, tags, ASCII and design-tool chrome, and nothing else.
- **Do** build long chapters as a `.scene` with a sticky `.scene-stage`, and give every scene a complete finished state for the gist and reduced motion.
- **Do** mark design-tool chrome `aria-hidden` and `data-story`, and hide it in the gist.
- **Do** separate blocks with 1px hairlines, and open structured blocks with a solid ink top rule.
- **Do** generate new ASCII material from her own footage or photographs with the scripts in `scripts/`, or procedurally with `lib/flora.ts`; never from stock art.
- **Do** use the drawn Arrow set for every directional affordance.

### Don't:
- **Don't** put eyebrows or kickers (small labels, numbered "01 / About" tags) above headings. Frame labels sit above media, never above headings, and a metadata row above a case-study title is allowed only when it carries real status, tags and year.
- **Don't** use Unicode glyphs or emoji as icons (→, ✦, ★). ASCII glyphs are art and chrome material (the wave, the lilies, the progress bar, cover texture), never interface affordances.
- **Don't** use glass, backdrop blur or translucent floating panels; fixed UI gets an opaque paper ground.
- **Don't** add shadows beyond the laptop, the gallery prints, the work cards and the gist tooltip.
- **Don't** use blush or leaf as a fill, border or text colour on interface elements.
- **Don't** use emoji anywhere.
- **Don't** draw flowers or foliage as anything but ASCII (no SVG, emoji or image ornaments), and never put botanicals behind text people read.
- **Don't** use a second typeface for display, or a system display face.
- **Don't** round surfaces beyond 6px (featured project cards, 24px, are the one exception); pills are for controls only.
- **Don't** use the legacy palette names (matcha, sage, strawberry, paper-warm, ink-soft, ink-faint) in new code.


## Résumé viewer

- **Trigger:** every "Resume" button (Statement, gist hero, Contact) is a `ResumeButton` that opens one site-wide `ResumeModal` (mounted in the layout). There is no direct "Download CV" link on the page.
- **Material:** the CV is shown as paper: `public/resume/page-1.jpg`, rendered from `public/resume.pdf` by `scripts/pdf_to_image.py` (A4, 595×842). Width `min(90vw, 600px, (100svh − 140px) × 0.7067)`.
- **Unfold:** a native `<dialog>` (focus trap, Esc, backdrop click) over an ink-brown backdrop at 62%. The sheet arrives folded in thirds like a letter (top third folded down in front, bottom third tucked behind), then the top panel unfolds, then the bottom panel 0.3s later (each 620ms, `cubic-bezier(.65,0,.25,1)`, perspective 1800px, hinge at the fold lines). Panels show their slice of the page image on the front and paper on the back; a shade gradient fades out as each panel faces the reader; two faint crease shadows stay on the middle panel. Closing folds it back in reverse before the dialog closes.
- **Actions:** "Download resume" (ink pill, `download` attribute), "Open PDF" (outline pill) and "Close" appear only after the sheet is open (fade-up, 0.85s delay). Reduced motion: no fold, instant open.
