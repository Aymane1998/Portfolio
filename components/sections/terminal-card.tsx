const lines = [
  { key: "role", value: '"Full Stack Developer"' },
  { key: "front", value: '["React", "Next.js", "TS"]' },
  { key: "back", value: '["NestJS", "Express", "Django"]' },
  { key: "ops", value: '["Docker", "GitLab CI"]' },
  { key: "langues", value: '["FR", "EN", "AR", "TR"]' },
  { key: "open_to_work", value: "true" },
];

const isBoolean = (value: string) => value === "true" || value === "false";

export function TerminalCard() {
  return (
    <div className="overflow-hidden rounded-[14px] border border-border bg-surface shadow-[0_30px_80px_rgb(0_0_0/0.45)]">
      {/* Barre de fenêtre */}
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span
          className="size-2.75 rounded-full bg-[#3a414b]"
          aria-hidden="true"
        />
        <span
          className="size-2.75 rounded-full bg-[#3a414b]"
          aria-hidden="true"
        />
        <span
          className="size-2.75 rounded-full bg-[#3a414b]"
          aria-hidden="true"
        />
        <span className="ml-2.5 font-mono text-xs text-fg-faint">
          ~/aymane — zsh
        </span>
      </div>

      {/* Contenu */}
      <div className="px-5.5 pt-5.5 pb-6.5 font-mono text-sm leading-[1.9]">
        {/* Commande tapée */}
        <div>
          <span className="text-accent">❯</span>{" "}
          <span className="inline-block overflow-hidden whitespace-nowrap align-bottom animate-type">
            whoami --verbose
          </span>
        </div>

        {/* Sortie JSON */}
        <div className="text-fg-subtle">{"{"}</div>
        {lines.map((line, index) => (
          <div key={line.key} className="pl-4.5">
            <span className="text-syntax-key">&quot;{line.key}&quot;</span>
            <span className="text-fg-subtle">: </span>
            <span
              className={
                isBoolean(line.value) ? "text-accent" : "text-syntax-string"
              }
            >
              {line.value}
            </span>
            {index < lines.length - 1 && (
              <span className="text-fg-subtle">,</span>
            )}
          </div>
        ))}
        <div className="text-fg-subtle">{"}"}</div>

        {/* Curseur */}
        <div>
          <span className="text-accent">❯</span>{" "}
          <span
            className="inline-block h-4.5 w-2.25 bg-accent align-[-3px] animate-blink"
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  );
}
