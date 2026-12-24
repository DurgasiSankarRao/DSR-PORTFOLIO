export default function AboutBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Base background */}
      <div className="absolute inset-0 bg-[var(--color-background)]" />

      {/* Violet ambient glow */}
      <div
        className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full sm:h-[700px] sm:w-[700px]"
        style={{
          background:
            "radial-gradient(circle, rgb(121 85 255 / 12%) 0%, transparent 70%)",
        }}
      />

      {/* Cyan ambient glow */}
      <div
        className="absolute -bottom-48 -left-48 h-[500px] w-[500px] rounded-full sm:h-[650px] sm:w-[650px]"
        style={{
          background:
            "radial-gradient(circle, rgb(64 223 255 / 7%) 0%, transparent 70%)",
        }}
      />

      {/* Technical grid */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `
            linear-gradient(
              var(--color-primary-soft) 1px,
              transparent 1px
            ),
            linear-gradient(
              90deg,
              var(--color-primary-soft) 1px,
              transparent 1px
            )
          `,
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse at center, black 15%, transparent 80%)",
        }}
      />

      {/* Decorative orbital geometry */}
      <div className="absolute -right-40 -top-40 hidden h-[480px] w-[480px] sm:block lg:h-[600px] lg:w-[600px]">
        {[25, 40, 55, 70, 85, 100].map((size) => (
          <div
            key={size}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--color-primary-soft)] opacity-[0.06]"
            style={{
              width: `${size}%`,
              height: `${size}%`,
            }}
          />
        ))}
      </div>

      {/* Seamless top transition */}
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[var(--color-background)] to-transparent sm:h-32" />

      {/* Seamless bottom transition */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[var(--color-background)] to-transparent sm:h-32" />
    </div>
  );
}