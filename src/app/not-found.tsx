import Link from "next/link";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <main id="main" className="relative grid min-h-[100svh] place-items-center overflow-hidden px-6 text-center">
      <div className="grid-bg absolute inset-0" aria-hidden />
      <div className="relative">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-4 text-[28vw] font-semibold leading-[0.8] tracking-[-0.07em] md:text-[18vw]">
          4<span className="serif-i font-normal text-ember">0</span>4
        </h1>
        <p className="mx-auto mt-6 max-w-sm text-mute">This page wandered off. Let&apos;s get you back to something that exists.</p>
        <Link href="/" className="mt-10 inline-flex items-center gap-2 rounded-full bg-bone px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-ember">
          ← Back home
        </Link>
      </div>
    </main>
  );
}
