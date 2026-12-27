"use client";

import { useState } from "react";

import { motion } from "motion/react";

import { journeyConfig } from "@/config/journey.config";

import type { JourneyMilestoneId } from "@/config/journey.config";

import JourneyTimeline from "./JourneyTimeline";
import JourneyDetails from "./JourneyDetails";

const { milestones, animation } = journeyConfig;

export default function JourneyExplorer() {
  const [activeMilestone, setActiveMilestone] =
    useState<JourneyMilestoneId>(milestones[0].id);

  const [hasInteracted, setHasInteracted] =
    useState(false);

  const selectedMilestone =
    milestones.find(
      (milestone) => milestone.id === activeMilestone
    ) ?? milestones[0];

  const handleMilestoneChange = (
    milestoneId: JourneyMilestoneId
  ) => {
    if (milestoneId === activeMilestone) {
      return;
    }

    setHasInteracted(true);
    setActiveMilestone(milestoneId);
  };

  return (
    <div className="relative mx-auto flex w-full min-w-0 max-w-[1080px] flex-col gap-5 sm:gap-6 lg:gap-8">
      {/* Interactive journey timeline */}
      <JourneyTimeline
        activeMilestone={activeMilestone}
        onMilestoneChange={handleMilestoneChange}
      />

      {/* Accessible selection announcement */}
      <p
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        Selected milestone: {selectedMilestone.title},{" "}
        {selectedMilestone.period}.
      </p>

      {/* Animated selected milestone details */}
      <motion.div
        key={selectedMilestone.id}
        initial={false}
        className="min-w-0"
      >
        <div
          className={
            hasInteracted
              ? "motion-safe:animate-[journey-details-reveal_0.4s_ease-out_both]"
              : ""
          }
          style={{
            animationDuration: `${animation.progressDuration}s`,
          }}
        >
          <JourneyDetails
            milestone={selectedMilestone}
          />
        </div>
      </motion.div>

      {/* Journey summary */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border)] pt-3">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-[var(--color-primary-soft)] shadow-[0_0_12px_rgba(168,149,255,0.5)]"
          />

          <span className="font-mono text-xs uppercase tracking-wider text-[var(--color-text-secondary)]">
            {milestones.length} Milestones
          </span>
        </div>

        <span className="font-mono text-xs text-[var(--color-text-muted)]">
          One Continuous Journey
        </span>
      </div>

      <style>{`
        @keyframes journey-details-reveal {
          from {
            opacity: 0.65;
            transform: translateY(8px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}