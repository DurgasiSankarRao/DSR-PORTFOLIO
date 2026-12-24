import type { SkillCategory } from "@/config/skills.config";

interface SkillCategoryIconProps {
  name: SkillCategory["icon"];
  className?: string;
}

export default function SkillCategoryIcon({
  name,
  className = "",
}: SkillCategoryIconProps) {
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
      {name === "code" && (
        <>
          <path d="m8 6-6 6 6 6" />
          <path d="m16 6 6 6-6 6" />
          <path d="m14 4-4 16" />
        </>
      )}

      {name === "server" && (
        <>
          <rect x="3" y="3" width="18" height="8" rx="2" />
          <rect x="3" y="13" width="18" height="8" rx="2" />
          <path d="M7 7h.01M7 17h.01" />
          <path d="M11 7h6M11 17h6" />
        </>
      )}

      {name === "monitor" && (
        <>
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <path d="M12 17v4M8 21h8" />
          <path d="m9 7-3 3 3 3" />
          <path d="m15 7 3 3-3 3" />
        </>
      )}

      {name === "database" && (
        <>
          <ellipse cx="12" cy="5" rx="8" ry="3" />
          <path d="M4 5v14a8 3 0 0 0 16 0V5" />
          <path d="M4 12a8 3 0 0 0 16 0" />
        </>
      )}

      {name === "wrench" && (
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-7 7a2.1 2.1 0 0 1-3-3l7-7a6 6 0 0 1 7.9-7.9l-3.8 3.8Z" />
      )}
    </svg>
  );
}