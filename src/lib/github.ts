import { cacheLife } from "next/cache";
import { profile } from "@/data/profile";

export type Repo = {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  pushed_at: string;
};

export type ContributionDay = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };

export type GithubData = {
  publicRepos: number;
  followers: number;
  repos: Repo[];
  languages: { name: string; count: number }[];
  contributions: { total: number; days: ContributionDay[] } | null;
  fetchedAt: string;
};

const headers: HeadersInit = {
  Accept: "application/vnd.github+json",
  "User-Agent": "portfolio-site",
  ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
};

async function getJson<T>(url: string, init?: RequestInit): Promise<T | null> {
  try {
    const res = await fetch(url, { ...init, signal: AbortSignal.timeout(8000) });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

/**
 * Public GitHub data, cached for an hour. Returns null if GitHub is
 * unreachable, and the UI then shows only a profile link with no numbers.
 */
export async function getGithubData(): Promise<GithubData | null> {
  "use cache";
  cacheLife("hours");

  const user = profile.githubUser;
  const [u, repos, contrib] = await Promise.all([
    getJson<{ public_repos: number; followers: number }>(`https://api.github.com/users/${user}`, { headers }),
    getJson<Repo[]>(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`, { headers }),
    // Community API that mirrors the public contribution calendar.
    getJson<{ total: { lastYear: number }; contributions: ContributionDay[] }>(
      `https://github-contributions-api.jogruber.de/v4/${user}?y=last`,
    ),
  ]);
  if (!u || !repos) return null;

  const own = repos.filter((r) => !r.fork && r.name.toLowerCase() !== user.toLowerCase());
  const langCount = new Map<string, number>();
  for (const r of own) if (r.language) langCount.set(r.language, (langCount.get(r.language) ?? 0) + 1);

  return {
    publicRepos: u.public_repos,
    followers: u.followers,
    repos: own
      .sort((a, b) => b.stargazers_count - a.stargazers_count || +new Date(b.pushed_at) - +new Date(a.pushed_at))
      .slice(0, 6),
    languages: [...langCount].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count),
    contributions:
      contrib && Array.isArray(contrib.contributions)
        ? { total: contrib.total.lastYear, days: contrib.contributions }
        : null,
    fetchedAt: new Date().toISOString(),
  };
}
