"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

import {
  contactConfig,
  type ContactChannel,
} from "@/config/contact.config";

import ContactIcon from "./ContactIcon";

type ContactCardProps = {
  channel: ContactChannel;
};

type CopyStatus = "idle" | "copied" | "error";

export default function ContactCard({
  channel,
}: ContactCardProps) {
  const {
    icon,
    label,
    value,
    href,
    description,
    color,
    copyable,
    external,
  } = channel;

  const linkTarget = external ? "_blank" : undefined;

  const linkRel = external
    ? "noopener noreferrer"
    : undefined;

  const linkLabel = external
    ? `Visit ${label} (opens in a new tab)`
    : `Open ${label}`;

  const [copyStatus, setCopyStatus] =
    useState<CopyStatus>("idle");

  const timeoutRef = useRef<
    ReturnType<typeof setTimeout> | null
  >(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    if (!copyable) return;

    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
    }

    try {
      await navigator.clipboard.writeText(value);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }

    timeoutRef.current = setTimeout(() => {
      setCopyStatus("idle");
      timeoutRef.current = null;
    }, contactConfig.animation.feedbackDuration);
  }

  const cardStyles = {
    "--contact-color": color,
    "--contact-border": `${color}40`,
    "--contact-surface": `${color}0D`,
    "--contact-glow": `${color}12`,
  } as CSSProperties;

  return (
    <article
      style={cardStyles}
      className="
        group relative min-w-0 overflow-hidden
        rounded-2xl border border-[var(--color-border)]
        bg-[var(--color-surface)]
        p-4 sm:p-5
        transition-[border-color,box-shadow,transform]
        duration-300
        hover:border-[var(--contact-border)]
        hover:shadow-[0_0_30px_var(--contact-glow)]
        motion-safe:hover:-translate-y-1
        motion-reduce:transition-none
      "
    >
      {/* Decorative accent */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-y-5 left-0
          w-px rounded-full
          bg-[var(--contact-color)]
          opacity-40 transition-opacity
          group-hover:opacity-100
        "
      />

      <div className="flex items-center gap-3 sm:gap-4">
        {/* Channel icon */}
        <div
          className="
            flex h-12 w-12 shrink-0
            items-center justify-center rounded-xl
            border border-[var(--contact-border)]
            bg-[var(--contact-surface)]
            text-[var(--contact-color)]
            sm:h-14 sm:w-14
          "
        >
          <ContactIcon name={icon} size={23} />
        </div>

        {/* Contact information */}
        <div className="min-w-0 flex-1">
          <p
            className="
              font-mono text-[10px] uppercase
              tracking-[0.15em]
              text-[var(--color-text-muted)]
              sm:text-xs
            "
          >
            {label}
          </p>

          <a
            href={href}
            target={linkTarget}
            rel={linkRel}
            className="
              mt-1 inline-block max-w-full
              break-all text-sm font-medium
              text-[var(--color-text-primary)]
              transition-colors
              hover:text-[var(--contact-color)]
              sm:text-base
            "
          >
            {value}

            {external && (
              <span className="sr-only">
                {" "}(opens in a new tab)
              </span>
            )}
          </a>

          <p
            className="
              mt-1 text-xs leading-relaxed
              text-[var(--color-text-secondary)]
            "
          >
            {description}
          </p>
        </div>

        {/* Channel action */}
        {copyable ? (
          <button
            type="button"
            onClick={handleCopy}
            aria-label={
              copyStatus === "copied"
                ? "Email address copied"
                : "Copy email address"
            }
            title={
              copyStatus === "copied"
                ? "Copied!"
                : "Copy email address"
            }
            className="
              flex h-11 w-11 shrink-0
              items-center justify-center rounded-xl
              border border-[var(--color-border)]
              text-[var(--color-text-secondary)]
              transition-colors
              hover:border-[var(--contact-border)]
              hover:bg-[var(--contact-surface)]
              hover:text-[var(--contact-color)]
            "
          >
            <ContactIcon
              name={
                copyStatus === "copied"
                  ? "check"
                  : "copy"
              }
              size={18}
              className={
                copyStatus === "copied"
                  ? "text-[#34D399]"
                  : ""
              }
            />
          </button>
        ) : (
          <a
            href={href}
            target={linkTarget}
            rel={linkRel}
            aria-label={linkLabel}
            className="
              flex h-11 w-11 shrink-0
              items-center justify-center rounded-xl
              border border-[var(--color-border)]
              text-[var(--color-text-secondary)]
              transition-colors
              hover:border-[var(--contact-border)]
              hover:bg-[var(--contact-surface)]
              hover:text-[var(--contact-color)]
            "
          >
            <ContactIcon
              name="arrow-up-right"
              size={20}
            />
          </a>
        )}
      </div>

      {/* Accessible clipboard feedback */}
      <div
        role="status"
        aria-live="polite"
        className="sr-only"
      >
        {copyStatus === "copied"
          ? "Email address copied to clipboard."
          : copyStatus === "error"
            ? "Unable to copy email address. Please copy it manually."
            : ""}
      </div>

      {copyStatus !== "idle" && (
        <p
          aria-hidden="true"
          className={`mt-3 text-xs ${
            copyStatus === "copied"
              ? "text-[#34D399]"
              : "text-[#F87171]"
          }`}
        >
          {copyStatus === "copied"
            ? "Email copied to clipboard."
            : "Unable to copy. Please copy the email manually."}
        </p>
      )}
    </article>
  );
}