export const GITHUB_USERNAME = "YashankGarg04";

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  url: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  forks: number;
  topics: string[];
  pushedAt: string;
}

interface RawRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics?: string[];
  pushed_at: string;
  fork: boolean;
  archived: boolean;
}

interface Options {
  limit?: number;
  /** repo names to skip (e.g. flagship repos already shown as cards) */
  exclude?: string[];
  /** ISR seconds */
  revalidate?: number;
}

/**
 * Free GitHub REST API (60 req/hr unauthenticated; ISR keeps usage ~1/hr).
 * Optional GITHUB_TOKEN raises the limit to 5000/hr. Never throws: returns [] on failure.
 */
export async function getGitHubRepos({
  limit = 12,
  exclude = [],
  revalidate = 3600,
}: Options = {}): Promise<GitHubRepo[]> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "yashank-portfolio",
  };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

  const skip = new Set([...exclude, GITHUB_USERNAME].map((n) => n.toLowerCase()));

  try {
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?type=owner&sort=pushed&per_page=100`,
      { headers, next: { revalidate, tags: ["github"] } }
    );
    if (!res.ok) throw new Error(`GitHub API ${res.status}`);

    const raw = (await res.json()) as RawRepo[];
    return raw
      .filter((r) => !r.fork && !r.archived && !skip.has(r.name.toLowerCase()))
      .map<GitHubRepo>((r) => ({
        id: r.id,
        name: r.name,
        description: r.description,
        url: r.html_url,
        homepage: r.homepage || null,
        language: r.language,
        stars: r.stargazers_count,
        forks: r.forks_count,
        topics: r.topics ?? [],
        pushedAt: r.pushed_at,
      }))
      .sort((a, b) => b.stars - a.stars || +new Date(b.pushedAt) - +new Date(a.pushedAt))
      .slice(0, limit);
  } catch (err) {
    console.error("[github] fetch failed:", err);
    return [];
  }
}