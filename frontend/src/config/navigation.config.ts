export interface NavigationItem {
  readonly id: string;
  readonly label: string;
  readonly href: string;
}

export const navigationItems = [
  {
    id: "home",
    label: "Home",
    href: "#home",
  },
  {
    id: "about",
    label: "About",
    href: "#about",
  },
  {
    id: "skills",
    label: "Skills",
    href: "#skills",
  },
  {
    id: "projects",
    label: "Projects",
    href: "#projects",
  },
  {
    id: "journey",
    label: "Journey",
    href: "#journey",
  },
  {
    id: "contact",
    label: "Contact",
    href: "#contact",
  },
] as const satisfies readonly NavigationItem[];