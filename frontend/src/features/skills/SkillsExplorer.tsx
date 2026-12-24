"use client";

import { useState } from "react";

import TechnologyConstellation from "./TechnologyConstellation";
import TechnologyGrid from "./TechnologyGrid";

import type { SkillFilterId } from "./SkillCategoryFilter";

export default function SkillsExplorer() {
  const [activeCategory, setActiveCategory] =
    useState<SkillFilterId>("all");

  function handleCategoryChange(category: SkillFilterId) {
    setActiveCategory(category);
  }

  return (
    <div className="relative flex min-w-0 flex-col gap-10 sm:gap-12 lg:gap-16">
      {/* Interactive technology constellation */}
      <TechnologyConstellation
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
      />

      {/* Technology exploration grid */}
      <TechnologyGrid
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
      />
    </div>
  );
}