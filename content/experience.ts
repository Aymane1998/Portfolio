// content/experience.ts
import type { Experience } from "@/types/content";

export const experiences = [
  {
    role: "Développeur Full Stack",
    company: "Free Réseau — Groupe Iliad",
    location: "Paris",
    dates: { start: "2023-02", end: "2026-10" },
    intro:
      "Conception, mise en production et run d'applications internes à fort usage, en autonomie et en lien direct avec les équipes produit, design et métier.",
    bullets: [
      {
        highlight: "3 500+ utilisateurs",
        text: "sur FlexOffice, l'application React / Next.js de réservation de postes du Groupe Iliad, que j'ai développée, mise en production et dont j'assure le run.",
      },
      {
        highlight: "~35 % de temps de dev gagné",
        text: "sur les nouvelles interfaces grâce au Design System que j'ai conçu et documenté sous Storybook (composants, tokens, règles d'usage).",
      },
      {
        highlight: "Architecture front modulaire",
        text: "orientée fonctionnalités pour réduire la dette technique, avec TanStack Query et Redux Toolkit pour la gestion des données.",
      },
      {
        highlight: "Sécurité",
        text: "SSO (OAuth2 / OpenID Connect), JWT et gestion des rôles (RBAC) côté front et API.",
      },
      {
        highlight: "Qualité et performance",
        text: "tests unitaires et E2E (Jest, RTL, Cypress) en CI, cache Redis sur les APIs, Docker et déploiements automatisés GitLab CI/CD.",
      },
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "TanStack Query",
      "Storybook",
      "PostgreSQL",
      "Redis",
      "Cypress",
      "Docker",
    ],
  },
  {
    role: "Développeur Full Stack",
    company: "VusionGroup",
    location: "Nanterre",
    dates: { start: "2021-09", end: "2023-01" },
    intro:
      "Développement d'une application React de recherche produits, de la recherche jusqu'à la localisation du produit sur une carte interactive, déployée à l'international.",
    bullets: [
      {
        highlight: "Moteur de recherche Elasticsearch",
        text: "autocomplétion et scoring avancé pour trouver le bon produit en quelques frappes.",
      },
      {
        highlight: "Filtres multicritères",
        text: "Nutri-Score, marques, catégories et attributs produits, avec des résultats mis à jour en temps réel.",
      },
      {
        highlight: "Carte interactive WeMap",
        text: "synchronisée avec les résultats, qui guide l'utilisateur jusqu'au produit.",
      },
      {
        highlight: "Back-end et données",
        text: "APIs REST Node.js et Python, et collecte et enrichissement automatisés des données produits.",
      },
      {
        text: "Déploiement continu via Azure DevOps Pipelines et contribution à l'architecture cloud Azure.",
      },
    ],
    stack: [
      "React",
      "Elasticsearch",
      "Node.js",
      "Python",
      "WeMap",
      "Azure DevOps",
    ],
  },
  {
    role: "Développeur Web",
    company: "Marigny Capital",
    location: "Paris",
    dates: { start: "2021-01", end: "2021-07" },
    intro:
      "Templates produits et modules de reporting pour la visualisation de données financières.",
    bullets: [],
    stack: ["JavaScript", "HTML", "CSS"],
  },
  {
    role: "Développeur d'applications",
    company: "Optimus Telecom",
    location: "Casablanca",
    dates: { start: "2019-06", end: "2019-09" },
    intro:
      "Application de gestion de bases clients (CRUD, import / export), de la conception UML à la modélisation des données.",
    bullets: [],
    stack: ["ASP.NET", "C#", "SQL Server"],
  },
] satisfies Experience[];
