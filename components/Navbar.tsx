"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { OPEN_CHAT_EVENT } from "./ChatWidget";

const LINKS = [
  { href: "/", label: "home" },
  { href: "/projects", label: "projects" },
  { href: "/blog", label: "blog" },
  { href: "/contact", label: "contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-bg/80 backdrop-blur">
      <div className="container-page flex h-14 items-center justify-between gap-2">
        <nav className="flex items-center gap-0 sm:gap-1 text-sm" aria-label="Main">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={active(l.href) ? "page" : undefined}
              className={[
                "rounded-full px-2 py-1.5 transition sm:px-3",
                active(l.href) ? "bg-border/60 text-fg" : "text-muted hover:text-fg",
              ].join(" ")}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <button
            onClick={() => window.dispatchEvent(new CustomEvent(OPEN_CHAT_EVENT))}
            className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-sm text-muted transition hover:border-fg hover:text-fg"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">ask ai</span>
          </button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}