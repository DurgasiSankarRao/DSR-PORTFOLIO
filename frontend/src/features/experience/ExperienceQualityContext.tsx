"use client";

import {
  createContext,
  useContext,
  type ReactNode,
} from "react";

import type { ExperienceQuality } from "@/config/experience.config";

const ExperienceQualityContext =
  createContext<ExperienceQuality>("medium");

interface ExperienceQualityProviderProps {
  quality: ExperienceQuality;
  children: ReactNode;
}

export function ExperienceQualityProvider({
  quality,
  children,
}: ExperienceQualityProviderProps) {
  return (
    <ExperienceQualityContext.Provider value={quality}>
      {children}
    </ExperienceQualityContext.Provider>
  );
}

export function useExperienceQuality(): ExperienceQuality {
  return useContext(ExperienceQualityContext);
}