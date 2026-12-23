"use client";

import { useRef, type ReactNode } from "react";

import { gsap, useGSAP } from "@/animations/gsap";
import { scrollAnimationConfig } from "@/config/scroll-animation.config";

interface ScrollParallaxProps {
  children: ReactNode;
  className?: string;
  distance?: number;
  scrub?: number;
  reverse?: boolean;
}

export default function ScrollParallax({
  children,
  className = "",
  distance = scrollAnimationConfig.parallax.distance,
  scrub = scrollAnimationConfig.parallax.scrub,
  reverse = false,
}: ScrollParallaxProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      const content = contentRef.current;

      if (
        !container ||
        !content ||
        !scrollAnimationConfig.enabled
      ) {
        return;
      }

      const queries: string[] = [];

      if (
        scrollAnimationConfig.accessibility
          .respectReducedMotion
      ) {
        queries.push(
          "(prefers-reduced-motion: no-preference)"
        );
      }

      if (
        scrollAnimationConfig.accessibility
          .disableParallaxOnTouch
      ) {
        queries.push(
          "(hover: hover) and (pointer: fine)"
        );
      }

      const mediaQuery =
        queries.length > 0
          ? queries.join(" and ")
          : "all";

      const media = gsap.matchMedia();

      media.add(mediaQuery, () => {
        const movement = reverse
          ? -distance
          : distance;

        gsap.fromTo(
          content,
          {
            y: -movement,
          },
          {
            y: movement,
            ease: scrollAnimationConfig.parallax.ease,

            scrollTrigger: {
              trigger: container,
              start: scrollAnimationConfig.parallax.start,
              end: scrollAnimationConfig.parallax.end,
              scrub,
              markers: scrollAnimationConfig.debug.markers,
            },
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
        distance,
        scrub,
        reverse,
      ],
      revertOnUpdate: true,
    }
  );

  return (
    <div
      ref={containerRef}
      className={className}
    >
      <div ref={contentRef}>
        {children}
      </div>
    </div>
  );
}