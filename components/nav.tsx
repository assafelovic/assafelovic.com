"use client";

import Link from "next/link";
import { useState } from "react";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { label: "writing", href: "/writing" },
  { label: "media", href: "/media" },
  { label: "about", href: "/about" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="mb-10 sm:mb-16">
      <div className="flex items-center justify-between">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="text-xl font-semibold tracking-tight"
        >
          Assaf Elovic
        </Link>

        <div className="flex items-center gap-3 font-mono text-base text-muted sm:gap-6">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="hidden transition-colors hover:text-foreground sm:block"
            >
              {l.label}
            </Link>
          ))}
          <ThemeToggle />
          <button
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="h-11 w-[5ch] cursor-pointer text-right transition-colors hover:text-foreground sm:hidden"
          >
            {open ? "close" : "menu"}
          </button>
        </div>
      </div>

      {open && (
        <div className="mt-6 flex flex-col border-y border-line py-2 sm:hidden">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="py-2.5 font-mono text-base text-muted transition-colors hover:text-foreground"
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
