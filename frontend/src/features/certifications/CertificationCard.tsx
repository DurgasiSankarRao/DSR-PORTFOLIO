"use client";

import type { CSSProperties } from "react";

import type { Credential } from "@/config/certifications.config";

import CertificationIcon from "./CertificationIcon";

interface CertificationCardProps {
  credential: Credential;
  onView: () => void;
}

export default function CertificationCard({
  credential,
  onView,
}: CertificationCardProps) {
  const isInternship =
    credential.category === "internship";

  const credentialStyle = {
    "--credential-color": credential.color,
    "--credential-glow": `${credential.color}15`,
    "--credential-border": `${credential.color}35`,
    "--credential-surface": `${credential.color}08`,
  } as CSSProperties;

  return (
    <article
      style={credentialStyle}
      className="group relative isolate flex h-full min-w-0 flex-col gap-2 overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-3 transition-[border-color,box-shadow,transform] duration-300 hover:border-[var(--credential-border)] hover:shadow-[0_0_24px_var(--credential-glow)] motion-safe:hover:-translate-y-1 sm:p-4"
    >
      {/* Ambient illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 -z-10 size-32 rounded-full bg-[var(--credential-glow)] blur-3xl"
      />

      {/* Credential header */}
      <div className="flex min-w-0 items-center gap-2">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-[var(--credential-border)] bg-[var(--credential-surface)] text-[var(--credential-color)]">
          <CertificationIcon
            name={
              isInternship
                ? "briefcase"
                : "graduation-cap"
            }
            className="!size-5"
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="font-mono text-[10px] uppercase leading-snug tracking-wide text-[var(--credential-color)]">
            {credential.type}
          </span>

          <span className="break-words text-xs font-medium leading-snug text-[var(--color-text)]">
            {credential.organization}
          </span>
        </div>

        <span
          aria-hidden="true"
          className="hidden shrink-0 self-start font-mono text-[10px] text-[var(--color-text-muted)] xl:block"
        >
          {credential.index}
        </span>
      </div>

      {/* Credential information */}
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <h3 className="break-words font-display text-sm font-semibold leading-snug text-[var(--color-text)] sm:text-base">
          {credential.title}
        </h3>

        {/* Date and duration */}
        <div className="flex flex-wrap gap-x-2.5 gap-y-1">
          {credential.period && (
            <div className="flex min-w-0 items-center gap-1">
              <CertificationIcon
                name="calendar"
                className="!size-3.5 shrink-0 text-[var(--credential-color)]"
              />

              <span className="text-[11px] leading-snug text-[var(--color-text-secondary)]">
                {credential.period}
              </span>
            </div>
          )}

          {!credential.period &&
            credential.issuedDate && (
              <div className="flex min-w-0 items-center gap-1">
                <CertificationIcon
                  name="calendar"
                  className="!size-3.5 shrink-0 text-[var(--credential-color)]"
                />

                <span className="text-[11px] leading-snug text-[var(--color-text-secondary)]">
                  {credential.issuedDate}
                </span>
              </div>
            )}

          {credential.duration && (
            <div className="flex min-w-0 items-center gap-1">
              <CertificationIcon
                name="clock"
                className="!size-3.5 shrink-0 text-[var(--credential-color)]"
              />

              <span className="text-[11px] leading-snug text-[var(--color-text-secondary)]">
                {credential.duration}
              </span>
            </div>
          )}
        </div>

        {/* Credential description */}
        <p className="break-words text-xs leading-normal text-[var(--color-text-secondary)]">
          {credential.description}
        </p>

        {/* Technology and learning tags */}
        <ul
          aria-label="Related skills"
          className="m-0 flex min-w-0 list-none flex-wrap items-center gap-1 p-0 xl:flex-nowrap"
        >
          {credential.tags.map((tag) => (
            <li
              key={tag}
              className="max-w-full rounded-[var(--radius-sm)] border border-[var(--credential-border)] bg-[var(--credential-surface)] px-1 py-0.5 font-mono text-[10px] leading-snug text-[var(--credential-color)] xl:whitespace-nowrap"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>

      {/* Card footer */}
      <div className="mt-auto border-t border-[var(--color-border)] pt-2">
        <button
          type="button"
          onClick={onView}
          aria-label={`View ${credential.title} certificate`}
          aria-haspopup="dialog"
          className="group/action flex min-h-11 w-full items-center justify-center gap-1.5 rounded-lg border border-[var(--credential-border)] bg-[var(--credential-surface)] px-2 py-1.5 !text-xs font-medium text-[var(--credential-color)] transition-[background-color,border-color,box-shadow] duration-300 hover:border-[var(--credential-color)] hover:bg-[var(--credential-glow)] hover:shadow-[0_0_16px_var(--credential-glow)] lg:min-h-10"
        >
          <CertificationIcon
            name="award"
            className="!size-3.5 shrink-0"
          />

          <span className="min-w-0 text-center leading-snug">
            View Certificate
          </span>

          <CertificationIcon
            name="maximize"
            className="hidden !size-3.5 shrink-0 transition-transform duration-300 motion-safe:group-hover/action:scale-110 sm:block"
          />
        </button>
      </div>
    </article>
  );
}