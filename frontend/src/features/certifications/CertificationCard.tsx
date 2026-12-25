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
      className="group relative isolate flex h-full min-w-0 flex-col gap-6 overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 transition-[border-color,box-shadow,transform] duration-300 hover:border-[var(--credential-border)] hover:shadow-[0_0_40px_var(--credential-glow)] motion-safe:hover:-translate-y-1 sm:p-7"
    >
      {/* Ambient illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 -z-10 size-64 rounded-full bg-[var(--credential-glow)] blur-3xl"
      />

      {/* Credential header */}
      <div className="flex min-w-0 items-center gap-4">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-[var(--credential-border)] bg-[var(--credential-surface)] text-[var(--credential-color)] sm:size-14">
          <CertificationIcon
            name={
              isInternship
                ? "briefcase"
                : "graduation-cap"
            }
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--credential-color)] sm:text-xs">
            {credential.type}
          </span>

          <span className="break-words text-sm font-medium text-[var(--color-text)] sm:text-base">
            {credential.organization}
          </span>
        </div>

        <span
          aria-hidden="true"
          className="font-mono text-xs text-[var(--color-text-muted)]"
        >
          {credential.index}
        </span>
      </div>

      {/* Decorative accent line */}
      <span
        aria-hidden="true"
        className="h-px w-10 bg-[var(--credential-color)] opacity-60 transition-[width,opacity] duration-300 group-hover:w-16 group-hover:opacity-100"
      />

      {/* Credential information */}
      <div className="flex flex-1 flex-col gap-4">
        <h3 className="break-words font-display text-xl font-semibold text-[var(--color-text)] sm:text-2xl">
          {credential.title}
        </h3>

        {/* Date and duration */}
        <div className="flex flex-wrap gap-x-5 gap-y-3">
          {credential.period && (
            <div className="flex items-center gap-2">
              <CertificationIcon
                name="calendar"
                className="size-4 text-[var(--credential-color)]"
              />

              <span className="text-xs text-[var(--color-text-secondary)] sm:text-sm">
                {credential.period}
              </span>
            </div>
          )}

          {!credential.period &&
            credential.issuedDate && (
              <div className="flex items-center gap-2">
                <CertificationIcon
                  name="calendar"
                  className="size-4 text-[var(--credential-color)]"
                />

                <span className="text-xs text-[var(--color-text-secondary)] sm:text-sm">
                  {credential.issuedDate}
                </span>
              </div>
            )}

          {credential.duration && (
            <div className="flex items-center gap-2">
              <CertificationIcon
                name="clock"
                className="size-4 text-[var(--credential-color)]"
              />

              <span className="text-xs text-[var(--color-text-secondary)] sm:text-sm">
                {credential.duration}
              </span>
            </div>
          )}
        </div>

        {/* Credential description */}
        <p className="text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
          {credential.description}
        </p>

        {/* Technology and learning tags */}
        <ul
          aria-label="Related skills"
          className="m-0 flex list-none flex-wrap gap-2 p-0"
        >
          {credential.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-[var(--radius-sm)] border border-[var(--credential-border)] bg-[var(--credential-surface)] px-2.5 py-1 font-mono text-[10px] text-[var(--credential-color)] sm:text-xs"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>

      {/* Card footer */}
      <div className="border-t border-[var(--color-border)] pt-4">
        <button
          type="button"
          onClick={onView}
          aria-label={`View ${credential.title} certificate`}
          aria-haspopup="dialog"
          className="group/action flex min-h-12 w-full items-center justify-between gap-3 rounded-[var(--radius-md)] border border-[var(--credential-border)] bg-[var(--credential-surface)] px-4 py-3 text-sm font-medium text-[var(--credential-color)] transition-[background-color,border-color,box-shadow] duration-300 hover:border-[var(--credential-color)] hover:bg-[var(--credential-glow)] hover:shadow-[0_0_20px_var(--credential-glow)]"
        >
          <span className="flex items-center gap-2.5">
            <CertificationIcon
              name="award"
              className="size-5"
            />

            View Certificate
          </span>

          <CertificationIcon
            name="maximize"
            className="size-4 transition-transform duration-300 motion-safe:group-hover/action:scale-110"
          />
        </button>
      </div>
    </article>
  );
}