"use client";

import { motion, useReducedMotion } from "motion/react";
import { heroConfig } from "@/config/hero.config";
import { animationConfig } from "@/config/animation.config";

export default function HeroTypography() {
  const shouldReduceMotion = useReducedMotion();

  const reveal = {
    hidden: {
      opacity: 0,
      y: 24,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: animationConfig.duration.slow,
        ease: [...animationConfig.easing.entrance] as [
          number,
          number,
          number,
          number,
        ],
      },
    },
  };

  return (
    <motion.div
      initial={false}
      animate="visible"
      variants={{
        visible: {
          transition: {
            staggerChildren: shouldReduceMotion
              ? 0
              : animationConfig.stagger.cinematic,
          },
        },
      }}
      className="relative flex flex-col items-center text-center lg:items-start lg:text-left"
    >
      {/* Professional identity badge */}
      <motion.div
        variants={reveal}
        className="mb-8 inline-flex items-center gap-3 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]/70 px-4 py-2 backdrop-blur-md"
      >
        <span
          aria-hidden="true"
          className="h-2 w-2 rounded-full bg-[var(--color-accent)] shadow-[0_0_12px_var(--color-accent)]"
        />

        <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[var(--color-text-secondary)] sm:text-xs">
          {heroConfig.branding.badge}
        </span>
      </motion.div>

      {/* Greeting */}
      <motion.p
        variants={reveal}
        className="mb-3 text-lg font-medium text-[var(--color-text-secondary)] sm:text-xl"
      >
        {heroConfig.identity.greeting}
      </motion.p>

      {/* Main identity */}
      <motion.h1
        variants={reveal}
        className="font-display text-[clamp(2.75rem,6vw,6rem)] font-bold leading-[1.05] tracking-[-0.055em]"
      >
        <span className="block text-[var(--color-text-primary)]">
          {heroConfig.identity.firstName}
        </span>

        <span className="dsr-gradient-text block bg-gradient-to-r from-[var(--color-primary-soft)] via-[var(--color-text-primary)] to-[var(--color-accent)] bg-clip-text text-transparent">
          {heroConfig.identity.lastName}.
        </span>
      </motion.h1>

      {/* Professional role */}
      <motion.p
        variants={reveal}
        className="mt-6 font-display text-xl font-medium tracking-tight text-[var(--color-text-primary)] sm:text-2xl lg:text-3xl"
      >
        {heroConfig.identity.primaryRole}
      </motion.p>

      {/* Decorative accent */}
      <motion.div
        aria-hidden="true"
        variants={reveal}
        className="mt-6 h-[2px] w-20 rounded-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)]"
      />

      {/* Professional introduction */}
      <motion.p
        variants={reveal}
        className="mt-6 max-w-xl text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base lg:text-lg"
      >
        {heroConfig.branding.description}
      </motion.p>
    </motion.div>
  );
}