export default function HeroAmbientGlow() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {/* Primary violet atmosphere */}
      <div
        className="dsr-ambient-glow absolute -right-24 top-[10%] h-[320px] w-[320px] rounded-full blur-[100px] sm:h-[450px] sm:w-[450px] lg:h-[600px] lg:w-[600px]"
        style={{
          background:
            "radial-gradient(circle, rgba(121, 85, 255, 0.18), transparent 70%)",
        }}
      />

      {/* Secondary cyan atmosphere */}
      <div
        className="dsr-ambient-glow absolute -left-32 bottom-[5%] h-[280px] w-[280px] rounded-full blur-[90px] sm:h-[380px] sm:w-[380px]"
        style={{
          background:
            "radial-gradient(circle, rgba(64, 223, 255, 0.12), transparent 70%)",
          animationDelay: "-6s",
        }}
      />

      {/* Central atmospheric depth */}
      <div
        className="absolute left-1/2 top-1/2 h-[300px] w-[80%] -translate-x-1/2 -translate-y-1/2"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(121, 85, 255, 0.05), transparent 75%)",
        }}
      />
    </div>
  );
}