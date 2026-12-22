import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  size?: "default" | "narrow" | "wide" | "full";
}

const containerSizes = {
  default: "max-w-[var(--container-max-width)]",
  narrow: "max-w-4xl",
  wide: "max-w-[1600px]",
  full: "max-w-none",
} as const;

export default function Container({
  children,
  className = "",
  size = "default",
}: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full px-6 sm:px-8 lg:px-12 ${containerSizes[size]} ${className}`}
    >
      {children}
    </div>
  );
}