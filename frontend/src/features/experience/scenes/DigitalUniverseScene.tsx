"use client";

import { particleLayersConfig } from "@/config/particle-layers.config";

import ParticleField from "../effects/ParticleField";
import PointerParallax from "../effects/PointerParallax";

export default function DigitalUniverseScene() {
  return (
    <group name="digital-universe">
      {particleLayersConfig.map((layer) => (
        <group
          key={layer.id}
          name={layer.id}
        >
          <PointerParallax
            strength={layer.parallaxStrength}
          >
            <ParticleField
              countRatio={layer.countRatio}
              spread={layer.spread}
              depth={layer.depth}
              sizeMultiplier={layer.sizeMultiplier}
              opacityMultiplier={layer.opacityMultiplier}
              rotationMultiplier={layer.rotationMultiplier}
              seed={layer.seed}
            />
          </PointerParallax>
        </group>
      ))}
    </group>
  );
}