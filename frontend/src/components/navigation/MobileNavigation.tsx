"use client";

import { useEffect, useRef, useState } from "react";

import { navigationItems } from "@/config/navigation.config";
import useActiveSection from "@/hooks/useActiveSection";

export default function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);

  const menuButtonRef =
    useRef<HTMLButtonElement>(null);

  const activeSection = useActiveSection();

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
      window.removeEventListener(
        "keydown",
        handleKeyDown,
      );
    };
  }, [isOpen]);

  return (
    <div className="relative lg:hidden">

      {/* Menu toggle button */}
      <button
        ref={menuButtonRef}
        type="button"
        aria-label={
          isOpen
            ? "Close navigation"
            : "Open navigation"
        }
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        onClick={() =>
          setIsOpen((previous) => !previous)
        }
        className="
          relative flex h-11 w-11
          items-center justify-center
          rounded-xl
          border border-[var(--color-border)]
          bg-[var(--color-surface)]
          transition-colors duration-300
          hover:border-[var(--color-primary)]
          motion-reduce:transition-none
        "
      >
        <span
          aria-hidden="true"
          className="relative block h-5 w-6"
        >
          <span
            className={`
              absolute left-0 top-1
              h-0.5 w-6 rounded-full
              bg-[var(--color-text-primary)]
              transition-transform duration-300
              motion-reduce:transition-none
              ${
                isOpen
                  ? "translate-y-1.5 rotate-45"
                  : ""
              }
            `}
          />

          <span
            className={`
              absolute left-0 top-2.5
              h-0.5 w-6 rounded-full
              bg-[var(--color-text-primary)]
              transition-opacity duration-300
              motion-reduce:transition-none
              ${
                isOpen
                  ? "opacity-0"
                  : "opacity-100"
              }
            `}
          />

          <span
            className={`
              absolute left-0 top-4
              h-0.5 w-6 rounded-full
              bg-[var(--color-text-primary)]
              transition-transform duration-300
              motion-reduce:transition-none
              ${
                isOpen
                  ? "-translate-y-1.5 -rotate-45"
                  : ""
              }
            `}
          />
        </span>
      </button>

      {/* Mobile navigation panel */}
      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        hidden={!isOpen}
        className="
          absolute right-0 top-full mt-4
          w-64 max-w-[calc(100vw-3rem)]
          rounded-2xl
          border border-[var(--color-border)]
          bg-[var(--color-surface)]
          p-3 shadow-[var(--shadow-lg)]
        "
      >
        {navigationItems.map((item, index) => {
          const isActive =
            activeSection === item.id;

          return (
            <a
              key={item.id}
              href={item.href}
              aria-current={
                isActive ? "location" : undefined
              }
              onClick={() => setIsOpen(false)}
              className={`
                group flex items-center gap-4
                rounded-xl px-4 py-3
                text-sm font-medium
                transition-colors duration-300
                motion-reduce:transition-none
                ${
                  isActive
                    ? "bg-[var(--color-primary)]/10 text-[var(--color-primary-soft)]"
                    : "text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-elevated)] hover:text-[var(--color-text-primary)]"
                }
              `}
            >
              <span
                aria-hidden="true"
                className="
                  font-mono text-xs
                  text-[var(--color-primary-soft)]
                "
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              <span>{item.label}</span>

              <span
                aria-hidden="true"
                className={`
                  ml-auto
                  text-[var(--color-accent)]
                  transition-opacity duration-300
                  group-hover:opacity-100
                  group-focus-visible:opacity-100
                  motion-reduce:transition-none
                  ${
                    isActive
                      ? "opacity-100"
                      : "opacity-0"
                  }
                `}
              >
                ↗
              </span>
            </a>
          );
        })}
      </nav>

    </div>
  );
}