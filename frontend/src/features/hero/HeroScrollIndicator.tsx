import { heroConfig } from "@/config/hero.config";

interface HeroScrollIndicatorProps {
  targetAvailable?: boolean;
}

export default function HeroScrollIndicator({
  targetAvailable = false,
}: HeroScrollIndicatorProps) {
  const content = (
    <>
      {/* Scroll label */}
      <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--color-text-secondary)] transition-colors duration-300 group-hover:text-[var(--color-accent)]">
        {heroConfig.scrollIndicator.label}
      </span>

      {/* Animated mouse outline */}
      <span
        aria-hidden="true"
        className="relative flex h-9 w-5 justify-center rounded-full border border-[var(--color-text-muted)] transition-colors duration-300 group-hover:border-[var(--color-accent)]"
      >
        <span className="absolute top-2 h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--color-accent)] motion-reduce:animate-none" />
      </span>

      {/* Vertical gradient line */}
      <span
        aria-hidden="true"
        className="h-8 w-px bg-gradient-to-b from-[var(--color-accent)]/60 to-transparent"
      />
    </>
  );

  const className =
    "group mx-auto flex w-fit flex-col items-center gap-3";

  return (
    <div className="relative flex w-full justify-center py-6">
      {targetAvailable ? (
        <a
          href={heroConfig.scrollIndicator.href}
          className={className}
        >
          {content}
        </a>
      ) : (
        <div aria-hidden="true" className={className}>
          {content}
        </div>
      )}
    </div>
  );
}