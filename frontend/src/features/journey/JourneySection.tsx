import Section from "@/components/layout/Section";

import SectionHeading from "@/components/layout/SectionHeading";

import ScrollReveal from "@/components/animations/ScrollReveal";

import { journeyConfig } from "@/config/journey.config";

import JourneyBackground from "./JourneyBackground";
import JourneyExplorer from "./JourneyExplorer";

const { section } = journeyConfig;

export default function JourneySection() {
  return (
    <Section
      id={section.id}
      labelledBy={section.headingId}
      spacing="compact"
      background="default"
    >
      {/* Cinematic journey background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <JourneyBackground />
      </div>

      {/* Journey section content */}
      <div className="relative mx-auto flex w-full min-w-0 max-w-[1080px] flex-col gap-6 sm:gap-8 lg:gap-10">
        {/* Animated section heading */}
        <ScrollReveal direction="up">
          <SectionHeading
            id={section.headingId}
            index={section.index}
            eyebrow={section.eyebrow}
            title={section.title}
            highlight={section.highlight}
            description={section.description}
          />
        </ScrollReveal>

        {/* Interactive timeline and details */}
        <JourneyExplorer />
      </div>
    </Section>
  );
}