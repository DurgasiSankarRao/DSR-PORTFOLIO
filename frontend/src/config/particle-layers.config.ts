export const particleLayersConfig = [
  {
    id: "distant-stars",
    countRatio: 0.55,
    spread: 24,
    depth: -5,
    sizeMultiplier: 0.65,
    opacityMultiplier: 0.55,
    rotationMultiplier: 0.35,
    parallaxStrength: 0.35,
    seed: 2026,
  },

  {
    id: "middle-atmosphere",
    countRatio: 0.35,
    spread: 18,
    depth: -1,
    sizeMultiplier: 1,
    opacityMultiplier: 0.85,
    rotationMultiplier: 0.75,
    parallaxStrength: 0.75,
    seed: 2027,
  },

  {
    id: "foreground-particles",
    countRatio: 0.1,
    spread: 12,
    depth: 1,
    sizeMultiplier: 1.4,
    opacityMultiplier: 1,
    rotationMultiplier: 1.2,
    parallaxStrength: 1.25,
    seed: 2028,
  },
] as const;

export type ParticleLayerConfig =
  (typeof particleLayersConfig)[number];