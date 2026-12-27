import { siteConfig } from "@/config/site.config";

export const contactConfig = {
  section: {
    id: "contact",
    headingId: "contact-heading",
    index: "06",
    eyebrow: "Get in Touch",
    title: "Let's Build Something",
    highlight: "Extraordinary.",
    description:
      "Have an opportunity, an idea, or something exciting to discuss? Let's connect and create something meaningful.",
  },

  information: {
    title: "Let's Connect",
    description:
      "I'm always interested in meaningful conversations, exciting opportunities, and innovative collaborations.",

    channels: [
      {
        id: "email",
        icon: "mail",
        label: "Email Me",
        value: siteConfig.author.email,
        href: `mailto:${siteConfig.author.email}`,
        description: "Start a conversation",
        color: "#40DFFF",
        copyable: true,
        external: false,
      },
      {
        id: "github",
        icon: "github",
        label: "GitHub",
        value: "DurgasiSankarRao",
        href: siteConfig.social.github,
        description: "Explore my work",
        color: "#A895FF",
        copyable: false,
        external: true,
      },
      {
        id: "linkedin",
        icon: "linkedin",
        label: "LinkedIn",
        value: siteConfig.author.name,
        href: siteConfig.social.linkedin,
        description: "Connect professionally",
        color: "#60A5FA",
        copyable: false,
        external: true,
      },
    ],
  },

  availability: {
    available: true,
    label: "Open to Opportunities",
    description:
      "Available for full-time software development roles and meaningful collaborations.",
    location: siteConfig.author.location,
    color: "#34D399",
  },

  form: {
    title: "Send a Message",
    description:
      "Tell me a little about yourself and what you have in mind.",

    fields: {
      name: {
        label: "Your Name",
        placeholder: "Enter your name",
        required: true,
        minLength: 2,
        maxLength: 100,
      },

      email: {
        label: "Email Address",
        placeholder: "Enter your email address",
        required: true,
        maxLength: 254,
      },

      subject: {
        label: "Subject",
        placeholder: "What would you like to discuss?",
        required: true,
        minLength: 3,
        maxLength: 150,
      },

      message: {
        label: "Your Message",
        placeholder: "Tell me about your idea or opportunity...",
        required: true,
        minLength: 10,
        maxLength: 2000,
      },
    },

    submitLabel: "Send Message",
    submittingLabel: "Sending Message...",

    delivery: {
      enabled: true,
      endpoint: "https://formspree.io/f/mpprkbye",

      successMessage:
        "Thank you! Your message has been submitted successfully. I'll get back to you as soon as possible.",

      errorMessage:
        "Unable to send your message right now. Please try again or contact me directly by email.",

      networkErrorMessage:
        "A connection error occurred. Please check your internet connection and try again.",

      unavailableMessage:
        "Message delivery is not available yet. Please contact me directly by email.",
    },
  },

  closing: {
    text: "Every great collaboration begins with a conversation.",
  },

  animation: {
    revealDuration: 0.6,
    cardStagger: 0.12,
    hoverScale: 1.02,
    feedbackDuration: 2000,
  },

  accessibility: {
    contactLabel: "Professional contact information",
    formLabel: "Contact message form",
    respectReducedMotion: true,
  },
} as const;

export type ContactConfig = typeof contactConfig;

export type ContactChannel =
  ContactConfig["information"]["channels"][number];

export type ContactChannelId = ContactChannel["id"];

export type ContactFieldName =
  keyof ContactConfig["form"]["fields"];