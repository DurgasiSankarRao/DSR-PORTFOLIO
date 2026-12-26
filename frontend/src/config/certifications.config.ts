export const certificationsConfig = {
  section: {
    id: "certifications",
    headingId: "certifications-heading",
    index: "05",
    eyebrow: "Certifications & Achievements",
    title: "Learning Beyond",
    highlight: "Boundaries.",
    description:
      "A collection of professional experiences and technical learning milestones that reflect my commitment to continuous growth.",
  },

  credentials: [
    {
      id: "codec-technologies",
      index: "01",
      title: "MERN Stack Developer Intern",
      organization: "Codec Technologies Pvt. Ltd.",
      category: "internship",
      type: "Internship Completion",
      period: "October – December 2025",
      duration: "2 Months",
      issuedDate: null,
      color: "#40DFFF",

      image: {
        src: "/images/certificates/codec-technologies.jpg",
        alt: "MERN Stack Developer internship certificate from Codec Technologies",
      },

      description:
        "Completed a two-month internship program focused on MERN stack development.",

      tags: [
        "MongoDB",
        "Express.js",
        "React.js",
        "Node.js",
      ],

      credentialUrl: null,
    },

    {
      id: "cognifyz",
      index: "02",
      title: "Full Stack Development Intern",
      organization: "Cognifyz Technologies",
      category: "internship",
      type: "Internship Completion",
      period: "May – June 2025",
      duration: null,
      issuedDate: "30 June 2025",
      color: "#A895FF",

      image: {
        src: "/images/certificates/cognifyz.jpg",
        alt: "Full Stack Development internship certificate from Cognifyz Technologies",
      },

      description:
        "Completed a Full Stack Development internship, demonstrating dedication, teamwork, communication, and continuous learning.",

      tags: [
        "Full Stack Development",
        "Teamwork",
        "Technical Learning",
      ],

      credentialUrl: null,
    },

    {
      id: "geeksforgeeks",
      index: "03",
      title: "CUTM Training Program",
      organization: "GeeksforGeeks",
      category: "course",
      type: "Course Completion",
      period: null,
      duration: "16 Weeks",
      issuedDate: null,
      color: "#65B96E",

      image: {
        src: "/images/certificates/geeksforgeeks.jpg",
        alt: "GeeksforGeeks CUTM Training Program course completion certificate",
      },

      description:
        "Successfully completed the 16-week GeeksforGeeks CUTM Training Program at the Paralakhemundi campus.",

      tags: [
        "Technical Training",
        "Course Completion",
      ],

      credentialUrl:
        "https://media.geeksforgeeks.org/courses/certificates/3ef92e1fc3b5e03a4b6d31109e0366a4.pdf",
    },

    {
      id: "codetantra",
      index: "04",
      title: "Data Structures and Algorithms using C for Placements",
      organization: "CodeTantra",
      category: "course",
      type: "Course Completion",
      period: null,
      duration: null,
      issuedDate: "22 June 2024",
      color: "#FBBF24",

      image: {
        src: "/images/certificates/codetantra.jpg",
        alt: "CodeTantra Data Structures and Algorithms using C for Placements certificate",
      },

      description:
        "Successfully completed a course on data structures and algorithms using C for placement preparation.",

      tags: [
        "C Programming",
        "Data Structures",
        "Algorithms",
      ],

      credentialUrl: null,
    },
  ],

  animation: {
    revealDuration: 0.6,
    cardStagger: 0.12,
    hoverScale: 1.02,
    viewerDuration: 0.3,
  },

  accessibility: {
    galleryLabel: "Professional certificates and internship credentials",
    viewerLabel: "Certificate preview",
    respectReducedMotion: true,
  },
} as const;

export type CertificationsConfig =
  typeof certificationsConfig;

export type Credential =
  CertificationsConfig["credentials"][number];

export type CredentialId =
  Credential["id"];

export type CredentialCategory =
  Credential["category"];