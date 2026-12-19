"use client";

import Link from "next/link";
import Image from "next/image";
import { categoryColor, type WorkCategory } from "@/lib/site";

export type WorkItem = {
  key: string;
  title: string;
  category: WorkCategory;
  meta: string;
  href: string;
  external: boolean;
  image?: string;
  accent?: string;
  domain?: string;
  caseStudy?: boolean;
};

function GeneratedArt({ item }: { item: WorkItem }) {
  const c = item.accent || categoryColor[item.category];
  return (
    <div className="absolute inset-0" style={{ background: `radial-gradient(120% 100% at 100% 0%, ${c}45, #141311 62%)` }}>
      <div className="grid-bg absolute inset-0 opacity-50" />
      <div className="absolute inset-x-5 top-5 bottom-0 overflow-hidden rounded-t-xl border border-b-0 border-white/10 bg-[#141311]/90 shadow-2xl transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-2">
        <div className="flex items-center gap-1.5 border-b border-white/5 px-3 py-2">
          <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
          <span className="ml-2 truncate font-mono text-[9px] text-bone/40">{item.domain}</span>
        </div>
        <div className="p-5">
          <div className="flex items-center justify-between">
            <span className="h-2 w-10 rounded-full" style={{ background: c }} />
            <span className="flex gap-1.5"><span className="h-1.5 w-5 rounded-full bg-white/10" /><span className="h-1.5 w-5 rounded-full bg-white/10" /><span className="h-1.5 w-5 rounded-full bg-white/10" /></span>
          </div>
          <div className="mt-6 serif-i text-5xl leading-none text-bone/90 md:text-6xl">{item.title.split(" ")[0]}</div>
          <div className="mt-3 h-1.5 w-2/3 rounded-full bg-white/10" />
          <div className="mt-2 h-1.5 w-1/2 rounded-full bg-white/[0.07]" />
          <div className="mt-5 grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => <div key={i} className="h-12 rounded-md" style={{ background: i === 0 ? `${c}40` : "rgba(255,255,255,.05)" }} />)}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function WorkCard({ item, large = false }: { item: WorkItem; large?: boolean }) {
  const c = item.accent || categoryColor[item.category];
  const body = (
    <>
      <div className={`relative overflow-hidden rounded-2xl border border-line bg-ink-2 ${large ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
        {item.image ? (
          <Image src={item.image} alt={`${item.title} website screenshot`} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105" />
        ) : (
          <GeneratedArt item={item} />
        )}
        <span className="absolute left-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full bg-ink/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-bone/80 backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: c }} /> {item.category}
        </span>
        {item.caseStudy && (
          <span className="absolute right-4 top-4 z-10 rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-ink" style={{ background: c }}>Case study</span>
        )}
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-medium tracking-tight md:text-2xl">{item.title}</h3>
          <p className="mt-1 text-sm text-mute">{item.meta}</p>
        </div>
        <span className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line transition-all duration-500 group-hover:rotate-45 group-hover:border-ember group-hover:bg-ember group-hover:text-ink">↗</span>
      </div>
    </>
  );
  return item.external ? (
    <a href={item.href} target="_blank" rel="noopener" className="group block" data-cursor="Visit">{body}</a>
  ) : (
    <Link href={item.href} className="group block" data-cursor="Read">{body}</Link>
  );
}
