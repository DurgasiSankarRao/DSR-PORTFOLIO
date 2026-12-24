export default function JourneyBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 isolate overflow-hidden"
    >
      {/* Base background */}
      <div className="absolute inset-0 bg-[var(--color-background)]" />

      {/* Upper violet ambient glow */}
      <div className="absolute -left-[15%] top-[5%] h-[500px] w-[500px] rounded-full bg-[#7955FF]/[0.07] blur-[140px]" />

      {/* Lower cyan ambient glow */}
      <div className="absolute -right-[15%] bottom-[5%] h-[500px] w-[500px] rounded-full bg-[#40DFFF]/[0.05] blur-[140px]" />

      {/* Central timeline illumination */}
      <div className="absolute left-1/2 top-[15%] hidden h-[70%] w-[280px] -translate-x-1/2 rounded-full bg-[#7955FF]/[0.035] blur-[100px] lg:block" />

      {/* Technical grid */}
      <div
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage: `
            linear-gradient(
              rgba(168,149,255,0.6) 1px,
              transparent 1px
            ),
            linear-gradient(
              90deg,
              rgba(168,149,255,0.6) 1px,
              transparent 1px
            )
          `,
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse at center, black 15%, transparent 80%)",
        }}
      />

      {/* Decorative orbital rings */}
      <div className="absolute -left-48 top-[15%] hidden size-[420px] rounded-full border border-[#7955FF]/[0.06] lg:block" />

      <div className="absolute -left-32 top-[20%] hidden size-[300px] rounded-full border border-[#7955FF]/[0.04] lg:block" />

      <div className="absolute -right-48 bottom-[10%] hidden size-[420px] rounded-full border border-[#40DFFF]/[0.05] lg:block" />

      <div className="absolute -right-32 bottom-[15%] hidden size-[300px] rounded-full border border-[#40DFFF]/[0.035] lg:block" />

      {/* Decorative horizontal markers */}
      {[20, 40, 60, 80].map((position) => (
        <div
          key={position}
          className="absolute inset-x-0 hidden h-px bg-gradient-to-r from-transparent via-[#7955FF]/[0.06] to-transparent lg:block"
          style={{
            top: `${position}%`,
          }}
        />
      ))}

      {/* Top section blending */}
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[var(--color-background)] to-transparent" />

      {/* Bottom section blending */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[var(--color-background)] to-transparent" />
    </div>
  );
}