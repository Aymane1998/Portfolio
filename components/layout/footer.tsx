import { cacheLife } from "next/cache";
import { profile } from "@/content/profile";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-295 flex-col items-center gap-2 px-6 py-6 text-center font-mono text-xs text-fg-faint md:flex-row md:justify-between md:px-8 md:text-left">
        <span>
          © {year} {profile.firstName} {profile.lastName} — conçu &amp;
          développé avec Next.js
        </span>
        <span>
          v1.0 · <span className="text-accent">●</span> build passing
        </span>
      </div>
    </footer>
  );
}
