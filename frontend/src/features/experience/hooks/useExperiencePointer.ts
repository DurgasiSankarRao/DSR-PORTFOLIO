"use client";

import { useEffect, useRef } from "react";

interface ExperiencePointer {
  x: number;
  y: number;
  isActive: boolean;
}

export function useExperiencePointer() {
  const pointerRef = useRef<ExperiencePointer>({
    x: 0,
    y: 0,
    isActive: false,
  });

  useEffect(() => {
    const pointerPreference = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    function resetPointer() {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
      pointerRef.current.isActive = false;
    }

    function handlePointerMove(event: PointerEvent) {
      if (
        !pointerPreference.matches ||
        motionPreference.matches ||
        event.pointerType === "touch"
      ) {
        resetPointer();
        return;
      }

      pointerRef.current.x =
        (event.clientX / window.innerWidth) * 2 - 1;

      pointerRef.current.y =
        -(event.clientY / window.innerHeight) * 2 + 1;

      pointerRef.current.isActive = true;
    }

    function handleVisibilityChange() {
      if (document.visibilityState !== "visible") {
        resetPointer();
      }
    }

    window.addEventListener(
      "pointermove",
      handlePointerMove,
      { passive: true }
    );

    document.documentElement.addEventListener(
      "pointerleave",
      resetPointer
    );

    window.addEventListener("blur", resetPointer);

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    pointerPreference.addEventListener(
      "change",
      resetPointer
    );

    motionPreference.addEventListener(
      "change",
      resetPointer
    );

    return () => {
      window.removeEventListener(
        "pointermove",
        handlePointerMove
      );

      document.documentElement.removeEventListener(
        "pointerleave",
        resetPointer
      );

      window.removeEventListener(
        "blur",
        resetPointer
      );

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );

      pointerPreference.removeEventListener(
        "change",
        resetPointer
      );

      motionPreference.removeEventListener(
        "change",
        resetPointer
      );
    };
  }, []);

  return pointerRef;
}