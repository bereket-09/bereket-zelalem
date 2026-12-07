import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Expertise, Marquee } from "@/components/Expertise";
import { FeaturedWork } from "@/components/FeaturedWork";
import { ProductGrid } from "@/components/ProductGrid";
import { CaseStudy, Contact, Experience, Leadership } from "@/components/Sections";
import { MotionRoot } from "@/components/Reveal";

export default function Home() {
  return (
    <MotionRoot>
      <Nav />
      <main>
        <Hero />
        <div className="mt-24">
          <Marquee />
        </div>
        <Expertise />
        <FeaturedWork />
        <ProductGrid />
        <CaseStudy />
        <Leadership />
        <Experience />
        <Contact />
      </main>
    </MotionRoot>
  );
}
