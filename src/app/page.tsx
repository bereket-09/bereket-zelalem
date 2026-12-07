import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About, Contact, Experience, Work } from "@/components/Sections";
import { MotionRoot } from "@/components/Reveal";

export default function Home() {
  return (
    <MotionRoot>
      <Nav />
      <main>
        <Hero />
        <Experience />
        <Work />
        <About />
        <Contact />
      </main>
    </MotionRoot>
  );
}
