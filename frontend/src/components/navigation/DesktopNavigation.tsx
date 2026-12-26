"use client";

import { navigationItems } from "@/config/navigation.config";
import useActiveSection from "@/hooks/useActiveSection";

export default function DesktopNavigation() {
  const activeSection = useActiveSection();

  return (
    <nav
      aria-label="Main navigation"
      className="hidden items-center gap-8 lg:flex"
    >
      {navigationItems.map((item) => {
        const isActive = activeSection === item.id;

        return (
          <a
            key={item.id}
            href={item.href}
            aria-current={isActive ? "location" : undefined}
            className={`
              group relative py-2 text-sm font-medium
              transition-colors duration-300
              motion-reduce:transition-none
              ${
                isActive
                  ? "text-[var(--color-primary-soft)]"
                  : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
              }
            `}
          >
            {item.label}

            {/* Animated active section underline */}
            <span
              aria-hidden="true"
              className={`
                absolute inset-x-0 bottom-0 h-px
                origin-left
                bg-gradient-to-r
                from-[var(--color-primary)]
                to-[var(--color-accent)]
                transition-transform duration-300
                group-hover:scale-x-100
                group-focus-visible:scale-x-100
                motion-reduce:transition-none
                ${isActive ? "scale-x-100" : "scale-x-0"}
              `}
            />
          </a>
        );
      })}
    </nav>
  );
}