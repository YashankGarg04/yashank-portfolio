import { portfolio } from "@/data/portfolio";
import { getGitHubRepos } from "@/lib/github";
import ProjectCard from "./ProjectCard";
import GitHubRepoList from "./GitHubRepoList";

export default async function ProjectsSection({
  flagshipLimit, repoLimit = 6,
}: { flagshipLimit?: number; repoLimit?: number }) {
  const { projects, github } = portfolio;
  const flagship = [...projects].sort((a, b) => a.order - b.order).slice(0, flagshipLimit);
  const exclude = [
    ...github.excludeRepos,
    ...projects.map((p) => p.repoName).filter((n): n is string => !!n),
  ];
  // fetch all (cached), keep only described, non-featured repos, then trim
  const all = await getGitHubRepos({ limit: 100, exclude });
  const repos = all.filter((r) => r.description?.trim()).slice(0, repoLimit);

  return (
    <div className="space-y-12">
      {flagship.length > 0 && (
        <div className="grid gap-5 md:grid-cols-2">
          {flagship.map((p, i) => (
            <ProjectCard
              key={p.slug}
              project={p}
              className={i === 0 && flagship.length % 2 === 1 ? "md:col-span-2" : ""}
            />
          ))}
        </div>
      )}
      <div>
        <h3 className="mb-4 font-mono text-xs uppercase tracking-wider text-muted">From GitHub</h3>
        <GitHubRepoList repos={repos} username={github.username} />
      </div>
    </div>
  );
}