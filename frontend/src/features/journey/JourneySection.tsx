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
      spacing="default"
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
      <div className="relative flex min-w-0 flex-col gap-10 sm:gap-12 lg:gap-16">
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