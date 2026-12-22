import Container from "@/components/layout/Container";
import Brand from "@/components/shared/Brand";
import DesktopNavigation from "@/components/navigation/DesktopNavigation";
import MobileNavigation from "@/components/navigation/MobileNavigation";

export default function Header() {
  return (
    <header
      className="fixed inset-x-0 top-0 z-[var(--z-navigation)] border-b border-[var(--color-border-subtle)] bg-[var(--color-background)]/80 backdrop-blur-xl"
    >
      <Container>
        <div className="flex h-[var(--header-height)] items-center justify-between gap-6">

          {/* Brand identity */}
          <Brand />

          {/* Desktop navigation */}
          <DesktopNavigation />

          {/* Header actions */}
          <div className="flex shrink-0 items-center gap-4">

            {/* Desktop contact button */}
            <a
              href="#contact"
              className="group hidden items-center gap-2 rounded-full border border-[var(--color-primary)] bg-[var(--color-primary)]/10 px-5 py-2.5 text-sm font-medium text-[var(--color-text-primary)] transition-all duration-300 hover:bg-[var(--color-primary)]/20 hover:shadow-[var(--glow-primary)] lg:inline-flex"
            >
              Let&apos;s Talk

              <span
                aria-hidden="true"
                className="text-[var(--color-accent)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              >
                ↗
              </span>
            </a>

            {/* Mobile navigation */}
            <MobileNavigation />

          </div>
        </div>
      </Container>

      {/* Subtle bottom accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[var(--color-primary)]/30 to-transparent"
      />
    </header>
  );
}