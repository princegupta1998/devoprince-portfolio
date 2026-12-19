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
  title: "Portfolio — Websites, Shopify & WooCommerce Stores, SaaS & Web Apps",
  description:
    "Portfolio of Prince Gupta: case studies and 100+ projects across custom websites, WordPress, WooCommerce, Shopify stores, SaaS products and dashboards.",
  path: "/work",
});

export default function WorkPage() {
  const items = getWorkItems();
  return (
    <>
      <JsonLd data={simplePageSchema("CollectionPage", "Work", "/work")} />
      <PageHero
        eyebrow={`${items.length} featured projects · 100+ shipped`}
        title="Work that"
        accent="speaks for itself"
        lead="Case studies from custom web apps and websites, plus client sites and stores built on WordPress, WooCommerce and Shopify. Filter by what you're looking for."
        crumbs={[{ name: "Home", href: "/" }, { name: "Work" }]}
      />
      <section aria-label="Portfolio" className="pb-24 md:pb-32">
        <div className="container-x"><WorkGrid items={items} /></div>
      </section>
      <section aria-label="Numbers" className="border-y border-line py-20 md:py-28">
        <div className="container-x"><Stats /></div>
      </section>
      <CtaBand title="Want your project to be the next one here?" />
    </>
  );
}
