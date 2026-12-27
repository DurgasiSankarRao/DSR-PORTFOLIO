import type { CSSProperties } from "react";

import { certificationsConfig } from "@/config/certifications.config";

import CertificationIcon from "./CertificationIcon";

import type { CertificationIconName } from "./CertificationIcon";

const { credentials } = certificationsConfig;

interface CredentialStat {
  id: string;
  value: number;
  label: string;
  description: string;
  icon: CertificationIconName;
  color: string;
}

const stats: CredentialStat[] = [
  {
    id: "total",
    value: credentials.length,
    label: "Total Credentials",
    description: "Continuous growth",
    icon: "award",
    color: "#A895FF",
  },
  {
    id: "internships",
    value: credentials.filter(
      (credential) =>
        credential.category === "internship"
    ).length,
    label: "Internships",
    description: "Practical experience",
    icon: "briefcase",
    color: "#40DFFF",
  },
  {
    id: "courses",
    value: credentials.filter(
      (credential) =>
        credential.category === "course"
    ).length,
    label: "Courses Completed",
    description: "Technical learning",
    icon: "graduation-cap",
    color: "#FBBF24",
  },
];

export default function CertificationsStats() {
  return (
    <dl className="mx-auto grid w-full min-w-0 max-w-3xl grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
      {stats.map((stat) => {
        const statStyle = {
          "--stat-color": stat.color,
          "--stat-glow": `${stat.color}12`,
          "--stat-border": `${stat.color}30`,
        } as CSSProperties;

        return (
          <div
            key={stat.id}
            style={statStyle}
            className="group relative isolate flex min-w-0 items-center gap-3 overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-3 transition-[border-color,box-shadow] duration-300 hover:border-[var(--stat-border)] hover:shadow-[0_0_20px_var(--stat-glow)] sm:p-4"
          >
            {/* Ambient corner illumination */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 -z-10 size-24 rounded-full bg-[var(--stat-glow)] blur-3xl"
            />

            {/* Decorative icon */}
            <div
              aria-hidden="true"
              className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-[var(--stat-border)] bg-[var(--stat-glow)] text-[var(--stat-color)] transition-transform duration-300 motion-safe:group-hover:scale-105"
            >
              <CertificationIcon
                name={stat.icon}
                className="size-5"
              />
            </div>

            {/* Statistic label and value */}
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <dt className="order-2 text-xs font-medium text-[var(--color-text)]">
                {stat.label}
              </dt>

              <dd className="order-1 m-0 font-display text-2xl font-semibold leading-none tracking-tight text-[var(--stat-color)] lg:text-3xl">
                {String(stat.value).padStart(2, "0")}
              </dd>

              <dd className="order-3 m-0 text-[11px] leading-snug text-[var(--color-text-muted)]">
                {stat.description}
              </dd>
            </div>
          </div>
        );
      })}
    </dl>
  );
}