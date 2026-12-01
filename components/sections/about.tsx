import { SectionTitle } from "@/components/ui/section-title";
import { profile } from "@/content/profile";
import { skills } from "@/content/skills";

export function About() {
  return (
    <section
      id="about"
      className="flex flex-wrap gap-14 border-t border-border py-18"
    >
      {/* Titre */}
      <div className="min-w-0 flex-[1_1_260px]">
        <SectionTitle
          index="01"
          label="à propos"
          title={
            <>
              Du pixel
              <br />à la base de données.
            </>
          }
        />
      </div>

      {/* Contenu */}
      <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-7">
        <p className="text-lg text-fg-muted">{profile.about}</p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {skills.map((group) => (
            <div
              key={group.label}
              className="rounded-xl border border-border bg-surface p-5 transition hover:-translate-y-1 hover:border-accent/55 hover:bg-surface-hover"
            >
              <p className="mb-3 font-mono text-xs text-fg-faint">
                {"//"} {group.label}
              </p>
              <p className="text-sm leading-[1.9] text-fg-muted">
                {group.items.join(" · ")}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
