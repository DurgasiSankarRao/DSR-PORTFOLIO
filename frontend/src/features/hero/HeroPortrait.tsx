import Image from "next/image";
import { siteConfig } from "@/config/site.config";
import HeroFloatingTech from "./HeroFloatingTech";

interface HeroPortraitProps {
  imageSrc?: string;
}

export default function HeroPortrait({
  imageSrc = "/images/profile/hero-profile-01.png",
}: HeroPortraitProps) {
  return (
    <div className="relative mx-auto flex w-full max-w-[560px] items-center justify-center py-2 sm:py-14">
      <div className="relative aspect-square w-full">

        {/* Atmospheric portrait glow */}
        <div
          aria-hidden="true"
          className="absolute inset-[10%] rounded-full bg-[var(--color-primary)]/15 blur-[80px]"
        />

        {/* Outer orbital ring */}
        <div
          aria-hidden="true"
          className="dsr-orbit absolute inset-[3%] rounded-full border border-dashed border-[var(--color-primary)]/30"
        >
          <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-accent)] shadow-[0_0_15px_var(--color-accent)]" />
        </div>

        {/* Secondary orbital ring */}
        <div
          aria-hidden="true"
          className="dsr-orbit-reverse absolute inset-[8%] rounded-full border border-[var(--color-accent)]/20"
        >
          <span className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-[var(--color-primary-soft)] shadow-[0_0_15px_var(--color-primary)]" />
        </div>

        {/* Static inner ring */}
        <div
          aria-hidden="true"
          className="absolute inset-[13%] rounded-full border border-[var(--color-primary)]/40"
        />

        {/* Main portrait frame */}
        <div className="absolute inset-[16%] overflow-hidden rounded-full border-2 border-[var(--color-primary)]/60 bg-[var(--color-surface)] shadow-[0_0_60px_rgba(121,85,255,0.25)]">

          <Image
            src={imageSrc}
            alt={`Portrait of ${siteConfig.author.name}`}
            fill
            sizes="(max-width: 640px) 65vw, (max-width: 1024px) 380px, 400px"
            loading="eager"
            fetchPriority="high"
            className="object-cover object-[center_30%]"
          />

          {/* Subtle lower gradient */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent"
          />
        </div>

        {/* Floating technology badges */}
        <HeroFloatingTech />

        {/* Decorative technical coordinates */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 hidden font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--color-text-muted)] sm:block"
        >
          DSR / Identity
        </div>

        <div
          aria-hidden="true"
          className="absolute right-0 top-0 hidden font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--color-text-muted)] sm:block"
        >
          Digital Universe / 01
        </div>

      </div>
    </div>
  );
}