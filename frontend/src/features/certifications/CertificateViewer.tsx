"use client";

import Image from "next/image";

import {
  useEffect,
  useRef,
} from "react";

import type {
  CSSProperties,
  KeyboardEvent,
  MouseEvent,
} from "react";

import {
  certificationsConfig,
} from "@/config/certifications.config";

import type {
  Credential,
} from "@/config/certifications.config";

import CertificationIcon from "./CertificationIcon";

interface CertificateViewerProps {
  credential: Credential | null;
  activeIndex: number;
  totalCredentials: number;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
  onSelect: (index: number) => void;
}

export default function CertificateViewer({
  credential,
  activeIndex,
  totalCredentials,
  onClose,
  onPrevious,
  onNext,
  onSelect,
}: CertificateViewerProps) {
  const dialogRef =
    useRef<HTMLDialogElement>(null);

  const closeButtonRef =
    useRef<HTMLButtonElement>(null);

  const previousFocusRef =
    useRef<HTMLElement | null>(null);

  const isOpen = credential !== null;

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (isOpen && !dialog.open) {
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;

      dialog.showModal();

      closeButtonRef.current?.focus();
    }

    if (!isOpen && dialog.open) {
      dialog.close();

      previousFocusRef.current?.focus();

      previousFocusRef.current = null;
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow =
        previousOverflow;
    };
  }, [isOpen]);

  function handleKeyboard(
    event: KeyboardEvent<HTMLDialogElement>
  ) {
    if (totalCredentials <= 1) return;

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      onPrevious();
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      onNext();
    }
  }

  function handleBackdropClick(
    event: MouseEvent<HTMLDialogElement>
  ) {
    if (event.target === event.currentTarget) {
      onClose();
    }
  }

  const viewerStyle = {
    "--viewer-color":
      credential?.color ?? "#A895FF",

    "--viewer-border":
      `${credential?.color ?? "#A895FF"}40`,

    "--viewer-glow":
      `${credential?.color ?? "#A895FF"}15`,
  } as CSSProperties;

  return (
    <dialog
      ref={dialogRef}
      aria-label={
        certificationsConfig.accessibility.viewerLabel
      }
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
      onKeyDown={handleKeyboard}
      data-lenis-prevent
      style={viewerStyle}
      className="fixed inset-0 m-auto max-h-[94dvh] w-[calc(100%-1.5rem)] max-w-6xl overflow-y-auto rounded-[var(--radius-xl)] border border-[var(--viewer-border)] bg-[var(--color-background)] p-0 text-[var(--color-text)] shadow-[0_0_80px_var(--viewer-glow)] backdrop:bg-black/85 backdrop:backdrop-blur-md sm:w-[calc(100%-3rem)]"
    >
      {credential && (
        <div className="flex min-w-0 flex-col">
          {/* Viewer header */}
          <header className="flex items-start justify-between gap-4 border-b border-[var(--color-border)] p-4 sm:p-6">
            <div
              aria-live="polite"
              aria-atomic="true"
              className="flex min-w-0 flex-col gap-2"
            >
              <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--viewer-color)] sm:text-xs">
                Credential{" "}
                {String(activeIndex + 1).padStart(2, "0")}
                {" / "}
                {String(totalCredentials).padStart(2, "0")}
              </span>

              <h2 className="break-words font-display text-lg font-semibold text-[var(--color-text)] sm:text-2xl">
                {credential.title}
              </h2>

              <p className="text-xs text-[var(--color-text-secondary)] sm:text-sm">
                {credential.organization}
              </p>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close certificate viewer"
              className="flex size-11 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] transition-colors duration-300 hover:border-[var(--viewer-border)] hover:text-[var(--viewer-color)]"
            >
              <CertificationIcon
                name="close"
                className="size-5"
              />
            </button>
          </header>

          {/* Certificate preview */}
          <div className="relative p-3 sm:p-6">
            <div className="relative h-[50dvh] min-h-[180px] max-h-[650px] w-full overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] sm:h-[60dvh]">
              <Image
                key={credential.id}
                src={credential.image.src}
                alt={credential.image.alt}
                fill
                sizes="(max-width: 640px) 90vw, (max-width: 1200px) 85vw, 1080px"
                className="object-contain p-3 sm:p-6"
              />
            </div>
          </div>

          {/* Gallery navigation */}
          {totalCredentials > 1 && (
            <div className="flex items-center justify-between gap-3 px-4 pb-4 sm:px-6 sm:pb-6">
              <button
                type="button"
                onClick={onPrevious}
                aria-label="Previous certificate"
                className="flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 text-[var(--color-text-secondary)] transition-colors duration-300 hover:border-[var(--viewer-border)] hover:text-[var(--viewer-color)]"
              >
                <CertificationIcon
                  name="chevron-left"
                  className="size-5"
                />

                <span className="hidden text-sm sm:inline">
                  Previous
                </span>
              </button>

              {/* Certificate position indicators */}
              <div
                role="group"
                aria-label="Select certificate"
                className="flex flex-wrap items-center justify-center gap-1"
              >
                {Array.from(
                  { length: totalCredentials },
                  (_, index) => {
                    const isActive =
                      index === activeIndex;

                    return (
                      <button
                        key={index}
                        type="button"
                        onClick={() => onSelect(index)}
                        aria-label={`View certificate ${index + 1}`}
                        aria-current={
                          isActive ? "true" : undefined
                        }
                        className="flex size-9 items-center justify-center rounded-full"
                      >
                        <span
                          aria-hidden="true"
                          className={`h-2 rounded-full transition-[width,background-color] duration-300 ${
                            isActive
                              ? "w-6 bg-[var(--viewer-color)]"
                              : "w-2 bg-[var(--color-text-muted)]"
                          }`}
                        />
                      </button>
                    );
                  }
                )}
              </div>

              <button
                type="button"
                onClick={onNext}
                aria-label="Next certificate"
                className="flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 text-[var(--color-text-secondary)] transition-colors duration-300 hover:border-[var(--viewer-border)] hover:text-[var(--viewer-color)]"
              >
                <span className="hidden text-sm sm:inline">
                  Next
                </span>

                <CertificationIcon
                  name="chevron-right"
                  className="size-5"
                />
              </button>
            </div>
          )}

          {/* Viewer footer */}
          <footer className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-[var(--color-border)] px-4 py-4 sm:px-6">
            <span className="text-xs text-[var(--color-text-secondary)]">
              Original certificate preview
            </span>

            <span className="hidden font-mono text-[10px] text-[var(--color-text-muted)] sm:inline">
              ← → Navigate · Esc Close
            </span>
          </footer>
        </div>
      )}
    </dialog>
  );
}