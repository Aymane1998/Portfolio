import Link from "next/link";
import { MobileMenu } from "@/components/layout/mobile-menu";

const NAV_ITEMS = [
  { href: "#about", label: "à propos" },
  { href: "#experience", label: "expérience" },
  { href: "#projects", label: "projets" },
  { href: "#contact", label: "contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-border">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-bg/80 backdrop-blur-md"
      />

      <nav className="mx-auto flex max-w-295 items-center justify-between px-6 py-3.5 md:px-8 md:py-4.5">
        <Link
          href="#top"
          className="relative z-30 font-mono text-[15px] text-fg"
        >
          &lt;aymane<span className="text-accent">/</span>&gt;
        </Link>
        <ul className="hidden gap-7 font-mono text-[13px] md:flex">
          {NAV_ITEMS.map((item, index) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="text-fg-subtle transition-colors hover:text-fg"
              >
                <span className="text-accent">
                  {String(index + 1).padStart(2, "0")}.
                </span>{" "}
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <MobileMenu items={NAV_ITEMS} />
      </nav>
    </header>
  );
}
