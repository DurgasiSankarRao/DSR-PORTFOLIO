export default function CertificationsBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 isolate overflow-hidden"
    >
      {/* Base background */}
      <div className="absolute inset-0 bg-[var(--color-background)]" />

      {/* Upper violet ambient glow */}
      <div
        className="absolute -left-48 top-0 size-[500px] rounded-full blur-[140px]"
        style={{
          background: "rgba(121, 85, 255, 0.09)",
        }}
      />

      {/* Lower cyan ambient glow */}
      <div
        className="absolute -right-48 bottom-0 size-[500px] rounded-full blur-[140px]"
        style={{
          background: "rgba(64, 223, 255, 0.06)",
        }}
      />

      {/* Subtle golden credential illumination */}
      <div
        className="absolute left-1/2 top-1/2 size-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[160px]"
        style={{
          background: "rgba(251, 191, 36, 0.025)",
        }}
      />

      {/* Architectural background grid */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #A895FF 1px, transparent 1px), linear-gradient(to bottom, #A895FF 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse at center, black 10%, transparent 75%)",
        }}
      />

      {/* Decorative gallery frames */}
      <div className="absolute inset-0 hidden lg:block">
        <div className="absolute left-[4%] top-[18%] size-32 rounded-[var(--radius-xl)] border border-[#A895FF]/[0.06]" />

        <div className="absolute right-[4%] top-[18%] size-32 rounded-[var(--radius-xl)] border border-[#40DFFF]/[0.06]" />

        <div className="absolute bottom-[12%] left-[8%] size-20 rounded-[var(--radius-lg)] border border-[#40DFFF]/[0.05]" />

        <div className="absolute bottom-[12%] right-[8%] size-20 rounded-[var(--radius-lg)] border border-[#FBBF24]/[0.05]" />
      </div>

      {/* Top section blending */}
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[var(--color-background)] to-transparent" />

      {/* Bottom section blending */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[var(--color-background)] to-transparent" />
    </div>
  );
}