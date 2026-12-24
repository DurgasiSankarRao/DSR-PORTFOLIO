"use client";

import type { CSSProperties } from "react";

import {
  skillsConfig,
  type SkillCategoryId,
} from "@/config/skills.config";

import SkillCategoryIcon from "./SkillCategoryIcon";

export type SkillFilterId = "all" | SkillCategoryId;

interface SkillCategoryFilterProps {
  activeCategory: SkillFilterId;
  onCategoryChange: (category: SkillFilterId) => void;
}

const totalTechnologies = skillsConfig.categories.reduce(
  (total, category) => total + category.technologies.length,
  0,
);

export default function SkillCategoryFilter({
  activeCategory,
  onCategoryChange,
}: SkillCategoryFilterProps) {
  return (
    <div
      role="group"
      aria-label="Filter technologies by category"
      className="flex flex-wrap items-center gap-2 sm:gap-3"
    >
      {/* All technologies filter */}
      <button
        type="button"
        aria-pressed={activeCategory === "all"}
        onClick={() => onCategoryChange("all")}
        className={`group inline-flex min-h-11 items-center justify-center gap-2.5 rounded-xl border px-4 py-3 transition-all duration-300 ${
          activeCategory === "all"
            ? "border-[#7955FF]/60 bg-[#7955FF]/15 text-[var(--color-text)] shadow-[0_0_24px_rgba(121,85,255,0.12)]"
            : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:border-[#7955FF]/40"
        }`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-4 shrink-0 text-[#A895FF]"
        >
          <path d="m12 3 9 5-9 5-9-5 9-5Z" />
          <path d="m3 12 9 5 9-5" />
          <path d="m3 16 9 5 9-5" />
        </svg>

        <span className="text-sm font-medium">
          All Technologies
        </span>

        <span className="rounded-md bg-[#7955FF]/15 px-1.5 py-0.5 font-mono text-[10px] text-[#A895FF]">
          {totalTechnologies}
        </span>
      </button>

      {/* Individual category filters */}
      {skillsConfig.categories.map((category) => {
        const isActive = activeCategory === category.id;

        const categoryStyle = {
          "--category-color": category.color,
        } as CSSProperties;

        return (
          <button
            key={category.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onCategoryChange(category.id)}
            style={categoryStyle}
            className={`group inline-flex min-h-11 items-center justify-center gap-2.5 rounded-xl border px-4 py-3 transition-all duration-300 ${
              isActive
                ? "border-[var(--category-color)]/50 bg-[var(--category-color)]/10 text-[var(--color-text)]"
                : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:border-[var(--category-color)]/40"
            }`}
          >
            <SkillCategoryIcon
              name={category.icon}
              className="!size-4 text-[var(--category-color)]"
            />

            <span className="text-sm font-medium">
              {category.label}
            </span>

            <span className="rounded-md bg-[var(--category-color)]/10 px-1.5 py-0.5 font-mono text-[10px] text-[var(--category-color)]">
              {category.technologies.length}
            </span>
          </button>
        );
      })}
    </div>
  );
}