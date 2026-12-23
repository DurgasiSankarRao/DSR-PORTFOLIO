"use client";

import {
  useEffect,
  useState,
  type RefObject,
} from "react";

interface ViewportVisibilityOptions {
  rootMargin?: string;
  threshold?: number;
}

export function useViewportVisibility<
  T extends HTMLElement
>(
  elementRef: RefObject<T | null>,
  {
    rootMargin = "100px",
    threshold = 0,
  }: ViewportVisibilityOptions = {}
): boolean {
  const [isVisible, setIsVisible] =
    useState(true);

  useEffect(() => {
    const element = elementRef.current;

    if (
      !element ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (entry) {
          setIsVisible(entry.isIntersecting);
        }
      },
      {
        root: null,
        rootMargin,
        threshold,
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [elementRef, rootMargin, threshold]);

  return isVisible;
}