"use client";

import { motion, useReducedMotion } from "motion/react";

const particles = Array.from({ length: 40 }, (_, index) => ({
  id: index,
  x: (index * 73.37 + 11.5) % 100,
  y: (index * 41.73 + 7.8) % 100,
  size: index % 5 === 0 ? 3 : 1.5,
  opacity: 0.2 + (index % 5) * 0.12,
  delay: (index % 8) * 0.15,
  duration: 2 + (index % 5) * 0.4,
}));

export default function IntroBackground() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Deep universe background */}
      <div className="absolute inset-0 bg-[var(--color-background)]" />

      {/* Violet ambient lighting */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(121, 85, 255, 0.12), transparent 65%)",
        }}
      />

      {/* Cyan ambient lighting */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 85% 85%, rgba(64, 223, 255, 0.06), transparent 45%)",
        }}
      />

      {/* Animated orbital rings */}
      <motion.div
        className="absolute left-1/2 top-1/2 aspect-square w-[75vw] max-w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--color-primary)]/10"
        initial={
          prefersReducedMotion
            ? false
            : { opacity: 0, scale: 0.8 }
        }
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 1.4,
        }}
      />

      <motion.div
        className="absolute left-1/2 top-1/2 aspect-square w-[90vw] max-w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[var(--color-accent)]/10"
        initial={
          prefersReducedMotion
            ? false
            : { opacity: 0, scale: 0.9 }
        }
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 1.6,
        }}
      />

      {/* Star particles */}
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute rounded-full"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
            backgroundColor:
              particle.id % 3 === 0
                ? "var(--color-accent)"
                : "var(--color-primary-soft)",
            boxShadow: "0 0 8px currentColor",
          }}
          initial={false}
          animate={
            prefersReducedMotion
              ? {
                  opacity: particle.opacity,
                  y: 0,
                }
              : {
                  opacity: [
                    particle.opacity * 0.4,
                    particle.opacity,
                    particle.opacity * 0.4,
                  ],
                  y: [0, -12, 0],
                }
          }
          transition={{
            duration: prefersReducedMotion
              ? 0
              : particle.duration,
            delay: prefersReducedMotion
              ? 0
              : particle.delay,
            repeat: prefersReducedMotion ? 0 : Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Cinematic edge vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 35%, rgba(5, 5, 9, 0.85) 100%)",
        }}
      />
    </div>
  );
}