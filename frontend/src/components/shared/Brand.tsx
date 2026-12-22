"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";

import { siteConfig } from "@/config/site.config";

interface BrandProps {
  className?: string;
  showTagline?: boolean;
}

export default function Brand({
  className = "",
  showTagline = false,
}: BrandProps) {
  const pathname = usePathname();

  function handleHomeClick(event: MouseEvent<HTMLAnchorElement>) {
    if (
      pathname !== "/" ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();

    window.scrollTo({
      top: 0,
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
        ? "instant"
        : "smooth",
    });

    window.history.replaceState(null, "", "/#home");
  }

  return (
    <Link
      href="/#home"
      onClick={handleHomeClick}
      aria-label={`${siteConfig.name} — Home`}
      className={`group inline-flex w-fit items-center gap-3 ${className}`}
    >
      {/* Brand monogram */}
      <span
        aria-hidden="true"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--color-primary)] bg-[var(--color-surface)] font-display text-2xl font-bold text-[var(--color-primary-soft)] transition-shadow duration-300 group-hover:shadow-[var(--glow-primary)]"
      >
        D
      </span>

      {/* Brand identity */}
      <span className="flex flex-col">
        <span className="font-display text-2xl font-bold leading-none tracking-tight text-[var(--color-text-primary)]">
          {siteConfig.name}
          <span className="text-[var(--color-accent)]">.</span>
        </span>

        {showTagline && (
          <span className="mt-1 font-mono text-[10px] uppercase tracking-widest text-[var(--color-text-secondary)]">
            {siteConfig.tagline}
          </span>
        )}
      </span>
    </Link>
  );
}