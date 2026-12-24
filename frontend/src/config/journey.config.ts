export const journeyConfig = {
  section: {
    id: "journey",
    headingId: "journey-heading",
    index: "03",
    eyebrow: "My Journey",
    title: "From Learning to",
    highlight: "Building",
    description:
      "A journey shaped by engineering education, professional experience, and a passion for software development.",
  },

  milestones: [
    {
      id: "education",
      index: "01",
      period: "2022 – 2026",
      category: "Education",
      title: "Bachelor of Technology",
      subtitle: "Electronics and Communication Engineering",
      organization:
        "Centurion University of Technology and Management",
      location: "Paralakhemundi, Odisha",
      icon: "graduation-cap",
      color: "#A895FF",

      description:
        "Built a strong foundation in engineering principles, analytical thinking, problem-solving, and technical innovation.",

      highlights: [
        "B.Tech in Electronics and Communication Engineering",
        "CGPA: 8.3/10",
        "Engineering and analytical problem-solving",
        "Technical and academic project experience",
      ],

      tags: [
        "Engineering",
        "Electronics",
        "Problem Solving",
      ],
    },

    {
      id: "professional-experience",
      index: "02",
      period: "2025 – 2026",
      category: "Professional Experience",
      title: "Graduate Engineer Trainee",
      subtitle: "GET",
      organization: "Motherson Wiring India Ltd.",
      location: "Chennai, Tamil Nadu",
      icon: "briefcase",
      color: "#40DFFF",

      description:
        "Gained practical industry exposure and developed an understanding of professional engineering environments, operational processes, and teamwork.",

      highlights: [
        "Professional engineering environment",
        "Production engineering department",
        "Material and process documentation",
        "Team collaboration and workplace discipline",
      ],

      tags: [
        "Industry Experience",
        "Engineering",
        "Teamwork",
      ],
    },

    {
      id: "software-development",
      index: "03",
      period: "2026",
      category: "Software Development",
      title: "Java Full Stack Development",
      subtitle: "Full Stack Developer Training",
      organization: "JSpiders",
      location: "Hyderabad, Telangana",
      icon: "code",
      color: "#A895FF",

      description:
        "Developing practical expertise in Java full stack development, backend engineering, database systems, and modern web technologies.",

      highlights: [
        "Core Java and object-oriented programming",
        "Spring Boot and REST API development",
        "SQL and database management",
        "Frontend and backend integration",
      ],

      tags: [
        "Java",
        "Spring Boot",
        "SQL",
        "Full Stack Development",
      ],
    },
  ],

  animation: {
    revealDuration: 0.6,
    milestoneStagger: 0.15,
    hoverScale: 1.02,
    progressDuration: 0.4,
  },

  accessibility: {
    timelineLabel: "Education and professional journey",
    respectReducedMotion: true,
  },
} as const;

export type JourneyConfig = typeof journeyConfig;

export type JourneyMilestone =
  JourneyConfig["milestones"][number];

export type JourneyMilestoneId =
  JourneyMilestone["id"];

export type JourneyMilestoneIcon =
  JourneyMilestone["icon"];