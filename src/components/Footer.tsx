import AnalyticsConsent from "./AnalyticsConsent";
import { measurementId } from "@/lib/analytics";
import sitemap from "@/app/sitemap";
import Logo from "./Logo";
import { locations } from "@/lib/locations";
import Link from "next/link";
import BackToTop from "./BackToTop";
import { site, services, nav } from "@/lib/site";
import { waLink } from "@/lib/lead";
import { RevealText, FadeUp } from "./Reveal";
import Btn from "./Btn";
import Clock from "./Clock";
import { WhatsAppIcon } from "./Icon";

export default function Footer() {
  const id = measurementId(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID);
  return (
    <footer className="relative overflow-hidden rounded-t-[2rem] border-t border-line bg-ink-2 pt-24 md:rounded-t-[3rem] md:pt-32">
      <div aria-hidden className="pointer-events-none absolute -bottom-1/3 left-1/2 h-[80vmax] w-[80vmax] -translate-x-1/2 md:animate-blob rounded-full bg-[radial-gradient(circle,rgba(255,107,44,0.16),transparent_55%)]" />
      <div className="container-x relative">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 animate-pulse-dot rounded-full bg-[#3ddc97]" />
          <span className="eyebrow">{site.availability}</span>
        </div>
        <p className="t-footer mt-8 font-semibold leading-[0.88] tracking-[-0.06em]">
          <RevealText text="Have a project" className="block" />
          <span className="block">
            <RevealText text="in" delay={0.05} />{" "}
            <RevealText text="mind?" className="serif-i font-normal text-ember" delay={0.1} />
          </span>
        </p>

        <FadeUp className="mt-10 flex flex-col gap-8 md:mt-14 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-lg leading-relaxed text-bone/70">
            Tell me what you need: a new website, a store, faster pages or more traffic. {site.responseTime}.
          </p>
          <div className="flex flex-wrap gap-3">
            <Btn href="/contact" cursor="Let's go">Get a free quote <span className="transition-transform duration-500 group-hover:rotate-45">↗</span></Btn>
            <Btn href={waLink()} variant="whatsapp" cursor="Chat"><WhatsAppIcon className="h-4 w-4" /> Chat on WhatsApp</Btn>
          </div>
        </FadeUp>

        <div className="mt-20 grid gap-10 border-t border-line pt-10 sm:grid-cols-2 md:mt-28 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="eyebrow mb-4">Services</p>
            <ul className="grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {services.map((s) => (
                <li key={s.slug}><Link href={`/services/${s.slug}`} className="text-bone/75 transition-colors hover:text-ember">{s.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-4">Explore</p>
            <ul className="space-y-2">
              <li><Link href="/" className="text-bone/75 transition-colors hover:text-ember">Home</Link></li>
              {nav.map((n) => (
                <li key={n.href}><Link href={n.href} className="text-bone/75 transition-colors hover:text-ember">{n.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-4">Contact</p>
            <ul className="space-y-2 text-bone/75">
              <li><a href={`mailto:${site.email}`} className="transition-colors hover:text-ember">{site.email}</a></li>
              <li><a href={waLink()} target="_blank" rel="noopener" className="transition-colors hover:text-ember">WhatsApp</a></li>
              {site.socials.map((s) => (
                <li key={s.label}><a href={s.href} target="_blank" rel="me noopener" className="transition-colors hover:text-ember">{s.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-4">Based in</p>
            <address className="not-italic text-bone/75">
              {site.location.city}, {site.location.region}, {site.location.country}
              <br />Working with clients worldwide
            </address>
            <p className="mt-4 text-bone/75"><Clock /> IST</p>
            <p className="eyebrow mb-3 mt-8">Areas I serve</p>
            <ul className="space-y-1.5 text-[15px]">
              {locations.map((l) => (
                <li key={l.slug}><Link href={`/${l.slug}`} className="text-bone/75 transition-colors hover:text-ember">{l.h1.replace("Freelance ", "")}</Link></li>
              ))}
            </ul>
          </div>
        </div>

        <div data-reveal="up" className="mt-16 select-none text-bone/[0.07]"><Logo className="h-auto w-full" animate={false} /></div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-line py-6 font-mono text-[11px] uppercase tracking-wider text-mute sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name} · Freelance Web Developer</p>
          <p>Built with Next.js. And it&apos;s fast.</p>
          {id && <AnalyticsConsent id={id} paths={sitemap().map(({ url }) => new URL(url).pathname).join(" ")} />}
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
