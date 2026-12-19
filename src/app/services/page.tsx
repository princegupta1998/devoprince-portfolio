import type { Metadata } from "next";
import { services, homeFaqs } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import { breadcrumbNode, businessNode, faqNode } from "@/lib/schema";
import { site } from "@/lib/site";
import { waLink } from "@/lib/lead";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import ServiceGrid from "@/components/ServiceGrid";
import Engagement from "@/components/Engagement";
import Process from "@/components/Process";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";
import Btn from "@/components/Btn";
import { WhatsAppIcon } from "@/components/Icon";
import { SectionLabel, RevealText } from "@/components/Reveal";

export const metadata: Metadata = pageMeta({
  title: "Web Development Services — Websites, Shopify, WooCommerce, SEO & More",
  description:
    "Freelance web development services: websites, e-commerce, Shopify stores, web apps, speed optimisation, SEO, maintenance, store management and AI automation. Get a free quote.",
  path: "/services",
});

export default function ServicesPage() {
  const faqs = homeFaqs.slice(0, 4);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            businessNode(),
            breadcrumbNode([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }]),
            {
              "@type": "ItemList",
              name: "Services",
              itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.title, url: `${site.url}/services/${s.slug}` })),
            },
            faqNode(faqs, "/services"),
          ],
        }}
      />
      <PageHero
        eyebrow={`${services.length} services · one developer`}
        title="Services that grow"
        accent="your business online"
        lead="Whether you need a new website, an online store, faster pages, more Google traffic or a developer on call every month — here's everything I can do for you."
        crumbs={[{ name: "Home", href: "/" }, { name: "Services" }]}
      >
        <Btn href="/contact" cursor="Quote">Get a free quote <span className="transition-transform duration-500 group-hover:rotate-45">↗</span></Btn>
        <Btn href={waLink()} variant="whatsapp"><WhatsAppIcon className="h-4 w-4" /> WhatsApp me</Btn>
      </PageHero>

      <section aria-label="All services" className="pb-20 md:pb-28">
        <div className="container-x"><ServiceGrid /></div>
      </section>

      <CtaBand title="Not sure which service you need? Let's figure it out together." sub="Free 20-minute discovery call" />

      <section aria-labelledby="eng-title" className="py-20 md:py-28">
        <div className="container-x">
          <SectionLabel index="01" label="Engagement" />
          <h2 id="eng-title" className="mb-14 text-5xl font-semibold leading-[0.95] tracking-[-0.05em] md:text-7xl">
            <RevealText text="Ways to" />{" "}
            <RevealText text="work together" className="serif-i font-normal text-ember" delay={0.08} />
          </h2>
          <Engagement />
        </div>
      </section>

      <section aria-labelledby="proc-title" className="py-20 md:py-28">
        <div className="container-x">
          <SectionLabel index="02" label="Process" />
          <h2 id="proc-title" className="mb-16 text-5xl font-semibold leading-[0.95] tracking-[-0.05em] md:text-7xl">
            <RevealText text="From idea" />{" "}
            <RevealText text="to launch" className="serif-i font-normal text-ember" delay={0.08} />
          </h2>
          <Process />
        </div>
      </section>

      <section aria-labelledby="faq-title" className="py-20 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <SectionLabel index="03" label="FAQ" />
            <h2 id="faq-title" className="text-5xl font-semibold leading-[0.95] tracking-[-0.05em] md:text-7xl">Good <span className="serif-i font-normal text-ember">questions</span></h2>
          </div>
          <Faq items={faqs} />
        </div>
      </section>
    </>
  );
}
