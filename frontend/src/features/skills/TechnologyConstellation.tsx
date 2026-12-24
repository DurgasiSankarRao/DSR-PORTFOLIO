"use client";

import { constellationConfig } from "@/config/constellation.config";
import { skillsConfig } from "@/config/skills.config";

import { getConstellationNodes } from "@/lib/constellation";

import ConstellationConnections from "./ConstellationConnections";
import ConstellationCore from "./ConstellationCore";
import ConstellationNode from "./ConstellationNode";

import type { SkillFilterId } from "./SkillCategoryFilter";

interface TechnologyConstellationProps {
  activeCategory: SkillFilterId;
  onCategoryChange: (category: SkillFilterId) => void;
}

const nodes = getConstellationNodes();

const totalTechnologies = skillsConfig.categories.reduce(
  (total, category) => total + category.technologies.length,
  0,
);

export default function TechnologyConstellation({
  activeCategory,
  onCategoryChange,
}: TechnologyConstellationProps) {
  return (
    <div className="relative isolate overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:p-6 lg:p-8">
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(121, 85, 255, 0.09), transparent 65%)",
        }}
      />

      {/* Technical dot pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.05]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #A895FF 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage:
            "radial-gradient(ellipse at center, black, transparent 85%)",
        }}
      />

      {/* Constellation header */}
      <div className="relative flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-[#40DFFF] shadow-[0_0_12px_rgba(64,223,255,0.5)]"
          />

          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-secondary)] sm:text-xs">
            Technology Constellation
          </span>
        </div>

        <span className="rounded-md border border-[#7955FF]/20 bg-[#7955FF]/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#A895FF]">
          Interactive
        </span>
      </div>

      {/* Interactive constellation canvas */}
      <div
        role="group"
        aria-label={constellationConfig.accessibility.label}
        className="relative mx-auto hidden aspect-square w-full max-w-[600px] min-[480px]:block"
      >
        {/* Orbital rings and connections */}
        <ConstellationConnections
          activeCategory={activeCategory}
        />

        {/* Central identity */}
        <ConstellationCore
          isActive={activeCategory === "all"}
          onSelect={() => onCategoryChange("all")}
        />

        {/* Technology domain nodes */}
        {nodes.map((node, index) => {
          const category = skillsConfig.categories.find(
            (item) => item.id === node.categoryId,
          );

          if (!category) {
            return null;
          }

          return (
            <ConstellationNode
              key={node.categoryId}
              category={category}
              shortLabel={node.shortLabel}
              position={node.position}
              index={index}
              isActive={activeCategory === category.id}
              isDimmed={
                activeCategory !== "all" &&
                activeCategory !== category.id
              }
              onSelect={() =>
                onCategoryChange(category.id)
              }
            />
          );
        })}
      </div>

      {/* Compact mobile alternative */}
      <div className="flex flex-col items-center gap-4 py-10 text-center min-[480px]:hidden">
        <div className="flex size-24 flex-col items-center justify-center rounded-full border border-[#A895FF]/60 bg-[#7955FF]/10 shadow-[0_0_32px_rgba(121,85,255,0.15)]">
          <span className="text-2xl font-semibold tracking-wider text-[var(--color-text)]">
            {constellationConfig.identity.initials}
          </span>

          <span className="font-mono text-[10px] uppercase tracking-wider text-[#A895FF]">
            {constellationConfig.identity.label}
          </span>
        </div>

        <p className="max-w-xs text-sm leading-relaxed text-[var(--color-text-secondary)]">
          Explore my connected technology ecosystem using
          the category filters.
        </p>
      </div>

      {/* Constellation footer */}
      <div className="relative flex flex-col items-center gap-3 border-t border-[var(--color-border)] pt-5 text-center">
        <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] sm:gap-3 sm:text-xs">
          <span>
            <span className="text-[#A895FF]">
              {skillsConfig.categories.length}
            </span>{" "}
            Domains
          </span>

          <span aria-hidden="true">/</span>

          <span>
            <span className="text-[#40DFFF]">
              {totalTechnologies}
            </span>{" "}
            Technologies
          </span>

          <span aria-hidden="true">/</span>

          <span>One Ecosystem</span>
        </div>

        <p className="hidden text-xs text-[var(--color-text-secondary)] min-[480px]:block">
          Select a domain to explore its technologies.
          Select DSR to reset.
        </p>
      </div>
    </div>
  );
}