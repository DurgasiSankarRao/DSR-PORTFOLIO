"use client";

import type { CSSProperties } from "react";

import type { JourneyMilestone } from "@/config/journey.config";

import JourneyMilestoneIcon from "./JourneyMilestoneIcon";

interface JourneyMilestoneCardProps {
  milestone: JourneyMilestone;
  isActive: boolean;
  onSelect: () => void;
}

export default function JourneyMilestoneCard({
  milestone,
  isActive,
  onSelect,
}: JourneyMilestoneCardProps) {
  const cardStyle = {
    "--milestone-color": milestone.color,
    "--milestone-glow": `${milestone.color}18`,
    "--milestone-border": `${milestone.color}40`,
    "--milestone-surface": `${milestone.color}08`,
  } as CSSProperties;

  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={onSelect}
      style={cardStyle}
      className={`group relative isolate flex h-full w-full min-w-0 flex-col gap-5 overflow-hidden rounded-[var(--radius-lg)] border bg-[var(--color-surface)] p-5 text-left transition-[border-color,box-shadow,transform] duration-300 motion-safe:hover:-translate-y-1 sm:p-6 ${
        isActive
          ? "border-[var(--milestone-color)] shadow-[0_0_32px_var(--milestone-glow)]"
          : "border-[var(--color-border)] hover:border-[var(--milestone-border)]"
      }`}
    >
      {/* Ambient background glow */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -z-10 rounded-[inherit] transition-opacity duration-500 ${
          isActive
            ? "opacity-100"
            : "opacity-0 group-hover:opacity-100"
        }`}
        style={{
          background:
            "radial-gradient(circle at 0% 0%, var(--milestone-glow), transparent 65%)",
        }}
      />

      {/* Decorative corner illumination */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 -z-10 size-32 rounded-full bg-[var(--milestone-glow)] opacity-50 blur-3xl"
      />

      {/* Milestone header */}
      <span className="flex min-w-0 items-center gap-4">
        <span className="flex size-14 shrink-0 items-center justify-center rounded-xl border border-[var(--milestone-border)] bg-[var(--milestone-surface)] text-[var(--milestone-color)] transition-transform duration-300 motion-safe:group-hover:scale-105">
          <JourneyMilestoneIcon
            name={milestone.icon}
            className="!size-7"
          />
        </span>

        <span className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--milestone-color)] sm:text-xs">
            {milestone.index} / {milestone.category}
          </span>

          <span className="font-mono text-xs text-[var(--color-text-secondary)] sm:text-sm">
            {milestone.period}
          </span>
        </span>

        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`size-5 shrink-0 transition-colors duration-300 ${
            isActive
              ? "text-[var(--milestone-color)]"
              : "text-[var(--color-text-muted)] group-hover:text-[var(--milestone-color)]"
          }`}
        >
          <path d="M7 17 17 7" />
          <path d="M7 7h10v10" />
        </svg>
      </span>

      {/* Milestone information */}
      <span className="flex min-w-0 flex-col gap-2">
        <span className="font-display text-xl font-semibold leading-tight tracking-tight text-[var(--color-text)] sm:text-2xl">
          {milestone.title}
        </span>

        <span className="text-sm font-medium text-[var(--milestone-color)]">
          {milestone.subtitle}
        </span>

        <span className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
          {milestone.organization}
        </span>

        {/* Location */}
        <span className="mt-1 flex items-center gap-2 text-xs text-[var(--color-text-muted)]">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-4 shrink-0"
          >
            <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>

          <span>{milestone.location}</span>
        </span>
      </span>

      {/* Divider */}
      <span
        aria-hidden="true"
        className="mt-auto h-px w-full bg-gradient-to-r from-[var(--milestone-border)] to-transparent"
      />

      {/* Milestone tags */}
      <span className="flex flex-wrap gap-2">
        {milestone.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-[var(--milestone-border)] bg-[var(--milestone-surface)] px-2.5 py-1 font-mono text-[10px] text-[var(--milestone-color)]"
          >
            {tag}
          </span>
        ))}
      </span>

      {/* Selection indicator */}
      <span className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[var(--milestone-color)]">
          <span
            aria-hidden="true"
            className={`size-1.5 rounded-full bg-[var(--milestone-color)] ${
              isActive ? "opacity-100" : "opacity-40"
            }`}
          />

          {isActive
            ? "Selected milestone"
            : "Explore milestone"}
        </span>

        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-4 shrink-0 text-[var(--milestone-color)] transition-transform duration-300 motion-safe:group-hover:translate-x-1"
        >
          <path d="M5 12h14" />
          <path d="m13 6 6 6-6 6" />
        </svg>
      </span>
    </button>
  );
}