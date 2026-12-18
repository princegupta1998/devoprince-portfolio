import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Work from "@/components/Work";
import Archive from "@/components/Archive";
import Services from "@/components/Services";
import Stack from "@/components/Stack";
import Experience from "@/components/Experience";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import { buildSchema } from "@/lib/schema";

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildSchema()) }} />
      <Nav />
      <main id="main">
        <Hero />
        <div className="border-y border-line py-6 text-5xl md:py-8 md:text-7xl">
          <Marquee items={["React", "Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Node.js", "Motion", "Vercel"]} />
        </div>
        <About />
        <Work />
        <Archive />
        <div className="border-y border-line py-6 text-4xl text-bone/90 md:py-8 md:text-6xl">
          <Marquee base={2} items={["Fast", "Accessible", "Responsive", "SEO-ready", "Pixel-perfect", "Animated"]} />
        </div>
        <Services />
        <Stack />
        <Experience />
        <Faq />
      </main>
      <Contact />
    </>
  );
}
