import type { Metadata } from "next";
import { Bricolage_Grotesque, Martian_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import { GistProvider, gistBootScript } from "@/components/GistMode";
import ResumeModal from "@/components/Resume";
import Cursor from "@/components/Cursor";
import { profile } from "@/data/profile";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  display: "swap",
});
const martian = Martian_Mono({ variable: "--font-martian", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: `${profile.fullName} — UI/UX designer & front-end developer`,
  description: profile.tagline,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: gistBootScript }} />
      </head>
      <body className={`${bricolage.variable} ${martian.variable} antialiased`}>
        <GistProvider>
          <SmoothScroll>{children}</SmoothScroll>
          <ResumeModal />
          <Cursor />
          <div aria-hidden className="paper-grain" />
        </GistProvider>
      </body>
    </html>
  );
}
