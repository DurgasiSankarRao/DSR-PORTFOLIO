import Container from "@/components/layout/Container";

import HeroBackground from "./HeroBackground";
import HeroAmbientGlow from "./HeroAmbientGlow";
import HeroCursorGlow from "./HeroCursorGlow";
import HeroTypography from "./HeroTypography";
import HeroPortrait from "./HeroPortrait";
import HeroActions from "./HeroActions";
import HeroScrollIndicator from "./HeroScrollIndicator";

export default function HeroSection() {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative isolate flex min-h-[calc(100svh-var(--header-height))] flex-col overflow-hidden"
    >
      {/* Background layers */}
      <HeroBackground />
      <HeroAmbientGlow />
      <HeroCursorGlow />

      {/* Main hero content */}
      <Container className="relative z-10 flex flex-1 flex-col justify-center">
        <div className="grid w-full items-center gap-2 pb-2 pt-8 sm:gap-8 sm:py-16 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:py-20">

          {/* Professional identity */}
          <div className="flex min-w-0 flex-col">
            <HeroTypography />

            <HeroActions
              projectsAvailable={false}
              resumeAvailable={false}
            />
          </div>

          {/* Interactive portrait */}
          <div className="relative min-w-0">
            <HeroPortrait
              imageSrc="/images/profile/hero-profile-01.png"
            />
          </div>

        </div>
      </Container>

      {/* Bottom scroll indicator */}
      <div className="relative z-10">
        <HeroScrollIndicator targetAvailable={false} />
      </div>
    </section>
  );
}