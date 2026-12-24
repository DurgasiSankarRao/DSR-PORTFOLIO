"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import { skillsConfig } from "@/config/skills.config";

import SkillCategoryFilter, {
  type SkillFilterId,
} from "./SkillCategoryFilter";

import TechnologyCard from "./TechnologyCard";

interface TechnologyGridProps {
  activeCategory: SkillFilterId;
  onCategoryChange: (category: SkillFilterId) => void;
}

const allTechnologies = skillsConfig.categories.flatMap(
  (category) =>
    category.technologies.map((technology) => ({
      technology,
      category,
    })),
);

export default function TechnologyGrid({
  activeCategory,
  onCategoryChange,
}: TechnologyGridProps) {
  const shouldReduceMotion = useReducedMotion();

  const filteredTechnologies =
    activeCategory === "all"
      ? allTechnologies
      : allTechnologies.filter(
          ({ category }) => category.id === activeCategory,
        );

  const activeCategoryLabel =
    activeCategory === "all"
      ? "All Technologies"
      : skillsConfig.categories.find(
          (category) => category.id === activeCategory,
        )?.label ?? "Technologies";

  return (
    <div className="relative flex min-w-0 flex-col gap-6 sm:gap-8">
      {/* Category filters */}
      <SkillCategoryFilter
        activeCategory={activeCategory}
        onCategoryChange={onCategoryChange}
      />

      {/* Results information */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border)] pb-4">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-[var(--color-primary-soft)] shadow-[0_0_12px_rgba(168,149,255,0.5)]"
          />

          <span className="font-mono text-xs uppercase tracking-wider text-[var(--color-text-secondary)]">
            {activeCategoryLabel}
          </span>
        </div>

        <p
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="font-mono text-xs text-[var(--color-text-muted)]"
        >
          Showing{" "}
          <span className="text-[var(--color-primary-soft)]">
            {filteredTechnologies.length}
          </span>{" "}
          of {allTechnologies.length} technologies
        </p>
      </div>

      {/* Animated technology grid */}
      <motion.div
        layout={!shouldReduceMotion}
        className="relative grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4"
      >
        <AnimatePresence
          initial={false}
          mode="popLayout"
        >
          {filteredTechnologies.map(
            ({ technology, category }) => (
              <motion.div
                key={technology.id}
                layout={!shouldReduceMotion}
                initial={
                  shouldReduceMotion
                    ? false
                    : {
                        opacity: 0,
                        scale: 0.96,
                        y: 12,
                      }
                }
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: 0,
                }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : {
                        opacity: 0,
                        scale: 0.96,
                        y: -8,
                      }
                }
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.3,
                  ease: [0.22, 1, 0.36, 1],
                  layout: {
                    duration: shouldReduceMotion ? 0 : 0.4,
                  },
                }}
                className="min-w-0"
              >
                <TechnologyCard
                  technology={technology}
                  category={category}
                />
              </motion.div>
            ),
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}