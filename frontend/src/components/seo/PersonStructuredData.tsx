import { siteConfig } from "@/config/site.config";

export default function PersonStructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",

    name: siteConfig.author.name,
    alternateName: siteConfig.author.initials,
    jobTitle: siteConfig.author.role,
    description: siteConfig.metadata.description,

    url: siteConfig.url,

    image: `${siteConfig.url}/images/profile/hero-profile-01.png`,

    sameAs: [
      siteConfig.social.github,
      siteConfig.social.linkedin,
    ],

    knowsAbout: [
      "Java",
      "Object-Oriented Programming",
      "Spring Boot",
      "Spring Security",
      "Hibernate",
      "REST APIs",
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "MySQL",
      "SQL",
      "MongoDB",
      "Git",
      "Full Stack Development",
      "Software Engineering",
    ],
  };

  return (
    <script
      id="dsr-person-structured-data"
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(
          /</g,
          "\\u003c"
        ),
      }}
    />
  );
}