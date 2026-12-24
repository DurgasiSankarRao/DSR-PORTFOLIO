import type { JourneyMilestoneIcon as JourneyIconName } from "@/config/journey.config";

interface JourneyMilestoneIconProps {
  name: JourneyIconName;
  className?: string;
}

export default function JourneyMilestoneIcon({
  name,
  className = "",
}: JourneyMilestoneIconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`size-6 shrink-0 ${className}`}
    >
      {name === "graduation-cap" && (
        <>
          <path d="M22 10 12 5 2 10l10 5 10-5Z" />
          <path d="M6 12v5c3.3 2.7 8.7 2.7 12 0v-5" />
          <path d="M22 10v6" />
        </>
      )}

      {name === "briefcase" && (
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
      )}

      {name === "code" && (
        <>
          <path d="m8 6-6 6 6 6" />
          <path d="m16 6 6 6-6 6" />
          <path d="m14 4-4 16" />
        </>
      )}
    </svg>
  );
}