import type { ReactNode } from "react";

import type { ProjectIconName } from "@/config/projects.config";

export type ProjectInterfaceIconName =
  | "github"
  | "external-link"
  | "arrow-up-right"
  | "arrow-right"
  | "close"
  | "chevron-left"
  | "chevron-right"
  | "layers"
  | "monitor"
  | "flask-conical"
  | "code"
  | "images"
  | "check-circle"
  | "clock"
  | "server"
  | "globe"
  | "sparkles"
  | "target"
  | "maximize";

export type ProjectIconType =
  | ProjectIconName
  | ProjectInterfaceIconName;

interface ProjectIconProps {
  name: ProjectIconType;
  size?: number;
  className?: string;
  strokeWidth?: number;
}

const icons: Record<ProjectIconType, ReactNode> = {
  database: (
    <>
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5v14a9 3 0 0 0 18 0V5" />
      <path d="M3 12a9 3 0 0 0 18 0" />
    </>
  ),

  orbit: (
    <>
      <circle cx="12" cy="12" r="3" />
      <circle cx="19" cy="5" r="2" />
      <circle cx="5" cy="19" r="2" />
      <path d="M17.4 6.6C14.2 3.4 8.8 4.2 5.5 7.5s-4.1 8.7-.9 11.9" />
      <path d="M6.6 17.4c3.2 3.2 8.6 2.4 11.9-.9s4.1-8.7.9-11.9" />
    </>
  ),

  "shopping-bag": (
    <>
      <path d="M6 3h12l3 5v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8l3-5Z" />
      <path d="M3 8h18" />
      <path d="M8 12a4 4 0 0 0 8 0" />
    </>
  ),

  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),

  "layout-dashboard": (
    <>
      <rect x="3" y="3" width="7" height="9" rx="1" />
      <rect x="14" y="3" width="7" height="5" rx="1" />
      <rect x="14" y="12" width="7" height="9" rx="1" />
      <rect x="3" y="16" width="7" height="5" rx="1" />
    </>
  ),

  keyboard: (
    <>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01" />
      <path d="M6 13h.01M10 13h.01M14 13h.01M18 13h.01" />
      <path d="M8 16h8" />
    </>
  ),

  "cloud-sun": (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M12 2V1M4.9 3.9l1.4 1.4M19.1 3.9l-1.4 1.4M20 8h2M2 8h2" />
      <path d="M6 21h12a4 4 0 0 0 .4-8 6 6 0 0 0-11.5 1.2A3.5 3.5 0 0 0 6 21Z" />
    </>
  ),

  calculator: (
    <>
      <rect x="5" y="2" width="14" height="20" rx="2" />
      <path d="M8 6h8" />
      <path d="M8 10h.01M12 10h.01M16 10h.01" />
      <path d="M8 14h.01M12 14h.01M16 14h.01" />
      <path d="M8 18h.01M12 18h.01M16 18h.01" />
    </>
  ),

  brain: (
    <>
      <path d="M12 18V5a3 3 0 0 0-6-.5A4 4 0 0 0 3 11a4 4 0 0 0 1 6 4 4 0 0 0 8 1Z" />
      <path d="M12 18V5a3 3 0 0 1 6-.5 4 4 0 0 1 3 6.5 4 4 0 0 1-1 6 4 4 0 0 1-8 1Z" />
      <path d="M6 8a3 3 0 0 0 3 3M18 8a3 3 0 0 1-3 3" />
      <path d="M7 16a3 3 0 0 1 2-3M17 16a3 3 0 0 0-2-3" />
    </>
  ),

  "gamepad-2": (
    <>
      <path d="M6 7h12a4 4 0 0 1 4 3.5l1 6a3 3 0 0 1-5 2.5l-3-3H9l-3 3a3 3 0 0 1-5-2.5l1-6A4 4 0 0 1 6 7Z" />
      <path d="M7 10v4M5 12h4" />
      <path d="M16 11h.01M19 14h.01" />
    </>
  ),

  github: (
    <>
      <path d="M9 19c-4.3 1.3-4.3-2.2-6-2.7" />
      <path d="M15 22v-3.4a3 3 0 0 0-.8-2.3c2.7-.3 5.6-1.3 5.6-6A4.7 4.7 0 0 0 18.5 7a4.4 4.4 0 0 0-.1-3.3s-1-.3-3.4 1.3a12 12 0 0 0-6 0C6.6 3.4 5.6 3.7 5.6 3.7A4.4 4.4 0 0 0 5.5 7a4.7 4.7 0 0 0-1.3 3.3c0 4.7 2.9 5.7 5.6 6A3 3 0 0 0 9 18.6V22" />
    </>
  ),

  "external-link": (
    <>
      <path d="M15 3h6v6M21 3l-9 9" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </>
  ),

  "arrow-up-right": (
    <>
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </>
  ),

  "arrow-right": (
    <>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </>
  ),

  close: (
    <>
      <path d="m18 6-12 12" />
      <path d="m6 6 12 12" />
    </>
  ),

  "chevron-left": (
    <path d="m15 18-6-6 6-6" />
  ),

  "chevron-right": (
    <path d="m9 18 6-6-6-6" />
  ),

  layers: (
    <>
      <path d="m12 2 10 5-10 5L2 7l10-5Z" />
      <path d="m2 12 10 5 10-5" />
      <path d="m2 17 10 5 10-5" />
    </>
  ),

  monitor: (
    <>
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M12 17v4M8 21h8" />
    </>
  ),

  "flask-conical": (
    <>
      <path d="M9 3h6M10 3v7l-6.5 10a1 1 0 0 0 .8 1.5h15.4a1 1 0 0 0 .8-1.5L14 10V3" />
      <path d="M7 16h10" />
    </>
  ),

  code: (
    <>
      <path d="m8 6-6 6 6 6" />
      <path d="m16 6 6 6-6 6" />
      <path d="m14 4-4 16" />
    </>
  ),

  images: (
    <>
      <rect x="7" y="3" width="14" height="14" rx="2" />
      <circle cx="11" cy="7" r="1" />
      <path d="m7 14 4-4 3 3 3-3 4 4" />
      <path d="M17 21H5a2 2 0 0 1-2-2V7" />
    </>
  ),

  "check-circle": (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12 3 3 5-6" />
    </>
  ),

  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),

  server: (
    <>
      <rect x="3" y="3" width="18" height="8" rx="2" />
      <rect x="3" y="13" width="18" height="8" rx="2" />
      <path d="M7 7h.01M7 17h.01" />
      <path d="M11 7h6M11 17h6" />
    </>
  ),

  globe: (
    <>
      <circle cx="12" cy="12" r="10" />
      <ellipse cx="12" cy="12" rx="4" ry="10" />
      <path d="M2 12h20" />
    </>
  ),

  sparkles: (
    <>
      <path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z" />
      <path d="M5 2v6M2 5h6M19 16v6M16 19h6" />
    </>
  ),

  target: (
    <>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </>
  ),

  maximize: (
    <>
      <path d="M8 3H3v5M16 3h5v5M21 16v5h-5M3 16v5h5" />
    </>
  ),
};

export default function ProjectIcon({
  name,
  size = 24,
  className = "",
  strokeWidth = 1.7,
}: ProjectIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {icons[name]}
    </svg>
  );
}