import Intro from "@/components/intro/Intro";
import Nav from "@/components/Nav";
import About from "@/components/sections/About";
import Works from "@/components/sections/Works";
import Experience from "@/components/sections/Experience";
import Toolkit from "@/components/sections/Toolkit";
import Contact from "@/components/sections/Contact";
import Inspector from "@/components/Inspector";

export default function Home() {
  return (
    <>
      <Nav />
      <Inspector />
      <main>
        <Intro />
        <About />
        <Works />
        <Experience />
        {/* Graphic design gallery: hidden until its content is ready (2026-11-28) */}
        <Toolkit />
        <Contact />
      </main>
    </>
  );
}
