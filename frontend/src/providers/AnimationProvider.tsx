"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { animationConfig } from "@/config/animation.config";

interface AnimationProviderProps {
  children: ReactNode;
}

export default function AnimationProvider({
  children,
}: AnimationProviderProps) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{
        duration: animationConfig.duration.normal,
        ease: [...animationConfig.easing.smooth],
      }}
    >
      {children}
    </MotionConfig>
  );
}