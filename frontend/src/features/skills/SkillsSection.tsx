import Section from "@/components/layout/Section";
import SectionHeading from "@/components/layout/SectionHeading";
import ScrollReveal from "@/components/animations/ScrollReveal";

import { skillsConfig } from "@/config/skills.config";

import SkillsBackground from "./SkillsBackground";
import SkillsExplorer from "./SkillsExplorer";

export default function SkillsSection() {
  const { section } = skillsConfig;

  return (
    <Section
      id={section.id}
      labelledBy={section.headingId}
      spacing="default"
      background="default"
    >
      {/* Technical background environment */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <SkillsBackground />
      </div>

      {/* Skills section content */}
      <div className="relative flex min-w-0 flex-col gap-10 sm:gap-12 lg:gap-16">
        {/* Section heading */}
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

        {/* Interactive technology ecosystem */}
        <SkillsExplorer />
      </div>
    </Section>
  );
}