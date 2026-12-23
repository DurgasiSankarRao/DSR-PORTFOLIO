"use client";

import { useEffect, useState } from "react";

import {
  detectDeviceCapabilities,
  type DeviceCapabilities,
} from "../utils/device-capabilities";

export function useDeviceCapabilities() {
  const [capabilities, setCapabilities] =
    useState<DeviceCapabilities | null>(null);

  useEffect(() => {
    let frameId: number | null = null;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const pointerPreference = window.matchMedia(
      "(pointer: coarse)"
    );

    function updateCapabilities() {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }

      frameId = window.requestAnimationFrame(() => {
        setCapabilities(detectDeviceCapabilities());
        frameId = null;
      });
    }

    updateCapabilities();

    motionPreference.addEventListener(
      "change",
      updateCapabilities
    );

    pointerPreference.addEventListener(
      "change",
      updateCapabilities
    );

    return () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }

      motionPreference.removeEventListener(
        "change",
        updateCapabilities
      );

      pointerPreference.removeEventListener(
        "change",
        updateCapabilities
      );
    };
  }, []);

  return {
    capabilities,

    isReady: capabilities !== null,

    canRender3D:
      capabilities?.supportsWebGL === true &&
      capabilities.prefersReducedMotion === false,

    quality:    
      capabilities?.recommendedQuality ?? "low",
  };
}