"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";

import { animationConfig } from "@/config/animation.config";

import IntroBrand from "./IntroBrand";
import IntroBackground from "./IntroBackground";
import IntroProgress from "./IntroProgress";

interface IntroScreenProps {
  onSkip: () => void;
}

export default function IntroScreen({
  onSkip,
}: IntroScreenProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const skipButtonRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;

    if (!dialog.open) {
      dialog.showModal();
    }

    document.body.style.overflow = "hidden";

    skipButtonRef.current?.focus({
      preventScroll: true,
    });

    return () => {
      if (dialog.open) {
        dialog.close();
      }

      document.body.style.overflow = previousOverflow;

      if (
        previousFocus instanceof HTMLElement &&
        previousFocus.isConnected
      ) {
        previousFocus.focus({
          preventScroll: true,
        });
      }
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-label="DSR cinematic introduction"
      onCancel={(event) => {
        event.preventDefault();
        onSkip();
      }}
      className="fixed inset-0 m-0 h-[100dvh] max-h-none w-screen max-w-none overflow-hidden border-0 bg-transparent p-0 text-[var(--color-text-primary)] backdrop:bg-transparent"
    >
      <motion.div
        className="relative isolate flex h-full w-full items-center justify-center overflow-hidden bg-[var(--color-background)]"
        initial={false}
        animate={{
          opacity: 1,
        }}
        exit={{
          opacity: 0,
          transition: {
            duration: prefersReducedMotion
              ? 0
              : animationConfig.duration.entranceExit,
            ease: [...animationConfig.easing.cinematic],
          },
        }}
      >
        {/* Cinematic universe background */}
        <IntroBackground />

        {/* Skip entrance button */}
        <button
          ref={skipButtonRef}
          type="button"
          onClick={onSkip}
          className="absolute right-5 top-5 z-20 inline-flex min-h-11 items-center gap-3 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]/80 px-5 py-2 font-mono text-xs uppercase tracking-widest text-[var(--color-text-secondary)] backdrop-blur-md transition-colors duration-300 hover:border-[var(--color-primary)] hover:text-[var(--color-text-primary)] sm:right-10 sm:top-10"
        >
          Skip Intro

          <span
            aria-hidden="true"
            className="text-[var(--color-accent)]"
          >
            ↗
          </span>
        </button>

        {/* Main entrance content */}
        <div className="relative z-10 flex w-full flex-col items-center justify-center px-6">
          <IntroBrand />

          <div className="mt-12 sm:mt-16">
            <IntroProgress />
          </div>
        </div>

        {/* Bottom-left identity */}
        <div
          aria-hidden="true"
          className="absolute bottom-6 left-6 hidden font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-text-muted)] sm:block sm:bottom-10 sm:left-10"
        >
          DSR / Digital Experience
        </div>

        {/* Bottom-right sequence indicator */}
        <div
          aria-hidden="true"
          className="absolute bottom-6 right-6 hidden items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-[var(--color-text-muted)] sm:flex sm:bottom-10 sm:right-10"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />

          Entrance / 01
        </div>
      </motion.div>
    </dialog>
  );
}