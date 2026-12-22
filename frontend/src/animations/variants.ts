import type { Variants } from "motion/react";
import { animationConfig } from "@/config/animation.config";

const { duration, easing, distance, stagger } = animationConfig;

// Fade animation
export const fadeIn: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: duration.slow,
      ease: [...easing.smooth],
    },
  },
};

// Fade and move upward
export const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: distance.large,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: duration.slow,
      ease: [...easing.entrance],
    },
  },
};

// Fade and move downward
export const fadeDown: Variants = {
  hidden: {
    opacity: 0,
    y: -distance.large,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: duration.slow,
      ease: [...easing.entrance],
    },
  },
};

// Reveal from the left
export const fadeLeft: Variants = {
  hidden: {
    opacity: 0,
    x: -distance.large,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: duration.slow,
      ease: [...easing.entrance],
    },
  },
};

// Reveal from the right
export const fadeRight: Variants = {
  hidden: {
    opacity: 0,
    x: distance.large,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: duration.slow,
      ease: [...easing.entrance],
    },
  },
};

// Scale reveal
export const scaleIn: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.92,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: duration.slow,
      ease: [...easing.smooth],
    },
  },
};

// Cinematic text reveal
export const cinematicReveal: Variants = {
  hidden: {
    opacity: 0,
    y: distance.cinematic,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: duration.cinematic,
      ease: [...easing.entrance],
    },
  },
};

// Staggered child animations
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger.normal,
    },
  },
};

// Cinematic staggered animations
export const cinematicContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger.cinematic,
    },
  },
};

// Reduced-motion alternative
export const reducedMotionVariant: Variants = {
  hidden: {
    opacity: 1,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: duration.instant,
    },
  },
};