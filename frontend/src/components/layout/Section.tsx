import type { ReactNode } from "react";

import Container from "./Container";

interface SectionProps {
  id: string;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  labelledBy?: string;
  size?: "default" | "narrow" | "wide" | "full";
  spacing?: "compact" | "default" | "spacious";
  background?: "default" | "secondary" | "transparent";
}

const sectionSpacing = {
  compact: "py-12 sm:py-16 lg:py-20",
  default: "py-16 sm:py-24 lg:py-32",
  spacious: "py-24 sm:py-32 lg:py-40",
} as const;

const sectionBackgrounds = {
  default: "bg-[var(--color-background)]",
  secondary: "bg-[var(--color-background-secondary)]",
  transparent: "bg-transparent",
} as const;

export default function Section({
  id,
  children,
  className = "",
  containerClassName = "",
  labelledBy,
  size = "default",
  spacing = "default",
  background = "default",
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`relative isolate ${sectionSpacing[spacing]} ${sectionBackgrounds[background]} ${className}`}
    >
      <Container
        size={size}
        className={`relative z-10 ${containerClassName}`}
      >
        {children}
      </Container>
    </section>
  );
}