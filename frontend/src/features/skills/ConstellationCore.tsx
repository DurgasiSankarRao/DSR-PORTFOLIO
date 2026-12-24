"use client";

import { useEffect, useRef } from "react";

import {
  motion,
  useAnimationControls,
} from "motion/react";

import { constellationConfig } from "@/config/constellation.config";

import { useMotionPreference } from "@/hooks/useMotionPreference";

interface ConstellationCoreProps {
  isActive: boolean;
  onSelect: () => void;
}

const { identity, canvas, animation } = constellationConfig;

export default function ConstellationCore({
  isActive,
  onSelect,
}: ConstellationCoreProps) {
  const shouldReduceMotion = useMotionPreference();

  const entranceControls = useAnimationControls();

  const hasPlayedEntrance = useRef(false);

  const diameter = canvas.centerRadius * 2;

  useEffect(() => {
    if (shouldReduceMotion) {
      entranceControls.stop();

      entranceControls.set({
        opacity: 1,
        scale: 1,
      });

      return;
    }

    if (hasPlayedEntrance.current) {
      return;
    }

    hasPlayedEntrance.current = true;

    entranceControls.set({
      opacity: 0,
      scale: 0.85,
    });

    void entranceControls.start({
      opacity: 1,
      scale: 1,
      transition: {
        duration: animation.nodeDuration,
        ease: [0.22, 1, 0.36, 1],
      },
    });
  }, [shouldReduceMotion, entranceControls]);

  return (
    <div
      className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
      style={{
        left: `${(canvas.centerX / canvas.width) * 100}%`,
        top: `${(canvas.centerY / canvas.height) * 100}%`,
        width: `${(diameter / canvas.width) * 100}%`,
        height: `${(diameter / canvas.height) * 100}%`,
      }}
    >
      {/* Hydration-safe entrance animation */}
      <motion.div
        initial={{
          opacity: 1,
          scale: 1,
        }}
        animate={entranceControls}
        className="size-full"
      >
        <motion.button
          type="button"
          tabIndex={0}
          aria-label="Show all technologies"
          aria-pressed={isActive}
          onClick={onSelect}
          initial={false}
          whileHover={
            shouldReduceMotion
              ? undefined
              : {
                  scale: animation.hoverScale,
                }
          }
          whileTap={
            shouldReduceMotion
              ? undefined
              : {
                  scale: 0.96,
                }
          }
          transition={{
            duration: shouldReduceMotion ? 0 : 0.2,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={`group relative isolate flex size-full flex-col items-center justify-center rounded-full border bg-[var(--color-surface)] transition-[border-color,box-shadow] duration-300 ${
            isActive
              ? "border-[#A895FF] shadow-[0_0_40px_rgba(121,85,255,0.25)]"
              : "border-[#7955FF]/40 hover:border-[#A895FF]"
          }`}
        >
          {/* Inner ambient gradient */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-[radial-gradient(circle_at_35%_25%,rgba(121,85,255,0.25),transparent_80%)]"
          />

          {/* Inner decorative ring */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-1.5 rounded-full border border-[#7955FF]/15"
          />

          {/* Identity initials */}
          <span className="font-semibold tracking-wider text-[var(--color-text)] text-[clamp(0.875rem,3.5vw,1.75rem)]">
            {identity.initials}
          </span>

          {/* Developer identity */}
          <span className="mt-0.5 font-mono text-[clamp(0.375rem,1vw,0.625rem)] uppercase tracking-wider text-[#A895FF]">
            {identity.label}
          </span>

          {/* Active state indicator */}
          <span
            aria-hidden="true"
            className={`mt-1 size-1 rounded-full transition-colors duration-300 ${
              isActive
                ? "bg-[#40DFFF] shadow-[0_0_10px_rgba(64,223,255,0.7)]"
                : "bg-[#737D92]"
            }`}
          />
        </motion.button>
      </motion.div>
    </div>
  );
}