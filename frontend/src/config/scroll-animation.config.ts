export const scrollAnimationConfig = {
  enabled: true,

  reveal: {
    duration: 0.9,
    distance: 48,
    stagger: 0.12,
    ease: "power3.out",
    start: "top 85%",
    end: "bottom 15%",
    once: true,
  },

  parallax: {
    distance: 80,
    scrub: 1.2,
    ease: "none",
    start: "top bottom",
    end: "bottom top",
  },

  scale: {
    initial: 0.94,
    final: 1,
    duration: 1,
    ease: "power2.out",
  },

  timeline: {
    duration: 1.2,
    stagger: 0.15,
    ease: "power3.inOut",
  },

  accessibility: {
    respectReducedMotion: true,
    disableParallaxOnTouch: true,
  },

  debug: {
    markers: false,
  },
} as const;

export type ScrollAnimationConfig =
  typeof scrollAnimationConfig;