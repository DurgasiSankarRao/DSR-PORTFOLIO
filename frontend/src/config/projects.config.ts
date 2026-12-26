export type ProjectCategory =
  | "flagship"
  | "featured"
  | "playground";

export type ProjectStatus =
  | "in-development"
  | "completed"
  | "unverified";

export type ProjectIconName =
  | "database"
  | "orbit"
  | "shopping-bag"
  | "users"
  | "layout-dashboard"
  | "keyboard"
  | "cloud-sun"
  | "calculator"
  | "brain"
  | "gamepad-2";

export interface ProjectRepository {
  readonly label: string;
  readonly url: string;
}

export interface ProjectDefinition {
  readonly id: string;
  readonly index: string;
  readonly title: string;
  readonly subtitle: string;
  readonly category: ProjectCategory;
  readonly status: ProjectStatus;
  readonly icon: ProjectIconName;
  readonly color: string;
  readonly description: string;
  readonly technologies: readonly string[];
  readonly repositories: readonly ProjectRepository[];
  readonly liveUrl: string | null;
}

const githubBase =
  "https://github.com/DurgasiSankarRao";

const projects = [
  {
    id: "nexora-crm",
    index: "01",
    title: "NEXORA-CRM",
    subtitle: "Customer Relationship Management System",
    category: "flagship",
    status: "in-development",
    icon: "database",
    color: "#A895FF",

    description:
      "An enterprise-style customer relationship management application designed to streamline customer management, sales workflows, and business operations.",

    technologies: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "Hibernate",
      "MySQL",
      "REST APIs",
      "JWT",
    ],

    repositories: [
      {
        label: "Source Code",
        url: `${githubBase}/NEXORA-CRM`,
      },
    ],

    liveUrl: null,
  },

  {
    id: "dsr-portfolio",
    index: "02",
    title: "DSR-PORTFOLIO",
    subtitle: "Beyond the Ordinary",
    category: "flagship",
    status: "in-development",
    icon: "orbit",
    color: "#A895FF",

    description:
      "An immersive digital portfolio combining software engineering, creative technology, cinematic animations, and interactive web experiences.",

    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Three.js",
      "GSAP",
      "Motion",
      "Lenis",
    ],

    repositories: [
      {
        label: "Source Code",
        url: `${githubBase}/DSR-PORTFOLIO`,
      },
    ],

    liveUrl: null,
  },

  {
    id: "fashion-ecommerce",
    index: "03",
    title: "Fashion E-Commerce",
    subtitle: "Full Stack E-Commerce Application",
    category: "featured",
    status: "unverified",
    icon: "shopping-bag",
    color: "#79B8AD",

    description:
      "A full-stack fashion e-commerce application designed to deliver an interactive online shopping experience.",

    technologies: [
      "MongoDB",
      "Express.js",
      "React",
      "Node.js",
    ],

    repositories: [
      {
        label: "Source Code",
        url: `${githubBase}/mern-fashion-ecommerce`,
      },
    ],

    liveUrl: null,
  },

  {
    id: "employee-management",
    index: "04",
    title: "Employee Management System",
    subtitle: "Full Stack Management Application",
    category: "featured",
    status: "unverified",
    icon: "users",
    color: "#79B8AD",

    description:
      "A full-stack application designed to manage employee information through integrated frontend and backend systems.",

    technologies: [
      "MongoDB",
      "Express.js",
      "React",
      "Node.js",
    ],

    repositories: [
      {
        label: "Frontend Repository",
        url: `${githubBase}/employee-management-frontend`,
      },
      {
        label: "Backend Repository",
        url: `${githubBase}/employee-management-backend`,
      },
    ],

    liveUrl: null,
  },

  {
    id: "blog-admin-dashboard",
    index: "05",
    title: "Blog Admin Dashboard",
    subtitle: "Web Application",
    category: "playground",
    status: "unverified",
    icon: "layout-dashboard",
    color: "#A895FF",

    description:
      "A web-based dashboard designed for blog administration and content management.",

    technologies: [],

    repositories: [
      {
        label: "Source Code",
        url: `${githubBase}/blog-admin-dashboard`,
      },
    ],

    liveUrl: null,
  },

  {
    id: "typing-speed-test",
    index: "06",
    title: "Typing Speed Test",
    subtitle: "Interactive Web Application",
    category: "playground",
    status: "unverified",
    icon: "keyboard",
    color: "#40DFFF",

    description:
      "An interactive application designed to help users practice and evaluate their typing skills.",

    technologies: [],

    repositories: [
      {
        label: "Source Code",
        url: `${githubBase}/Typing-Speed-Test`,
      },
    ],

    liveUrl: null,
  },

  {
    id: "weather-forecast",
    index: "07",
    title: "Weather Forecast",
    subtitle: "Weather Web Application",
    category: "playground",
    status: "unverified",
    icon: "cloud-sun",
    color: "#60A5FA",

    description:
      "A web application designed to present weather information through a user-friendly interface.",

    technologies: [],

    repositories: [
      {
        label: "Source Code",
        url: `${githubBase}/Weather-Forecast`,
      },
    ],

    liveUrl: null,
  },

  {
    id: "calculator",
    index: "08",
    title: "Calculator",
    subtitle: "Interactive Utility",
    category: "playground",
    status: "unverified",
    icon: "calculator",
    color: "#FBBF24",

    description:
      "An interactive calculator designed to perform everyday arithmetic operations.",

    technologies: [],

    repositories: [
      {
        label: "Source Code",
        url: `${githubBase}/Calculator`,
      },
    ],

    liveUrl: null,
  },

  {
    id: "quiz-app",
    index: "09",
    title: "Quiz Application",
    subtitle: "Interactive Learning Application",
    category: "playground",
    status: "unverified",
    icon: "brain",
    color: "#F472B6",

    description:
      "An interactive quiz application designed to provide an engaging question-and-answer experience.",

    technologies: [],

    repositories: [
      {
        label: "Source Code",
        url: `${githubBase}/Quiz-App`,
      },
    ],

    liveUrl: null,
  },

  {
    id: "rock-paper-scissors",
    index: "10",
    title: "Rock Paper Scissors",
    subtitle: "Interactive Browser Game",
    category: "playground",
    status: "unverified",
    icon: "gamepad-2",
    color: "#34D399",

    description:
      "A browser-based implementation of the classic Rock Paper Scissors game.",

    technologies: [],

    repositories: [
      {
        label: "Source Code",
        url: `${githubBase}/Rock-Paper-Scissors`,
      },
    ],

    liveUrl: null,
  },
] as const satisfies readonly ProjectDefinition[];

export const projectsConfig = {
  section: {
    id: "projects",
    headingId: "projects-heading",
    index: "03",
    eyebrow: "Selected Work",
    title: "Engineering Ideas into",
    highlight: "Reality.",
    description:
      "A collection of applications, experiments, and digital experiences built with purpose, curiosity, and a passion for technology.",
  },

  categories: [
    {
      id: "flagship",
      title: "Flagship Projects",
      description:
        "Ambitious applications combining engineering, architecture, and innovation.",
      color: "#A895FF",
    },
    {
      id: "featured",
      title: "Featured Applications",
      description:
        "Full-stack applications focused on practical problems and meaningful functionality.",
      color: "#79B8AD",
    },
    {
      id: "playground",
      title: "Developer Playground",
      description:
        "Small ideas. Practical experiments. Continuous learning.",
      color: "#A895FF",
    },
  ],

  statistics: {
    totalLabel: "Projects",
    majorLabel: "Major Projects",
    playgroundLabel: "Experiments",
  },

  projects,

  actions: {
    exploreLabel: "Explore Project",
    sourceLabel: "View Source Code",
    liveDemoLabel: "Live Demo",
    closeLabel: "Close Project",
  },

  closing: {
    title: "There's more behind the code.",
    description:
      "Explore my repositories and follow my continuous development journey.",
    actionLabel: "Explore GitHub",
    href: githubBase,
  },

  animation: {
    revealDuration: 0.6,
    cardStagger: 0.12,
    hoverScale: 1.02,
    viewerDuration: 0.3,
  },

  accessibility: {
    galleryLabel: "Selected software development projects",
    viewerLabel: "Project details",
    respectReducedMotion: true,
  },
} as const;

export type ProjectsConfig =
  typeof projectsConfig;

export type Project =
  ProjectsConfig["projects"][number];

export type ProjectId =
  Project["id"];