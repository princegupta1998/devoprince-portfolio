import { whyMe, comparison } from "@/lib/site";
import { FadeUp } from "./Reveal";

export default function WhyMe() {
  return (
    <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
      <ul className="grid gap-px overflow-hidden rounded-[1.75rem] border border-line bg-line sm:grid-cols-2">
        {whyMe.map((w, i) => (
          <FadeUp as="li" key={w.title} delay={(i % 2) * 0.06} className="group relative bg-ink p-7 transition-colors duration-500 hover:bg-ink-2 md:p-8">
            <span className="font-mono text-xs text-ember">0{i + 1}</span>
            <h3 className="mt-8 text-xl font-medium tracking-tight">{w.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-mute">{w.body}</p>
            <span className="absolute bottom-0 left-0 h-px w-0 bg-ember transition-all duration-700 group-hover:w-full" />
          </FadeUp>
        ))}
      </ul>
      <FadeUp>
        <div className="overflow-hidden rounded-[1.75rem] border border-line">
          <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_minmax(0,1fr)] border-b border-line bg-ink-2 font-mono text-[10px] uppercase tracking-wider">
            <span className="p-3 text-mute sm:p-4" />
            <span className="bg-ember p-3 text-ink sm:p-4">Working with me</span>
            <span className="p-3 text-mute sm:p-4">Typical agency</span>
          </div>
          {comparison.rows.map((r, i) => (
            <FadeUp
              key={r.label}
              y={16}
              delay={0.1 + i * 0.08}
              className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_minmax(0,1fr)] border-b border-line text-[13px] leading-snug last:border-b-0 sm:text-sm"
            >
              <span className="p-3 text-mute [overflow-wrap:break-word] sm:p-4">{r.label}</span>
              <span className="flex gap-1.5 bg-ember/[0.07] p-3 text-bone [overflow-wrap:break-word] sm:gap-2 sm:p-4"><span className="text-[#3ddc97]">✓</span>{r.me}</span>
              <span className="p-3 text-bone/50 [overflow-wrap:break-word] sm:p-4">{r.agency}</span>
            </FadeUp>
          ))}
        </div>
      </FadeUp>
    </div>
  );
}
