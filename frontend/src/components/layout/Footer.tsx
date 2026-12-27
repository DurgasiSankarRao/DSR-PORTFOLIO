import Container from "@/components/layout/Container";
import Brand from "@/components/shared/Brand";
import BackToTop from "@/components/shared/BackToTop";
import { siteConfig } from "@/config/site.config";

export default function Footer() {
  const copyrightYear = 2026;

  return (
    <footer className="relative border-t border-[var(--color-border-subtle)] bg-[var(--color-surface)]">

      {/* Top gradient accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--color-primary)]/40 to-transparent"
      />

      <Container>
        <div className="flex flex-col gap-10 py-12 md:flex-row md:items-center md:justify-between">

          {/* Brand information */}
          <div>
            <Brand showTagline />

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[var(--color-text-secondary)]">
              Where engineering meets creativity, and technology
              goes beyond the ordinary.
            </p>
          </div>

          {/* Social and contact links */}
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={siteConfig.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[var(--color-text-secondary)] transition-colors duration-300 hover:text-[var(--color-accent)]"
            >
              GitHub ↗
            </a>

            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[var(--color-text-secondary)] transition-colors duration-300 hover:text-[var(--color-accent)]"
            >
              LinkedIn ↗
            </a>

            <a
              href={`mailto:${siteConfig.author.email}`}
              className="text-sm text-[var(--color-text-secondary)] transition-colors duration-300 hover:text-[var(--color-accent)]"
            >
              Email ↗
            </a>

            {/* Back-to-top action */}
            <BackToTop />
          </div>
        </div>

        {/* Bottom footer */}
        <div className="flex flex-col gap-4 border-t border-[var(--color-border-subtle)] py-6 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-xs text-[var(--color-text-muted)]">
            © {copyrightYear} {siteConfig.author.name}.
            All rights reserved.
          </p>

          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[var(--color-accent)]"
            />

            <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--color-text-secondary)]">
              Designed to be different
            </span>
          </div>

        </div>
      </Container>
    </footer>
  );
}