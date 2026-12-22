"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence } from "motion/react";

import { animationConfig } from "@/config/animation.config";
import IntroScreen from "./IntroScreen";

const INTRO_STORAGE_KEY = "dsr-intro-completed";

export default function EntranceController() {
  const [showIntro, setShowIntro] = useState(false);

  const revealTimeoutRef = useRef<number | null>(null);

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

  const finishEntrance = useCallback(() => {
    const root = document.documentElement;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (revealTimeoutRef.current !== null) {
      window.clearTimeout(revealTimeoutRef.current);
      revealTimeoutRef.current = null;
    }

    if (prefersReducedMotion) {
      root.removeAttribute("data-dsr-entrance");
      return;
    }

    root.setAttribute(
      "data-dsr-entrance",
      "revealing"
    );

    revealTimeoutRef.current = window.setTimeout(() => {
      if (
        root.getAttribute("data-dsr-entrance") === "revealing"
      ) {
        root.removeAttribute("data-dsr-entrance");
      }

      revealTimeoutRef.current = null;
    }, animationConfig.duration.heroReveal * 1000);
  }, []);

  // Determine whether the cinematic entrance is required.
  useEffect(() => {
    const root = document.documentElement;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let introCompleted = false;

    try {
      introCompleted =
        window.sessionStorage.getItem(
          INTRO_STORAGE_KEY
        ) === "true";
    } catch {
      // Allow the entrance if storage is unavailable.
    }

    if (prefersReducedMotion || introCompleted) {
      root.removeAttribute("data-dsr-entrance");
      return;
    }

    root.setAttribute(
      "data-dsr-entrance",
      "pending"
    );

    const frameId = window.requestAnimationFrame(() => {
      setShowIntro(true);
    });

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, []);

  // Automatically complete the cinematic entrance.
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

  // Handle Escape and reduced-motion preferences.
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

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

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

  // Clean up entrance state when the controller unmounts.
  useEffect(() => {
    return () => {
      if (revealTimeoutRef.current !== null) {
        window.clearTimeout(revealTimeoutRef.current);
        revealTimeoutRef.current = null;
      }

      document.documentElement.removeAttribute(
        "data-dsr-entrance"
      );
    };
  }, []);

  return (
    <AnimatePresence onExitComplete={finishEntrance}>
      {showIntro && (
        <IntroScreen
          key="dsr-cinematic-entrance"
          onSkip={completeIntro}
        />
      )}
    </AnimatePresence>
  );
}