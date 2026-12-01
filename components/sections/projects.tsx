import { SectionTitle } from "@/components/ui/section-title";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { ProjectCard } from "../ui/ProjectCard";

const featured = projects.find((project) => project.featured);
const others = projects.filter((project) => !project.featured);

export function Projects() {
  return (
    <section id="projects" className="border-t border-border py-18">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionTitle index="03" label="projets" title="Ce que je construis" />
        <a
          href={profile.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="mb-10 font-mono text-sm text-fg-subtle transition-colors hover:text-fg"
        >
          github.com/Aymane1998 →
        </a>
      </div>

      <div className="flex flex-col gap-5">
        {featured && <ProjectCard project={featured} variant="featured" />}

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {others.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
