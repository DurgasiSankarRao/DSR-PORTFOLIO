import type { CSSProperties } from "react";

const floatingTechnologies = [
  {
    name: "Java",
    symbol: "{ }",
    position: "left-0 top-[15%]",
    color: "#f89820",
    delay: "-1s",
    duration: "6s",
  },
  {
    name: "Spring Boot",
    symbol: "SB",
    position: "right-0 top-[8%]",
    color: "#6db33f",
    delay: "-2s",
    duration: "7s",
  },
  {
    name: "React",
    symbol: "⚛",
    position: "right-0 top-[48%]",
    color: "#61dafb",
    delay: "-3s",
    duration: "8s",
  },
  {
    name: "MySQL",
    symbol: "DB",
    position: "bottom-[12%] left-0",
    color: "#4479a1",
    delay: "-4s",
    duration: "7s",
  },
  {
    name: "TypeScript",
    symbol: "TS",
    position: "bottom-[2%] right-[10%]",
    color: "#3178c6",
    delay: "-2.5s",
    duration: "9s",
  },
] as const;

export default function HeroFloatingTech() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 hidden sm:block"
    >
      {floatingTechnologies.map((technology) => (
        <div
          key={technology.name}
          className={`dsr-tech-float absolute ${technology.position}`}
          style={
            {
              "--float-delay": technology.delay,
              "--float-duration": technology.duration,
            } as CSSProperties
          }
        >
          <div className="flex items-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]/80 px-3 py-2 shadow-[var(--shadow-md)] backdrop-blur-md">
            <span
              className="flex h-8 w-8 items-center justify-center rounded-lg font-mono text-sm font-bold"
              style={{
                color: technology.color,
                backgroundColor: `${technology.color}18`,
              }}
            >
              {technology.symbol}
            </span>

            <span className="text-xs font-medium text-[var(--color-text-primary)]">
              {technology.name}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}