"use client";

import { useEffect, useRef, useState } from "react";
import { navigationItems } from "@/config/navigation.config";

export default function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="relative lg:hidden">

      {/* Menu toggle button */}
      <button
        ref={menuButtonRef}
        type="button"
        aria-label={isOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsOpen((previous) => !previous)}
        className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] transition-colors duration-300 hover:border-[var(--color-primary)]"
      >
        <span
          aria-hidden="true"
          className="relative block h-5 w-6"
        >
          <span
            className={`absolute left-0 top-1 h-0.5 w-6 rounded-full bg-[var(--color-text-primary)] transition-transform duration-300 ${
              isOpen ? "translate-y-1.5 rotate-45" : ""
            }`}
          />

          <span
            className={`absolute left-0 top-2.5 h-0.5 w-6 rounded-full bg-[var(--color-text-primary)] transition-opacity duration-300 ${
              isOpen ? "opacity-0" : "opacity-100"
            }`}
          />

          <span
            className={`absolute left-0 top-4 h-0.5 w-6 rounded-full bg-[var(--color-text-primary)] transition-transform duration-300 ${
              isOpen ? "-translate-y-1.5 -rotate-45" : ""
            }`}
          />
        </span>
      </button>

      {/* Mobile navigation panel */}
      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        hidden={!isOpen}
        className="absolute right-0 top-full mt-4 w-64 max-w-[calc(100vw-3rem)] rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3 shadow-[var(--shadow-lg)]"
      >
        {navigationItems.map((item, index) => (
          <a
            key={item.id}
            href={item.href}
            onClick={() => setIsOpen(false)}
            className="group flex items-center gap-4 rounded-xl px-4 py-3 text-sm font-medium text-[var(--color-text-secondary)] transition-colors duration-300 hover:bg-[var(--color-surface-elevated)] hover:text-[var(--color-text-primary)]"
          >
            <span
              aria-hidden="true"
              className="font-mono text-xs text-[var(--color-primary-soft)]"
            >
              {String(index + 1).padStart(2, "0")}
            </span>

            <span>{item.label}</span>

            <span
              aria-hidden="true"
              className="ml-auto text-[var(--color-accent)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            >
              ↗
            </span>
          </a>
        ))}
      </nav>

    </div>
  );
}