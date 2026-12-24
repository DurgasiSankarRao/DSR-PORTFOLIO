export const skillsConfig = {
  section: {
    id: "skills",
    headingId: "skills-heading",
    index: "02",
    eyebrow: "Technical Skills",
    title: "My Technology",
    highlight: "Ecosystem.",
    description:
      "A collection of technologies, frameworks, and tools that power my development journey and bring ideas to life.",
  },

  categories: [
    {
      id: "programming",
      label: "Programming",
      description: "The foundation of application development.",
      icon: "code",
      color: "#A895FF",

      technologies: [
        {
          id: "java",
          name: "Java",
          description:
            "Object-oriented programming and application development.",
          color: "#F89820",
        },
        {
          id: "javascript",
          name: "JavaScript",
          description:
            "Dynamic web functionality and interactive interfaces.",
          color: "#F7DF1E",
        },
        {
          id: "typescript",
          name: "TypeScript",
          description:
            "Type-safe JavaScript application development.",
          color: "#3178C6",
        },
      ],
    },

    {
      id: "backend",
      label: "Backend Engineering",
      description:
        "Application logic, security, and API development.",
      icon: "server",
      color: "#6DB33F",

      technologies: [
        {
          id: "spring-boot",
          name: "Spring Boot",
          description:
            "Java backend applications and RESTful services.",
          color: "#6DB33F",
        },
        {
          id: "spring-security",
          name: "Spring Security",
          description:
            "Application authentication and authorization.",
          color: "#6DB33F",
        },
        {
          id: "hibernate",
          name: "Hibernate",
          description:
            "Object-relational mapping and database persistence.",
          color: "#BCAE79",
        },
        {
          id: "rest-api",
          name: "REST APIs",
          description:
            "Communication between frontend and backend systems.",
          color: "#40DFFF",
        },
      ],
    },

    {
      id: "frontend",
      label: "Frontend Development",
      description:
        "Modern, responsive, and interactive interfaces.",
      icon: "monitor",
      color: "#40DFFF",

      technologies: [
        {
          id: "html",
          name: "HTML5",
          description:
            "Semantic and accessible web page structure.",
          color: "#E34F26",
        },
        {
          id: "css",
          name: "CSS3",
          description:
            "Responsive layouts and visual styling.",
          color: "#1572B6",
        },
        {
          id: "react",
          name: "React.js",
          description:
            "Component-based interactive user interfaces.",
          color: "#61DAFB",
        },
        {
          id: "nextjs",
          name: "Next.js",
          description:
            "React-based web application development.",
          color: "#E8ECF5",
        },
        {
          id: "tailwind",
          name: "Tailwind CSS",
          description:
            "Utility-first responsive interface styling.",
          color: "#38BDF8",
        },
      ],
    },

    {
      id: "databases",
      label: "Database Systems",
      description:
        "Structured data, persistence, and data management.",
      icon: "database",
      color: "#FBBF24",

      technologies: [
        {
          id: "mysql",
          name: "MySQL",
          description:
            "Relational database design and data management.",
          color: "#4479A1",
        },
        {
          id: "oracle",
          name: "Oracle SQL",
          description:
            "Relational queries, joins, and database operations.",
          color: "#F80000",
        },
        {
          id: "mongodb",
          name: "MongoDB",
          description:
            "Document-oriented database management.",
          color: "#47A248",
        },
      ],
    },

    {
      id: "tools",
      label: "Developer Tools",
      description:
        "Tools that support an efficient development workflow.",
      icon: "wrench",
      color: "#F97316",

      technologies: [
        {
          id: "git",
          name: "Git",
          description: "Source code version control.",
          color: "#F05032",
        },
        {
          id: "github",
          name: "GitHub",
          description:
            "Repository hosting and source code collaboration.",
          color: "#E8ECF5",
        },
        {
          id: "vscode",
          name: "VS Code",
          description:
            "Code editing and application development.",
          color: "#007ACC",
        },
        {
          id: "postman",
          name: "Postman",
          description:
            "REST API testing and verification.",
          color: "#FF6C37",
        },
        {
          id: "maven",
          name: "Maven",
          description:
            "Java project builds and dependency management.",
          color: "#C71A36",
        },
      ],
    },
  ],
} as const;

export type SkillsConfig = typeof skillsConfig;

export type SkillCategory =
  (typeof skillsConfig.categories)[number];

export type SkillTechnology =
  SkillCategory["technologies"][number];

export type SkillCategoryId = SkillCategory["id"];