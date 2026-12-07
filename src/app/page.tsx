import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Contact, Experience, WhatIDo, Work } from "@/components/Sections";
import { MotionRoot } from "@/components/Reveal";

export default function Home() {
  return (
    <MotionRoot>
      <Nav />
      <main>
        <Hero />
        <WhatIDo />
        <Work />
        <Experience />
        <Contact />
      </main>
    </MotionRoot>
  );
}
