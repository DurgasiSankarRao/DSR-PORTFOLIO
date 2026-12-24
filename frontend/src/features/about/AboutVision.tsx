import { aboutConfig } from "@/config/about.config";

export default function AboutVision() {
  const { vision } = aboutConfig;

  return (
    <article className="group relative isolate overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 transition-colors duration-300 hover:border-[var(--color-primary)]/40 sm:p-8 lg:p-10">
      {/* Atmospheric background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(120deg, rgb(121 85 255 / 7%) 0%, transparent 55%, rgb(64 223 255 / 4%) 100%)",
        }}
      />

      {/* Decorative orbital rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 -z-10 hidden h-96 w-96 sm:block"
      >
        {[40, 60, 80, 100].map((size) => (
          <div
            key={size}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--color-primary-soft)] opacity-[0.07]"
            style={{
              width: `${size}%`,
              height: `${size}%`,
            }}
          />
        ))}
      </div>

      {/* Card heading */}
      <div className="mb-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-primary)]/30 bg-[var(--color-primary)]/10 text-[var(--color-primary-soft)]">
            <svg
              aria-hidden="true"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="9" />
              <circle cx="12" cy="12" r="5" />
              <circle cx="12" cy="12" r="1" />
            </svg>
          </div>

          <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--color-primary-soft)]">
            {vision.label}
          </span>
        </div>

        <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--color-text-muted)] sm:text-xs">
          DSR / Vision
        </span>
      </div>

      {/* Vision content */}
      <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
        <div className="space-y-5">
          <h3 className="max-w-xl bg-gradient-to-r from-[var(--color-text-primary)] via-[var(--color-primary-soft)] to-[var(--color-accent)] bg-clip-text text-[clamp(1.75rem,4vw,3rem)] text-transparent">
            {vision.headline}
          </h3>

          <p className="max-w-xl text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
            {vision.description}
          </p>
        </div>

        {/* Development principles */}
        <ul
          aria-label="Development principles"
          className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2"
        >
          {vision.principles.map((principle) => (
            <li
              key={principle}
              className="flex items-center gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-background)]/40 p-4 transition-colors duration-300 hover:border-[var(--color-primary)]/40"
            >
              <svg
                aria-hidden="true"
                className="h-5 w-5 shrink-0 text-[var(--color-accent)]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="m8 12 3 3 5-6" />
              </svg>

              <span className="text-sm leading-snug text-[var(--color-text-primary)]">
                {principle}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}