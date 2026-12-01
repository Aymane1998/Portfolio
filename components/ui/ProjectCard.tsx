import Image from "next/image";
import { Tag } from "@/components/ui/tag";
import { profile } from "@/content/profile";
import type { Project, ProjectStatus } from "@/types/content";

const STATUS: Record<ProjectStatus, { label: string; className: string }> = {
  "in-progress": { label: "en cours", className: "text-syntax-string" },
  completed: { label: "terminé", className: "text-accent" },
  planned: { label: "à venir", className: "text-fg-faint" },
};

type ProjectCardProps = {
  project: Project;
  variant?: "featured" | "default";
};

export function ProjectCard({
  project,
  variant = "default",
}: ProjectCardProps) {
  const isFeatured = variant === "featured";
  const status = STATUS[project.status];
  const repoUrl = project.link.repo
    ? `${profile.links.github}/${project.link.repo}`
    : undefined;

  // <a> si le projet a un repo, <div> sinon (non cliquable)
  const Wrapper = repoUrl ? "a" : "div";
  const linkProps = repoUrl
    ? { href: repoUrl, target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <article>
      <Wrapper
        {...linkProps}
        className={`group flex h-full rounded-2xl border border-border bg-surface p-7 transition ${
          repoUrl
            ? "hover:-translate-y-1 hover:border-accent/55 hover:bg-surface-hover"
            : "opacity-70"
        } ${isFeatured ? "flex-wrap gap-8 md:p-8" : "flex-col gap-3"}`}
      >
        {/* Texte */}
        <div
          className={`flex min-w-0 flex-col gap-3.5 ${
            isFeatured ? "flex-[999_1_420px] justify-center" : "grow"
          }`}
        >
          <p className="flex items-center gap-2.5 font-mono text-xs">
            {isFeatured && <span className="text-accent">★ projet phare</span>}
            {isFeatured && <span className="text-fg-faint">·</span>}
            <span className={status.className}>● {status.label}</span>
          </p>

          <h3
            className={`font-display font-semibold tracking-tight ${
              isFeatured ? "text-3xl" : "text-xl"
            }`}
          >
            {project.name}
            {repoUrl && (
              <span
                aria-hidden="true"
                className="ml-2 inline-block text-fg-faint transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              >
                ↗
              </span>
            )}
          </h3>

          <p className="grow text-[15px] text-fg-muted">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            {project.stack.map((tech) => (
              <Tag key={tech}>{tech}</Tag>
            ))}
          </div>
        </div>

        {/* Visuel : carte phare uniquement */}
        {isFeatured && (
          <div className="relative min-h-56 min-w-0 flex-[1_1_340px] overflow-hidden rounded-xl border border-dashed border-border-strong bg-bg">
            {project.image ? (
              <Image
                src={project.image}
                alt={`Aperçu de ${project.name}`}
                fill
                className="object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center font-mono text-[13px] text-fg-faint">
                [ capture d&apos;écran ]
              </div>
            )}
          </div>
        )}
      </Wrapper>
    </article>
  );
}
