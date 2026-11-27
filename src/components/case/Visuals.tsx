"use client";

import { useState, type ReactNode } from "react";
import type { VisualName } from "@/data/case-types";
import { Arrow } from "@/components/Icon";

/* Bespoke illustrations built in HTML/CSS for case studies, used where no screenshot exists or where a
   diagram explains the idea better than a screen. Each sits on a "board": a dotted canvas like a
   FigJam file. Sample data inside them is illustrative and labelled as such. */

function Board({ children, label, dark, className }: { children: ReactNode; label: string; dark?: boolean; className?: string }) {
  return (
    <div>
      <div aria-hidden className="mb-2 font-mono text-[10px] text-ink-3">
        <span className="text-lily-ink">#</span> {label}
      </div>
      <div
        className={`relative overflow-hidden rounded-[6px] p-5 ring-1 ring-inset md:p-7 ${dark ? "ring-black/40" : "bg-paper-2 ring-line"} ${className ?? ""}`}
        style={
          dark
            ? undefined
            : { backgroundImage: "radial-gradient(rgb(20 20 20 / 0.09) 1px, transparent 1px)", backgroundSize: "16px 16px" }
        }
      >
        {children}
      </div>
    </div>
  );
}

const Mono = ({ children, className }: { children: ReactNode; className?: string }) => (
  <span className={`font-mono text-[10px] uppercase tracking-[0.06em] ${className ?? ""}`}>{children}</span>
);

/* ───────── Kahasolusi ───────── */

const KAHA = "#16607d";

function KahaSitemap() {
  const pub = [
    ["Beranda", "hero, clients, services, featured projects, numbers, testimonials, CTA"],
    ["Tentang Kami", "story, vision & mission, values, project map"],
    ["Layanan", "web, mobile, custom software, IT consulting"],
    ["Portofolio", "filter: academic · government · private"],
    ["  Detail proyek", "client, system, tech stack, problem → solution, gallery"],
    ["Teknologi", "the stack, as logos"],
    ["Tim Kami", "people, certifications, experience"],
    ["Hubungi Kami", "form · WhatsApp · email · LinkedIn"],
  ];
  const cms = ["Dashboard · visitor analytics", "Portfolio", "Teknologi", "Client", "SDM", "Profil perusahaan", "Multimedia", "Contact CTA", "Feedback · approve / reject"];
  return (
    <Board label="kahasolusi/information-architecture">
      <div className="grid gap-6 md:grid-cols-[1.35fr_1fr]">
        {[
          { title: "Public site", sub: "for clients", items: pub.map(([a, b]) => ({ a, b })) },
          { title: "CMS", sub: "for the Kahasolusi team", items: cms.map((a) => ({ a, b: "" })) },
        ].map((col) => (
          <div key={col.title}>
            <div className="inline-flex items-baseline gap-2 rounded-[6px] px-3 py-2 text-paper" style={{ background: KAHA }}>
              <span className="font-semibold">{col.title}</span>
              <span className="text-[12px] opacity-75">{col.sub}</span>
            </div>
            <ul className="ml-4 mt-1 border-l border-ink/25 pt-1">
              {col.items.map(({ a, b }) => {
                const child = a.startsWith("  ");
                return (
                  <li key={a} className={`relative py-1.5 pl-5 ${child ? "ml-6 border-l border-ink/25" : ""}`}>
                    <span aria-hidden className="absolute left-0 top-[1.1rem] h-px w-4 bg-ink/25" />
                    <span className="rounded-[4px] bg-paper px-2 py-1 text-[14px] font-medium text-ink ring-1 ring-inset ring-line">{a.trim()}</span>
                    {b && <span className="ml-2 text-[12.5px] text-ink-3">{b}</span>}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </Board>
  );
}

function Stars({ n }: { n: number }) {
  return (
    <span aria-label={`${n} of 5`} className="inline-flex gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 10 10" width="10" height="10" aria-hidden>
          <path d="M5 .6l1.3 2.8 3 .3-2.3 2 .7 3L5 7.2 2.3 8.7l.7-3-2.3-2 3-.3z" fill={i < n ? "#e3a008" : "#d9d6cf"} />
        </svg>
      ))}
    </span>
  );
}

function KahaModeration() {
  const Step = ({ n, title, children }: { n: string; title: string; children: ReactNode }) => (
    <div className="flex min-w-0 flex-1 flex-col">
      <p className="mb-2 flex items-baseline gap-2 text-[13px] font-semibold text-ink">
        <span className="mono-data text-lily-ink">{n}</span>
        {title}
      </p>
      <div className="flex-1 rounded-[6px] bg-paper p-4 ring-1 ring-inset ring-line">{children}</div>
    </div>
  );
  const Line = ({ w }: { w: string }) => <span className="block h-2 rounded-full bg-ink/10" style={{ width: w }} />;
  const Join = () => (
    <span aria-hidden className="flex items-center justify-center py-1 text-ink-4 md:pt-8">
      <span className="md:hidden">
        <Arrow dir="down" />
      </span>
      <span className="hidden md:block">
        <Arrow dir="right" />
      </span>
    </span>
  );
  return (
    <Board label="kahasolusi/testimonial-moderation">
      <div className="flex flex-col gap-2 md:flex-row md:gap-3">
        <Step n="01" title="A client writes a review">
          <div className="space-y-2.5 text-[12px] text-ink-3">
            <div className="grid grid-cols-2 gap-2">
              <span className="rounded-[4px] px-2 py-1.5 ring-1 ring-inset ring-line">Nama</span>
              <span className="rounded-[4px] px-2 py-1.5 ring-1 ring-inset ring-line">Perusahaan</span>
            </div>
            <Stars n={5} />
            <div className="space-y-1.5 rounded-[4px] p-2 ring-1 ring-inset ring-line">
              <Line w="92%" />
              <Line w="70%" />
            </div>
            <span className="flex items-center gap-2 rounded-[4px] bg-paper-2 px-2 py-1.5">
              <span className="h-3 w-3 rounded-[2px] ring-1 ring-inset ring-ink/40" /> I&apos;m not a robot
            </span>
            <span className="block rounded-[4px] py-1.5 text-center font-medium text-paper" style={{ background: KAHA }}>
              Kirim Ulasan
            </span>
          </div>
        </Step>
        <Join />
        <Step n="02" title="It waits in the CMS">
          <div className="space-y-2.5">
            {[
              { name: "Ratna D.", org: "Dinas Kominfo", st: "pending" },
              { name: "xx_promo", org: "—", st: "pending" },
            ].map((r) => (
              <div key={r.name} className="rounded-[4px] p-2.5 ring-1 ring-inset ring-line">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-[13px] font-semibold text-ink">{r.name}</span>
                  <span className="mono-data rounded-full bg-[#fbf1dc] px-2 py-0.5 text-[10px] text-[#8a5a00]">{r.st}</span>
                </div>
                <p className="text-[11.5px] text-ink-3">{r.org}</p>
                <div className="mt-2 flex gap-1.5 text-[11px] font-medium">
                  <span className="rounded-[4px] bg-stem px-2 py-1 text-paper">Approve</span>
                  <span className="rounded-[4px] px-2 py-1 text-lily-ink ring-1 ring-inset ring-lily/40">Reject</span>
                </div>
              </div>
            ))}
          </div>
        </Step>
        <Join />
        <Step n="03" title="Only approved ones go live">
          <div className="relative rounded-[6px] bg-paper pt-7 ring-1 ring-inset ring-line">
            <span aria-hidden className="absolute left-0 top-0 grid h-7 w-8 place-items-center rounded-br-[6px] rounded-tl-[6px] font-serif text-lg leading-none text-paper" style={{ background: KAHA }}>
              “
            </span>
            <p className="px-3 text-[13px] leading-snug text-ink">Cepat, dapat diandalkan, dan profesional.</p>
            <div className="mt-2 flex items-center gap-2 border-t border-line px-3 py-2">
              <span className="h-5 w-5 rounded-full bg-[#cfe3ea]" />
              <span className="text-[12px] font-semibold text-ink">Ratna D.</span>
              <Stars n={5} />
            </div>
          </div>
          <p className="mt-3 text-[12px] leading-snug text-ink-3">The spam entry never reaches the page: rejected reviews stay in the CMS.</p>
        </Step>
      </div>
    </Board>
  );
}

/* ───────── IPAL GIS ───────── */

const PIPES = [
  { d: "M10 150 C 70 140, 110 120, 160 118 S 250 96, 320 70", c: "#22a35a" },
  { d: "M160 118 C 170 160, 190 190, 240 200 S 330 214, 390 236", c: "#22a35a" },
  { d: "M60 40 C 90 70, 120 90, 160 118", c: "#e0a106" },
  { d: "M240 200 C 250 170, 280 150, 330 150 S 400 140, 430 120", c: "#d63b3b" },
  { d: "M320 70 C 350 90, 380 100, 430 120", c: "#22a35a" },
];
const HOLES: [number, number][] = [[10, 150], [160, 118], [320, 70], [240, 200], [390, 236], [60, 40], [330, 150], [430, 120], [110, 128], [200, 190]];

function IpalLegend() {
  const [mode, setMode] = useState<"simpel" | "detail">("simpel");
  return (
    <Board label="ipal-gis/map-legend">
      <div className="grid gap-5 md:grid-cols-[1fr_14rem]">
        <div className="relative overflow-hidden rounded-[6px] ring-1 ring-inset ring-line" style={{ background: mode === "detail" ? "#cfd8c4" : "#f6f5f1" }}>
          <svg viewBox="0 0 440 250" className="block w-full" role="img" aria-label="Sketch of the network map: pipes coloured by condition, manholes as blue dots">
            {mode === "detail" ? (
              <g opacity="0.55">
                {Array.from({ length: 18 }, (_, i) => (
                  <rect key={i} x={(i * 53) % 420} y={(i * 37) % 230} width={30 + ((i * 17) % 40)} height={20 + ((i * 11) % 30)} fill={["#a9b79a", "#b9c2ab", "#9fae8f", "#c3c9b5"][i % 4]} rx="2" />
                ))}
              </g>
            ) : (
              <g stroke="#e3e1da" strokeWidth="6" fill="none">
                <path d="M0 95 H440 M0 175 H440 M120 0 V250 M290 0 V250" />
              </g>
            )}
            {PIPES.map((p) => (
              <path key={p.d} d={p.d} stroke={p.c} strokeWidth="4" fill="none" strokeLinecap="round" />
            ))}
            {HOLES.map(([x, y]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="4.2" fill="#2f7de1" stroke="#fff" strokeWidth="1.5" />
            ))}
          </svg>
          <div className="absolute right-2 top-2 flex rounded-[6px] bg-paper p-0.5 text-[11px] ring-1 ring-inset ring-line" role="radiogroup" aria-label="Map type">
            {(["simpel", "detail"] as const).map((m) => (
              <button
                key={m}
                role="radio"
                aria-checked={mode === m}
                onClick={() => setMode(m)}
                className={`rounded-[4px] px-2 py-1 transition-colors ${mode === m ? "bg-[#e8f1fe] font-semibold text-[#1d5fbf]" : "text-ink-2"}`}
              >
                Peta {m === "simpel" ? "Simpel" : "Detail"}
              </button>
            ))}
          </div>
        </div>
        <ul className="space-y-2.5 self-center text-[14px]">
          {[
            ["#22a35a", "line", "Baik", "working normally"],
            ["#e0a106", "line", "Perbaikan", "being repaired"],
            ["#d63b3b", "line", "Rusak", "broken, needs action"],
            ["#2f7de1", "dot", "Manhole", "5,136 of them"],
          ].map(([c, t, l, n]) => (
            <li key={l} className="flex items-center gap-3">
              {t === "line" ? <span className="h-1 w-6 rounded-full" style={{ background: c }} /> : <span className="mx-1.5 h-3 w-3 rounded-full ring-2 ring-paper" style={{ background: c }} />}
              <span className="font-semibold text-ink">{l}</span>
              <span className="text-ink-3">{n}</span>
            </li>
          ))}
          <li className="pt-2 text-[12.5px] leading-snug text-ink-3">Try the toggle: the same network over a plain basemap or a detailed one.</li>
        </ul>
      </div>
    </Board>
  );
}

function IpalTickets() {
  const Ticket = ({ id, asset, st }: { id: string; asset: string; st: string }) => (
    <div className="flex items-center justify-between gap-2 rounded-[4px] bg-paper px-2.5 py-2 text-[12.5px] ring-1 ring-inset ring-line">
      <span className="font-mono text-[11px] text-ink-2">{id}</span>
      <span className="font-semibold text-ink">{asset}</span>
      <span className="rounded-full bg-[#fbf1dc] px-2 py-0.5 font-mono text-[10px] text-[#8a5a00]">{st}</span>
    </div>
  );
  return (
    <Board label="ipal-gis/complaint-model">
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <p className="mb-1 text-[13px] font-semibold text-ink-3 line-through decoration-ink/30">First model</p>
          <p className="mb-3 text-[15px] font-semibold text-ink">One complaint, one ticket</p>
          <div className="space-y-1.5">
            <Ticket id="ADU-0412" asset="MH-001" st="menunggu" />
            <Ticket id="ADU-0413" asset="MH-001" st="menunggu" />
            <Ticket id="ADU-0415" asset="P-220" st="menunggu" />
            <Ticket id="ADU-0416" asset="MH-001" st="menunggu" />
          </div>
          <p className="mt-3 text-[12.5px] leading-snug text-ink-3">Three people report the same blocked manhole: three tickets, three separate reviews, no shared history.</p>
        </div>
        <div>
          <p className="mb-1 text-[13px] font-semibold text-stem">Revised model</p>
          <p className="mb-3 text-[15px] font-semibold text-ink">Complaints gather on the asset</p>
          {[
            { a: "MH-001", t: "Manhole · Gondokusuman", n: ["ADU-0412", "ADU-0413", "ADU-0416"] },
            { a: "P-220", t: "Pipa induk · Jetis", n: ["ADU-0415"] },
          ].map((g) => (
            <div key={g.a} className="mb-2 rounded-[6px] bg-paper p-3 ring-1 ring-inset ring-line">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-ink">{g.a}</span>
                <span className="font-mono text-[10px] text-ink-3">{g.n.length} aduan terkait</span>
              </div>
              <p className="text-[12px] text-ink-3">{g.t}</p>
              <ul className="mt-2 space-y-1 border-l border-ink/20 pl-3">
                {g.n.map((id, i) => (
                  <li key={id} className="flex items-center justify-between text-[12px]">
                    <span className="font-mono text-[11px] text-ink-2">{id}</span>
                    {i === 0 ? (
                      <span className="flex gap-1 text-[10.5px] font-medium">
                        <span className="rounded-[3px] bg-[#2f7de1] px-1.5 py-0.5 text-paper">Terima</span>
                        <span className="rounded-[3px] bg-[#d63b3b] px-1.5 py-0.5 text-paper">Tolak</span>
                      </span>
                    ) : (
                      <span className="text-ink-3">same issue</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <p className="mt-1 text-[12.5px] leading-snug text-ink-3">The reviewer opens one asset, reads every report about it, then accepts or rejects ticket by ticket.</p>
        </div>
      </div>
    </Board>
  );
}

/* ───────── VerifAsli ───────── */

function QR({ seed }: { seed: number }) {
  const n = 13;
  const cells = Array.from({ length: n * n }, (_, i) => {
    const x = i % n;
    const y = Math.floor(i / n);
    const finder = (fx: number, fy: number) => x >= fx && x < fx + 4 && y >= fy && y < fy + 4;
    if (finder(0, 0) || finder(n - 4, 0) || finder(0, n - 4)) {
      const lx = x < 4 ? x : x - (n - 4);
      const ly = y < 4 ? y : y - (n - 4);
      return lx === 0 || ly === 0 || lx === 3 || ly === 3 || (lx > 0 && lx < 3 && ly > 0 && ly < 3);
    }
    return ((x * 7 + y * 13 + seed * 5 + x * y) % 5) < 2;
  });
  return (
    <div aria-hidden className="grid aspect-square w-[5.5rem] shrink-0 gap-0 bg-white p-1.5" style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }}>
      {cells.map((on, i) => (
        <span key={i} className={on ? "bg-[#111]" : ""} />
      ))}
    </div>
  );
}

function VerifTag() {
  const tags = [
    { id: "0042", item: "iPhone 13, blue case", ok: true, line: "Clean", sub: "registered 12 Mar 2026 · 1 owner" },
    { id: "0057", item: "Polygon Xtrada 5 bike", ok: false, line: "Reported stolen", sub: "since 2 Apr 2026 · do not buy" },
  ];
  return (
    <Board label="verifasli/qr-tags" dark className="bg-[#111312]">
      <div className="grid gap-5 sm:grid-cols-2">
        {tags.map((t) => (
          <div key={t.id} className="rounded-[6px] border border-dashed border-white/25 p-2.5">
            <div className="flex gap-3 rounded-[4px] bg-[#f3efe6] p-3 text-[#16130e]">
              <QR seed={Number(t.id)} />
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#6b6455]">VerifAsli · item #{t.id}</p>
                <p className="mt-1 text-[14px] font-semibold leading-tight">{t.item}</p>
                <p className={`mt-2 inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[12px] font-semibold ${t.ok ? "bg-[#dff1e3] text-[#1f6b3e]" : "bg-[#fde3e1] text-[#b42318]"}`}>
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  {t.line}
                </p>
                <p className="mt-1 text-[11.5px] text-[#6b6455]">{t.sub}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-[12.5px] text-white/60">Example tags. Scanning one opens the item page, read straight from the chain: no wallet, no account.</p>
    </Board>
  );
}

function VerifHash() {
  return (
    <Board label="verifasli/serial-privacy">
      <div className="flex flex-col items-stretch gap-2 md:flex-row md:items-center">
        <div className="rounded-[6px] bg-paper px-3.5 py-2.5 ring-1 ring-inset ring-line">
          <Mono className="text-ink-3">typed in the browser</Mono>
          <p className="mt-1 font-mono text-[13px] text-ink">IMEI 359012345678901</p>
        </div>
        <span className="flex items-center justify-center gap-2 px-1 text-ink-3">
          <span className="font-mono text-[11px]">keccak256</span>
          <span className="hidden md:block"><Arrow dir="right" /></span>
          <span className="md:hidden"><Arrow dir="down" /></span>
        </span>
        <div className="rounded-[6px] bg-paper px-3.5 py-2.5 ring-1 ring-inset ring-line">
          <Mono className="text-ink-3">sent to the contract</Mono>
          <p className="mt-1 font-mono text-[13px] text-ink">0x5c1e…e07b</p>
        </div>
        <span className="flex items-center justify-center px-1 text-ink-3">
          <span className="hidden md:block"><Arrow dir="right" /></span>
          <span className="md:hidden"><Arrow dir="down" /></span>
        </span>
        <div className="rounded-[6px] bg-ink px-3.5 py-2.5 text-paper">
          <Mono className="text-paper/60">stored on-chain</Mono>
          <p className="mt-1 font-mono text-[13px]">serialUsed[0x5c1e…] = true</p>
        </div>
      </div>
      <p className="mt-4 text-[13px] text-ink-3">Enough to stop the same phone being registered twice, without publishing anyone&apos;s IMEI. (Hash shortened for the example.)</p>
    </Board>
  );
}

/* ───────── Depths ───────── */

const PX = { bg: "#14111b", panel: "#1e1a28", line: "#3a3350", gold: "#f5b342", red: "#d8483b", teal: "#35d0b4", ink: "#e9e4f2", dim: "#9a92ad" };

function PixelBox({ children, color, className }: { children: ReactNode; color?: string; className?: string }) {
  return (
    <div className={`border-2 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.08em] ${className ?? ""}`} style={{ borderColor: color ?? PX.line, background: PX.panel, color: color ?? PX.ink, boxShadow: `3px 3px 0 ${PX.bg}` }}>
      {children}
    </div>
  );
}

function DepthsLoop() {
  const Down = () => (
    <span className="flex justify-center py-1.5" style={{ color: PX.dim }}>
      <Arrow dir="down" />
    </span>
  );
  return (
    <Board label="depths/core-loop" dark className="bg-[#14111b]">
      <div className="mx-auto max-w-xl">
        <PixelBox color={PX.gold} className="mx-auto w-fit">pay 1 MON · 95% to the pool</PixelBox>
        <Down />
        <PixelBox className="mx-auto w-fit text-center">
          floor n · monster / treasure / trap / merchant
          <span className="mt-1 block normal-case tracking-normal" style={{ color: PX.dim }}>
            rolled from a future block hash
          </span>
        </PixelBox>
        <Down />
        <div className="grid grid-cols-3 gap-2 text-center">
          <div>
            <PixelBox color={PX.teal}>cash out</PixelBox>
            <p className="mt-2 text-[12px] leading-snug" style={{ color: PX.dim }}>
              the bag goes to your wallet
            </p>
          </div>
          <div>
            <PixelBox color={PX.gold}>go deeper</PixelBox>
            <p className="mt-2 text-[12px] leading-snug" style={{ color: PX.dim }}>
              floor n+1: tougher monsters, bigger loot
            </p>
          </div>
          <div>
            <PixelBox color={PX.red}>you die</PixelBox>
            <p className="mt-2 text-[12px] leading-snug" style={{ color: PX.dim }}>
              the bag falls back into the prize pool
            </p>
          </div>
        </div>
        <p className="mt-5 border-t pt-4 text-center text-[12.5px]" style={{ borderColor: PX.line, color: PX.ink }}>
          Every death refills the pool that pays the next player&apos;s loot. Floor 20 cashes out automatically.
        </p>
      </div>
    </Board>
  );
}

function DepthsOdds() {
  const rows = [
    { l: "Monster", p: 40, c: PX.red, n: "fight, flee or drink a potion" },
    { l: "Treasure", p: 25, c: PX.gold, n: "5% of chests are mimics" },
    { l: "Trap", p: 15, c: "#8e7cc3", n: "lose HP, or 20% of the bag" },
    { l: "Merchant", p: 20, c: PX.teal, n: "only if you can afford something" },
  ];
  return (
    <Board label="depths/encounter-table" dark className="bg-[#14111b]">
      <div className="flex h-9 overflow-hidden border-2" style={{ borderColor: PX.line }}>
        {rows.map((r) => (
          <div key={r.l} className="grid place-items-center font-mono text-[11px] font-semibold text-[#14111b]" style={{ width: `${r.p}%`, background: r.c }}>
            {r.p}%
          </div>
        ))}
      </div>
      <ul className="mt-4 grid gap-3 sm:grid-cols-4">
        {rows.map((r) => (
          <li key={r.l}>
            <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em]" style={{ color: PX.ink }}>
              <span className="h-2.5 w-2.5" style={{ background: r.c }} />
              {r.l}
            </p>
            <p className="mt-1 text-[12.5px] leading-snug" style={{ color: PX.dim }}>
              {r.n}
            </p>
          </li>
        ))}
      </ul>
    </Board>
  );
}

function DepthsPopups() {
  const tx = 22;
  const Row = ({ label, sub, popups }: { label: string; sub: string; popups: number[] }) => (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <p className="font-mono text-[11px] uppercase tracking-[0.08em]" style={{ color: PX.ink }}>
          {label}
        </p>
        <p className="text-[12px]" style={{ color: PX.dim }}>
          {sub}
        </p>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {Array.from({ length: tx }, (_, i) =>
          popups.includes(i) ? (
            <span key={i} title="wallet popup" className="grid h-6 w-6 place-items-center border-2 font-mono text-[11px] font-bold" style={{ borderColor: PX.red, color: PX.red }}>
              !
            </span>
          ) : (
            <span key={i} title="signed silently by the session key" className="grid h-6 w-6 place-items-center">
              <span className="h-2 w-2" style={{ background: PX.teal }} />
            </span>
          ),
        )}
      </div>
    </div>
  );
  return (
    <Board label="depths/wallet-popups-per-run" dark className="bg-[#14111b]">
      <div className="space-y-6">
        <Row label="one popup per action" sub="22 approvals for a 10-floor run" popups={Array.from({ length: tx }, (_, i) => i)} />
        <Row label="depths" sub="1 approval, then a session key signs the rest" popups={[0]} />
      </div>
    </Board>
  );
}

/* ───────── Apotrack ───────── */

const APO = { g9: "#0f4224", g8: "#14532d", g1: "#e3f0e6", ground: "#f4f7f2", line: "#c9d6cc", warn: "#b23c0a", warnBg: "#fff1e8", danger: "#b42318", dangerBg: "#fdecea" };

function ApoCard({ title, count, unit, tone, rows }: { title: string; count: number; unit: string; tone?: "warn" | "danger"; rows: string[][] }) {
  const head = tone === "warn" ? { background: APO.warnBg, color: APO.warn } : tone === "danger" ? { background: APO.dangerBg, color: APO.danger } : { background: APO.g1, color: APO.g8 };
  return (
    <div className="overflow-hidden rounded-[4px] bg-white ring-1 ring-inset" style={{ ["--tw-ring-color" as string]: APO.line }}>
      <div className="flex items-center justify-between px-3 py-2 text-[13px] font-semibold" style={head}>
        <span>{title}</span>
        <span className="font-mono text-[11px]">
          {count} {unit}
        </span>
      </div>
      <table className="w-full text-left text-[12px]">
        <tbody>
          {rows.map((r) => (
            <tr key={r.join()} className="border-t" style={{ borderColor: "#e1e9e3" }}>
              {r.map((c, i) => (
                <td key={i} className={`px-3 py-1.5 ${i === 0 ? "font-semibold text-[#1c2420]" : i === r.length - 1 ? "text-right font-mono" : "text-[#4d5b53]"}`}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ApoDashboard() {
  return (
    <Board label="apotrack/dashboard" className="!p-0">
      <div style={{ background: APO.ground }}>
        <div className="flex items-center gap-2.5 px-4 py-2.5 text-white" style={{ background: APO.g8 }}>
          <span className="grid h-6 w-6 place-items-center rounded-[5px] bg-white">
            <span className="h-3.5 w-2.5 rounded-[1px]" style={{ background: "#8fd3a8" }} />
          </span>
          <span className="text-[13px] font-semibold">Inventaris Klinik</span>
          <span className="ml-auto hidden gap-4 text-[12px] text-[#c9e3d2] sm:flex">
            <span className="text-white">Dashboard</span>
            <span>Obat</span>
            <span>Masuk</span>
            <span>Keluar</span>
            <span>Riwayat</span>
          </span>
        </div>
        <div className="space-y-3 p-4">
          <div>
            <p className="text-[17px] font-bold text-[#1c2420]">Dashboard</p>
            <p className="text-[12px] text-[#4d5b53]">Batch dan obat yang perlu ditindaklanjuti hari ini.</p>
          </div>
          <ApoCard
            title="Batch hampir kedaluwarsa"
            count={2}
            unit="batch"
            tone="warn"
            rows={[
              ["Amoxicillin 500 mg", "AMX-2407", "41 hari lagi", "120 tab"],
              ["Salbutamol sirup", "SLB-2405", "77 hari lagi", "8 btl"],
            ]}
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <ApoCard title="Batch kedaluwarsa" count={1} unit="batch" tone="danger" rows={[["Ibuprofen 400 mg", "IBU-2311", "30 tab"]]} />
            <ApoCard
              title="Obat stok menipis"
              count={2}
              unit="obat"
              rows={[
                ["Oralit", "min 50", "18 sch"],
                ["Cetirizine 10 mg", "min 40", "35 tab"],
              ]}
            />
          </div>
        </div>
      </div>
    </Board>
  );
}

function ApoStockOut() {
  const batches = [
    { id: "PCT-2311", exp: "03 Nov 2026", left: 40, expired: true },
    { id: "PCT-2402", exp: "14 Jan 2027", left: 60, expired: false },
    { id: "PCT-2409", exp: "30 Sep 2027", left: 200, expired: false },
  ];
  const [pick, setPick] = useState(1);
  const [qty, setQty] = useState(80);
  const b = batches[pick];
  const error = b.expired ? "Batch sudah kedaluwarsa dan tidak bisa dikeluarkan." : qty > b.left ? `Jumlah melebihi sisa stok batch (${b.left}).` : qty < 1 ? "Jumlah minimal 1." : null;
  return (
    <Board label="apotrack/stock-out-rules">
      <div className="grid gap-5 md:grid-cols-[1fr_15rem]">
        <div className="rounded-[4px] bg-white p-4 ring-1 ring-inset ring-line">
          <p className="text-[15px] font-bold text-[#1c2420]">Obat keluar · Paracetamol 500 mg</p>
          <p className="mb-3 text-[12px] text-[#4d5b53]">Pilih batch. Yang paling dekat kedaluwarsa sebaiknya keluar lebih dulu.</p>
          <div role="radiogroup" aria-label="Batch" className="space-y-1.5">
            {batches.map((x, i) => (
              <button
                key={x.id}
                role="radio"
                aria-checked={pick === i}
                onClick={() => setPick(i)}
                className={`flex w-full items-center justify-between rounded-[4px] px-3 py-2 text-left text-[13px] ring-1 ring-inset transition-colors ${
                  pick === i ? "ring-2" : ""
                }`}
                style={{
                  ["--tw-ring-color" as string]: pick === i ? APO.g8 : APO.line,
                  background: x.expired ? APO.dangerBg : pick === i ? APO.g1 : "white",
                }}
              >
                <span className="font-mono text-[12px]">{x.id}</span>
                <span className={x.expired ? "font-semibold" : "text-[#4d5b53]"} style={x.expired ? { color: APO.danger } : undefined}>
                  {x.expired ? "kedaluwarsa" : `exp ${x.exp}`}
                </span>
                <span className="font-mono text-[12px]">sisa {x.left}</span>
              </button>
            ))}
          </div>
          <label className="mt-3 flex items-center gap-3 text-[13px] text-[#1c2420]">
            Jumlah
            <input
              type="number"
              value={qty}
              min={0}
              onChange={(e) => setQty(Number(e.target.value))}
              className="w-24 rounded-[4px] bg-white px-2 py-1.5 font-mono text-[13px] ring-1 ring-inset ring-line focus:outline-none focus:ring-2"
              style={{ ["--tw-ring-color" as string]: APO.line }}
            />
          </label>
        </div>
        <div className="self-center">
          <Mono className="text-ink-3">api response</Mono>
          {error ? (
            <div className="mt-2 rounded-[4px] p-3 text-[13px]" style={{ background: APO.dangerBg, color: APO.danger }}>
              <p className="font-mono text-[12px] font-semibold">422 Unprocessable</p>
              <p className="mt-1">{error}</p>
            </div>
          ) : (
            <div className="mt-2 rounded-[4px] p-3 text-[13px]" style={{ background: APO.g1, color: APO.g8 }}>
              <p className="font-mono text-[12px] font-semibold">201 Created</p>
              <p className="mt-1">
                {qty} keluar dari {b.id}. Sisa {b.left - qty}.
              </p>
            </div>
          )}
          <p className="mt-3 text-[12.5px] leading-snug text-ink-3">Try it: pick the expired batch, or ask for more than is left. The API refuses both.</p>
        </div>
      </div>
    </Board>
  );
}

const MAP: Record<VisualName, () => ReactNode> = {
  "kaha-sitemap": KahaSitemap,
  "kaha-moderation": KahaModeration,
  "ipal-legend": IpalLegend,
  "ipal-tickets": IpalTickets,
  "verif-tag": VerifTag,
  "verif-hash": VerifHash,
  "depths-loop": DepthsLoop,
  "depths-odds": DepthsOdds,
  "depths-popups": DepthsPopups,
  "apo-dashboard": ApoDashboard,
  "apo-stockout": ApoStockOut,
};

export default function Visual({ name }: { name: VisualName }) {
  const C = MAP[name];
  return <C />;
}
