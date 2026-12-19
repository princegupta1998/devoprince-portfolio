import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { simplePageSchema } from "@/lib/schema";
import { getWorkItems } from "@/lib/work";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import WorkGrid from "@/components/WorkGrid";
import Stats from "@/components/Stats";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = pageMeta({
  title: "Portfolio — Shopify, WordPress & Next.js Projects",
  description:
    "Case studies and client projects: custom websites, WordPress, WooCommerce and Shopify stores, SaaS products and dashboards by freelance developer Prince Gupta.",
  path: "/work",
});

export default function WorkPage() {
  const items = getWorkItems();
  return (
    <>
      <JsonLd data={simplePageSchema("CollectionPage", "Work", "/work")} />
      <PageHero
        h1="Web Development Portfolio — Websites, Stores & Web Apps"
        title="Work that"
        accent="speaks for itself"
        lead="Case studies from custom web apps and websites, plus client sites and stores built on WordPress, WooCommerce and Shopify. Filter by what you're looking for."
        crumbs={[{ name: "Home", href: "/" }, { name: "Work" }]}
      />
      <section aria-labelledby="projects-title" className="pb-24 md:pb-32">
        <div className="container-x">
          <h2 id="projects-title" className="sr-only">Projects — filter by category</h2>
          <WorkGrid items={items} />
        </div>
      </section>
      <section aria-label="Numbers" className="border-y border-line py-20 md:py-28">
        <div className="container-x"><Stats /></div>
      </section>
      <CtaBand title="Want your project to be the next one here?" />
    </>
  );
}
