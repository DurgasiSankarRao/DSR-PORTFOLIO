import { siteConfig } from "@/config/site.config";

export const heroConfig = {
  identity: {
    greeting: "Hello, I'm",
    firstName: "Durgasi",
    lastName: "Sankar Rao",
    fullName: siteConfig.author.name,
    primaryRole: siteConfig.author.role,
  },

  branding: {
    badge: "Engineering Meets Creativity",
    headline: "Beyond the Ordinary",
    description:
      "Building intelligent systems, scalable applications, and meaningful digital experiences through engineering and creative technology.",
  },

  roles: [
    "Java Full Stack Developer",
    "Backend Developer",
    "Software Developer",
    "Creative Technologist",
  ],

  technologies: [
    "Java",
    "Spring Boot",
    "React",
    "Next.js",
    "TypeScript",
    "MySQL",
    "REST APIs",
    "Git",
  ],

  actions: {
    primary: {
      label: "Explore Projects",
      href: "#projects",
    },

    secondary: {
      label: "View Resume",
      href: "/documents/resume.pdf",
    },

    github: {
      label: "GitHub",
      href: siteConfig.social.github,
    },
  },

  scrollIndicator: {
    label: "Scroll to Explore",
    href: "#about",
  },
} as const;

export type HeroConfig = typeof heroConfig;