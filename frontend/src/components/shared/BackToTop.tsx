"use client";

export default function BackToTop() {
  function handleScrollToTop() {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "instant" : "smooth",
    });
  }

  return (
    <button
      type="button"
      onClick={handleScrollToTop}
      aria-label="Back to top"
      title="Back to top"
      className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)] text-xl text-[var(--color-text-primary)] transition-all duration-300 hover:border-[var(--color-primary)] hover:shadow-[var(--glow-primary)]"
    >
      <span aria-hidden="true">↑</span>
    </button>
  );
}