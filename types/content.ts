export type Profile = {
  firstName: string;
  lastName: string;
  title: string;
  tagline: string;
  location: string;
  about: string;
  summary: string;
  email: string;
  links: {
    github: string;
    linkedIn: string;
    cv: string;
  };
  languages: string[];
  availability: {
    openToWork: boolean;
    label: string;
  };
};

export type Experience = {
  role: string;
  company: string;
  location: string;
  dates: {
    start: string;
    end: string | null;
  };
  intro: string;
  stack: string[];
  bullets: Bullet[];
};

export type Bullet = {
  highlight?: string;
  text: string;
};

export type Project = {
  name: string;
  description: string;
  slug: string;
  stack: string[];
  link: {
    repo?: string;
    demoUrl?: string;
  };
  image?: string;
  featured: boolean;
  status: ProjectStatus;
};

export type ProjectStatus = "completed" | "in-progress" | "planned";

export type SkillGroup = {
  label: string;
  items: string[];
};
