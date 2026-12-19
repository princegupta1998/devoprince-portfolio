"use client";

export default function BackToTop() {
  return (
    <button
      onClick={() => (window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: "smooth" }))}
      className="group inline-flex items-center gap-2 uppercase hover:text-bone"
    >
      Back to top <span className="transition-transform duration-500 group-hover:-translate-y-1">↑</span>
    </button>
  );
}
