"use client";

import type { CSSProperties } from "react";

import {
  projectsConfig,
  type ProjectDefinition,
} from "@/config/projects.config";

import ProjectIcon from "./ProjectIcon";
import ProjectTechnologyTags from "./ProjectTechnologyTags";

interface FeaturedProjectCardProps {
  project: ProjectDefinition;
  onExplore: () => void;
}

export default function FeaturedProjectCard({
  project,
  onExplore,
}: FeaturedProjectCardProps) {
  const accentStyle = {
    "--project-color": project.color,
    "--project-surface": `${project.color}0D`,
    "--project-border": `${project.color}26`,
    "--project-hover-border": `${project.color}55`,
    "--project-glow": `${project.color}0F`,
  } as CSSProperties;

  return (
    <article
      style={accentStyle}
      className="
        group relative flex h-full min-w-0
        flex-col gap-3 overflow-hidden
        rounded-2xl
        border border-[var(--color-border)]
        bg-[var(--color-surface)]
        p-4
        transition-[border-color,box-shadow,transform]
        duration-300
        hover:border-[var(--project-hover-border)]
        hover:shadow-[0_6px_24px_var(--project-glow)]
        motion-safe:hover:-translate-y-0.5
        motion-reduce:transition-none
      "
    >
      {/* Subtle ambient lighting */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          opacity-0 transition-opacity duration-300
          group-hover:opacity-100
          motion-reduce:transition-none
        "
        style={{
          background:
            "radial-gradient(ellipse at top left, var(--project-glow), transparent 70%)",
        }}
      />

      {/* Project identity */}
      <div
        className="
          relative flex items-center
          justify-between gap-3
        "
      >
        <div
          className="
            flex h-10 w-10 shrink-0
            items-center justify-center
            rounded-lg
            border border-[var(--project-border)]
            bg-[var(--project-surface)]
            text-[var(--project-color)]
          "
        >
          <ProjectIcon
            name={project.icon}
            size={21}
          />
        </div>

        <span
          className="
            font-mono text-[10px]
            uppercase tracking-[0.12em]
            text-[var(--color-text-muted)]
          "
        >
          {project.index} / Featured
        </span>
      </div>

      {/* Compact project information */}
      <div
        className="
          relative flex min-w-0
          flex-col gap-1.5
        "
      >
        <h4
          className="
            break-words text-lg
            font-semibold tracking-tight
            text-[var(--color-text-primary)]
            sm:text-xl
          "
        >
          {project.title}
        </h4>

        <p
          className="
            line-clamp-2 text-sm
            leading-relaxed
            text-[var(--color-text-secondary)]
          "
        >
          {project.description}
        </p>
      </div>

      {/* Limited technology stack */}
      <ProjectTechnologyTags
        technologies={project.technologies}
        color={project.color}
        maxVisible={3}
        size="small"
        className="relative"
      />

      {/* Project action */}
      <div
        className="
          relative mt-auto
          border-t border-[var(--color-border)]
          pt-2
        "
      >
        <button
          type="button"
          onClick={onExplore}
          aria-haspopup="dialog"
          aria-label={`Explore ${project.title}`}
          className="
            group/action flex min-h-11
            w-full items-center justify-between
            gap-3 rounded-lg
            px-2 py-2
            text-sm font-medium
            text-[var(--project-color)]
            transition-colors duration-200
            hover:bg-[var(--project-surface)]
            motion-reduce:transition-none
          "
        >
          <span>
            {projectsConfig.actions.exploreLabel}
          </span>

          <ProjectIcon
            name="arrow-up-right"
            size={16}
            className="
              shrink-0 transition-transform
              duration-200
              motion-safe:group-hover/action:translate-x-0.5
              motion-safe:group-hover/action:-translate-y-0.5
              motion-reduce:transition-none
            "
          />
        </button>
      </div>
    </article>
  );
}