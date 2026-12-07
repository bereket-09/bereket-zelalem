import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About, Contact, Experience, Work } from "@/components/Sections";
import { MotionRoot } from "@/components/Reveal";
import { education, person } from "@/content/profile";

const site = "https://portfolio.bz-solutions.com";

/** Structured data so search engines know this page is about a person. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: site,
  mainEntity: {
    "@type": "Person",
    name: person.name,
    url: site,
    image: `${site}/avatar.png`,
    jobTitle: "Senior Full-Stack Developer, Team Lead & AI Developer",
    description:
      "Senior full-stack developer, AI developer and international 24/7 team lead building telecom & VAS platforms, web and mobile apps and AI products.",
    address: { "@type": "PostalAddress", addressLocality: "Addis Ababa", addressCountry: "ET" },
    alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
    worksFor: [
      { "@type": "Organization", name: "PAiCore Technology" },
      { "@type": "Organization", name: "Roha Labs", url: person.links.roha },
    ],
    knowsAbout: [
      "Full-stack development", "Backend engineering", "AI development", "Telecom", "Value-added services",
      "USSD", "SMPP", "Mobile apps", "DevOps", "Team leadership",
    ],
    sameAs: [person.links.linkedin, person.links.github, person.links.roha],
  },
};

export default function Home() {
  return (
    <MotionRoot>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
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
