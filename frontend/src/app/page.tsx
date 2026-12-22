import { siteConfig } from "@/config/site.config";

import Container from "@/components/layout/Container";
import EntranceController from "@/features/intro/EntranceController";

export default function Home() {
  return (
    <>
      <EntranceController />

      <main
        id="home"
        className="relative isolate flex min-h-[calc(100svh-var(--header-height))] flex-col items-center justify-center overflow-hidden py-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse at 50% 40%, rgba(121, 85, 255, 0.12), transparent 60%)",
          }}
        />

        <Container size="narrow">
          <section className="flex w-full flex-col items-center text-center">
            <div className="mb-10 inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[var(--color-accent)]"
              />

              <span className="font-mono text-xs tracking-widest text-[var(--color-text-secondary)]">
                SYSTEM INITIALIZED
              </span>
            </div>

            <h1 className="font-display text-7xl font-bold tracking-tighter sm:text-8xl md:text-9xl">
              <span className="bg-gradient-to-r from-[var(--color-primary-soft)] via-[var(--color-text-primary)] to-[var(--color-accent)] bg-clip-text text-transparent">
                {siteConfig.name}
              </span>
            </h1>

            <h2 className="mt-6 font-display text-2xl tracking-tight text-[var(--color-text-primary)] sm:text-4xl md:text-5xl">
              {siteConfig.tagline}
            </h2>

            <p className="mt-8 text-lg font-medium text-[var(--color-text-primary)]">
              {siteConfig.author.name}
            </p>

            <p className="mt-2 text-sm tracking-wide text-[var(--color-text-secondary)] sm:text-base">
              {siteConfig.author.role}
            </p>

            <p className="mt-10 max-w-xl text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
              A new digital experience is taking shape.
              Where engineering meets creativity, and
              technology goes beyond the ordinary.
            </p>

            <a
              href={siteConfig.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-3 text-sm font-medium transition-colors duration-300 hover:border-[var(--color-primary)] hover:bg-[var(--color-surface-elevated)]"
            >
              Explore GitHub

              <span aria-hidden="true" className="ml-2">
                ↗
              </span>
            </a>
          </section>
        </Container>
      </main>
    </>
  );
}