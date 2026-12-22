"use client";

import { motion, useReducedMotion } from "motion/react";

import { animationConfig } from "@/config/animation.config";

export default function IntroProgress() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="flex w-40 flex-col items-center gap-4 sm:w-48"
    >
      {/* Progress track */}
      <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-[var(--color-border)]">
        {/* Animated progress line */}
        <motion.div
          className="absolute inset-0 origin-left rounded-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)]"
          initial={
            prefersReducedMotion
              ? false
              : { scaleX: 0 }
          }
          animate={{ scaleX: 1 }}
          transition={{
            duration: prefersReducedMotion
              ? 0
              : animationConfig.duration.entrance,
            ease: "linear",
          }}
        />
      </div>

      {/* Entrance status */}
      <motion.p
        className="whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)] sm:text-[10px]"
        initial={
          prefersReducedMotion
            ? false
            : { opacity: 0 }
        }
        animate={{ opacity: 1 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.4,
          delay: prefersReducedMotion ? 0 : 0.2,
        }}
      >
        Initializing Experience
      </motion.p>
    </div>
  );
}