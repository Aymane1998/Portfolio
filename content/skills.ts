// content/skills.ts
import type { SkillGroup } from "@/types/content";

export const skills = [
  {
    label: "front",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "TanStack Query",
      "Redux Toolkit",
      "Tailwind CSS",
      "Storybook",
      "shadcn/ui",
      "Material UI",
      "Motion",
    ],
  },
  {
    label: "back",
    items: [
      "Node.js",
      "NestJS",
      "Express",
      "REST",
      "GraphQL",
      "Django",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "Elasticsearch",
    ],
  },
  {
    label: "ops & méthode",
    items: [
      "Jest",
      "React Testing Library",
      "Cypress",
      "Docker",
      "GitLab CI",
      "GitHub Actions",
      "Azure DevOps",
      "SSO / JWT",
      "Squads agiles",
      "Revues de code",
    ],
  },
] satisfies SkillGroup[];
