"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";

import {
  projectsConfig,
  type ProjectDefinition,
} from "@/config/projects.config";

import ProjectIcon from "./ProjectIcon";
import ProjectTechnologyTags from "./ProjectTechnologyTags";

interface ProjectDetailsViewerProps {
  project: ProjectDefinition | null;
  onClose: () => void;
}

const categoryLabels = {
  flagship: "Flagship Project",
  featured: "Featured Application",
  playground: "Developer Playground",
} as const;

export default function ProjectDetailsViewer({
  project,
  onClose,
}: ProjectDetailsViewerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const closeButtonRef =
    useRef<HTMLButtonElement>(null);

  const scrollContainerRef =
    useRef<HTMLDivElement>(null);

  const isOpen = project !== null;
  const projectId = project?.id;

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog || !isOpen) {
      return;
    }

    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const previousOverflow =
      document.body.style.overflow;

    if (!dialog.open) {
      dialog.showModal();
    }

    document.body.style.overflow = "hidden";

    closeButtonRef.current?.focus({
      preventScroll: true,
    });

    return () => {
      if (dialog.open) {
        dialog.close();
      }

      document.body.style.overflow =
        previousOverflow;

      if (previouslyFocused?.isConnected) {
        previouslyFocused.focus({
          preventScroll: true,
        });
      }
    };
  }, [isOpen]);

  useEffect(() => {
    if (projectId) {
      scrollContainerRef.current?.scrollTo({
        top: 0,
        behavior: "instant",
      });
    }
  }, [projectId]);

  const accentColor =
    project?.color ?? "#A895FF";

  const accentStyle = {
    "--viewer-color": accentColor,
    "--viewer-surface": `${accentColor}0D`,
    "--viewer-border": `${accentColor}30`,
    "--viewer-glow": `${accentColor}12`,
  } as CSSProperties;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="project-viewer-title"
      aria-describedby="project-viewer-description"
      aria-modal="true"
      data-lenis-prevent
      style={accentStyle}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="
        fixed inset-0 m-auto
        max-h-[92dvh]
        w-[calc(100%-1.5rem)]
        max-w-4xl
        overflow-hidden rounded-2xl
        border border-[var(--viewer-border)]
        bg-[var(--color-surface)]
        text-[var(--color-text-primary)]
        shadow-[0_24px_100px_rgba(0,0,0,0.65)]
        backdrop:bg-black/80
        backdrop:backdrop-blur-sm
        sm:w-[calc(100%-3rem)]
        sm:rounded-3xl
      "
    >
      {project && (
        <div
          className="
            relative flex max-h-[90dvh]
            min-w-0 flex-col
          "
        >
          {/* Decorative ambient lighting */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              inset-x-0 top-0 h-48
            "
            style={{
              background:
                "radial-gradient(ellipse at top left, var(--viewer-glow), transparent 75%)",
            }}
          />

          {/* Fixed modal header */}
          <header
            className="
              relative flex shrink-0
              items-start gap-3
              border-b border-[var(--color-border)]
              p-4 sm:gap-4 sm:p-5
            "
          >
            <div
              className="
                flex h-11 w-11 shrink-0
                items-center justify-center
                rounded-xl
                border border-[var(--viewer-border)]
                bg-[var(--viewer-surface)]
                text-[var(--viewer-color)]
                sm:h-14 sm:w-14
              "
            >
              <ProjectIcon
                name={project.icon}
                size={26}
              />
            </div>

            <div
              className="
                flex min-w-0 flex-1
                flex-col gap-1
              "
            >
              <span
                className="
                  font-mono text-[10px]
                  uppercase tracking-[0.12em]
                  text-[var(--color-text-muted)]
                  sm:text-xs
                "
              >
                {project.index}
                {" / "}
                {categoryLabels[project.category]}
              </span>

              <h3
                id="project-viewer-title"
                className="
                  break-words text-xl
                  font-semibold tracking-tight
                  sm:text-2xl
                "
              >
                {project.title}
              </h3>

              <p
                className="
                  text-xs leading-relaxed
                  text-[var(--viewer-color)]
                  sm:text-sm
                "
              >
                {project.subtitle}
              </p>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label={
                projectsConfig.actions.closeLabel
              }
              className="
                flex h-11 w-11 shrink-0
                items-center justify-center
                rounded-lg
                border border-[var(--color-border)]
                bg-[var(--color-background)]
                text-[var(--color-text-secondary)]
                transition-colors duration-200
                hover:border-[var(--viewer-border)]
                hover:text-[var(--viewer-color)]
                motion-reduce:transition-none
              "
            >
              <ProjectIcon
                name="close"
                size={21}
              />
            </button>
          </header>

          {/* Scrollable project content */}
          <div
            ref={scrollContainerRef}
            data-lenis-prevent
            className="
              relative min-h-0 flex-1
              overflow-y-auto overscroll-contain
              p-4 sm:p-6
            "
          >
            <div className="flex min-w-0 flex-col gap-6">
              {/* Project overview */}
              <section className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <ProjectIcon
                    name="layers"
                    size={18}
                    className="text-[var(--viewer-color)]"
                  />

                  <h4 className="text-base font-semibold">
                    Project Overview
                  </h4>
                </div>

                <p
                  id="project-viewer-description"
                  className="
                    text-sm leading-relaxed
                    text-[var(--color-text-secondary)]
                    sm:text-base
                  "
                >
                  {project.description}
                </p>
              </section>

              {/* Complete technology stack */}
              {project.technologies.length > 0 && (
                <section className="flex flex-col gap-3">
                  <div className="flex items-center gap-2">
                    <ProjectIcon
                      name="code"
                      size={18}
                      className="text-[var(--viewer-color)]"
                    />

                    <h4 className="text-base font-semibold">
                      Technology Stack
                    </h4>
                  </div>

                  <ProjectTechnologyTags
                    technologies={project.technologies}
                    color={project.color}
                  />
                </section>
              )}
            </div>
          </div>

          {/* Fixed action footer */}
          <footer
            className="
              relative shrink-0
              border-t border-[var(--color-border)]
              bg-[var(--color-surface)]
              p-4 sm:p-5
            "
          >
            <div
              className="
                flex flex-wrap items-center
                gap-2 sm:gap-3
              "
            >
              {project.repositories.map((repository) => (
                <a
                  key={repository.url}
                  href={repository.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${repository.label} for ${project.title} (opens in a new tab)`}
                  className="
                    flex min-h-11 flex-1
                    items-center justify-center
                    gap-2 rounded-lg
                    border border-[var(--viewer-border)]
                    bg-[var(--viewer-surface)]
                    px-3 py-2
                    text-center text-sm
                    font-medium
                    text-[var(--viewer-color)]
                    transition-colors duration-200
                    hover:bg-[var(--viewer-glow)]
                    motion-reduce:transition-none
                    sm:flex-none sm:px-4
                  "
                >
                  <ProjectIcon
                    name="github"
                    size={18}
                    className="shrink-0"
                  />

                  <span>
                    {repository.label === "Source Code"
                      ? projectsConfig.actions.sourceLabel
                      : repository.label}
                  </span>

                  <ProjectIcon
                    name="arrow-up-right"
                    size={15}
                    className="shrink-0"
                  />
                </a>
              ))}

              {/* Optional live demonstration */}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Live demo of ${project.title} (opens in a new tab)`}
                  className="
                    flex min-h-11 flex-1
                    items-center justify-center
                    gap-2 rounded-lg
                    border border-[var(--color-border)]
                    px-3 py-2 text-sm
                    font-medium
                    text-[var(--color-text-secondary)]
                    transition-colors duration-200
                    hover:border-[var(--viewer-border)]
                    hover:text-[var(--viewer-color)]
                    motion-reduce:transition-none
                    sm:flex-none sm:px-4
                  "
                >
                  <ProjectIcon
                    name="globe"
                    size={18}
                  />

                  {projectsConfig.actions.liveDemoLabel}

                  <ProjectIcon
                    name="external-link"
                    size={15}
                  />
                </a>
              )}
            </div>
          </footer>
        </div>
      )}
    </dialog>
  );
}