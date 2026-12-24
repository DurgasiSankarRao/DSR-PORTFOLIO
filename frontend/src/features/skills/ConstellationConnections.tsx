"use client";

import { useEffect, useRef } from "react";

import {
  motion,
  useAnimationControls,
} from "motion/react";

import { constellationConfig } from "@/config/constellation.config";
import { skillsConfig } from "@/config/skills.config";

import { useMotionPreference } from "@/hooks/useMotionPreference";

import {
  getConnectionEndpoints,
  getConstellationNodes,
} from "@/lib/constellation";

import type { SkillFilterId } from "./SkillCategoryFilter";

interface ConstellationConnectionsProps {
  activeCategory: SkillFilterId;
}

const { canvas, animation } = constellationConfig;

const center = {
  x: canvas.centerX,
  y: canvas.centerY,
};

const nodes = getConstellationNodes();

const connectionVariants = {
  hidden: {
    pathLength: 0,
  },

  visible: (index: number) => ({
    pathLength: 1,

    transition: {
      pathLength: {
        duration: animation.connectionDuration,
        delay: index * animation.nodeStagger,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  }),
};

export default function ConstellationConnections({
  activeCategory,
}: ConstellationConnectionsProps) {
  const shouldReduceMotion = useMotionPreference();

  const connectionControls = useAnimationControls();

  const hasPlayedEntrance = useRef(false);

  useEffect(() => {
    if (shouldReduceMotion) {
      connectionControls.stop();

      connectionControls.set({
        pathLength: 1,
      });

      return;
    }

    if (hasPlayedEntrance.current) {
      return;
    }

    hasPlayedEntrance.current = true;

    connectionControls.set("hidden");

    void connectionControls.start("visible");
  }, [shouldReduceMotion, connectionControls]);

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${canvas.width} ${canvas.height}`}
      className="pointer-events-none absolute inset-0 size-full"
      fill="none"
    >
      {/* Orbital rings */}
      {canvas.rings.map((radius, index) => (
        <circle
          key={radius}
          cx={center.x}
          cy={center.y}
          r={radius}
          stroke="#7955FF"
          strokeWidth="1"
          strokeOpacity={0.18 - index * 0.04}
          strokeDasharray={
            index === 2 ? "4 8" : undefined
          }
        />
      ))}

      {/* Central ambient rings */}
      <circle
        cx={center.x}
        cy={center.y}
        r={canvas.centerRadius + 12}
        stroke="#A895FF"
        strokeWidth="1"
        strokeOpacity="0.16"
      />

      <circle
        cx={center.x}
        cy={center.y}
        r={canvas.centerRadius + 24}
        stroke="#7955FF"
        strokeWidth="1"
        strokeOpacity="0.08"
      />

      {/* Technology domain connections */}
      {nodes.map((node, index) => {
        const category = skillsConfig.categories.find(
          (item) => item.id === node.categoryId,
        );

        if (!category) {
          return null;
        }

        const isActive =
          activeCategory === "all" ||
          activeCategory === category.id;

        const connection = getConnectionEndpoints(
          center,
          node.position,
          canvas.centerRadius,
          canvas.nodeRadius,
        );

        return (
          <g key={node.categoryId}>
            {/* Subtle connection glow */}
            <motion.line
              x1={connection.start.x}
              y1={connection.start.y}
              x2={connection.end.x}
              y2={connection.end.y}
              stroke={category.color}
              strokeWidth="7"
              initial={false}
              animate={{
                opacity: isActive ? 0.06 : 0.015,
              }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.3,
              }}
            />

            {/* Main connection opacity controller */}
            <motion.g
              initial={false}
              animate={{
                opacity: isActive ? 0.65 : 0.12,
              }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.3,
              }}
            >
              {/* Hydration-safe animated connection */}
              <motion.line
                x1={connection.start.x}
                y1={connection.start.y}
                x2={connection.end.x}
                y2={connection.end.y}
                stroke={category.color}
                strokeWidth="1.5"
                strokeLinecap="round"
                initial={{ pathLength: 1 }}
                animate={connectionControls}
                variants={connectionVariants}
                custom={index}
              />
            </motion.g>

            {/* Connection midpoint indicator */}
            <motion.circle
              cx={
                (connection.start.x + connection.end.x) / 2
              }
              cy={
                (connection.start.y + connection.end.y) / 2
              }
              r="2.5"
              fill={category.color}
              initial={false}
              animate={{
                opacity: isActive ? 0.9 : 0.15,
              }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.3,
              }}
            />
          </g>
        );
      })}
    </svg>
  );
}