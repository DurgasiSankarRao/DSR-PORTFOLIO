import Section from "@/components/layout/Section";
import SectionHeading from "@/components/layout/SectionHeading";
import ScrollReveal from "@/components/animations/ScrollReveal";

import { aboutConfig } from "@/config/about.config";

import AboutBackground from "./AboutBackground";
import AboutBiography from "./AboutBiography";
import AboutHighlights from "./AboutHighlights";
import AboutVision from "./AboutVision";

export default function AboutSection() {
  const { section } = aboutConfig;

  return (
    <Section
      id={section.id}
      labelledBy={section.headingId}
      spacing="default"
      background="default"
    >
      {/* Atmospheric background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <AboutBackground />
      </div>

      <div className="relative flex flex-col gap-10 sm:gap-12 lg:gap-16">
        {/* Section introduction */}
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

        {/* Main bento grid */}
        <div className="grid items-stretch gap-5 lg:grid-cols-[1.1fr_1fr] lg:gap-6">
          <ScrollReveal
            direction="up"
            className="h-full min-w-0"
          >
            <AboutBiography />
          </ScrollReveal>

          <ScrollReveal
            direction="up"
            delay={0.12}
            className="h-full min-w-0"
          >
            <AboutHighlights />
          </ScrollReveal>
        </div>

        {/* Career vision */}
        <ScrollReveal direction="up">
          <AboutVision />
        </ScrollReveal>
      </div>
    </Section>
  );
}