"use client";

import dynamic from "next/dynamic";

import { experienceConfig } from "@/config/experience.config";

import { useDeviceCapabilities } from "./hooks/useDeviceCapabilities";
import ExperienceErrorBoundary from "./canvas/ExperienceErrorBoundary";

const DigitalUniverse = dynamic(
  () => import("./DigitalUniverse"),
  {
    ssr: false,
    loading: () => null,
  }
);

interface LazyDigitalUniverseProps {
  className?: string;
}

export default function LazyDigitalUniverse({
  className = "",
}: LazyDigitalUniverseProps) {
  const {
    isReady,
    canRender3D,
    quality,
  } = useDeviceCapabilities();

  if (
    !experienceConfig.enabled ||
    !isReady ||
    !canRender3D
  ) {
    return null;
  }

  return (
    <ExperienceErrorBoundary fallback={null}>
      <DigitalUniverse
        quality={quality}
        className={className}
      />
    </ExperienceErrorBoundary>
  );
}