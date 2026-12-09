import Image from "next/image";
import { ExternalLink, Github } from "lucide-react";
import type { FlagshipProject } from "@/data/portfolio";

export default function ProjectCard({
  project: p,
  className = "",
}: { project: FlagshipProject; className?: string }) {
  return (
    <article
      className={`flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/40 ${className}`}
    >
      {p.image && (
        <div className="relative aspect-[16/9] border-b border-border">
          <Image src={p.image} alt={p.title} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-serif text-xl font-semibold">{p.title}</h3>
        {p.tagline && <p className="mt-1 font-mono text-xs text-muted">{p.tagline}</p>}
        <p className="mt-3 text-sm leading-relaxed text-fg/80">{p.description}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {p.tech.map((t) => <span key={t} className="chip">{t}</span>)}
        </div>
        <div className="mt-5 flex gap-4 pt-1 text-sm">
          {p.repo && (
            <a href={p.repo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-muted transition hover:text-fg">
              <Github className="h-4 w-4" /> Code
            </a>
          )}
          {p.demo && (
            <a href={p.demo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-muted transition hover:text-fg">
              <ExternalLink className="h-4 w-4" /> Demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}