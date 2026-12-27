
import { contactConfig } from "@/config/contact.config";

import Section from "@/components/layout/Section";
import SectionHeading from "@/components/layout/SectionHeading";

import ContactBackground from "./ContactBackground";
import ContactInformation from "./ContactInformation";
import ContactForm from "./ContactForm";

export default function ContactSection() {
  const { section, closing } = contactConfig;

  return (
    <Section
      id={section.id}
      labelledBy={section.headingId}
      background="transparent"
      spacing="compact"
      className="overflow-hidden"
    >
      {/* Contact section background */}
      <ContactBackground />

      <div
        className="
          relative z-10 mx-auto flex w-full
          max-w-[1320px] flex-col
          gap-6 sm:gap-8 lg:gap-10
        "
      >
        {/* Section heading */}
        <SectionHeading
          id={section.headingId}
          index={section.index}
          eyebrow={section.eyebrow}
          title={section.title}
          highlight={section.highlight}
          description={section.description}
          align="center"
        />

        {/* Main contact experience */}
        <div
          className="
            grid min-w-0 grid-cols-1
            items-stretch gap-5
            sm:gap-6
            lg:grid-cols-2
            lg:gap-8
          "
        >
          {/* Contact information and availability */}
          <ContactInformation />

          {/* Interactive contact form */}
          <ContactForm />
        </div>

        {/* Closing statement */}
        <div
          className="
            flex flex-col items-center
            gap-3 text-center
          "
        >
          {/* Decorative closing divider */}
          <div
            aria-hidden="true"
            className="
              flex w-full max-w-xs
              items-center gap-3
            "
          >
            <div
              className="
                h-px flex-1 bg-gradient-to-r
                from-transparent to-[#7955FF]/40
              "
            />

            <span
              className="
                h-2 w-2 rotate-45
                border border-[#A895FF]/60
                bg-[#7955FF]/10
              "
            />

            <div
              className="
                h-px flex-1 bg-gradient-to-l
                from-transparent to-[#40DFFF]/40
              "
            />
          </div>

          <p
            className="
              max-w-xl text-xs italic
              leading-relaxed
              text-[var(--color-text-secondary)]
              sm:text-sm
            "
          >
            {closing.text}
          </p>
        </div>
      </div>
    </Section>
  );
}
