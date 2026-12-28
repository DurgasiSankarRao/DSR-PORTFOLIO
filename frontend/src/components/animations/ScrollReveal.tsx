"use client";

import { useRef, type ReactNode } from "react";

import { gsap, useGSAP } from "@/animations/gsap";
import { scrollAnimationConfig } from "@/config/scroll-animation.config";

type RevealDirection =
  | "up"
  | "down"
  | "left"
  | "right";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  direction?: RevealDirection;
  delay?: number;
  duration?: number;
  distance?: number;
}

export default function ScrollReveal({
  children,
  className = "",
  direction = "up",
  delay = 0,
  duration = scrollAnimationConfig.reveal.duration,
  distance = scrollAnimationConfig.reveal.distance,
}: ScrollRevealProps) {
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

      const media = gsap.matchMedia();

      const motionQuery =
        scrollAnimationConfig.accessibility
          .respectReducedMotion
          ? "(prefers-reduced-motion: no-preference)"
          : "all";

      media.add(motionQuery, () => {
        const x =
          direction === "left"
            ? distance
            : direction === "right"
              ? -distance
              : 0;

        const y =
          direction === "up"
            ? distance
            : direction === "down"
              ? -distance
              : 0;

        // Keep content visible and accessible throughout
        // the scroll-driven reveal animation.
        const reveal = gsap.fromTo(
          container,
          {
            x,
            y,
          },
          {
            x: 0,
            y: 0,
            delay,
            duration,
            ease: scrollAnimationConfig.reveal.ease,

            scrollTrigger: {
              trigger: container,
              start: scrollAnimationConfig.reveal.start,
              end: scrollAnimationConfig.reveal.end,
              once: scrollAnimationConfig.reveal.once,
              markers: scrollAnimationConfig.debug.markers,
            },

            clearProps: "transform",
          }
        );

        // Immediately complete the reveal when keyboard
        // focus enters the animated content.
        const handleFocus = () => {
          reveal.progress(1);
        };

        container.addEventListener(
          "focusin",
          handleFocus
        );

        return () => {
          container.removeEventListener(
            "focusin",
            handleFocus
          );
        };
      });

      return () => {
        media.revert();
      };
    },
    {
      scope: containerRef,
      dependencies: [
        direction,
        delay,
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