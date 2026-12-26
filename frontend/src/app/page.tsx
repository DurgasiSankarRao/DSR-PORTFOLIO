import EntranceController from "@/features/intro/EntranceController";

import HeroSection from "@/features/hero/HeroSection";
import AboutSection from "@/features/about/AboutSection";
import SkillsSection from "@/features/skills/SkillsSection";
import ProjectsSection from "@/features/projects/ProjectsSection";
import JourneySection from "@/features/journey/JourneySection";
import CertificationsSection from "@/features/certifications/CertificationsSection";
import ContactSection from "@/features/contact/ContactSection";

import SectionDivider from "@/components/layout/SectionDivider";

export default function Home() {
  return (
    <>
      <EntranceController />

      <main className="relative flex flex-1 flex-col">
        <HeroSection />

        <SectionDivider />

        <AboutSection />

        <SectionDivider />

        <SkillsSection />

        <SectionDivider />

        <ProjectsSection />

        <SectionDivider />

        <JourneySection />

        <SectionDivider />

        <CertificationsSection />

        <SectionDivider />

        <ContactSection />
      </main>
    </>
  );
}