import { navigationItems } from "@/config/navigation.config";

export default function DesktopNavigation() {
  return (
    <nav
      aria-label="Main navigation"
      className="hidden items-center gap-8 lg:flex"
    >
      {navigationItems.map((item) => (
        <a
          key={item.id}
          href={item.href}
          className="group relative py-2 text-sm font-medium text-[var(--color-text-secondary)] transition-colors duration-300 hover:text-[var(--color-text-primary)]"
        >
          {item.label}

          {/* Animated underline */}
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] transition-transform duration-300 group-hover:scale-x-100 group-focus-visible:scale-x-100"
          />
        </a>
      ))}
    </nav>
  );
}