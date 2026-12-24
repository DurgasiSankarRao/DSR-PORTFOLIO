import type { AboutHighlight } from "@/config/about.config";

interface AboutHighlightIconProps {
  name: AboutHighlight["icon"];
  className?: string;
}

export default function AboutHighlightIcon({
  name,
  className = "",
}: AboutHighlightIconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {name === "graduation-cap" && (
        <>
          <path d="m2 10 10-5 10 5-10 5-10-5Z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
          <path d="M22 10v6" />
        </>
      )}

      {name === "code" && (
        <>
          <path d="m8 6-6 6 6 6" />
          <path d="m16 6 6 6-6 6" />
          <path d="m14 4-4 16" />
        </>
      )}

      {name === "layers" && (
        <>
          <path d="m12 3 10 5-10 5L2 8l10-5Z" />
          <path d="m2 12 10 5 10-5" />
          <path d="m2 16 10 5 10-5" />
        </>
      )}

      {name === "sparkles" && (
        <>
          <path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z" />
          <path d="M5 2v4" />
          <path d="M3 4h4" />
          <path d="M20 18v4" />
          <path d="M18 20h4" />
        </>
      )}
    </svg>
  );
}