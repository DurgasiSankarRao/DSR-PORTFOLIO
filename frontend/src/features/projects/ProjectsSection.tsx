import { projectsConfig } from "@/config/projects.config";

import Section from "@/components/layout/Section";
import SectionHeading from "@/components/layout/SectionHeading";

import ProjectsBackground from "./ProjectsBackground";
import ProjectsStats from "./ProjectsStats";
import ProjectsExplorer from "./ProjectsExplorer";
import ProjectIcon from "./ProjectIcon";

export default function ProjectsSection() {
  const { section, closing } = projectsConfig;

  return (
    <Section
      id={section.id}
      labelledBy={section.headingId}
      background="transparent"
      spacing="default"
      className="overflow-hidden"
    >
      {/* Decorative section background */}
      <ProjectsBackground />

      {/* Main section content */}
      <div
        className="
          relative z-10 flex min-w-0
          flex-col gap-7
          sm:gap-9 lg:gap-10
        "
      >
        {/* Section heading */}
        <SectionHeading
          id={section.headingId}
          index={section.index}
          eyebrow={section.eyebrow}
          title={section.title}
          highlight={section.highlight}
          description={section.description}
          align="center"
        />

        {/* Dynamic project statistics */}
        <ProjectsStats />

        {/* Interactive project collection */}
        <ProjectsExplorer />

        {/* Compact GitHub closing section */}
        <div
          className="
            relative flex min-w-0 flex-col
            items-center gap-3
            border-t border-[var(--color-border)]
            pt-6 text-center sm:pt-8
          "
        >
          {/* Decorative accent */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              left-1/2 top-0 h-px w-32
              -translate-x-1/2
              bg-gradient-to-r
              from-transparent
              via-[var(--color-primary-soft)]
              to-transparent
            "
          />

          <h3
            className="
              text-lg font-semibold
              tracking-tight
              text-[var(--color-text-primary)]
              sm:text-xl
            "
          >
            {closing.title}
          </h3>

          <p
            className="
              max-w-xl text-sm
              leading-relaxed
              text-[var(--color-text-secondary)]
            "
          >
            {closing.description}
          </p>

          <a
            href={closing.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${closing.actionLabel} (opens in a new tab)`}
            className="
              group mt-1 inline-flex min-h-11
              items-center justify-center gap-2.5
              rounded-xl
              border border-[var(--color-border)]
              bg-[var(--color-surface)]
              px-4 py-2.5
              text-sm font-medium
              text-[var(--color-text-primary)]
              transition-[border-color,color,box-shadow]
              duration-300
              hover:border-[var(--color-primary-soft)]
              hover:text-[var(--color-primary-soft)]
              hover:shadow-[var(--shadow-glow-primary)]
              motion-reduce:transition-none
            "
          >
            <ProjectIcon
              name="github"
              size={19}
              className="shrink-0"
            />

            <span>{closing.actionLabel}</span>

            <ProjectIcon
              name="arrow-up-right"
              size={16}
              className="
                shrink-0 transition-transform
                duration-200
                motion-safe:group-hover:translate-x-0.5
                motion-safe:group-hover:-translate-y-0.5
                motion-reduce:transition-none
              "
            />
          </a>
        </div>
      </div>
    </Section>
  );
}