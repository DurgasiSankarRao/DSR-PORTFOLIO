"use client";

import { motion, useReducedMotion } from "motion/react";

import { siteConfig } from "@/config/site.config";
import { animationConfig } from "@/config/animation.config";

export default function IntroBrand() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative flex flex-col items-center justify-center">
      {/* Ambient violet glow */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute h-64 w-64 rounded-full bg-[var(--color-primary)]/15 blur-[90px] sm:h-96 sm:w-96"
        initial={
          prefersReducedMotion
            ? false
            : { opacity: 0, scale: 0.6 }
        }
        animate={{
          opacity: 1,
          scale: 1,
        }}
        transition={{
          duration: prefersReducedMotion ? 0 : 1.2,
          ease: [...animationConfig.easing.smooth],
        }}
      />

      {/* DSR brand */}
      <motion.div
        className="relative select-none font-display text-[clamp(5rem,18vw,12rem)] font-bold leading-none tracking-[-0.08em]"
        initial={
          prefersReducedMotion
            ? false
            : {
                opacity: 0,
                scale: 0.85,
                filter: "blur(12px)",
              }
        }
        animate={{
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
        }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.9,
          delay: prefersReducedMotion ? 0 : 0.15,
          ease: [...animationConfig.easing.entrance],
        }}
      >
        <span className="bg-gradient-to-r from-[var(--color-primary-soft)] via-[var(--color-text-primary)] to-[var(--color-accent)] bg-clip-text text-transparent">
          {siteConfig.name}
        </span>

        <span className="text-[var(--color-accent)]">.</span>
      </motion.div>

      {/* Animated accent line */}
      <motion.div
        aria-hidden="true"
        className="mt-6 h-px w-32 origin-center bg-gradient-to-r from-transparent via-[var(--color-primary)] to-transparent sm:w-48"
        initial={
          prefersReducedMotion
            ? false
            : { scaleX: 0, opacity: 0 }
        }
        animate={{
          scaleX: 1,
          opacity: 1,
        }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.5,
          delay: prefersReducedMotion ? 0 : 0.5,
          ease: [...animationConfig.easing.smooth],
        }}
      />

      {/* Brand tagline */}
      <motion.p
        className="mt-6 text-center font-mono text-[10px] font-medium uppercase tracking-[0.3em] text-[var(--color-text-secondary)] sm:text-xs sm:tracking-[0.5em]"
        initial={
          prefersReducedMotion
            ? false
            : { opacity: 0, y: 12 }
        }
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.6,
          delay: prefersReducedMotion ? 0 : 0.65,
          ease: [...animationConfig.easing.entrance],
        }}
      >
        {siteConfig.tagline}
      </motion.p>
    </div>
  );
}