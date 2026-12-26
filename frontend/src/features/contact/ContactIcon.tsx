import type { ReactNode } from "react";

export type ContactIconName =
  | "mail"
  | "github"
  | "linkedin"
  | "copy"
  | "check"
  | "external-link"
  | "map-pin"
  | "send"
  | "user"
  | "message"
  | "alert-circle"
  | "arrow-up-right"
  | "briefcase"
  | "loader";

type ContactIconProps = {
  name: ContactIconName;
  className?: string;
  size?: number;
};

const iconPaths: Record<ContactIconName, ReactNode> = {
  mail: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 6-10 7L2 6" />
    </>
  ),

  github: (
    <>
      <path d="M9 19c-4.3 1.3-4.3-2.2-6-2.7" />
      <path d="M15 22v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.2-1.5 6.2-6.8a5.3 5.3 0 0 0-1.4-3.7 5 5 0 0 0-.1-3.7s-1.1-.3-3.8 1.4a13 13 0 0 0-7 0C5.3 1 4.2 1.3 4.2 1.3a5 5 0 0 0-.1 3.7 5.3 5.3 0 0 0-1.4 3.7c0 5.3 3.2 6.5 6.2 6.8A3.4 3.4 0 0 0 8 18.1V22" />
    </>
  ),

  linkedin: (
    <>
      <rect x="2" y="2" width="20" height="20" rx="3" />
      <path d="M7 10v7" />
      <path d="M7 7h.01" />
      <path d="M11 17v-7" />
      <path d="M11 13a3 3 0 0 1 6 0v4" />
    </>
  ),

  copy: (
    <>
      <rect x="8" y="8" width="13" height="13" rx="2" />
      <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
    </>
  ),

  check: <path d="m5 12 4 4L19 6" />,

  "external-link": (
    <>
      <path d="M13 5h6v6" />
      <path d="m19 5-9 9" />
      <path d="M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6" />
    </>
  ),

  "map-pin": (
    <>
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),

  send: (
    <>
      <path d="m22 2-7 20-4-9-9-4Z" />
      <path d="M22 2 11 13" />
    </>
  ),

  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
    </>
  ),

  message: (
    <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l2.5-4A8.5 8.5 0 1 1 21 11.5Z" />
  ),

  "alert-circle": (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v4" />
      <path d="M12 16h.01" />
    </>
  ),

  "arrow-up-right": (
    <>
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </>
  ),

  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="14" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M3 13h18" />
      <path d="M10 13v2h4v-2" />
    </>
  ),

  loader: (
    <path d="M21 12a9 9 0 1 1-9-9" />
  ),
};

export default function ContactIcon({
  name,
  className = "",
  size = 24,
}: ContactIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {iconPaths[name]}
    </svg>
  );
}