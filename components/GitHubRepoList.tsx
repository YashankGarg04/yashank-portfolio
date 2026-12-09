import { GitFork, Star } from "lucide-react";
import type { GitHubRepo } from "@/lib/github";

export default function GitHubRepoList({ repos, username }: { repos: GitHubRepo[]; username: string }) {
  if (!repos.length) {
    return (
      <p className="text-sm text-muted">
        Live repos unavailable right now.{" "}
        <a className="underline hover:text-fg" href={`https://github.com/${username}`} target="_blank" rel="noopener noreferrer">
          Browse on GitHub
        </a>
        .
      </p>
    );
  }
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {repos.map((r) => (
        <li key={r.id}>
          <a
            href={r.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-full flex-col rounded-xl border border-border bg-card p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/40"
          >
            <h3 className="font-medium">{r.name}</h3>
            <p className="mt-1.5 line-clamp-3 flex-1 text-sm text-muted">{r.description ?? "No description."}</p>
            <div className="mt-4 flex items-center gap-4 font-mono text-xs text-muted">
              {r.language && (
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-accent" aria-hidden /> {r.language}
                </span>
              )}
              <span className="flex items-center gap-1"><Star className="h-3.5 w-3.5" /> {r.stars}</span>
              <span className="flex items-center gap-1"><GitFork className="h-3.5 w-3.5" /> {r.forks}</span>
            </div>
          </a>
        </li>
      ))}
    </ul>
  );
}