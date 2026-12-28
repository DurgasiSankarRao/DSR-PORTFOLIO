"use client";

import { useRef, type CSSProperties } from "react";

import { gsap, useGSAP } from "@/animations/gsap";

import { journeyConfig } from "@/config/journey.config";

import type { JourneyMilestoneId } from "@/config/journey.config";

import { scrollAnimationConfig } from "@/config/scroll-animation.config";

import JourneyMilestoneCard from "./JourneyMilestoneCard";

interface JourneyTimelineProps {
  activeMilestone: JourneyMilestoneId;
  onMilestoneChange: (
    milestone: JourneyMilestoneId
  ) => void;
}

const {
  milestones,
  accessibility,
  animation,
} = journeyConfig;

export default function JourneyTimeline({
  activeMilestone,
  onMilestoneChange,
}: JourneyTimelineProps) {
  const timelineRef = useRef<HTMLDivElement>(null);

  const progressRef = useRef<HTMLDivElement>(null);

  const activeIndex = milestones.findIndex(
    (milestone) => milestone.id === activeMilestone
  );

  useGSAP(
    () => {
      const timeline = timelineRef.current;
      const progress = progressRef.current;

      if (
        !timeline ||
        !progress ||
        !scrollAnimationConfig.enabled
      ) {
        return;
      }

      const media = gsap.matchMedia();

      const motionQuery =
        accessibility.respectReducedMotion ||
        scrollAnimationConfig.accessibility
          .respectReducedMotion
          ? "(prefers-reduced-motion: no-preference)"
          : "all";

      media.add(motionQuery, () => {
        const mediaCleanupCallbacks: Array<
          () => void
        > = [];

        const milestoneElements =
          gsap.utils.toArray<HTMLLIElement>(
            "[data-journey-milestone]",
            timeline
          );

        gsap.fromTo(
          progress,
          {
            scaleY: 0,
          },
          {
            scaleY: 1,
            ease: "none",

            scrollTrigger: {
              trigger: timeline,
              start: "top 75%",
              end: "bottom 45%",
              scrub: 0.6,
              invalidateOnRefresh: true,
              markers:
                scrollAnimationConfig.debug.markers,
            },
          }
        );

        milestoneElements.forEach(
          (milestoneElement, index) => {
            const card =
              milestoneElement.querySelector<HTMLDivElement>(
                "[data-journey-card]"
              );

            if (!card) {
              return;
            }

            // Preserve text contrast throughout
            // the scroll-driven reveal animation.
            const reveal = gsap.fromTo(
              card,
              {
                y: 24,
              },
              {
                y: 0,

                duration:
                  animation.revealDuration,

                delay:
                  index *
                  animation.milestoneStagger,

                ease:
                  scrollAnimationConfig.reveal.ease,

                scrollTrigger: {
                  trigger: milestoneElement,
                  start: "top 85%",
                  once: true,
                  markers:
                    scrollAnimationConfig.debug
                      .markers,
                },

                clearProps: "transform",
              }
            );

            const handleFocus = () => {
              reveal.progress(1);
            };

            card.addEventListener(
              "focusin",
              handleFocus
            );

            mediaCleanupCallbacks.push(() => {
              card.removeEventListener(
                "focusin",
                handleFocus
              );
            });
          }
        );

        function cleanup() {
          mediaCleanupCallbacks.forEach(
            (callback) => callback()
          );
        }

        return cleanup;
      });

      return () => {
        media.revert();
      };
    },
    {
      scope: timelineRef,
    }
  );

  return (
    <div
      ref={timelineRef}
      role="group"
      aria-label={accessibility.timelineLabel}
      className="relative mx-auto w-full min-w-0 max-w-[1080px]"
    >
      {/* Timeline base rail */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-3.5 top-0 w-px bg-gradient-to-b from-transparent via-[#7955FF]/30 to-transparent lg:left-1/2 lg:-translate-x-1/2"
      />

      {/* Scroll-driven progress rail */}
      <div
        ref={progressRef}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-3.5 top-0 w-px origin-top bg-gradient-to-b from-[#A895FF] via-[#40DFFF] to-[#A895FF] opacity-70 shadow-[0_0_12px_#7955FF] lg:left-1/2 lg:-translate-x-1/2"
      />

      {/* Timeline milestones */}
      <ol className="relative m-0 flex list-none flex-col gap-5 p-0 sm:gap-6 lg:gap-7">
        {milestones.map((milestone, index) => {
          const isActive =
            milestone.id === activeMilestone;

          const isReached = index <= activeIndex;

          const isLeft = index % 2 === 0;

          const isLast =
            index === milestones.length - 1;

          const milestoneStyle = {
            "--timeline-color": milestone.color,
            "--timeline-glow": `${milestone.color}40`,
          } as CSSProperties;

          return (
            <li
              key={milestone.id}
              data-journey-milestone
              style={milestoneStyle}
              className="relative grid min-w-0 grid-cols-[28px_minmax(0,1fr)] items-center gap-x-3 sm:gap-x-4 lg:grid-cols-[minmax(0,1fr)_48px_minmax(0,1fr)] lg:gap-x-6"
            >
              {/* Selection-based rail segment */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute left-3.5 top-0 w-px transition-opacity duration-500 lg:left-1/2 lg:-translate-x-1/2 ${
                  isLast
                    ? "bottom-0"
                    : "-bottom-5 sm:-bottom-6 lg:-bottom-7"
                } ${
                  isReached
                    ? "opacity-100"
                    : "opacity-0"
                }`}
                style={{
                  background:
                    "linear-gradient(to bottom, transparent, var(--timeline-color), transparent)",
                }}
              />

              {/* Timeline marker */}
              <div
                aria-hidden="true"
                className="relative z-10 col-start-1 row-start-1 flex items-center justify-center lg:col-start-2"
              >
                {/* Marker outer glow */}
                <span
                  className={`absolute size-7 rounded-full border border-[var(--timeline-color)] transition-[opacity,transform] duration-300 ${
                    isActive
                      ? "scale-100 opacity-30"
                      : "scale-75 opacity-10"
                  }`}
                />

                {/* Marker inner circle */}
                <span
                  className={`relative size-3 rounded-full border-2 border-[var(--timeline-color)] transition-[background-color,box-shadow] duration-300 ${
                    isReached
                      ? "bg-[var(--timeline-color)] shadow-[0_0_18px_var(--timeline-glow)]"
                      : "bg-[var(--color-background)]"
                  }`}
                />

                {/* Active marker ring */}
                <span
                  className={`absolute size-5 rounded-full border border-[var(--timeline-color)] transition-opacity duration-300 ${
                    isActive
                      ? "opacity-60"
                      : "opacity-0"
                  }`}
                />
              </div>

              {/* Horizontal connector */}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute left-3.5 top-1/2 h-px w-[26px] -translate-y-1/2 bg-[var(--timeline-color)] transition-opacity duration-300 sm:w-[30px] lg:w-12 ${
                  isLeft
                    ? "lg:left-auto lg:right-1/2"
                    : "lg:left-1/2"
                } ${
                  isActive
                    ? "opacity-70"
                    : "opacity-25"
                }`}
              />

              {/* Interactive milestone card */}
              <div
                data-journey-card
                className={`relative z-10 col-start-2 row-start-1 min-w-0 ${
                  isLeft
                    ? "lg:col-start-1"
                    : "lg:col-start-3"
                }`}
              >
                <JourneyMilestoneCard
                  milestone={milestone}
                  isActive={isActive}
                  onSelect={() =>
                    onMilestoneChange(milestone.id)
                  }
                />
              </div>

              {/* Decorative desktop milestone number */}
              <div
                aria-hidden="true"
                className={`pointer-events-none row-start-1 hidden select-none items-center lg:flex ${
                  isLeft
                    ? "lg:col-start-3 lg:justify-start"
                    : "lg:col-start-1 lg:justify-end"
                }`}
              >
                <span
                  className={`font-mono text-[clamp(2.5rem,5vw,5rem)] font-semibold leading-none tracking-tighter text-[var(--timeline-color)] transition-opacity duration-500 ${
                    isActive
                      ? "opacity-[0.12]"
                      : "opacity-[0.04]"
                  }`}
                >
                  {milestone.index}
                </span>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}