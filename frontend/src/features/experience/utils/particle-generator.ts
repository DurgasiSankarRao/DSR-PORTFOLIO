import { Color } from "three";

import { experienceConfig } from "@/config/experience.config";

export interface ParticleData {
  positions: Float32Array;
  colors: Float32Array;
  count: number;
}

function createSeededRandom(seed: number) {
  let state = seed >>> 0;

  return function random(): number {
    state =
      (Math.imul(1664525, state) + 1013904223) >>> 0;

    return state / 4294967296;
  };
}

export function generateParticleData(
  count: number,
  spread: number = experienceConfig.particles.spread,
  seed: number = 2026
): ParticleData {
  const random = createSeededRandom(seed);

  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  const palette = [
    new Color(experienceConfig.colors.primary),
    new Color(experienceConfig.colors.secondary),
    new Color(experienceConfig.colors.highlight),
    new Color(experienceConfig.colors.white),
  ];

  for (let index = 0; index < count; index++) {
    const offset = index * 3;

    positions[offset] =
      (random() - 0.5) * spread;

    positions[offset + 1] =
      (random() - 0.5) * spread;

    positions[offset + 2] =
      (random() - 0.5) * spread;

    const color =
      palette[Math.floor(random() * palette.length)];

    const brightness = 0.4 + random() * 0.6;

    colors[offset] = color.r * brightness;
    colors[offset + 1] = color.g * brightness;
    colors[offset + 2] = color.b * brightness;
  }

  return {
    positions,
    colors,
    count,
  };
}