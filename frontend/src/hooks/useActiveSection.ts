"use client";

import { useEffect, useState } from "react";

import { navigationItems } from "@/config/navigation.config";

export type ActiveSectionId =
  (typeof navigationItems)[number]["id"];

export default function useActiveSection() {
  const [activeSection, setActiveSection] =
    useState<ActiveSectionId>("home");

  useEffect(() => {
    let frameId: number | null = null;

    const sections = navigationItems.flatMap((item) => {
      const element = document.getElementById(item.id);

      return element
        ? [{ id: item.id, element }]
        : [];
    });

    const updateActiveSection = () => {
      frameId = null;

      if (sections.length === 0) {
        return;
      }

      const headerHeight =
        Number.parseFloat(
          getComputedStyle(
            document.documentElement,
          ).getPropertyValue("--header-height"),
        ) || 80;

      const activationPoint =
        headerHeight + 32;

      let currentSection: ActiveSectionId =
        sections[0].id;

      for (const section of sections) {
        const rect =
          section.element.getBoundingClientRect();

        if (rect.top <= activationPoint) {
          currentSection = section.id;
        } else {
          break;
        }
      }

      const isAtBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 4;

      if (isAtBottom) {
        currentSection =
          sections[sections.length - 1].id;
      }

      setActiveSection((previousSection) =>
        previousSection === currentSection
          ? previousSection
          : currentSection,
      );
    };

    const scheduleUpdate = () => {
      if (frameId !== null) {
        return;
      }

      frameId = window.requestAnimationFrame(
        updateActiveSection,
      );
    };

    scheduleUpdate();

    window.addEventListener(
      "scroll",
      scheduleUpdate,
      { passive: true },
    );

    window.addEventListener(
      "resize",
      scheduleUpdate,
    );

    window.addEventListener(
      "hashchange",
      scheduleUpdate,
    );

    const resizeObserver = new ResizeObserver(
      scheduleUpdate,
    );

    resizeObserver.observe(document.body);

    return () => {
      window.removeEventListener(
        "scroll",
        scheduleUpdate,
      );

      window.removeEventListener(
        "resize",
        scheduleUpdate,
      );

      window.removeEventListener(
        "hashchange",
        scheduleUpdate,
      );

      resizeObserver.disconnect();

      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return activeSection;
}