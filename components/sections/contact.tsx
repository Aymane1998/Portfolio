import { Button } from "@/components/ui/button";
import { profile } from "@/content/profile";

const SOCIALS = [
  {
    label: "GitHub",
    href: profile.links.github,
    icon: (
      <path d="M9 19c-4 1.5-4-2-6-2.5m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6 0C6.8 2.3 5.8 2.6 5.8 2.6a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.4 9c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
    ),
  },
  {
    label: "LinkedIn",
    href: profile.links.linkedIn,
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
      </>
    ),
  },
];

export function Contact() {
  return (
    <section
      id="contact"
      className="flex flex-col items-center gap-5 border-t border-border py-24 text-center"
    >
      <p className="font-mono text-[13px] text-accent">04. contact</p>

      <h2 className="max-w-3xl font-display text-4xl leading-[1.05] font-bold tracking-tight md:text-6xl">
        Un projet, un poste ?
        <br />
        <span className="text-accent">Parlons-en.</span>
      </h2>

      <p className="max-w-lg text-lg text-fg-muted">
        Ouvert aux postes Front-End / Full Stack, à Paris ou en hybride.
      </p>

      <div className="mt-2">
        <Button href={`mailto:${profile.email}`}>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
          </svg>
          {profile.email}
        </Button>
      </div>

      <ul className="flex gap-3 pt-2">
        {SOCIALS.map((social) => (
          <li key={social.label}>
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="inline-flex size-12 items-center justify-center rounded-[10px] border border-border-strong text-fg-subtle transition hover:-translate-y-0.5 hover:border-accent/55 hover:text-accent"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {social.icon}
              </svg>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
