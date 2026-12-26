export default function ContactBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {/* Base background */}
      <div className="absolute inset-0 bg-[var(--color-background)]" />

      {/* Subtle architectural grid */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `
            linear-gradient(
              rgba(168, 149, 255, 0.5) 1px,
              transparent 1px
            ),
            linear-gradient(
              90deg,
              rgba(168, 149, 255, 0.5) 1px,
              transparent 1px
            )
          `,
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse at center, black 10%, transparent 80%)",
        }}
      />

      {/* Primary violet ambient glow */}
      <div
        className="absolute -left-32 top-0 h-[500px] w-[500px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(121, 85, 255, 0.12), transparent 70%)",
        }}
      />

      {/* Cyan ambient glow */}
      <div
        className="absolute -right-32 bottom-0 h-[500px] w-[500px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(64, 223, 255, 0.08), transparent 70%)",
        }}
      />

      {/* Central atmospheric lighting */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(121, 85, 255, 0.035), transparent 65%)",
        }}
      />

      {/* Decorative orbital rings */}
      <div className="absolute -right-48 top-1/2 hidden h-[640px] w-[640px] -translate-y-1/2 rounded-full border border-[#7955FF]/[0.06] lg:block" />

      <div className="absolute -right-32 top-1/2 hidden h-[480px] w-[480px] -translate-y-1/2 rounded-full border border-[#40DFFF]/[0.05] lg:block" />

      {/* Top and bottom edge blending */}
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[var(--color-background)] to-transparent" />

      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[var(--color-background)] to-transparent" />
    </div>
  );
}