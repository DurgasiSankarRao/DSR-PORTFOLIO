import { siteConfig } from "./site.config";

export const aboutConfig = {
  section: {
    id: "about",
    headingId: "about-heading",
    index: "01",
    eyebrow: "About Me",
    title: "More than a",
    highlight: "Developer.",
    description:
      "Driven by curiosity, grounded in engineering, and inspired by the possibilities of technology.",
  },

  identity: {
    name: siteConfig.author.name,
    initials: siteConfig.author.initials,
    role: siteConfig.author.role,
    location: siteConfig.author.location,
    availability: "Open to opportunities",
  },

  biography: {
    label: "The person behind the code",

    headline:
      "Turning curiosity into meaningful digital experiences.",

    paragraphs: [
      "I'm Durgasi Sankar Rao, an engineering graduate and aspiring software developer with a passion for building modern, scalable, and user-focused applications.",

      "My journey from Electronics and Communication Engineering to software development has shaped the way I approach problems, combining analytical thinking, creativity, and practical engineering principles.",

      "I focus on Java full stack development, exploring backend architecture, secure APIs, database systems, and interactive frontend experiences. I believe in continuous learning and improving through hands-on development.",
    ],
  },

  education: {
    degree: "Bachelor of Technology",
    specialization: "Electronics and Communication Engineering",
    institution:
      "Centurion University of Technology and Management",
    duration: "2022 – 2026",
    cgpa: "8.3",
    scale: "10",
  },

  highlights: [
    {
      id: "education",
      label: "Academic Foundation",
      value: "8.3",
      suffix: "/ 10",
      description: "B.Tech CGPA",
      icon: "graduation-cap",
    },
    {
      id: "development",
      label: "Development Focus",
      value: "Full Stack",
      description: "Frontend to backend",
      icon: "code",
    },
    {
      id: "specialization",
      label: "Core Specialization",
      value: "Java",
      description: "Spring Boot ecosystem",
      icon: "layers",
    },
    {
      id: "mindset",
      label: "Developer Mindset",
      value: "Always Learning",
      description: "Continuous improvement",
      icon: "sparkles",
    },
  ],

  interests: [
    "Software Engineering",
    "Full Stack Development",
    "Backend Architecture",
    "Database Design",
    "Creative Technology",
    "Interactive Web Experiences",
  ],

  vision: {
    label: "My Vision",

    headline:
      "Build with purpose. Grow without limits.",

    description:
      "My goal is to become a skilled software engineer who builds reliable, scalable, and impactful applications while continuously exploring new technologies and contributing to meaningful solutions.",

    principles: [
      "Continuous Learning",
      "Clean Engineering",
      "Creative Thinking",
      "Meaningful Innovation",
    ],
  },
} as const;

export type AboutConfig = typeof aboutConfig;

export type AboutHighlight =
  (typeof aboutConfig.highlights)[number];