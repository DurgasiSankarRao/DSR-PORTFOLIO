import { heroConfig } from "@/config/hero.config";

interface HeroActionsProps {
  projectsAvailable?: boolean;
  resumeAvailable?: boolean;
}

export default function HeroActions({
  projectsAvailable = false,
  resumeAvailable = false,
}: HeroActionsProps) {
  const primaryClassName =
    "group relative inline-flex min-h-12 items-center justify-center gap-2 overflow-hidden rounded-xl bg-[var(--color-primary)] px-3 py-3 text-xs font-semibold text-white transition-all duration-300 hover:bg-[var(--color-primary-hover)] hover:shadow-[var(--glow-primary)] sm:gap-3 sm:px-6 sm:text-sm";

  const secondaryClassName =
    "group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]/70 px-3 py-3 text-xs font-semibold text-[var(--color-text-primary)] backdrop-blur-md transition-all duration-300 hover:border-[var(--color-primary)] hover:shadow-[var(--glow-primary)] sm:gap-3 sm:px-6 sm:text-sm";

  return (
    <div className="mt-6 grid w-full grid-cols-[minmax(0,1fr)_minmax(0,1fr)_44px] items-center gap-2 sm:mt-10 sm:flex sm:flex-wrap sm:justify-center sm:gap-4 lg:justify-start">

      {/* Primary project action */}
      {projectsAvailable ? (
        <a
          href={heroConfig.actions.primary.href}
          className={primaryClassName}
        >
          {heroConfig.actions.primary.label}

          <span
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          >
            ↗
          </span>
        </a>
      ) : (
        <button
          type="button"
          disabled
          title="Project showcase coming soon"
          className={`${primaryClassName} opacity-60`}
        >
          {heroConfig.actions.primary.label}
          <span aria-hidden="true">↗</span>
        </button>
      )}

      {/* Resume action */}
      {resumeAvailable ? (
        <a
          href={heroConfig.actions.secondary.href}
          target="_blank"
          rel="noopener noreferrer"
          className={secondaryClassName}
        >
          {heroConfig.actions.secondary.label}
          <span aria-hidden="true">↓</span>
        </a>
      ) : (
        <button
          type="button"
          disabled
          title="Resume coming soon"
          className={`${secondaryClassName} opacity-60`}
        >
          {heroConfig.actions.secondary.label}
          <span aria-hidden="true">↓</span>
        </button>
      )}

      {/* GitHub action */}
      <a
        href={heroConfig.actions.github.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Visit GitHub profile"
        className="group inline-flex h-12 w-11 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]/70 text-[var(--color-text-primary)] transition-all duration-300 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] hover:shadow-[var(--glow-accent)] sm:w-12"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-5 w-5"
        >
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.73.08-.73 1.21.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.49 5.92.43.37.82 1.1.82 2.22v3.3c0 .32.22.69.83.57A12 12 0 0 0 24 12C24 5.37 18.63 0 12 0Z" />
        </svg>
      </a>

    </div>
  );
}