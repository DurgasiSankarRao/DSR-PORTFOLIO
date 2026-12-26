export default function ProjectsBackground() {
  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none absolute inset-0
        -z-10 overflow-hidden
      "
    >
      {/* Base background */}
      <div
        className="
          absolute inset-0
          bg-[var(--color-background)]
        "
      />

      {/* Subtle engineering grid */}
      <div
        className="
          absolute inset-0 opacity-[0.035]
          [background-image:linear-gradient(to_right,#A895FF_1px,transparent_1px),linear-gradient(to_bottom,#A895FF_1px,transparent_1px)]
          [background-size:64px_64px]
          [mask-image:radial-gradient(ellipse_at_center,black_15%,transparent_85%)]
        "
      />

      {/* Upper violet ambient glow */}
      <div
        className="
          absolute -left-48 top-12
          h-[520px] w-[520px]
          rounded-full
          bg-[radial-gradient(circle,rgba(121,85,255,0.12)_0%,transparent_70%)]
        "
      />

      {/* Upper cyan ambient glow */}
      <div
        className="
          absolute -right-48 top-[18%]
          h-[560px] w-[560px]
          rounded-full
          bg-[radial-gradient(circle,rgba(64,223,255,0.08)_0%,transparent_70%)]
        "
      />

      {/* Central atmospheric lighting */}
      <div
        className="
          absolute inset-0
          bg-[radial-gradient(ellipse_at_50%_45%,rgba(121,85,255,0.045)_0%,transparent_65%)]
        "
      />

      {/* Lower violet ambient glow */}
      <div
        className="
          absolute -bottom-32 left-[20%]
          h-[480px] w-[480px]
          rounded-full
          bg-[radial-gradient(circle,rgba(168,149,255,0.06)_0%,transparent_70%)]
        "
      />

      {/* Decorative orbital geometry */}
      <div
        className="
          absolute -right-64 top-[8%]
          hidden h-[720px] w-[720px]
          rounded-full
          border border-[#A895FF]/[0.035]
          lg:block
        "
      />

      <div
        className="
          absolute -right-48 top-[12%]
          hidden h-[560px] w-[560px]
          rounded-full
          border border-[#40DFFF]/[0.035]
          lg:block
        "
      />

      <div
        className="
          absolute -left-64 bottom-[8%]
          hidden h-[680px] w-[680px]
          rounded-full
          border border-[#7955FF]/[0.035]
          lg:block
        "
      />

      {/* Decorative vertical technical lines */}
      <div
        className="
          absolute bottom-[15%] left-[7%] top-[15%]
          hidden w-px
          bg-gradient-to-b
          from-transparent via-[#A895FF]/[0.06]
          to-transparent
          xl:block
        "
      />

      <div
        className="
          absolute bottom-[15%] right-[7%] top-[15%]
          hidden w-px
          bg-gradient-to-b
          from-transparent via-[#40DFFF]/[0.06]
          to-transparent
          xl:block
        "
      />

      {/* Top edge blending */}
      <div
        className="
          absolute inset-x-0 top-0 h-40
          bg-gradient-to-b
          from-[var(--color-background)]
          to-transparent
        "
      />

      {/* Bottom edge blending */}
      <div
        className="
          absolute inset-x-0 bottom-0 h-40
          bg-gradient-to-t
          from-[var(--color-background)]
          to-transparent
        "
      />
    </div>
  );
}