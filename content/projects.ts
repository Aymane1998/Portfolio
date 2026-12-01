// content/projects.ts
import type { Project } from "@/types/content";

export const projects = [
  {
    slug: "career-copilot",
    name: "Career Copilot",
    description:
      "Plateforme SaaS full stack de suivi de candidatures enrichie par l'IA : recherche sémantique (RAG) sur une base vectorielle, authentification et gestion des rôles, conteneurisée et déployée en CI/CD.",
    stack: [
      "Next.js",
      "NestJS",
      "PostgreSQL",
      "pgvector",
      "Prisma",
      "Docker",
      "RAG",
    ],
    image: "/assets/career-copilot.png",
    link: { repo: "career-copilot" }, // TODO : retirer si le repo est encore vide
    featured: true,
    status: "in-progress",
  },
  {
    slug: "sparrow-lite",
    name: "Sparrow Lite",
    description: "TODO : une phrase sur ce que fait l'app.",
    stack: ["React 19", "TypeScript"],
    link: { repo: "sparrow-lite" }, // TODO : nom exact du repo
    image: "/assets/sparrow-lite.png",
    featured: false,
    status: "in-progress",
  },
  {
    slug: "country-explorer",
    name: "Country Explorer",
    description:
      "Explorateur de pays basé sur une API publique : recherche par nom et filtre par continent. Refonte en cours avec une stack moderne : données en cache avec TanStack Query, état des filtres avec Zustand et réponses de l'API validées par Zod.",
    stack: ["React", "TypeScript", "TanStack Query", "Zustand", "Zod"],
    link: { repo: "Countries_Project" },
    featured: false,
    status: "in-progress",
  },
  {
    slug: "barber-shop",
    name: "Barber Shop",
    description:
      "Plateforme de réservation pour salon de coiffure : prise de rendez-vous en ligne et API back-end.",
    stack: ["NestJS", "Prisma", "PostgreSQL"],
    link: { repo: "barber-app" },
    featured: false,
    status: "in-progress", // TODO : "completed" s'il est terminé
  },
  {
    slug: "job-tracker",
    name: "Job Tracker",
    description:
      "Tableau de suivi de candidatures avec validation de formulaires typée (Zod) et état global léger (Zustand).",
    stack: ["Next.js", "Zod", "Zustand"],
    link: {},
    featured: false,
    status: "planned",
  },
] satisfies Project[];
