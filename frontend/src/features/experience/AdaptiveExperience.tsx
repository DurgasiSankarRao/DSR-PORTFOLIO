"use client";

import type { ReactNode } from "react";

import {
  experienceConfig,
  type ExperienceQuality,
} from "@/config/experience.config";

import ExperienceCanvas from "./canvas/ExperienceCanvas";

import { ExperienceQualityProvider } from "./ExperienceQualityContext";
import { ExperiencePointerProvider } from "./ExperiencePointerContext";

interface AdaptiveExperienceProps {
  children: ReactNode;
  quality: ExperienceQuality;
  className?: string;
}

export default function AdaptiveExperience({
  children,
  quality,
  className = "",
}: AdaptiveExperienceProps) {
  if (!experienceConfig.enabled) {
    return null;
  }

  return (
    <ExperienceCanvas
      quality={quality}
      className={className}
    >
      <ExperienceQualityProvider quality={quality}>
        <ExperiencePointerProvider>
          {children}
        </ExperiencePointerProvider>
      </ExperienceQualityProvider>
    </ExperienceCanvas>
  );
}