export const animationConfig = {
  duration: {
    instant: 0,
    fast: 0.15,
    normal: 0.3,
    medium: 0.45,
    slow: 0.6,
    cinematic: 1.2,
    entrance: 3,
    entranceExit: 1,
    heroReveal: 1.2,
  },

  easing: {
    standard: [0.4, 0, 0.2, 1],
    smooth: [0.22, 1, 0.36, 1],
    entrance: [0.16, 1, 0.3, 1],
    exit: [0.4, 0, 1, 1],
    cinematic: [0.65, 0, 0.35, 1],
  },

  stagger: {
    fast: 0.04,
    normal: 0.08,
    slow: 0.12,
    cinematic: 0.18,
  },

  distance: {
    small: 8,
    medium: 16,
    large: 32,
    cinematic: 64,
  },

  spring: {
    gentle: {
      stiffness: 120,
      damping: 20,
      mass: 1,
    },

    responsive: {
      stiffness: 260,
      damping: 24,
      mass: 0.8,
    },

    cinematic: {
      stiffness: 80,
      damping: 18,
      mass: 1.2,
    },
  },
} as const;

export type AnimationConfig = typeof animationConfig;