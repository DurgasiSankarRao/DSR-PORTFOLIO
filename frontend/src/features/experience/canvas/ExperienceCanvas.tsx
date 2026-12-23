"use client";

import {
  useCallback,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { Canvas } from "@react-three/fiber";

import {
  experienceConfig,
  type ExperienceQuality,
} from "@/config/experience.config";

import { usePageVisibility } from "../hooks/usePageVisibility";
import { useViewportVisibility } from "../hooks/useViewportVisibility";

import ExperienceErrorBoundary from "./ExperienceErrorBoundary";
import ContextLossHandler from "./ContextLossHandler";

interface ExperienceCanvasProps {
  children: ReactNode;
  quality?: ExperienceQuality;
  className?: string;
}

export default function ExperienceCanvas({
  children,
  quality = "medium",
  className = "",
}: ExperienceCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const isPageVisible = usePageVisibility();

  const isInViewport = useViewportVisibility(
    containerRef,
    {
      rootMargin: "100px",
      threshold: 0,
    }
  );

  const [hasContextLost, setHasContextLost] =
    useState(false);

  const qualitySettings =
    experienceConfig.quality[quality];

  const shouldRender =
    isInViewport &&
    (
      isPageVisible ||
      !experienceConfig.accessibility.pauseWhenHidden
    );

  const handleContextLost = useCallback(() => {
    setHasContextLost(true);
  }, []);

  if (!experienceConfig.enabled || hasContextLost) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <ExperienceErrorBoundary fallback={null}>
        <Canvas
          camera={{
            position: experienceConfig.camera.position,
            fov: experienceConfig.camera.fov,
            near: experienceConfig.camera.near,
            far: experienceConfig.camera.far,
          }}
          dpr={qualitySettings.dpr}
          gl={{
            alpha: experienceConfig.renderer.alpha,
            antialias: qualitySettings.antialias,
            powerPreference:
              experienceConfig.renderer.powerPreference,
          }}
          frameloop={
            shouldRender ? "always" : "never"
          }
          fallback={null}
          style={{
            width: "100%",
            height: "100%",
            background: "transparent",
          }}
        >
          <ContextLossHandler
            onContextLost={handleContextLost}
          />

          {children}
        </Canvas>
      </ExperienceErrorBoundary>
    </div>
  );
}