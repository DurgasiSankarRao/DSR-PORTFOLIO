export default function SkillsBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 isolate overflow-hidden"
    >
      {/* Base background */}
      <div className="absolute inset-0 bg-[var(--color-background)]" />

      {/* Primary ambient glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 15% 35%, rgba(121, 85, 255, 0.10), transparent 45%)",
        }}
      />

      {/* Secondary ambient glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 85% 65%, rgba(64, 223, 255, 0.07), transparent 45%)",
        }}
      />

      {/* Technical dot matrix */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #A895FF 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          maskImage:
            "radial-gradient(ellipse at center, black 15%, transparent 80%)",
        }}
      />

      {/* Circuit-inspired horizontal lines */}
      <div className="absolute inset-0 hidden sm:block">
        {[20, 40, 60, 80].map((position) => (
          <div
            key={`horizontal-${position}`}
            className="absolute left-0 right-0 h-px"
            style={{
              top: `${position}%`,
              background:
                "linear-gradient(90deg, transparent, rgba(121, 85, 255, 0.10), transparent)",
            }}
          />
        ))}
      </div>

      {/* Circuit-inspired vertical lines */}
      <div className="absolute inset-0 hidden sm:block">
        {[15, 35, 65, 85].map((position) => (
          <div
            key={`vertical-${position}`}
            className="absolute bottom-0 top-0 w-px"
            style={{
              left: `${position}%`,
              background:
                "linear-gradient(180deg, transparent, rgba(64, 223, 255, 0.07), transparent)",
            }}
          />
        ))}
      </div>

      {/* Decorative orbital rings */}
      <div className="absolute -right-48 top-12 hidden size-[500px] rounded-full border border-[#7955FF]/[0.06] lg:block" />

      <div className="absolute -right-32 top-28 hidden size-[380px] rounded-full border border-[#7955FF]/[0.05] lg:block" />

      <div className="absolute -bottom-40 -left-40 hidden size-[440px] rounded-full border border-[#40DFFF]/[0.05] lg:block" />

      {/* Seamless section transitions */}
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[var(--color-background)] to-transparent" />

      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[var(--color-background)] to-transparent" />
    </div>
  );
}