import { aboutConfig } from "@/config/about.config";

export default function AboutBiography() {
  const { biography, identity } = aboutConfig;

  return (
    <article className="group relative isolate flex h-full flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 transition-colors duration-300 hover:border-[var(--color-primary)]/40 sm:p-8 lg:p-10">
      {/* Decorative ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 -z-10 h-64 w-64 rounded-full opacity-0 transition-opacity duration-700 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(circle, rgb(121 85 255 / 12%) 0%, transparent 70%)",
        }}
      />

      {/* Card identity */}
      <div className="mb-8 flex items-center justify-between gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-primary)]/30 bg-[var(--color-primary)]/10 text-[var(--color-primary-soft)] sm:h-14 sm:w-14">
          <svg
            aria-hidden="true"
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m8 6-6 6 6 6" />
            <path d="m16 6 6 6-6 6" />
            <path d="m14 4-4 16" />
          </svg>
        </div>

        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-muted)] sm:text-xs">
          {identity.initials} / Identity
        </span>
      </div>

      {/* Biography heading */}
      <div className="mb-6 space-y-3">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--color-primary-soft)]">
          {biography.label}
        </p>

        <h3 className="max-w-2xl text-[clamp(1.5rem,3vw,2.5rem)] text-[var(--color-text-primary)]">
          {biography.headline}
        </h3>
      </div>

      {/* Biography content */}
      <div className="flex flex-1 flex-col gap-4">
        {biography.paragraphs.map((paragraph, index) => (
          <p
            key={index}
            className="text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base"
          >
            {paragraph}
          </p>
        ))}
      </div>

      {/* Professional availability */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-border)] pt-6">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-[var(--color-success)] shadow-[0_0_12px_rgb(52_211_153/40%)]"
          />

          <span className="text-xs font-medium text-[var(--color-success)] sm:text-sm">
            {identity.availability}
          </span>
        </div>

        <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-text-secondary)]">
          {identity.location}
        </span>
      </div>
    </article>
  );
}