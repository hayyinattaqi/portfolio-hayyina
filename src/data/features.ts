/* ───────── featured project cards ─────────
   The big cards in "Selected work". Every number is in the card's own space: a card is 868 × 400 units
   and scales with its width, so a layout stays the same at any size.
   Each screenshot and sticker has a REST pose and a HOVER pose; on hover everything travels to the
   second pose while a colour wash rises from the bottom of the card.

   shot:    [top, left, width, rotate?]   (height follows the image)
   sticker: [centreX, centreY, rotate, scale?]   (rest scale defaults to 0.25: they grow in)  */

import type { StickerIconName } from "@/components/icons";

export type ShotPose = [top: number, left: number, width: number, rotate?: number];
export type StickerPose = [x: number, y: number, rotate: number, scale?: number];

export type Sticker =
  | { kind: "logo"; text: string; icon?: StickerIconName; mono?: boolean }
  | { kind: "note"; lines: [string, string] }
  | { kind: "icon"; icon: StickerIconName }
  | { kind: "badge"; text: string; sub?: string; icon?: StickerIconName; tone?: "paper" | "warn" };

export type Feature = {
  headline: string;
  blurb: string;
  pills: string[];
  /** [light, deep]: the wash that rises from the bottom on hover */
  wash: [string, string];
  /** back to front; a shot with `video` plays it muted and looping, with `src` as its poster */
  shots: { src: string; alt: string; video?: string; rest: ShotPose; hover: ShotPose }[];
  stickers: (Sticker & { rest: StickerPose; hover: StickerPose; phone?: false })[];
};

/* The four sticker spots every card shares (like the reference: they tuck in from the edges). */
const TL = { rest: [30, 120, -51] as StickerPose, hover: [112, 196, -11] as StickerPose };
const BL = { rest: [14, 384, 36] as StickerPose, hover: [104, 334, -14] as StickerPose };
const TR = { rest: [848, 140, -15] as StickerPose, hover: [768, 196, -8] as StickerPose };
const BR = { rest: [852, 380, -38] as StickerPose, hover: [776, 326, 14] as StickerPose };

/** two screens: one in front on the left, one peeking out behind on the right */
const pair = (back: { src: string; alt: string }, front: { src: string; alt: string; video?: string }) => [
  { ...back, rest: [184, 418, 330] as ShotPose, hover: [168, 432, 362] as ShotPose },
  { ...front, rest: [150, 120, 380] as ShotPose, hover: [134, 96, 416] as ShotPose },
];

export const features: Record<string, Feature> = {
  depths: {
    headline: "Depths, a dungeon where every floor is a transaction",
    blurb: "Making an on-chain game feel instant, and taking 2nd place at Monad Blitz Jogja",
    pills: ["Full-Stack Developer", "Web3 game", "12-hour hackathon"],
    wash: ["rgb(221, 211, 255)", "rgb(112, 86, 240)"],
    shots: pair(
      { src: "/works/depths/play.webp", alt: "" },
      { src: "/works/depths/demo.jpg", video: "/works/depths/demo.mp4", alt: "Depths: the landing page, the depth map and the dungeon" },
    ),
    stickers: [
      { kind: "logo", text: "DEPTHS", mono: true, icon: "fire", ...TL },
      { kind: "badge", text: "2nd place", sub: "Monad Blitz Jogja", icon: "trophy", ...BL },
      { kind: "note", lines: ["22 transactions.", "One popup."], ...TR, phone: false },
      { kind: "icon", icon: "bolt", ...BR },
    ],
  },
  "ipal-gis": {
    headline: "Putting Yogyakarta's wastewater network on one map",
    blurb: "A public map and a repair workflow for 5,136 manholes and 135 km of pipe",
    pills: ["UI/UX Designer", "Government GIS", "Client project"],
    wash: ["rgb(210, 228, 255)", "rgb(58, 118, 212)"],
    shots: [
      { src: "/works/ipal-gis/complaints.webp", alt: "", rest: [196, 404, 360], hover: [180, 420, 392] },
      { src: "/works/ipal-gis/demo.jpg", video: "/works/ipal-gis/demo.mp4", alt: "IPAL GIS: the public map, reporting a problem and the officer CMS", rest: [150, 104, 400], hover: [134, 80, 436] },
    ],
    stickers: [
      { kind: "logo", text: "IPAL GIS", icon: "map", ...TL },
      { kind: "note", lines: ["5,136 manholes,", "one map."], ...BL },
      { kind: "icon", icon: "mapPin", ...TR, phone: false },
      { kind: "badge", text: "B2G", sub: "BPALPJK Yogyakarta", icon: "building", ...BR },
    ],
  },
  kahasolusi: {
    headline: "Turning Kahasolusi's pitch deck into a website",
    blurb: "A company site and a CMS that a small team can keep current on its own",
    pills: ["UI/UX Designer", "Company website + CMS", "Client project"],
    wash: ["rgb(204, 232, 240)", "rgb(22, 96, 125)"],
    shots: pair(
      { src: "/works/kahasolusi/portfolio-grid.webp", alt: "" },
      { src: "/works/kahasolusi/demo.jpg", video: "/works/kahasolusi/demo.mp4", alt: "Kahasolusi: the homepage, services, testimonials and the CMS" },
    ),
    stickers: [
      { kind: "logo", text: "kahasolusi", icon: "office", ...TL },
      { kind: "icon", icon: "chat", ...BL },
      { kind: "note", lines: ["Pitch deck", "to website."], ...TR, phone: false },
      { kind: "badge", text: "Shipped", sub: "kahasolusi.com", icon: "checkBadge", ...BR },
    ],
  },
  verifasli: {
    headline: "VerifAsli, making stolen phones hard to resell",
    blurb: "On-chain ownership tags, built solo in my first hackathon",
    pills: ["Full-Stack Developer", "Web3 dApp", "Solo build"],
    wash: ["rgb(251, 216, 229)", "rgb(212, 68, 122)"],
    shots: [{ src: "/works/verifasli/cover.webp", alt: "VerifAsli landing page", rest: [152, 214, 440], hover: [132, 190, 488] }],
    stickers: [
      { kind: "logo", text: "VerifAsli", icon: "shield", ...TL },
      { kind: "icon", icon: "qr", ...BL },
      { kind: "note", lines: ["Stolen?", "Unsellable."], ...TR, phone: false },
      { kind: "badge", text: "First hackathon", sub: "GirlsMeetTech Build Week", icon: "sparkles", ...BR },
    ],
  },
  apotrack: {
    headline: "Apotrack, a clinic's medicine stock out of the ledger",
    blurb: "Stock per batch and early expiry warnings for a small private practice",
    pills: ["Full-Stack Developer", "HealthTech", "In progress"],
    wash: ["rgb(214, 238, 222)", "rgb(52, 120, 80)"],
    shots: pair(
      { src: "/works/apotrack/riwayat.webp", alt: "" },
      { src: "/works/apotrack/obat-keluar.webp", alt: "Apotrack stock-out form with batch selection" },
    ),
    stickers: [
      { kind: "logo", text: "Apotrack", icon: "beaker", ...TL },
      { kind: "badge", text: "Expires in 30 days", sub: "batch PCT-2411", icon: "clock", tone: "warn", ...BL },
      { kind: "note", lines: ["Out of the ledger,", "onto one screen."], ...TR, phone: false },
      { kind: "icon", icon: "archive", ...BR },
    ],
  },
};
