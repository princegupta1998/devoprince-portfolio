import Link from "next/link";

export default function Breadcrumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-mute">
        {items.map((it, i) => (
          <li key={it.name} className="flex items-center gap-2">
            {it.href ? <Link href={it.href} className="transition-colors hover:text-bone">{it.name}</Link> : <span aria-current="page" className="text-bone/80">{it.name}</span>}
            {i < items.length - 1 && <span className="text-dim">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
