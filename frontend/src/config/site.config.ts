export const siteConfig = {
  name: "DSR",

  title: "DSR — Beyond the Ordinary",

  tagline: "Beyond the Ordinary",

  url: "https://dsr-portfolio-seven.vercel.app",

  description:
    "An immersive digital portfolio of Durgasi Sankar Rao, combining software engineering, creative technology, and interactive digital experiences.",

  author: {
    name: "Durgasi Sankar Rao",
    initials: "DSR",
    role: "Java Full Stack Developer",
    email: "durgasisankarrao21@gmail.com",
    location: "India",
  },

  social: {
    github: "https://github.com/DurgasiSankarRao",
    linkedin: "https://www.linkedin.com/in/durgasi-sankar-rao-03a270300/",
  },

  repository:
    "https://github.com/DurgasiSankarRao/DSR-PORTFOLIO",

  theme: {
    defaultMode: "dark",
    backgroundColor: "#050509",
    primaryColor: "#7955FF",
    accentColor: "#40DFFF",
  },

  metadata: {
    language: "en",
    locale: "en_IN",

    title:
      "Durgasi Sankar Rao | Java Full Stack Developer",

    description:
      "Explore the portfolio of Durgasi Sankar Rao, a Java Full Stack Developer skilled in Java, Spring Boot, React, and SQL. Discover projects, technical skills, and professional experience.",

    keywords: [
      "Durgasi Sankar Rao",
      "Durgasi Shankar Rao",
      "DSR Portfolio",
      "Java Full Stack Developer",
      "Java Developer",
      "Full Stack Developer",
      "Software Developer",
      "Software Engineer",
      "Backend Developer",
      "Core Java",
      "Spring Boot",
      "Spring Security",
      "Hibernate",
      "REST APIs",
      "React.js",
      "Next.js",
      "TypeScript",
      "MySQL",
      "SQL",
      "Developer Portfolio",
      "Interactive Portfolio",
      "NEXORA-CRM",
      "DSR-PORTFOLIO",
    ],
  },
} as const;

export type SiteConfig = typeof siteConfig;