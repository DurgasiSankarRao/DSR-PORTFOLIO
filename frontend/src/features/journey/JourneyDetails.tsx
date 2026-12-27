import type { CSSProperties } from "react";

import type { JourneyMilestone } from "@/config/journey.config";

import JourneyMilestoneIcon from "./JourneyMilestoneIcon";

interface JourneyDetailsProps {
  milestone: JourneyMilestone;
}

export default function JourneyDetails({
  milestone,
}: JourneyDetailsProps) {
  const panelStyle = {
    "--detail-color": milestone.color,
    "--detail-glow": `${milestone.color}15`,
    "--detail-border": `${milestone.color}35`,
    "--detail-surface": `${milestone.color}08`,
  } as CSSProperties;

  return (
    <section
      aria-labelledby="journey-details-heading"
      style={panelStyle}
      className="relative isolate mx-auto w-full min-w-0 max-w-[1080px] overflow-hidden rounded-[var(--radius-lg)] border border-[var(--detail-border)] bg-[var(--color-surface)] p-4 transition-[border-color] duration-300 sm:p-5 lg:p-6"
    >
      {/* Ambient illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at top left, var(--detail-glow), transparent 65%)",
        }}
      />

      {/* Decorative milestone number */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-2 -top-5 -z-10 select-none font-mono text-[120px] font-semibold leading-none tracking-tighter text-[var(--detail-color)] opacity-[0.035] sm:text-[160px]"
      >
        {milestone.index}
      </span>

      {/* Panel header */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border)] pb-3">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-[var(--detail-color)] shadow-[0_0_12px_var(--detail-color)]"
          />

          <span className="font-mono text-xs uppercase tracking-widest text-[var(--detail-color)]">
            Milestone Details
          </span>
        </div>

        <span className="rounded-full border border-[var(--detail-border)] bg-[var(--detail-surface)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--detail-color)]">
          Chapter {milestone.index}
        </span>
      </div>

      {/* Main panel content */}
      <div className="grid min-w-0 gap-5 lg:grid-cols-[1fr_1fr] lg:gap-6">
        {/* Milestone overview */}
        <div className="flex min-w-0 flex-col gap-3">
          <div className="flex size-11 items-center justify-center rounded-xl border border-[var(--detail-border)] bg-[var(--detail-surface)] text-[var(--detail-color)]">
            <JourneyMilestoneIcon
              name={milestone.icon}
              className="!size-6"
            />
          </div>

          <div className="flex min-w-0 flex-col gap-2">
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--detail-color)]">
              {milestone.category} / {milestone.period}
            </span>

            <h3
              id="journey-details-heading"
              className="text-xl font-semibold tracking-tight text-[var(--color-text)] sm:text-2xl"
            >
              {milestone.title}
            </h3>

            <p className="text-sm font-medium text-[var(--detail-color)]">
              {milestone.organization}
            </p>

            <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
              {milestone.description}
            </p>
          </div>

          {/* Accent line */}
          <div
            aria-hidden="true"
            className="h-px w-16 bg-gradient-to-r from-[var(--detail-color)] to-transparent"
          />
        </div>

        {/* Key highlights */}
        <div className="flex min-w-0 flex-col gap-3">
          <h4 className="font-mono text-xs uppercase tracking-widest text-[var(--color-text-secondary)]">
            Key Highlights
          </h4>

          <ul className="m-0 flex list-none flex-col gap-2 p-0">
            {milestone.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--detail-surface)] p-2.5 transition-colors duration-300 hover:border-[var(--detail-border)]"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border border-[var(--detail-border)] bg-[var(--detail-glow)] text-[var(--detail-color)]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-2.5"
                  >
                    <path d="m5 12 4 4L19 6" />
                  </svg>
                </span>

                <span className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {highlight}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Associated tags */}
      <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-[var(--color-border)] pt-3">
        <span className="mr-1 font-mono text-[10px] uppercase tracking-widest text-[var(--color-text-muted)]">
          Focus Areas
        </span>

        {milestone.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-[var(--detail-border)] bg-[var(--detail-surface)] px-2 py-1 font-mono text-[10px] text-[var(--detail-color)]"
          >
            {tag}
          </span>
        ))}
      </div>
    </section>
  );
}