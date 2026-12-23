"use client";

import { useRef, type ReactNode } from "react";

import { gsap, useGSAP } from "@/animations/gsap";
import { scrollAnimationConfig } from "@/config/scroll-animation.config";

interface StaggerRevealProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
  duration?: number;
  distance?: number;
}

export default function StaggerReveal({
  children,
  className = "",
  stagger = scrollAnimationConfig.reveal.stagger,
  duration = scrollAnimationConfig.reveal.duration,
  distance = scrollAnimationConfig.reveal.distance,
}: StaggerRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;

      if (
        !container ||
        !scrollAnimationConfig.enabled
      ) {
        return;
      }

      const items = Array.from(container.children);

      if (items.length === 0) {
        return;
      }

      const media = gsap.matchMedia();

      const motionQuery =
        scrollAnimationConfig.accessibility
          .respectReducedMotion
          ? "(prefers-reduced-motion: no-preference)"
          : "all";

      media.add(motionQuery, () => {
        gsap.fromTo(
          items,
          {
            autoAlpha: 0,
            y: distance,
          },
          {
            autoAlpha: 1,
            y: 0,
            duration,
            stagger,
            ease: scrollAnimationConfig.reveal.ease,

            scrollTrigger: {
              trigger: container,
              start: scrollAnimationConfig.reveal.start,
              end: scrollAnimationConfig.reveal.end,
              once: scrollAnimationConfig.reveal.once,
              markers: scrollAnimationConfig.debug.markers,
            },

            clearProps: "transform,opacity,visibility",
          }
        );
      });

      return () => {
        media.revert();
      };
    },
    {
      scope: containerRef,
      dependencies: [
        stagger,
        duration,
        distance,
      ],
      revertOnUpdate: true,
    }
  );

  return (
    <div
      ref={containerRef}
      className={className}
    >
      {children}
    </div>
  );
}