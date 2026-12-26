"use client";

import type { CSSProperties } from "react";

import {
  projectsConfig,
  type ProjectDefinition,
} from "@/config/projects.config";

import ProjectIcon from "./ProjectIcon";
import ProjectTechnologyTags from "./ProjectTechnologyTags";

interface FlagshipProjectCardProps {
  project: ProjectDefinition;
  onExplore: () => void;
}

export default function FlagshipProjectCard({
  project,
  onExplore,
}: FlagshipProjectCardProps) {
  const accentStyle = {
    "--project-color": project.color,
    "--project-surface": `${project.color}0D`,
    "--project-border": `${project.color}30`,
    "--project-hover-border": `${project.color}65`,
    "--project-glow": `${project.color}12`,
  } as CSSProperties;

  return (
    <article
      style={accentStyle}
      className="
        group relative flex h-full min-w-0
        flex-col gap-4 overflow-hidden
        rounded-2xl
        border border-[var(--project-border)]
        bg-[var(--color-surface)]
        p-4 sm:p-5
        transition-[border-color,box-shadow,transform]
        duration-300
        hover:border-[var(--project-hover-border)]
        hover:shadow-[0_8px_32px_var(--project-glow)]
        motion-safe:hover:-translate-y-1
        motion-reduce:transition-none
      "
    >
      {/* Ambient card lighting */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          opacity-60 transition-opacity duration-300
          group-hover:opacity-100
          motion-reduce:transition-none
        "
        style={{
          background:
            "radial-gradient(ellipse at top left, var(--project-glow), transparent 65%)",
        }}
      />

      {/* Top accent line */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          inset-x-6 top-0 h-px
          bg-gradient-to-r
          from-transparent
          via-[var(--project-color)]/50
          to-transparent
        "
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
            flex h-11 w-11 shrink-0
            items-center justify-center
            rounded-xl
            border border-[var(--project-border)]
            bg-[var(--project-surface)]
            text-[var(--project-color)]
            sm:h-12 sm:w-12
          "
        >
          <ProjectIcon
            name={project.icon}
            size={24}
          />
        </div>

        <span
          className="
            font-mono text-[10px]
            uppercase tracking-[0.15em]
            text-[var(--color-text-muted)]
            sm:text-xs
          "
        >
          {project.index} / Flagship
        </span>
      </div>

      {/* Compact project information */}
      <div className="relative flex flex-col gap-1.5">
        <h4
          className="
            break-words text-xl font-semibold
            tracking-tight
            text-[var(--color-text-primary)]
            sm:text-2xl
          "
        >
          {project.title}
        </h4>

        <p
          className="
            text-xs font-medium
            text-[var(--project-color)]
            sm:text-sm
          "
        >
          {project.subtitle}
        </p>

        <p
          className="
            mt-1 line-clamp-2
            text-sm leading-relaxed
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
          pt-3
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
            border border-[var(--project-border)]
            bg-[var(--project-surface)]
            px-3 py-2
            text-sm font-medium
            text-[var(--project-color)]
            transition-colors duration-200
            hover:border-[var(--project-hover-border)]
            hover:bg-[var(--project-glow)]
            motion-reduce:transition-none
          "
        >
          <span>
            {projectsConfig.actions.exploreLabel}
          </span>

          <ProjectIcon
            name="arrow-up-right"
            size={17}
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