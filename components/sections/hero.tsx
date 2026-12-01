import { profile } from "@/content/profile";
import { Button } from "@/components/ui/button";
import { TerminalCard } from "./terminal-card";

export function Hero() {
  const {
    firstName,
    lastName,
    title,
    tagline,
    summary,
    location,
    availability,
    links,
  } = profile;

  return (
    <section className="flex flex-wrap items-center gap-14 py-12 md:py-28">
      {/* Colonne texte */}
      <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-6">
        {availability.openToWork && (
          <p className="inline-flex items-center gap-2.5 self-start rounded-full border border-accent/25 bg-accent/5 px-3.5 py-1.5 font-mono text-[13px] text-accent">
            <span
              className="size-2 shrink-0 rounded-full bg-accent animate-pulse-ring"
              aria-hidden="true"
            />
            {availability.label}
            <span className="hidden sm:inline"> · {location}</span>
          </p>
        )}

        <p className="font-mono text-[15px] text-fg-subtle">Bonjour, je suis</p>

        <h1 className="font-display text-5xl leading-[1.02] font-bold tracking-tight md:text-7xl">
          {firstName} <span className="text-accent">{lastName}</span>
        </h1>

        <h2 className="font-display text-2xl leading-tight font-medium tracking-tight text-fg-subtle md:text-4xl">
          {title} — {tagline}
        </h2>

        <p className="max-w-xl text-lg text-fg-muted">{summary}</p>

        <div className="flex flex-wrap justify-center gap-3.5 pt-2 sm:justify-start">
          <Button variant="primary" href="#projects">
            Voir mes projets
          </Button>
          <Button variant="outline" href="#contact">
            Me contacter
          </Button>
          <Button variant="ghost" href={links.cv}>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 3v12m0 0-5-5m5 5 5-5M5 21h14" />
            </svg>
            CV.pdf
          </Button>
        </div>
      </div>

      {/* Colonne terminal */}
      <div className="min-w-0 flex-[1_1_380px]">
        <TerminalCard />
      </div>
    </section>
  );
}
