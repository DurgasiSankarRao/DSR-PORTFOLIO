import {
  aboutConfig,
  type AboutHighlight,
} from "@/config/about.config";

import AboutHighlightIcon from "./AboutHighlightIcon";

interface HighlightCardProps {
  highlight: AboutHighlight;
  index: number;
}

function HighlightCard({
  highlight,
  index,
}: HighlightCardProps) {
  return (
    <article className="group relative isolate flex h-full min-h-[200px] flex-col justify-between gap-6 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 transition-colors duration-300 hover:border-[var(--color-primary)]/40 sm:p-6">
      {/* Hover atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 -z-10 h-48 w-48 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(circle, rgb(121 85 255 / 15%) 0%, transparent 70%)",
        }}
      />

      {/* Icon and card index */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-primary)]/20 bg-[var(--color-primary)]/10 text-[var(--color-primary-soft)] transition-colors duration-300 group-hover:bg-[var(--color-primary)]/20">
          <AboutHighlightIcon
            name={highlight.icon}
            className="h-6 w-6"
          />
        </div>

        <span
          aria-hidden="true"
          className="font-mono text-xs text-[var(--color-text-muted)]"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      {/* Highlight content */}
      <div className="space-y-2">
        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--color-text-secondary)] sm:text-xs">
          {highlight.label}
        </p>

        <h3 className="break-words text-[clamp(1.25rem,2.5vw,2rem)] text-[var(--color-text-primary)]">
          {highlight.value}

          {"suffix" in highlight && (
            <span className="ml-1 font-mono text-xs text-[var(--color-text-secondary)] sm:text-sm">
              {highlight.suffix}
            </span>
          )}
        </h3>

        <p className="text-xs leading-relaxed text-[var(--color-text-secondary)] sm:text-sm">
          {highlight.description}
        </p>
      </div>

      {/* Decorative accent */}
      <div
        aria-hidden="true"
        className="h-0.5 w-8 rounded-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] transition-all duration-500 group-hover:w-16"
      />
    </article>
  );
}

export default function AboutHighlights() {
  return (
    <div className="grid h-full grid-cols-1 gap-4 min-[420px]:grid-cols-2 sm:gap-5">
      {aboutConfig.highlights.map((highlight, index) => (
        <HighlightCard
          key={highlight.id}
          highlight={highlight}
          index={index}
        />
      ))}
    </div>
  );
}