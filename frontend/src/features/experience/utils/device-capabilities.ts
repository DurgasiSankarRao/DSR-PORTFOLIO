import type { ExperienceQuality } from "@/config/experience.config";

export interface DeviceCapabilities {
  supportsWebGL: boolean;
  prefersReducedMotion: boolean;
  isCoarsePointer: boolean;
  devicePixelRatio: number;
  hardwareConcurrency: number;
  recommendedQuality: ExperienceQuality;
}

export function detectDeviceCapabilities(): DeviceCapabilities {
  if (typeof window === "undefined") {
    return {
      supportsWebGL: false,
      prefersReducedMotion: false,
      isCoarsePointer: false,
      devicePixelRatio: 1,
      hardwareConcurrency: 1,
      recommendedQuality: "low",
    };
  }

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const isCoarsePointer = window.matchMedia(
    "(pointer: coarse)"
  ).matches;

  const devicePixelRatio = window.devicePixelRatio || 1;

  const hardwareConcurrency =
    navigator.hardwareConcurrency || 1;

  let supportsWebGL = false;

  try {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2");

    supportsWebGL = context !== null;

    if (context) {
      context
        .getExtension("WEBGL_lose_context")
        ?.loseContext();
    }
  } catch {
    supportsWebGL = false;
  }

  let recommendedQuality: ExperienceQuality = "medium";

  if (
    !supportsWebGL ||
    prefersReducedMotion ||
    hardwareConcurrency <= 4
  ) {
    recommendedQuality = "low";
  } else if (isCoarsePointer) {
    recommendedQuality = "low";
  } else if (hardwareConcurrency >= 8) {
    recommendedQuality = "high";
  }

  return {
    supportsWebGL,
    prefersReducedMotion,
    isCoarsePointer,
    devicePixelRatio,
    hardwareConcurrency,
    recommendedQuality,
  };
}