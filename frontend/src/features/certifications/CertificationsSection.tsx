import Section from "@/components/layout/Section";
import SectionHeading from "@/components/layout/SectionHeading";
import ScrollReveal from "@/components/animations/ScrollReveal";

import { certificationsConfig } from "@/config/certifications.config";

import CertificationsBackground from "./CertificationsBackground";
import CertificationsStats from "./CertificationsStats";
import CertificationsGallery from "./CertificationsGallery";

const { section, animation } = certificationsConfig;

export default function CertificationsSection() {
  return (
    <Section
      id={section.id}
      labelledBy={section.headingId}
      spacing="spacious"
      background="transparent"
      className="overflow-hidden"
    >
      {/* Decorative section background */}
      <CertificationsBackground />

      {/* Main section content */}
      <div className="relative z-10 flex min-w-0 flex-col gap-10 sm:gap-14 lg:gap-16">
        {/* Section heading */}
        <ScrollReveal
          duration={animation.revealDuration}
        >
          <SectionHeading
            id={section.headingId}
            index={section.index}
            eyebrow={section.eyebrow}
            title={section.title}
            highlight={section.highlight}
            description={section.description}
          />
        </ScrollReveal>

        {/* Credential statistics */}
        <ScrollReveal
          delay={animation.cardStagger}
          duration={animation.revealDuration}
        >
          <CertificationsStats />
        </ScrollReveal>

        {/* Interactive certificate gallery */}
        <CertificationsGallery />
      </div>
    </Section>
  );
}