import type { Profile } from "@/types/content";

export const profile = {
  firstName: "Aymane",
  lastName: "El Arache",
  email: "aymaneelarache@gmail.com",
  title: "Développeur Full Stack",
  tagline: "React / Next.js / Node.js / TypeScript / PostgreSQL",
  location: "Paris, France",
  links: {
    github: "https://github.com/Aymane1998",
    linkedIn: "https://www.linkedin.com/in/aymane-el-arache-976941163/",
    cv: "/assets/CV_Aymane_El_Arache.pdf",
  },
  availability: {
    openToWork: true,
    label: "Disponible immédiatement",
  },
} satisfies Profile;
