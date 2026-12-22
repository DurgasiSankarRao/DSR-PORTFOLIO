import type { CSSProperties } from "react";

const stars = Array.from({ length: 64 }, (_, index) => ({
  id: index,
  x: (index * 73.37 + 13.7) % 100,
  y: (index * 41.73 + 9.3) % 100,
  size: index % 7 === 0 ? 3 : 1.5,
  opacity: 0.15 + (index % 6) * 0.1,
  delay: (index % 12) * -0.7,
  duration: 4 + (index % 7),
}));

export default function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {/* Deep space foundation */}
      <div className="absolute inset-0 bg-[var(--color-background)]" />

      {/* Violet atmospheric lighting */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 75% 40%, rgba(121, 85, 255, 0.16), transparent 55%)",
        }}
      />

      {/* Cyan atmospheric lighting */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 15% 85%, rgba(64, 223, 255, 0.07), transparent 50%)",
        }}
      />

      {/* Technical grid */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `
            linear-gradient(#a895ff 1px, transparent 1px),
            linear-gradient(90deg, #a895ff 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse at 65% 45%, black, transparent 75%)",
        }}
      />

      {/* Dynamic star field */}
      {stars.map((star) => (
        <span
          key={star.id}
          className="dsr-hero-star absolute rounded-full"
          style={
            {
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: star.size,
              height: star.size,
              color:
                star.id % 3 === 0
                  ? "var(--color-accent)"
                  : "var(--color-primary-soft)",
              backgroundColor: "currentColor",
              boxShadow: "0 0 8px currentColor",
              opacity: star.opacity,
              "--star-opacity": star.opacity,
              "--star-delay": `${star.delay}s`,
              "--star-duration": `${star.duration}s`,
            } as CSSProperties
          }
        />
      ))}

      {/* Bottom atmospheric fade */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[var(--color-background)] to-transparent" />
    </div>
  );
}