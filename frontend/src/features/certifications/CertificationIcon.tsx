export type CertificationIconName =
  | "award"
  | "briefcase"
  | "graduation-cap"
  | "external-link"
  | "maximize"
  | "close"
  | "calendar"
  | "clock"
  | "chevron-left"
  | "chevron-right";

interface CertificationIconProps {
  name: CertificationIconName;
  className?: string;
}

export default function CertificationIcon({
  name,
  className = "",
}: CertificationIconProps) {
  const icons = {
    award: (
      <>
        <circle cx="12" cy="8" r="6" />
        <path d="M8.2 12.7 6 22l6-3 6 3-2.2-9.3" />
      </>
    ),

    briefcase: (
      <>
        <rect
          x="3"
          y="7"
          width="18"
          height="14"
          rx="2"
        />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        <path d="M3 13h18" />
        <path d="M10 13v2h4v-2" />
      </>
    ),

    "graduation-cap": (
      <>
        <path d="m2 10 10-5 10 5-10 5-10-5Z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
        <path d="M22 10v6" />
      </>
    ),

    "external-link": (
      <>
        <path d="M13 5h6v6" />
        <path d="m19 5-9 9" />
        <path d="M19 13v6H5V5h6" />
      </>
    ),

    maximize: (
      <>
        <path d="M8 3H3v5" />
        <path d="M16 3h5v5" />
        <path d="M21 16v5h-5" />
        <path d="M3 16v5h5" />
      </>
    ),

    close: (
      <>
        <path d="m6 6 12 12" />
        <path d="M18 6 6 18" />
      </>
    ),

    calendar: (
      <>
        <rect
          x="3"
          y="5"
          width="18"
          height="16"
          rx="2"
        />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </>
    ),

    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),

    "chevron-left": (
      <path d="m15 18-6-6 6-6" />
    ),

    "chevron-right": (
      <path d="m9 18 6-6-6-6" />
    ),
  };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={`size-6 shrink-0 ${className}`}
    >
      {icons[name]}
    </svg>
  );
}