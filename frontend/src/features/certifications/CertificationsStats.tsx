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
    <dl className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5 lg:gap-6">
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
            className="group relative isolate flex min-w-0 flex-col gap-4 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 transition-[border-color,box-shadow] duration-300 hover:border-[var(--stat-border)] hover:shadow-[0_0_30px_var(--stat-glow)] sm:p-6"
          >
            {/* Ambient corner illumination */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 -z-10 size-40 rounded-full bg-[var(--stat-glow)] blur-3xl"
            />

            {/* Decorative icon */}
            <div className="flex size-12 items-center justify-center rounded-[var(--radius-md)] border border-[var(--stat-border)] bg-[var(--stat-glow)] text-[var(--stat-color)]">
              <CertificationIcon
                name={stat.icon}
                className="size-6"
              />
            </div>

            {/* Statistic label and value */}
            <div className="flex flex-col gap-2">
              <dt className="order-2 text-sm font-medium text-[var(--color-text)] sm:text-base">
                {stat.label}
              </dt>

              <dd className="order-1 m-0 font-display text-4xl font-semibold leading-none tracking-tight text-[var(--stat-color)] lg:text-5xl">
                {String(stat.value).padStart(2, "0")}
              </dd>

              <dd className="order-3 m-0 text-xs text-[var(--color-text-muted)] sm:text-sm">
                {stat.description}
              </dd>
            </div>

            {/* Accent line */}
            <span
              aria-hidden="true"
              className="h-px w-8 bg-[var(--stat-color)] opacity-60 transition-[width,opacity] duration-300 group-hover:w-14 group-hover:opacity-100"
            />
          </div>
        );
      })}
    </dl>
  );
}