
import { contactConfig } from "@/config/contact.config";

import ContactCard from "./ContactCard";
import ContactAvailability from "./ContactAvailability";

export default function ContactInformation() {
  const { information } = contactConfig;

  return (
    <section
      aria-labelledby="contact-information-heading"
      className="flex min-w-0 flex-col gap-4 sm:gap-5"
    >
      {/* Information heading */}
      <div className="flex flex-col gap-2">
        <h3
          id="contact-information-heading"
          className="
            text-xl font-semibold
            tracking-tight
            text-[var(--color-text-primary)]
            sm:text-2xl
          "
        >
          {information.title}
        </h3>

        <p
          className="
            max-w-lg text-xs leading-relaxed
            text-[var(--color-text-secondary)]
            sm:text-sm
          "
        >
          {information.description}
        </p>

        {/* Decorative accent */}
        <div
          aria-hidden="true"
          className="
            mt-0.5 h-px w-12
            bg-gradient-to-r
            from-[#A895FF] to-[#40DFFF]
          "
        />
      </div>

      {/* Professional contact channels */}
      <ul
        aria-label={contactConfig.accessibility.contactLabel}
        className="flex flex-col gap-2.5 sm:gap-3"
      >
        {information.channels.map((channel) => (
          <li key={channel.id} className="min-w-0">
            <ContactCard channel={channel} />
          </li>
        ))}
      </ul>

      {/* Professional availability */}
      <ContactAvailability />
    </section>
  );
}
