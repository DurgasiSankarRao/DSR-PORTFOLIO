"use client";

import { useEffect, useRef } from "react";

import type { CSSProperties } from "react";

import {
  motion,
  useAnimationControls,
} from "motion/react";

import { constellationConfig } from "@/config/constellation.config";

import { useMotionPreference } from "@/hooks/useMotionPreference";

import type { SkillCategory } from "@/config/skills.config";
import type { ConstellationPoint } from "@/lib/constellation";

import SkillCategoryIcon from "./SkillCategoryIcon";

interface ConstellationNodeProps {
  category: SkillCategory;
  shortLabel: string;
  position: ConstellationPoint;
  index: number;
  isActive: boolean;
  isDimmed: boolean;
  onSelect: () => void;
}

const { canvas, animation } = constellationConfig;

export default function ConstellationNode({
  category,
  shortLabel,
  position,
  index,
  isActive,
  isDimmed,
  onSelect,
}: ConstellationNodeProps) {
  const shouldReduceMotion = useMotionPreference();

  const entranceControls = useAnimationControls();

  const hasPlayedEntrance = useRef(false);

  const diameter = canvas.nodeRadius * 2;

  useEffect(() => {
    if (shouldReduceMotion) {
      entranceControls.stop();

      entranceControls.set({
        opacity: 1,
        scale: 1,
      });

      return;
    }

    if (hasPlayedEntrance.current) {
      return;
    }

    hasPlayedEntrance.current = true;

    entranceControls.set({
      opacity: 0,
      scale: 0.8,
    });

    void entranceControls.start({
      opacity: 1,
      scale: 1,
      transition: {
        duration: animation.nodeDuration,
        delay: index * animation.nodeStagger,
        ease: [0.22, 1, 0.36, 1],
      },
    });
  }, [
    shouldReduceMotion,
    entranceControls,
    index,
  ]);

  const nodeStyle = {
    "--node-color": category.color,
    "--node-shadow": isActive
      ? `0 0 28px ${category.color}30`
      : `0 0 12px ${category.color}10`,

    left: `${(position.x / canvas.width) * 100}%`,
    top: `${(position.y / canvas.height) * 100}%`,
    width: `${(diameter / canvas.width) * 100}%`,
    height: `${(diameter / canvas.height) * 100}%`,
  } as CSSProperties;

  return (
    <div
      style={nodeStyle}
      className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
    >
      {/* Hydration-safe entrance animation */}
      <motion.div
        initial={{
          opacity: 1,
          scale: 1,
        }}
        animate={entranceControls}
        className="size-full"
      >
        <motion.button
          type="button"
          tabIndex={0}
          aria-label={`${category.label}, ${category.technologies.length} technologies`}
          aria-pressed={isActive}
          onClick={onSelect}
          initial={false}
          animate={{
            opacity: isDimmed ? 0.55 : 1,
            scale: 1,
          }}
          whileHover={
            shouldReduceMotion
              ? undefined
              : {
                  scale: animation.hoverScale,
                  opacity: 1,
                }
          }
          whileTap={
            shouldReduceMotion
              ? undefined
              : {
                  scale: 0.95,
                }
          }
          transition={{
            scale: {
              duration: shouldReduceMotion ? 0 : 0.2,
              ease: [0.22, 1, 0.36, 1],
            },
            opacity: {
              duration: shouldReduceMotion ? 0 : 0.3,
            },
          }}
          className={`group relative isolate flex size-full items-center justify-center rounded-full border bg-[var(--color-surface)] shadow-[var(--node-shadow)] transition-[border-color,box-shadow] duration-300 ${
            isActive
              ? "border-[var(--node-color)]"
              : "border-[var(--node-color)]/40 hover:border-[var(--node-color)]"
          }`}
        >
          {/* Brand-colored ambient glow */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 rounded-full"
            style={{
              background: `radial-gradient(circle at 35% 25%, ${category.color}25, transparent 80%)`,
            }}
          />

          {/* Category icon */}
          <SkillCategoryIcon
            name={category.icon}
            className="!size-[42%] text-[var(--node-color)]"
          />

          {/* Technology count */}
          <span
            aria-hidden="true"
            className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full border bg-[var(--color-background)] font-mono text-[10px] text-[var(--node-color)] sm:size-6 sm:text-xs"
            style={{
              borderColor: `${category.color}60`,
            }}
          >
            {category.technologies.length}
          </span>
        </motion.button>
      </motion.div>

      {/* Category label */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap text-center font-mono text-[clamp(0.5rem,1.2vw,0.75rem)] font-medium transition-colors duration-300 ${
          isActive
            ? "text-[var(--node-color)]"
            : "text-[var(--color-text-secondary)]"
        }`}
      >
        {shortLabel}
      </span>
    </div>
  );
}