
export const siteConfig = {
  name: "DSR",

  title: "DSR — Beyond the Ordinary",

  tagline: "Beyond the Ordinary",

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

    keywords: [
      "Durgasi Sankar Rao",
      "DSR Portfolio",
      "Java Developer",
      "Full Stack Developer",
      "Software Engineer",
      "Spring Boot",
      "React",
      "Next.js",
      "Creative Developer",
      "Interactive Portfolio",
    ],
  },
} as const;

export type SiteConfig = typeof siteConfig;
