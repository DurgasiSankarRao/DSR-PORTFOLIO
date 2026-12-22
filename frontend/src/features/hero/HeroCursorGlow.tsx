"use client";

import { useEffect, useRef } from "react";

export default function HeroCursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    const hero = glow?.parentElement;

    if (!glow || !hero) return;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const pointerPreference = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    let frameId: number | null = null;
    let pointerX = 0;
    let pointerY = 0;

    function isEnabled() {
      return (
        !motionPreference.matches &&
        pointerPreference.matches
      );
    }

    function updateGlow() {
      if (!glow) return;

      glow.style.setProperty("--cursor-x", `${pointerX}px`);
      glow.style.setProperty("--cursor-y", `${pointerY}px`);

      frameId = null;
    }

    function handlePointerMove(event: PointerEvent) {
      if (!hero || !glow || !isEnabled()) return;

      if (event.pointerType === "touch") return;

      const bounds = hero.getBoundingClientRect();

      pointerX = event.clientX - bounds.left;
      pointerY = event.clientY - bounds.top;

      glow.style.opacity = "1";

      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateGlow);
      }
    }

    function hideGlow() {
      if (glow) {
        glow.style.opacity = "0";
      }

      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
        frameId = null;
      }
    }

    hero.addEventListener("pointermove", handlePointerMove);
    hero.addEventListener("pointerleave", hideGlow);
    hero.addEventListener("pointercancel", hideGlow);

    motionPreference.addEventListener("change", hideGlow);
    pointerPreference.addEventListener("change", hideGlow);

    return () => {
      hero.removeEventListener("pointermove", handlePointerMove);
      hero.removeEventListener("pointerleave", hideGlow);
      hero.removeEventListener("pointercancel", hideGlow);

      motionPreference.removeEventListener("change", hideGlow);
      pointerPreference.removeEventListener("change", hideGlow);

      hideGlow();
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500"
      style={{
        background: `
          radial-gradient(
            450px circle at
            var(--cursor-x, 50%) var(--cursor-y, 50%),
            rgba(121, 85, 255, 0.12),
            rgba(64, 223, 255, 0.035) 40%,
            transparent 75%
          )
        `,
      }}
    />
  );
}