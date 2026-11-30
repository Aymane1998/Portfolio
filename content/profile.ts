import type { Profile } from "@/types/content";

export const profile = {
  firstName: "Aymane",
  lastName: "El Arache",
  email: "aymaneelarache@gmail.com",
  title: "Développeur Full Stack",
  summary:
    "Développeur Full Stack avec 6 ans d'expérience, je conçois et livre des applications web de bout en bout, de l'interface à la base de données. J'accorde une attention particulière à l'architecture, aux design systems et au code testé qui tient en production.",
  tagline: "React / Next.js / Node.js / TypeScript / PostgreSQL",
  location: "Paris, France",
  links: {
    github: "https://github.com/Aymane1998",
    linkedIn: "https://www.linkedin.com/in/aymane-el-arache-976941163/",
    cv: "/assets/CV_Aymane_El_Arache.pdf",
  },
  languages: ["Français", "Anglais", "Arabe", "Turc"],
  availability: {
    openToWork: true,
    label: "Disponible immédiatement",
  },
} satisfies Profile;
