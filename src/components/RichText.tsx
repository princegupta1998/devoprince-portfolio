import Link from "next/link";
import { Fragment } from "react";
import type { Block } from "@/lib/blog";

/** Renders **bold** and [text](href) inside a string. */
export function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith("**")) return <strong key={i} className="font-semibold text-bone">{p.slice(2, -2)}</strong>;
        const m = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (m) {
          const ext = m[2].startsWith("http");
          return ext ? (
            <a key={i} href={m[2]} target="_blank" rel="noopener noreferrer" className="text-bone underline decoration-ember/70 underline-offset-4 hover:decoration-ember">{m[1]}</a>
          ) : (
            <Link key={i} href={m[2]} className="text-bone underline decoration-ember/70 underline-offset-4 hover:decoration-ember">{m[1]}</Link>
          );
        }
        return <Fragment key={i}>{p}</Fragment>;
      })}
    </>
  );
}

export default function RichText({ blocks }: { blocks: Block[] }) {
  return (
    <div className="article text-[17px] leading-[1.75] text-bone/75 md:text-lg">
      {blocks.map((b, i) => {
        switch (b.t) {
          case "p":
            return <p key={i} className="mt-6"><Inline text={b.text} /></p>;
          case "h2":
            return <h2 key={i} id={b.id} className="mt-16 scroll-mt-28 text-3xl font-semibold leading-tight tracking-[-0.035em] text-bone md:text-4xl">{b.text}</h2>;
          case "h3":
            return <h3 key={i} className="mt-10 text-xl font-semibold tracking-tight text-bone md:text-2xl">{b.text}</h3>;
          case "ul":
            return (
              <ul key={i} className="mt-6 space-y-3">
                {b.items.map((it, k) => (
                  <li key={k} className="relative pl-6"><span aria-hidden className="absolute left-0 top-[0.7em] h-1.5 w-1.5 rounded-full bg-ember" /><Inline text={it} /></li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i} className="mt-6 space-y-3">
                {b.items.map((it, k) => (
                  <li key={k} className="relative pl-10"><span aria-hidden className="absolute left-0 top-0 font-mono text-sm leading-[1.9] text-ember">{String(k + 1).padStart(2, "0")}</span><Inline text={it} /></li>
                ))}
              </ol>
            );
          case "table":
            return (
              <div key={i} className="mt-8 overflow-x-auto rounded-2xl border border-line">
                <table className="w-full min-w-[480px] border-collapse text-left text-[15px]">
                  <thead className="bg-ink-2 font-mono text-[11px] uppercase tracking-wider text-mute">
                    <tr>{b.head.map((h, k) => <th key={k} scope="col" className="px-4 py-3 font-normal">{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r, k) => (
                      <tr key={k} className="border-t border-line">
                        {r.map((c, j) => j === 0 ? <th key={j} scope="row" className="px-4 py-3 font-medium text-bone">{c}</th> : <td key={j} className="px-4 py-3">{c}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "note":
            return <p key={i} className="mt-8 rounded-2xl border border-ember/30 bg-ember/[0.06] p-5 text-[16px] text-bone/85"><Inline text={b.text} /></p>;
        }
      })}
    </div>
  );
}
