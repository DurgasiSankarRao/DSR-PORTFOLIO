"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";

import {
  AdditiveBlending,
  type Points,
  type ShaderMaterial,
} from "three";

import { experienceConfig } from "@/config/experience.config";

import { useExperienceQuality } from "../ExperienceQualityContext";
import { generateParticleData } from "../utils/particle-generator";

import {
  particleVertexShader,
  particleFragmentShader,
} from "../materials/particle-shaders";

interface ParticleFieldProps {
  countRatio?: number;
  spread?: number;
  depth?: number;
  sizeMultiplier?: number;
  opacityMultiplier?: number;
  rotationMultiplier?: number;
  seed?: number;
}

export default function ParticleField({
  countRatio = 1,
  spread = experienceConfig.particles.spread,
  depth = 0,
  sizeMultiplier = 1,
  opacityMultiplier = 1,
  rotationMultiplier = 1,
  seed = 2026,
}: ParticleFieldProps) {
  const pointsRef = useRef<Points>(null);
  const materialRef = useRef<ShaderMaterial>(null);

  const quality = useExperienceQuality();

  const particleCount = Math.max(
    1,
    Math.floor(
      experienceConfig.quality[quality].particleCount *
        countRatio
    )
  );

  const particleData = useMemo(
    () =>
      generateParticleData(
        particleCount,
        spread,
        seed
      ),
    [particleCount, spread, seed]
  );

  const uniforms = useMemo(
    () => ({
      uSize: {
        value:
          experienceConfig.particles.size *
          1200 *
          sizeMultiplier,
      },

      uPixelRatio: {
        value: 1,
      },

      uOpacity: {
        value:
          experienceConfig.particles.opacity *
          opacityMultiplier,
      },
    }),
    [sizeMultiplier, opacityMultiplier]
  );

  useFrame(({ gl }, delta) => {
    const points = pointsRef.current;
    const material = materialRef.current;

    if (material) {
      material.uniforms.uPixelRatio.value =
        gl.getPixelRatio();
    }

    if (!points) {
      return;
    }

    const safeDelta = Math.min(delta, 0.05);

    const rotationSpeed =
      experienceConfig.particles.rotationSpeed *
      rotationMultiplier;

    points.rotation.y +=
      safeDelta * rotationSpeed;

    points.rotation.x +=
      safeDelta * rotationSpeed * 0.35;
  });

  return (
    <group position={[0, 0, depth]}>
      <points ref={pointsRef}>
        <bufferGeometry
          key={`${particleCount}-${spread}-${seed}`}
        >
          <bufferAttribute
            attach="attributes-position"
            args={[particleData.positions, 3]}
          />

          <bufferAttribute
            attach="attributes-color"
            args={[particleData.colors, 3]}
          />
        </bufferGeometry>

        <shaderMaterial
          ref={materialRef}
          uniforms={uniforms}
          vertexShader={particleVertexShader}
          fragmentShader={particleFragmentShader}
          transparent
          depthWrite={false}
          blending={AdditiveBlending}
        />
      </points>
    </group>
  );
}