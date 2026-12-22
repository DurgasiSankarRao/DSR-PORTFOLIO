"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";

import { animationConfig } from "@/config/animation.config";
import IntroScreen from "./IntroScreen";

const INTRO_STORAGE_KEY = "dsr-intro-completed";

export default function EntranceController() {
  const [showIntro, setShowIntro] = useState(false);

  const completeIntro = useCallback(() => {
    try {
      window.sessionStorage.setItem(
        INTRO_STORAGE_KEY,
        "true"
      );
    } catch {
      // Continue normally if browser storage is unavailable.
    }

    setShowIntro(false);
  }, []);

  // Determine whether the entrance should appear.
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    try {
      const introCompleted = window.sessionStorage.getItem(
        INTRO_STORAGE_KEY
      );

      if (introCompleted === "true") {
        return;
      }
    } catch {
      // Allow the entrance if browser storage is unavailable.
    }

    const frameId = window.requestAnimationFrame(() => {
      setShowIntro(true);
    });

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, []);

  // Automatically complete the entrance.
  useEffect(() => {
    if (!showIntro) {
      return;
    }

    const timeoutId = window.setTimeout(
      completeIntro,
      animationConfig.duration.entrance * 1000
    );

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [showIntro, completeIntro]);

  // Handle Escape and changes to reduced-motion preferences.
  useEffect(() => {
    if (!showIntro) {
      return;
    }

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        completeIntro();
      }
    }

    function handleMotionChange(
      event: MediaQueryListEvent
    ) {
      if (event.matches) {
        completeIntro();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    motionPreference.addEventListener(
      "change",
      handleMotionChange
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );

      motionPreference.removeEventListener(
        "change",
        handleMotionChange
      );
    };
  }, [showIntro, completeIntro]);

  return (
    <AnimatePresence>
      {showIntro && (
        <IntroScreen
          key="dsr-cinematic-entrance"
          onSkip={completeIntro}
        />
      )}
    </AnimatePresence>
  );
}