"use client";

import type { CSSProperties } from "react";

import type {
  ProjectDefinition,
} from "@/config/projects.config";

import ProjectIcon from "./ProjectIcon";

interface MiniProjectCardProps {
  project: ProjectDefinition;
  onExplore: () => void;
}

export default function MiniProjectCard({
  project,
  onExplore,
}: MiniProjectCardProps) {
  const accentStyle = {
    "--project-color": project.color,
    "--project-surface": `${project.color}0D`,
    "--project-border": `${project.color}26`,
    "--project-hover-border": `${project.color}55`,
    "--project-glow": `${project.color}10`,
  } as CSSProperties;

  return (
    <button
      type="button"
      onClick={onExplore}
      aria-haspopup="dialog"
      aria-label={`Explore ${project.title}`}
      style={accentStyle}
      className="
        group relative flex h-full w-full
        min-w-0 flex-col gap-3
        overflow-hidden rounded-xl
        border border-[var(--color-border)]
        bg-[var(--color-surface)]
        p-3 text-left sm:p-4
        transition-[border-color,box-shadow,transform]
        duration-300
        hover:border-[var(--project-hover-border)]
        hover:shadow-[0_4px_20px_var(--project-glow)]
        motion-safe:hover:-translate-y-0.5
        motion-reduce:transition-none
      "
    >
      {/* Subtle hover lighting */}
      <span
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          opacity-0 transition-opacity duration-300
          group-hover:opacity-100
          motion-reduce:transition-none
        "
        style={{
          background:
            "radial-gradient(ellipse at top left, var(--project-glow), transparent 75%)",
        }}
      />

      {/* Project icon and navigation indicator */}
      <span
        className="
          relative flex w-full items-center
          justify-between gap-2
        "
      >
        <span
          className="
            flex h-9 w-9 shrink-0
            items-center justify-center
            rounded-lg
            border border-[var(--project-border)]
            bg-[var(--project-surface)]
            text-[var(--project-color)]
          "
        >
          <ProjectIcon
            name={project.icon}
            size={19}
          />
        </span>

        <ProjectIcon
          name="arrow-up-right"
          size={16}
          className="
            shrink-0
            text-[var(--color-text-muted)]
            transition-[color,transform]
            duration-200
            group-hover:text-[var(--project-color)]
            motion-safe:group-hover:translate-x-0.5
            motion-safe:group-hover:-translate-y-0.5
            motion-reduce:transition-none
          "
        />
      </span>

      {/* Project title */}
      <span
        className="
          relative block w-full
          break-words text-sm
          font-medium leading-snug
          text-[var(--color-text-primary)]
          transition-colors duration-200
          group-hover:text-[var(--project-color)]
          motion-reduce:transition-none
        "
      >
        {project.title}
      </span>
    </button>
  );
}