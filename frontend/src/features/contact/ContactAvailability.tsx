import type { CSSProperties } from "react";

import { contactConfig } from "@/config/contact.config";

import ContactIcon from "./ContactIcon";

export default function ContactAvailability() {
  const { availability } = contactConfig;

  const availabilityStyles = {
    "--availability-color": availability.color,
    "--availability-border": `${availability.color}30`,
    "--availability-surface": `${availability.color}08`,
    "--availability-glow": `${availability.color}35`,
  } as CSSProperties;

  return (
    <div
      style={availabilityStyles}
      className="
        relative overflow-hidden rounded-2xl
        border border-[var(--availability-border)]
        bg-[var(--availability-surface)]
        p-5 sm:p-6
      "
    >
      {/* Decorative ambient lighting */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-16 -top-16 h-48 w-48 rounded-full
        "
        style={{
          background: `radial-gradient(
            circle,
            ${availability.color}0D,
            transparent 70%
          )`,
        }}
      />

      <div className="relative flex flex-col gap-4">
        {/* Availability status */}
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="
              relative flex h-3 w-3 shrink-0
              items-center justify-center
            "
          >
            <span
              className="
                absolute inset-0 rounded-full
                bg-[var(--availability-color)]
                opacity-20
              "
            />

            <span
              className="
                relative h-2 w-2 rounded-full
                bg-[var(--availability-color)]
                shadow-[0_0_12px_var(--availability-glow)]
              "
            />
          </span>

          <h3
            className="
              text-base font-semibold
              text-[var(--availability-color)]
              sm:text-lg
            "
          >
            {availability.label}
          </h3>
        </div>

        {/* Availability description */}
        <p
          className="
            text-sm leading-relaxed
            text-[var(--color-text-secondary)]
          "
        >
          {availability.description}
        </p>

        {/* Decorative separator */}
        <div
          aria-hidden="true"
          className="
            h-px w-full bg-gradient-to-r
            from-[var(--availability-border)]
            to-transparent
          "
        />

        {/* Professional location */}
        <div
          className="
            flex items-center gap-2
            text-sm text-[var(--color-text-secondary)]
          "
        >
          <ContactIcon
            name="map-pin"
            size={17}
            className="shrink-0 text-[var(--availability-color)]"
          />

          <span>Based in {availability.location}</span>
        </div>
      </div>
    </div>
  );
}