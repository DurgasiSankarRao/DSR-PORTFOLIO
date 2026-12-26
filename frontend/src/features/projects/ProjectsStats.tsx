import type { CSSProperties } from "react";

import { projectsConfig } from "@/config/projects.config";

import ProjectIcon, {
  type ProjectIconType,
} from "./ProjectIcon";

interface ProjectStatistic {
  readonly id: string;
  readonly label: string;
  readonly value: number;
  readonly icon: ProjectIconType;
  readonly color: string;
}

export default function ProjectsStats() {
  const { projects, statistics } = projectsConfig;

  const totalProjects = projects.length;

  const majorProjects = projects.filter(
    (project) =>
      project.category === "flagship" ||
      project.category === "featured",
  ).length;

  const playgroundProjects = projects.filter(
    (project) => project.category === "playground",
  ).length;

  const stats: readonly ProjectStatistic[] = [
    {
      id: "total-projects",
      label: statistics.totalLabel,
      value: totalProjects,
      icon: "layers",
      color: "#A895FF",
    },
    {
      id: "major-projects",
      label: statistics.majorLabel,
      value: majorProjects,
      icon: "monitor",
      color: "#40DFFF",
    },
    {
      id: "playground-projects",
      label: statistics.playgroundLabel,
      value: playgroundProjects,
      icon: "flask-conical",
      color: "#A895FF",
    },
  ];

  return (
    <dl
      aria-label="Project collection statistics"
      className="
        mx-auto grid w-full max-w-3xl
        grid-cols-1 gap-3
        sm:grid-cols-3 sm:gap-4
      "
    >
      {stats.map((stat) => {
        const accentStyle = {
          "--project-stat-color": stat.color,
          "--project-stat-surface": `${stat.color}0A`,
          "--project-stat-border": `${stat.color}20`,
          "--project-stat-glow": `${stat.color}12`,
        } as CSSProperties;

        return (
          <div
            key={stat.id}
            style={accentStyle}
            className="
              group relative flex min-w-0
              flex-row items-center gap-4
              overflow-hidden rounded-2xl
              border border-[var(--color-border)]
              bg-[var(--color-surface)]
              px-5 py-4
              transition-colors duration-300
              hover:border-[var(--project-stat-border)]
              motion-reduce:transition-none
              sm:flex-col sm:gap-3
              sm:px-5 sm:py-6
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
                  "radial-gradient(ellipse at top, var(--project-stat-glow), transparent 75%)",
              }}
            />

            {/* Decorative top accent */}
            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute
                inset-x-8 top-0 h-px
                bg-gradient-to-r
                from-transparent
                via-[var(--project-stat-color)]/30
                to-transparent
              "
            />

            {/* Statistic icon */}
            <div
              className="
                relative flex h-11 w-11 shrink-0
                items-center justify-center
                rounded-xl
                border border-[var(--project-stat-border)]
                bg-[var(--project-stat-surface)]
                text-[var(--project-stat-color)]
              "
            >
              <ProjectIcon
                name={stat.icon}
                size={22}
              />
            </div>

            {/* Statistic label and value */}
            <div
              className="
                relative flex min-w-0 flex-col
                gap-1 sm:items-center
                sm:text-center
              "
            >
              <dt
                className="
                  order-2 text-xs font-medium
                  leading-relaxed
                  text-[var(--color-text-secondary)]
                  sm:text-sm
                "
              >
                {stat.label}
              </dt>

              <dd
                className="
                  order-1 font-mono
                  text-3xl font-semibold
                  leading-none tracking-tight
                  text-[var(--project-stat-color)]
                  tabular-nums sm:text-4xl
                "
              >
                {String(stat.value).padStart(2, "0")}
              </dd>
            </div>
          </div>
        );
      })}
    </dl>
  );
}