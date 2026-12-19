import type { Metadata } from "next";
import { Suspense } from "react";
import { site, homeFaqs, serviceLinks } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import { simplePageSchema } from "@/lib/schema";
import { waLink } from "@/lib/lead";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import LeadForm from "@/components/LeadForm";
import Faq from "@/components/Faq";
import { WhatsAppIcon } from "@/components/Icon";
import { FadeUp, SectionLabel } from "@/components/Reveal";
import Clock from "@/components/Clock";

export const metadata: Metadata = pageMeta({
  title: "Hire a Freelance Web Developer | Free Quote",
  description:
    "Get a free quote for your website, Shopify or WooCommerce store, web app, speed optimization or SEO project. Replies within 24 hours, or chat on WhatsApp.",
  path: "/contact",
});

const next = [
  { t: "I review your request", b: "Within 24 hours you'll get a reply with any quick questions." },
  { t: "Free discovery call", b: "A short call to understand your goals, audience and budget." },
  { t: "Clear proposal", b: "Fixed scope, timeline and price, with no hidden costs." },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={simplePageSchema("ContactPage", "Contact", "/contact")} />
      <PageHero
        h1="Contact Prince Gupta: Hire a Freelance Web Developer"
        title="Let's talk about"
        accent="your project"
        lead="Tell me a little about what you need and I'll get back to you with ideas, a timeline and a clear quote. Prefer chatting? WhatsApp is the fastest way to reach me."
        crumbs={[{ name: "Home", href: "/" }, { name: "Contact" }]}
      />

      <section aria-label="Enquiry form" className="pb-24 md:pb-32">
        <div className="container-x grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
          <FadeUp>
            <Suspense fallback={<div className="h-[720px] rounded-[1.75rem] border border-line bg-ink-2" />}>
              <LeadForm services={serviceLinks.map(({ slug, title }) => ({ slug, title }))} />
            </Suspense>
          </FadeUp>

          <aside className="space-y-4">
            <FadeUp>
              <a href={waLink()} target="_blank" rel="noopener" data-cursor="Chat" className="group relative block overflow-hidden rounded-[1.75rem] bg-[#25D366] p-8 text-[#062b14]">
                <span aria-hidden className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/30 blur-2xl transition-transform duration-700 group-hover:scale-150" />
                <WhatsAppIcon className="relative h-10 w-10" />
                <p className="relative mt-8 text-3xl font-semibold tracking-tight">Chat on WhatsApp</p>
                <p className="relative mt-1 text-[#062b14]/75">Fastest reply, usually within hours.</p>
                <span className="relative mt-6 inline-flex items-center gap-2 font-medium">Start chat <span className="transition-transform duration-500 group-hover:translate-x-1">→</span></span>
              </a>
            </FadeUp>
            <FadeUp delay={0.05}>
              <a href={`mailto:${site.email}`} className="group block rounded-[1.75rem] border border-line bg-ink-2 p-8 transition-colors hover:border-bone/30">
                <p className="eyebrow">Email</p>
                <p className="mt-3 text-xl font-medium tracking-tight md:text-2xl">{site.email}</p>
                <p className="mt-6 flex items-center justify-between text-sm text-mute">
                  <span>Local time: <Clock /> IST</span>
                  <span className="transition-transform duration-500 group-hover:rotate-45">↗</span>
                </p>
              </a>
            </FadeUp>
            <FadeUp delay={0.1}>
              <div className="rounded-[1.75rem] border border-line p-8">
                <p className="eyebrow mb-6">What happens next</p>
                <ol className="space-y-5">
                  {next.map((n, i) => (
                    <li key={n.t} className="flex gap-4">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ember font-mono text-xs text-ink">{i + 1}</span>
                      <div><p className="font-medium">{n.t}</p><p className="text-sm text-mute">{n.b}</p></div>
                    </li>
                  ))}
                </ol>
              </div>
            </FadeUp>
          </aside>
        </div>
      </section>

      <section aria-labelledby="faq-title" className="pb-28 md:pb-36">
        <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <SectionLabel index="?" label="Before you ask" />
            <h2 id="faq-title" className="text-4xl font-semibold leading-[0.98] tracking-[-0.045em] md:text-6xl">Common <span className="serif-i font-normal text-ember">questions</span></h2>
          </div>
          <Faq items={homeFaqs} />
        </div>
      </section>
    </>
  );
}
