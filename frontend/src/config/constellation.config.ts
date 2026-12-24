import type { SkillCategoryId } from "./skills.config";

interface ConstellationNode {
  categoryId: SkillCategoryId;
  angle: number;
  shortLabel: string;
}

const nodes = [
  {
    categoryId: "programming",
    angle: -90,
    shortLabel: "Programming",
  },
  {
    categoryId: "backend",
    angle: -18,
    shortLabel: "Backend",
  },
  {
    categoryId: "frontend",
    angle: 54,
    shortLabel: "Frontend",
  },
  {
    categoryId: "databases",
    angle: 126,
    shortLabel: "Databases",
  },
  {
    categoryId: "tools",
    angle: 198,
    shortLabel: "Tools",
  },
] as const satisfies readonly ConstellationNode[];

export const constellationConfig = {
  identity: {
    initials: "DSR",
    label: "Full Stack",
  },

  canvas: {
    width: 600,
    height: 600,
    centerX: 300,
    centerY: 300,
    orbitRadius: 205,
    centerRadius: 52,
    nodeRadius: 36,
    rings: [90, 145, 205],
  },

  nodes,

  animation: {
    connectionDuration: 1.2,
    nodeDuration: 0.6,
    nodeStagger: 0.12,
    hoverScale: 1.08,
    pulseDuration: 3,
  },

  accessibility: {
    label: "Interactive full stack technology ecosystem",
    respectReducedMotion: true,
  },
} as const;

export type ConstellationConfig =
  typeof constellationConfig;