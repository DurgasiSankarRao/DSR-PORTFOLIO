import type { CSSProperties } from "react";

import type {
  SkillCategory,
  SkillTechnology,
} from "@/config/skills.config";

import TechnologyIcon from "./TechnologyIcon";

interface TechnologyCardProps {
  technology: SkillTechnology;
  category: SkillCategory;
}

export default function TechnologyCard({
  technology,
  category,
}: TechnologyCardProps) {
  const cardStyle = {
    "--technology-color": technology.color,
  } as CSSProperties;

  return (
    <article
      style={cardStyle}
      className="group relative isolate flex h-full min-h-[220px] min-w-0 flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-[var(--technology-color)]/40 sm:p-6"
    >
      {/* Brand-colored ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle at 15% 10%, ${technology.color}18, transparent 65%)`,
        }}
      />

      {/* Decorative corner accent */}
      <div
        aria-hidden="true"
        className="absolute right-0 top-0 size-20 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `linear-gradient(225deg, ${technology.color}12, transparent 60%)`,
        }}
      />

      {/* Technology logo */}
      <div className="relative flex items-start justify-between gap-3">
        <div
          className="flex size-16 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105"
          style={{
            backgroundColor: `${technology.color}0D`,
            borderColor: `${technology.color}20`,
          }}
        >
          <TechnologyIcon
            technology={technology.id}
            className="!size-10"
          />
        </div>

        {/* Decorative technical indicator */}
        <div
          aria-hidden="true"
          className="flex items-center gap-1.5"
        >
          <span
            className="size-1.5 rounded-full"
            style={{
              backgroundColor: technology.color,
              boxShadow: `0 0 10px ${technology.color}50`,
            }}
          />

          <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--color-text-muted)]">
            Tech
          </span>
        </div>
      </div>

      {/* Technology information */}
      <div className="mt-5 flex flex-1 flex-col gap-2">
        <span
          className="font-mono text-[10px] uppercase tracking-wider"
          style={{ color: category.color }}
        >
          {category.label}
        </span>

        <h3 className="text-lg font-semibold text-[var(--color-text)] sm:text-xl">
          {technology.name}
        </h3>

        <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
          {technology.description}
        </p>
      </div>

      {/* Animated brand accent */}
      <div
        aria-hidden="true"
        className="mt-5 h-0.5 w-8 rounded-full transition-all duration-500 group-hover:w-16"
        style={{
          background: `linear-gradient(90deg, ${technology.color}, ${technology.color}30)`,
        }}
      />
    </article>
  );
}