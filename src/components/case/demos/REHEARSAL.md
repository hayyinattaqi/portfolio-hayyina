# Case-study demos: rehearsal notes

**Rebuilt 2026-11-26 after the Figma designs, on a pink ground.** IPAL now shows the "Lapor Masalah" page: the map on the left, the form on the right. A manhole is picked, its ID and coordinates fill in, then a description, a photo and a captcha (3 + 9). Sending shows a ticket, and "Buat laporan baru" resets the form. In compact, only the form shows. Kahasolusi now shows the CMS "Manajemen Feedback" page: the KAHA sidebar, a client table using the names from the Figma, and the homepage testimonial card with its teal quote tab. `film --gate` passed at 820 and 390 for both. The notes below describe the first version.

Built with the Stageshow skill (benjitaylor/skills, MIT; kit vendored in `src/components/stageshow/kit`).

## IPAL GIS: `ipal-report`

- **Gold copied:** `hero-demo` (named targets, a popup, numbered markers, a satellite surface coming forward). Layout: corner bleed on a colored stage.
- **Changed:** a browser window of the public map on a blue pixel ground. Pipes are colored by condition. The cursor picks the red pipe; its popup offers Lapor Masalah; the report panel is filled (description, captcha) and sent; the button becomes Terkirim and a ticket rolls in. Two design notes sit on numbered markers. Closing the panel is the reset.
- **Compact (358):** no sidebar, a floating legend, the map framed through its viewBox, a shorter panel, and marker 2 on the button with no note.
- **Gate:** `rehearsal passed` at 820 and 390 in the playground. The only lines left are `jump: ss-field__chars` while typing (characters arriving, not a layout jump) and a manual note for the map art redrawing the picked pipe.

## Kahasolusi: `kaha-approve`

- **Gold copied:** `hero-demo` for structure, `gmail` for the toast with an action. Layout: corner bleed; the homepage card is a satellite inside the gutter column.
- **Changed:** the CMS testimonial list on a teal pixel ground. A pending review is approved: the badge rolls from Menunggu to Tayang, a toast confirms, and the homepage card arrives with the quote. Undo in the toast is the reset, a visible cause.
- **Compact (358):** the row's badge and button wrap to a second line; the homepage card straddles the window's bottom edge.
- **Gate:** `rehearsal passed` at 820 and 390 in the playground.

## On the site

Filmed on `/work/ipal-gis` and `/work/kahasolusi` at 1440 and 390. `film --gate` there reports `kit override` lines for `.ss-phone__*`. That is a false positive: Next bundles the kit's CSS into `layout.css`, and film only recognises kit stylesheets by a `/kit/` URL. No demo CSS touches the phone parts.

## Not checked

- Dark theme: not used.
- Every frame of each press, filmed at 60ms: not done.
- The fresh-eye review in `references/review.md`: not done.
