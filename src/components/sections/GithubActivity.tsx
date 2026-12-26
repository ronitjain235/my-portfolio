import { ArrowUpRight, GitFork, Star } from "lucide-react";
import { getGithubData, type ContributionDay } from "@/lib/github";
import { profile } from "@/data/profile";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { Reveal } from "@/components/ui/Reveal";

const LANG_COLORS: Record<string, string> = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  HTML: "#e34c26",
  CSS: "#663399",
  Python: "#3572A5",
  "Jupyter Notebook": "#DA5B0B",
  MDX: "#fcb32c",
};

const LEVEL_BG = [
  "bg-frost",
  "bg-ice",
  "bg-[#6fa9d0]",
  "bg-ocean",
  "bg-navy",
];

function Heatmap({ days }: { days: ContributionDay[] }) {
  // Pad the start so columns are Sunday-aligned weeks.
  const first = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  const cells: (ContributionDay | null)[] = [...Array(first).fill(null), ...days];
  const weeks: (ContributionDay | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));

  return (
    <div className="overflow-x-auto pb-2" data-lenis-prevent>
      <div className="flex min-w-max gap-[3px]" role="img" aria-label="Contribution calendar for the last year">
        {weeks.map((w, i) => (
          <div key={i} className="flex flex-col gap-[3px]">
            {w.map((d, j) =>
              d ? (
                <span
                  key={d.date}
                  title={`${d.count} contribution${d.count === 1 ? "" : "s"} on ${d.date}`}
                  className={`size-[11px] rounded-[3px] ${LEVEL_BG[d.level]}`}
                />
              ) : (
                <span key={`pad-${j}`} className="size-[11px]" />
              ),
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function ProfileLink({ className = "" }: { className?: string }) {
  return (
    <a
      href={profile.links.github}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-2.5 rounded-full bg-ocean px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-navy ${className}`}
    >
      <GithubIcon /> @{profile.githubUser}
      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}

export async function GithubActivity() {
  const data = await getGithubData();

  if (!data) {
    return (
      <div className="glass rounded-lg p-8 text-slate">
        <p className="mb-6">GitHub activity couldn&apos;t be loaded right now. You can browse it directly on GitHub.</p>
        <ProfileLink />
      </div>
    );
  }

  const totalLang = data.languages.reduce((s, l) => s + l.count, 0);

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[1fr_auto]">
        <Reveal className="glass min-w-0 -rotate-[0.6deg] rounded-lg p-6 md:p-8">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="font-display text-xl font-medium text-navy">Contribution activity</h3>
            {data.contributions && (
              <p className="text-sm text-slate">
                <span className="font-mono text-ink">{data.contributions.total}</span> contributions in the last year
              </p>
            )}
          </div>
          {data.contributions ? (
            <>
              <Heatmap days={data.contributions.days} />
              <div className="mt-4 flex items-center justify-end gap-1.5 text-xs text-dim">
                Less
                {LEVEL_BG.map((c) => (
                  <span key={c} className={`size-[11px] rounded-[3px] ${c}`} />
                ))}
                More
              </div>
            </>
          ) : (
            <p className="text-slate">The contribution calendar is unavailable right now.</p>
          )}
        </Reveal>

        <Reveal index={1} className="glass flex rotate-[0.8deg] flex-col justify-between gap-8 rounded-lg p-6 md:p-8 lg:w-80">
          <dl className="grid grid-cols-2 gap-6">
            <div>
              <dt className="eyebrow text-[0.65rem]">Public repos</dt>
              <dd className="mt-2 font-display text-4xl font-semibold text-navy">{data.publicRepos}</dd>
            </div>
            <div>
              <dt className="eyebrow text-[0.65rem]">Languages</dt>
              <dd className="mt-2 font-display text-4xl font-semibold text-navy">{data.languages.length}</dd>
            </div>
          </dl>
          {totalLang > 0 && (
            <div>
              <div className="flex h-2 overflow-hidden rounded-full">
                {data.languages.map((l) => (
                  <span key={l.name} style={{ width: `${(l.count / totalLang) * 100}%`, background: LANG_COLORS[l.name] ?? "#8892b0" }} />
                ))}
              </div>
              <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate">
                {data.languages.map((l) => (
                  <li key={l.name} className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full" style={{ background: LANG_COLORS[l.name] ?? "#8892b0" }} />
                    {l.name} <span className="text-dim">{l.count}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[0.7rem] text-dim">Primary language across public, non-fork repositories.</p>
            </div>
          )}
          <ProfileLink className="justify-center" />
        </Reveal>
      </div>

      {data.repos.length > 0 && (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.repos.map((r, i) => (
            <Reveal as="li" key={r.name} index={i % 3}>
              <a
                href={r.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-full flex-col rounded-md border border-frost bg-paper p-5 shadow-[0_12px_28px_-16px_rgb(43_29_20/0.35)] transition-[border-color,transform] duration-500 ease-out-expo hover:-translate-y-1 hover:border-ocean"
              >
                <div className="flex items-start justify-between gap-3">
                  <h4 className="break-all font-mono text-sm text-ink">{r.name}</h4>
                  <ArrowUpRight className="size-4 shrink-0 text-dim transition-colors group-hover:text-ink" />
                </div>
                <p className="mt-2 line-clamp-2 flex-1 text-sm text-slate">{r.description || "No description provided."}</p>
                <div className="mt-4 flex items-center gap-4 text-xs text-dim">
                  {r.language && (
                    <span className="flex items-center gap-1.5">
                      <span className="size-2 rounded-full" style={{ background: LANG_COLORS[r.language] ?? "#8892b0" }} />
                      {r.language}
                    </span>
                  )}
                  <span className="flex items-center gap-1"><Star className="size-3.5" />{r.stargazers_count}</span>
                  <span className="flex items-center gap-1"><GitFork className="size-3.5" />{r.forks_count}</span>
                </div>
              </a>
            </Reveal>
          ))}
        </ul>
      )}
    </div>
  );
}

export function GithubActivitySkeleton() {
  return (
    <div className="glass h-64 animate-pulse rounded-lg" aria-label="Loading GitHub activity" />
  );
}
