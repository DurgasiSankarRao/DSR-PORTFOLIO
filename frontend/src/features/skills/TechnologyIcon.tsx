import Image from "next/image";

import type { SkillTechnology } from "@/config/skills.config";

interface TechnologyIconProps {
  technology: SkillTechnology["id"];
  className?: string;
}

const technologyIcons: Record<
  Exclude<SkillTechnology["id"], "rest-api">,
  string
> = {
  java: "java.svg",
  javascript: "javascript.svg",
  typescript: "typescript.svg",

  "spring-boot": "spring.svg",
  "spring-security": "spring.svg",
  hibernate: "hibernate.svg",

  html: "html5.svg",
  css: "css3.svg",
  react: "react.svg",
  nextjs: "nextjs.svg",
  tailwind: "tailwindcss.svg",

  mysql: "mysql.svg",
  oracle: "oracle.svg",
  mongodb: "mongodb.svg",

  git: "git.svg",
  github: "github.svg",
  vscode: "vscode.svg",
  postman: "postman.svg",
  maven: "maven.svg",
};

export default function TechnologyIcon({
  technology,
  className = "",
}: TechnologyIconProps) {
  const requiresLightBackground =
    technology === "github" || technology === "nextjs";

  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex size-12 shrink-0 items-center justify-center ${className}`}
    >
      {technology === "rest-api" ? (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className="size-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="3"
            y="8"
            width="14"
            height="32"
            rx="4"
            stroke="#40DFFF"
            strokeWidth="2"
          />

          <rect
            x="31"
            y="8"
            width="14"
            height="32"
            rx="4"
            stroke="#40DFFF"
            strokeWidth="2"
          />

          <path
            d="M20 18H28M25 15L28 18L25 21"
            stroke="#40DFFF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <path
            d="M28 30H20M23 27L20 30L23 33"
            stroke="#40DFFF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <circle cx="10" cy="16" r="2" fill="#40DFFF" />
          <circle cx="38" cy="16" r="2" fill="#40DFFF" />
        </svg>
      ) : (
        <span
          className={`flex size-full items-center justify-center ${
            requiresLightBackground
              ? "rounded-xl bg-[#E8ECF5] p-1.5"
              : ""
          }`}
        >
          <Image
            src={`/icons/technologies/${technologyIcons[technology]}`}
            alt=""
            width={48}
            height={48}
            unoptimized
            draggable={false}
            className="size-full object-contain"
          />
        </span>
      )}

      {technology === "spring-security" && (
        <span className="absolute -bottom-1 -right-1 flex size-6 items-center justify-center rounded-full border border-[#6DB33F]/40 bg-[#0D0D16]">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="size-4"
            stroke="#6DB33F"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 22S20 18 20 11V5L12 2L4 5V11C4 18 12 22 12 22Z" />
            <path d="M9 12L11 14L15 10" />
          </svg>
        </span>
      )}
    </span>
  );
}