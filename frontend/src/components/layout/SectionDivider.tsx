interface SectionDividerProps {
  className?: string;
}

export default function SectionDivider({
  className = "",
}: SectionDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative isolate flex h-16 w-full items-center justify-center overflow-hidden sm:h-20 ${className}`}
    >
      {/* Ambient glow */}
      <div
        className="absolute left-1/2 top-1/2 h-20 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-2xl sm:w-96"
        style={{
          background:
            "radial-gradient(ellipse, var(--color-primary) 0%, transparent 70%)",
        }}
      />

      {/* Gradient divider */}
      <div
        className="absolute inset-x-6 top-1/2 h-px sm:inset-x-12 lg:inset-x-24"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, var(--color-border) 20%, var(--color-primary) 46%, var(--color-accent) 54%, var(--color-border) 80%, transparent 100%)",
        }}
      />

      {/* Central diamond */}
      <div className="relative z-10 flex h-3 w-3 rotate-45 items-center justify-center rounded-[2px] border border-[var(--color-primary-soft)] bg-[var(--color-background)] shadow-[var(--shadow-glow-primary)]">
        <span className="h-1 w-1 rounded-full bg-[var(--color-accent)]" />
      </div>
    </div>
  );
}