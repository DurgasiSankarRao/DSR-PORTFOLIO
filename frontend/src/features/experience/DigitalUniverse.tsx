"use client";

import type { ExperienceQuality } from "@/config/experience.config";

import AdaptiveExperience from "./AdaptiveExperience";
import DigitalUniverseScene from "./scenes/DigitalUniverseScene";

interface DigitalUniverseProps {
  quality: ExperienceQuality;
  className?: string;
}

export default function DigitalUniverse({
  quality,
  className = "",
}: DigitalUniverseProps) {
  return (
    <AdaptiveExperience
      quality={quality}
      className={className}
    >
      <DigitalUniverseScene />
    </AdaptiveExperience>
  );
}