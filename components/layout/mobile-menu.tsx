"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type NavItem = { href: string; label: string };

export function MobileMenu({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);

  // Menu ouvert : Échap le ferme, et la page ne défile plus en arrière-plan
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="relative z-30 inline-flex size-11 flex-col items-center justify-center gap-1.5 rounded-[10px] border border-border-strong"
      >
        <span
          className={`h-0.5 w-5 rounded-full bg-fg transition-transform duration-300 ${
            open ? "translate-y-1 rotate-45" : ""
          }`}
        />
        <span
          className={`h-0.5 w-5 rounded-full bg-fg transition-transform duration-300 ${
            open ? "-translate-y-1 -rotate-45" : ""
          }`}
        />
      </button>

      <div
        id="mobile-menu"
        inert={!open}
        className={`fixed inset-0 z-20 flex flex-col justify-center bg-bg/95 px-8 backdrop-blur-md transition-opacity duration-300 ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-7">
          {items.map((item, index) => (
            <li
              key={item.href}
              className={`transition-all duration-500 ${
                open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
              style={{
                transitionDelay: open ? `${100 + index * 60}ms` : "0ms",
              }}
            >
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 font-display text-4xl font-semibold tracking-tight text-fg"
              >
                <span className="font-mono text-sm text-accent">
                  {String(index + 1).padStart(2, "0")}.
                </span>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
