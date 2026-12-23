"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";

import { gsap, ScrollTrigger } from "@/animations/gsap";
import { smoothScrollConfig } from "@/config/smooth-scroll.config";

interface SmoothScrollProviderProps {
  children: ReactNode;
}

export default function SmoothScrollProvider({
  children,
}: SmoothScrollProviderProps) {
  useEffect(() => {
    if (!smoothScrollConfig.enabled) {
      return;
    }

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const pointerPreference = window.matchMedia(
      "(pointer: coarse)"
    );

    let lenis: Lenis | null = null;

    function updateScrollTrigger() {
      ScrollTrigger.update();
    }

    function updateFrame(time: number) {
      lenis?.raf(time * 1000);
    }

    function stopInertia() {
      lenis?.scrollTo(window.scrollY, {
        immediate: true,
        force: true,
      });
    }

    function handleNavigation(event: MouseEvent) {
      if (
        !smoothScrollConfig.navigation
          .stopInertiaOnNavigate ||
        !(event.target instanceof Element)
      ) {
        return;
      }

      const navigationElement = event.target.closest(
        "a[href], button"
      );

      if (navigationElement) {
        stopInertia();
      }
    }

    function destroyLenis() {
      if (!lenis) {
        return;
      }

      gsap.ticker.remove(updateFrame);

      lenis.off("scroll", updateScrollTrigger);

      lenis.destroy();

      lenis = null;
    }

    function initializeLenis() {
      destroyLenis();

      const shouldUseNativeScroll =
        (
          smoothScrollConfig.accessibility
            .respectReducedMotion &&
          motionPreference.matches
        ) ||
        (
          smoothScrollConfig.accessibility
            .preserveNativeTouch &&
          pointerPreference.matches
        );

      if (shouldUseNativeScroll) {
        return;
      }

      lenis = new Lenis({
        lerp: smoothScrollConfig.animation.lerp,

        smoothWheel:
          smoothScrollConfig.animation.smoothWheel,

        syncTouch:
          smoothScrollConfig.animation.syncTouch,

        wheelMultiplier:
          smoothScrollConfig.animation.wheelMultiplier,

        touchMultiplier:
          smoothScrollConfig.animation.touchMultiplier,

        infinite:
          smoothScrollConfig.animation.infinite,

        autoRaf:
          smoothScrollConfig.integration.autoRaf,

        autoResize:
          smoothScrollConfig.integration.autoResize,

        anchors:
          smoothScrollConfig.navigation.anchors,
      });

      if (
        smoothScrollConfig.integration.syncWithGSAP
      ) {
        lenis.on("scroll", updateScrollTrigger);
      }

      if (!smoothScrollConfig.integration.autoRaf) {
        gsap.ticker.add(updateFrame);
      }

      ScrollTrigger.refresh();
    }

    initializeLenis();

    motionPreference.addEventListener(
      "change",
      initializeLenis
    );

    pointerPreference.addEventListener(
      "change",
      initializeLenis
    );

    document.addEventListener(
      "click",
      handleNavigation,
      true
    );

    window.addEventListener(
      "popstate",
      stopInertia
    );

    return () => {
      destroyLenis();

      motionPreference.removeEventListener(
        "change",
        initializeLenis
      );

      pointerPreference.removeEventListener(
        "change",
        initializeLenis
      );

      document.removeEventListener(
        "click",
        handleNavigation,
        true
      );

      window.removeEventListener(
        "popstate",
        stopInertia
      );
    };
  }, []);

  return <>{children}</>;
}