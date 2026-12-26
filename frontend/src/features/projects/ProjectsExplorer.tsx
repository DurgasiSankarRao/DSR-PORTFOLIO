"use client";

import { useCallback, useState } from "react";

import {
  projectsConfig,
  type ProjectCategory,
  type ProjectDefinition,
} from "@/config/projects.config";

import ProjectIcon, {
  type ProjectIconType,
} from "./ProjectIcon";

import FlagshipProjectCard from "./FlagshipProjectCard";
import FeaturedProjectCard from "./FeaturedProjectCard";
import MiniProjectCard from "./MiniProjectCard";
import ProjectDetailsViewer from "./ProjectDetailsViewer";

interface ProjectCategoryHeadingProps {
  id: string;
  title: string;
  description: string;
  color: string;
  icon: ProjectIconType;
  count: number;
}

const categoryIcons: Record<
  ProjectCategory,
  ProjectIconType
> = {
  flagship: "layers",
  featured: "monitor",
  playground: "flask-conical",
};

function ProjectCategoryHeading({
  id,
  title,
  description,
  color,
  icon,
  count,
}: ProjectCategoryHeadingProps) {
  return (
    <header className="flex min-w-0 flex-col gap-1.5">
      <div className="flex items-center gap-3">
        <ProjectIcon
          name={icon}
          size={21}
          className="shrink-0"
        />

        <h3
          id={id}
          className="
            min-w-0 text-lg font-semibold
            tracking-tight
            text-[var(--color-text-primary)]
            sm:text-xl
          "
        >
          {title}
        </h3>

        <span
          aria-hidden="true"
          className="
            hidden h-px flex-1
            bg-[var(--color-border)]
            sm:block
          "
        />

        <span
          aria-label={`${count} projects`}
          style={{ color }}
          className="
            ml-auto shrink-0
            font-mono text-xs
            font-medium tabular-nums
          "
        >
          {String(count).padStart(2, "0")}
        </span>
      </div>

      <p
        className="
          text-xs leading-relaxed
          text-[var(--color-text-secondary)]
          sm:text-sm
        "
      >
        {description}
      </p>
    </header>
  );
}

export default function ProjectsExplorer() {
  const [activeProject, setActiveProject] =
    useState<ProjectDefinition | null>(null);

  const { projects, categories, accessibility } =
    projectsConfig;

  const openProject = useCallback(
    (project: ProjectDefinition) => {
      setActiveProject(project);
    },
    [],
  );

  const closeProject = useCallback(() => {
    setActiveProject(null);
  }, []);

  return (
    <>
      <div
        role="group"
        aria-label={accessibility.galleryLabel}
        className="
          flex min-w-0 flex-col
          gap-7 sm:gap-8 lg:gap-10
        "
      >
        {categories.map((category) => {
          const categoryProjects = projects.filter(
            (project) =>
              project.category === category.id,
          );

          if (categoryProjects.length === 0) {
            return null;
          }

          const headingId =
            `projects-${category.id}-heading`;

          const isPlayground =
            category.id === "playground";

          const gridClasses = isPlayground
            ? "grid-cols-2 md:grid-cols-3"
            : "grid-cols-1 md:grid-cols-2";

          return (
            <section
              key={category.id}
              aria-labelledby={headingId}
              className="
                flex min-w-0 flex-col
                gap-3 sm:gap-4
              "
            >
              <ProjectCategoryHeading
                id={headingId}
                title={category.title}
                description={category.description}
                color={category.color}
                icon={categoryIcons[category.id]}
                count={categoryProjects.length}
              />

              <ul
                className={`
                  grid min-w-0 items-stretch
                  gap-3 sm:gap-4
                  ${gridClasses}
                `}
              >
                {categoryProjects.map((project) => (
                  <li
                    key={project.id}
                    className="h-full min-w-0"
                  >
                    {category.id === "flagship" && (
                      <FlagshipProjectCard
                        project={project}
                        onExplore={() =>
                          openProject(project)
                        }
                      />
                    )}

                    {category.id === "featured" && (
                      <FeaturedProjectCard
                        project={project}
                        onExplore={() =>
                          openProject(project)
                        }
                      />
                    )}

                    {category.id === "playground" && (
                      <MiniProjectCard
                        project={project}
                        onExplore={() =>
                          openProject(project)
                        }
                      />
                    )}
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      {/* Shared project details modal */}
      <ProjectDetailsViewer
        project={activeProject}
        onClose={closeProject}
      />
    </>
  );
}