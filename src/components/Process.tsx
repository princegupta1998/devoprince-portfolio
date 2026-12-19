import { workflow } from "@/lib/site";
import { FadeUp } from "./Reveal";

export default function Process() {
  return (
    <div className="relative">
    <span aria-hidden className="absolute left-0 right-0 top-[11px] hidden h-px bg-line md:block" />
    <span aria-hidden data-reveal="line-x" className="absolute left-0 right-0 top-[11px] hidden h-px bg-ember md:block" />
    <ol className="relative grid gap-10 md:grid-cols-5 md:gap-6">
      {workflow.map((p, i) => (
        <FadeUp as="li" key={p.title} delay={i * 0.1} y={20} className="relative flex gap-5 md:block">
          <span className="relative z-10 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-ember bg-ink">
            <span className="h-2 w-2 rounded-full bg-ember" />
          </span>
          <div className="md:mt-7">
            <span className="font-mono text-[11px] text-mute">Step {String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-1 text-2xl font-medium tracking-tight">{p.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-mute">{p.body}</p>
          </div>
        </FadeUp>
      ))}
    </ol>
    </div>
  );
}
