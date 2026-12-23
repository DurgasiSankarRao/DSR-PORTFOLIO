"use client";

import { useRef, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";

import {
  MathUtils,
  type Group,
} from "three";

import { experienceConfig } from "@/config/experience.config";

import { useSharedExperiencePointer } from "../ExperiencePointerContext";

interface PointerParallaxProps {
  children: ReactNode;
  strength?: number;
}

export default function PointerParallax({
  children,
  strength = 1,
}: PointerParallaxProps) {
  const groupRef = useRef<Group>(null);

  const pointerRef = useSharedExperiencePointer();

  useFrame((_, delta) => {
    const group = groupRef.current;

    if (!group) {
      return;
    }

    const pointer = pointerRef.current;

    const isActive =
      experienceConfig.interaction.enabled &&
      pointer.isActive;

    const sensitivity =
      experienceConfig.interaction.pointerSensitivity *
      strength;

    const damping =
      experienceConfig.interaction.damping * 60;

    const safeDelta = Math.min(delta, 0.05);

    const targetX = isActive
      ? pointer.x * sensitivity
      : 0;

    const targetY = isActive
      ? pointer.y * sensitivity
      : 0;

    group.position.x = MathUtils.damp(
      group.position.x,
      targetX,
      damping,
      safeDelta
    );

    group.position.y = MathUtils.damp(
      group.position.y,
      targetY,
      damping,
      safeDelta
    );

    group.rotation.y = MathUtils.damp(
      group.rotation.y,
      targetX * 0.15,
      damping,
      safeDelta
    );

    group.rotation.x = MathUtils.damp(
      group.rotation.x,
      -targetY * 0.15,
      damping,
      safeDelta
    );
  });

  return (
    <group ref={groupRef} name="pointer-parallax">
      {children}
    </group>
  );
}