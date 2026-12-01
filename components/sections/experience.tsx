import { SectionTitle } from "@/components/ui/section-title";
import { Tag } from "@/components/ui/tag";
import { experiences } from "@/content/experience";
import { formatPeriod } from "@/lib/format";

export function Experience() {
  return (
    <section id="experience" className="border-t border-border py-18">
      <SectionTitle index="02" label="expérience" title="Où j'ai travaillé" />

      {/* Timeline : la bordure gauche dessine la ligne verticale */}
      <ol className="ml-1.5 border-l border-[#232a33]">
        {experiences.map((experience, index) => {
          const isCurrent = index === 0;

          return (
            <li
              key={`${experience.company}-${experience.dates.start}`}
              className="relative pb-10 pl-8 last:pb-2"
            >
              {/* Rond de la timeline */}
              <span
                aria-hidden="true"
                className={`absolute top-1.5 -left-1.75 size-3.25 rounded-full border-2 bg-bg ${
                  isCurrent ? "border-accent" : "border-[#3a414b]"
                }`}
              />

              {/* En-tête : poste + période */}
              <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-2">
                <h3 className="font-display text-xl font-semibold md:text-[22px]">
                  {experience.role}{" "}
                  <span className="text-accent">@ {experience.company}</span>
                </h3>
                <span className="font-mono text-[13px] text-fg-faint">
                  {formatPeriod(experience.dates.start, experience.dates.end)} ·{" "}
                  {experience.location}
                </span>
              </div>

              <p className="mt-2.5 mb-3.5 max-w-3xl text-fg-muted">
                {experience.intro}
              </p>

              {/* Bullets : seulement s'il y en a */}
              {experience.bullets.length > 0 && (
                <ul className="mb-4 flex max-w-3xl list-disc flex-col gap-1.5 pl-4.5 text-fg-muted marker:text-fg-faint">
                  {experience.bullets.map((bullet) => (
                    <li key={bullet.text}>
                      {bullet.highlight && (
                        <strong className="font-semibold text-fg">
                          {bullet.highlight}
                        </strong>
                      )}{" "}
                      {bullet.text}
                    </li>
                  ))}
                </ul>
              )}

              {/* Stack */}
              <div className="flex flex-wrap gap-2">
                {experience.stack.map((tech) => (
                  <Tag key={tech}>{tech}</Tag>
                ))}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
