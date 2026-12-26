import type { CSSProperties } from "react";

interface ProjectTechnologyTagsProps {
  technologies: readonly string[];
  color?: string;
  maxVisible?: number;
  size?: "small" | "default";
  className?: string;
}

export default function ProjectTechnologyTags({
  technologies,
  color = "#A895FF",
  maxVisible,
  size = "default",
  className = "",
}: ProjectTechnologyTagsProps) {
  const uniqueTechnologies = [
    ...new Set(
      technologies
        .map((technology) => technology.trim())
        .filter(Boolean),
    ),
  ];

  if (uniqueTechnologies.length === 0) {
    return null;
  }

  const visibleLimit =
    typeof maxVisible === "number" &&
    Number.isFinite(maxVisible)
      ? Math.max(0, Math.floor(maxVisible))
      : uniqueTechnologies.length;

  const visibleTechnologies =
    uniqueTechnologies.slice(0, visibleLimit);

  const remainingCount =
    uniqueTechnologies.length -
    visibleTechnologies.length;

  const accentStyle = {
    "--technology-color": color,
    "--technology-surface": `${color}0A`,
    "--technology-border": `${color}26`,
    "--technology-hover-surface": `${color}14`,
    "--technology-hover-border": `${color}45`,
  } as CSSProperties;

  const sizeClasses =
    size === "small"
      ? "px-2 py-1 text-[10px] sm:text-xs"
      : "px-2.5 py-1.5 text-xs";

  return (
    <ul
      aria-label="Project technology stack"
      style={accentStyle}
      className={`
        flex min-w-0 flex-wrap
        items-center gap-1.5 sm:gap-2
        ${className}
      `}
    >
      {visibleTechnologies.map((technology) => (
        <li
          key={technology}
          className={`
            inline-flex max-w-full
            items-center rounded-md
            border border-[var(--technology-border)]
            bg-[var(--technology-surface)]
            font-mono font-medium
            leading-relaxed
            text-[var(--technology-color)]
            transition-colors duration-200
            hover:border-[var(--technology-hover-border)]
            hover:bg-[var(--technology-hover-surface)]
            motion-reduce:transition-none
            ${sizeClasses}
          `}
        >
          <span className="break-words">
            {technology}
          </span>
        </li>
      ))}

      {remainingCount > 0 && (
        <li
          className={`
            inline-flex items-center
            rounded-md
            border border-[var(--color-border)]
            bg-[var(--color-surface)]
            font-mono font-medium
            leading-relaxed
            text-[var(--color-text-secondary)]
            ${sizeClasses}
          `}
        >
          <span aria-hidden="true">
            +{remainingCount} more
          </span>

          <span className="sr-only">
            {remainingCount} additional{" "}
            {remainingCount === 1
              ? "technology"
              : "technologies"}
          </span>
        </li>
      )}
    </ul>
  );
}