import React, { useState, useEffect, useMemo } from 'react';
import {
  Star,
  GitFork,
  BookOpen,
  ArrowUpRight,
  RefreshCw,
  Copy,
  Check,
} from 'lucide-react';
import { GithubIcon } from './icons';
import { ScrollReveal } from './ScrollReveal';

interface GitHubRepo {
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
}

interface GitHubStatsSectionProps {
  githubUser?: {
    login: string;
    name: string;
    avatar_url: string;
    bio: string | null;
    company: string | null;
    public_repos: number;
    followers: number;
    following: number;
    created_at: string;
  };
}

export const GitHubStatsSection: React.FC<GitHubStatsSectionProps> = ({ githubUser }) => {
  const [repos, setRepos] = useState<GitHubRepo[]>([
    {
      name: 'CarCareAI',
      description:
        'Automotive-focused intelligent web application exploring AI-driven diagnostics and maintenance telemetry.',
      language: 'JavaScript',
      html_url: 'https://github.com/naiknabnit/CarCareAI',
      stargazers_count: 0,
      forks_count: 0,
      updated_at: '2026-03-01T00:00:00Z',
    },
    {
      name: 'cocuc-web',
      description:
        'Next.js & Prisma web application for the Union Church Bhubaneswar platform and digital portals.',
      language: 'TypeScript',
      html_url: 'https://github.com/naiknabnit/cocuc-web',
      stargazers_count: 0,
      forks_count: 0,
      updated_at: '2026-02-28T00:00:00Z',
    },
    {
      name: 'website.v',
      description:
        'Personal web experimental platform and interactive component sandbox.',
      language: 'JavaScript',
      html_url: 'https://github.com/naiknabnit/website.v',
      stargazers_count: 0,
      forks_count: 0,
      updated_at: '2026-02-16T12:17:26Z',
    },
    {
      name: 'naiknabnit',
      description:
        'Curated developer profile configuration repository and technical roadmap.',
      language: 'Markdown',
      html_url: 'https://github.com/naiknabnit/naiknabnit',
      stargazers_count: 0,
      forks_count: 0,
      updated_at: '2026-02-14T00:00:00Z',
    },
  ]);

  const [loading, setLoading] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<string>('all');
  const [copiedRepo, setCopiedRepo] = useState<string | null>(null);

  const fetchLiveRepos = async () => {
    setLoading(true);
    try {
      const res = await fetch('https://api.github.com/users/naiknabnit/repos?sort=updated');
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setRepos(data);
        }
      }
    } catch (e) {
      console.warn('Using cached repositories due to rate limits or network', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    const loadInitial = async () => {
      try {
        const res = await fetch('https://api.github.com/users/naiknabnit/repos?sort=updated');
        if (res.ok && active) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            setRepos(data);
          }
        }
      } catch (e) {
        console.warn('Using cached repositories due to rate limits or network', e);
      }
    };
    loadInitial();
    return () => {
      active = false;
    };
  }, []);

  const copyCloneCommand = (repoUrl: string, repoName: string) => {
    navigator.clipboard.writeText(`git clone ${repoUrl}.git`);
    setCopiedRepo(repoName);
    setTimeout(() => setCopiedRepo(null), 2200);
  };

  const getLanguageDotColor = (lang: string | null) => {
    switch (lang?.toLowerCase()) {
      case 'javascript':
        return 'bg-amber-400';
      case 'typescript':
        return 'bg-blue-400';
      case 'python':
        return 'bg-emerald-400';
      case 'java':
        return 'bg-orange-400';
      case 'c++':
        return 'bg-rose-400';
      case 'markdown':
        return 'bg-zinc-400';
      default:
        return 'bg-sky-400';
    }
  };

  const languages = ['all', ...Array.from(new Set(repos.map((r) => r.language).filter(Boolean)))];

  const filteredRepos =
    selectedLanguage === 'all'
      ? repos
      : repos.filter((r) => r.language?.toLowerCase() === selectedLanguage?.toLowerCase());

  const totalStars = useMemo(() => {
    return repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
  }, [repos]);

  const totalForks = useMemo(() => {
    return repos.reduce((sum, r) => sum + (r.forks_count || 0), 0);
  }, [repos]);

  const languageStats = useMemo(() => {
    const counts: Record<string, number> = {};
    let total = 0;
    repos.forEach((r) => {
      if (r.language) {
        counts[r.language] = (counts[r.language] || 0) + 1;
        total += 1;
      }
    });

    if (total === 0) {
      return [
        { name: 'JavaScript', percentage: 50, count: 2, color: 'bg-amber-400' },
        { name: 'TypeScript', percentage: 25, count: 1, color: 'bg-blue-400' },
        { name: 'Markdown', percentage: 25, count: 1, color: 'bg-zinc-400' },
      ];
    }

    const colorMap: Record<string, string> = {
      javascript: 'bg-amber-400',
      typescript: 'bg-blue-400',
      python: 'bg-emerald-400',
      java: 'bg-orange-400',
      'c++': 'bg-rose-400',
      html: 'bg-orange-300',
      css: 'bg-indigo-400',
      markdown: 'bg-zinc-400',
    };

    return Object.entries(counts)
      .map(([lang, count]) => ({
        name: lang,
        count,
        percentage: Math.round((count / total) * 100),
        color: colorMap[lang.toLowerCase()] || 'bg-sky-400',
      }))
      .sort((a, b) => b.percentage - a.percentage);
  }, [repos]);

  const joinedYear = githubUser?.created_at
    ? new Date(githubUser.created_at).getFullYear()
    : 2024;

  return (
    <section id="repos" className="relative py-24 md:py-32 px-6 max-w-6xl mx-auto z-10">
      {/* Section Header */}
      <ScrollReveal direction="up">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-500 mb-4">
              <span>04</span>
              <span className="w-6 h-px bg-zinc-700" />
              <span>Open Source</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-zinc-100 leading-[1.15]">
              Public repositories & activity.
            </h2>
            <p className="mt-3 text-zinc-400 text-sm md:text-base leading-relaxed">
              Live feed from{' '}
              <a
                href="https://github.com/naiknabnit"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-200 underline decoration-zinc-700 underline-offset-4 hover:decoration-zinc-400 transition-colors"
              >
                github.com/naiknabnit
              </a>{' '}
              with quick clone commands and language metrics.
            </p>
          </div>

          <button
            onClick={fetchLiveRepos}
            disabled={loading}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#161820] border border-white/[0.08] hover:border-white/[0.16] text-xs font-medium text-zinc-300 hover:text-white transition-colors cursor-pointer disabled:opacity-50 self-start md:self-auto"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-zinc-400 ${loading ? 'animate-spin' : ''}`} />
            <span>{loading ? 'Syncing...' : 'Refresh'}</span>
          </button>
        </div>

        {/* Minimalist Filter Strip */}
        <div className="mb-8 pb-4 border-b border-white/[0.06] flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            {languages.map((lang) => {
              const active = selectedLanguage === lang;
              return (
                <button
                  key={lang}
                  onClick={() => setSelectedLanguage(lang || 'all')}
                  className={`px-3 py-1 rounded-md transition-colors capitalize cursor-pointer font-medium ${
                    active
                      ? 'bg-zinc-100 text-zinc-950'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.04]'
                  }`}
                >
                  {lang}
                </button>
              );
            })}
          </div>

          <span className="text-xs font-mono text-zinc-500 tabular-nums">
            Showing {filteredRepos.length} of {repos.length} repositories
          </span>
        </div>
      </ScrollReveal>

      {/* Repository Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
        {filteredRepos.map((repo, idx) => (
          <ScrollReveal key={repo.name} direction="up" delay={idx * 70}>
            <div className="group relative h-full rounded-2xl bg-[#161820] border border-white/[0.08] hover:border-white/[0.16] p-6 transition-colors duration-200 flex flex-col justify-between">
              <div>
                {/* Repo Header */}
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <BookOpen className="w-4 h-4 text-zinc-500 shrink-0" />
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-semibold text-zinc-100 group-hover:text-white transition-colors tracking-tight truncate"
                    >
                      {repo.name}
                    </a>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded border border-white/[0.08] text-zinc-500 shrink-0">
                      Public
                    </span>
                  </div>

                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-500 hover:text-zinc-200 transition-colors shrink-0"
                    title="Open on GitHub"
                  >
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>

                {/* Repo Description */}
                <p className="text-xs md:text-[13px] text-zinc-400 leading-relaxed mb-5">
                  {repo.description || 'Software engineering repository and implementation notes.'}
                </p>
              </div>

              {/* Footer: Metadata + Inline Clone Bar */}
              <div>
                <div className="flex items-center justify-between text-xs text-zinc-400 mb-3.5">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${getLanguageDotColor(repo.language)}`} />
                    <span className="text-zinc-300 font-medium">{repo.language || 'Code'}</span>
                  </div>

                  <div className="flex items-center gap-4 font-mono text-[11px] text-zinc-500 tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <Star className="w-3 h-3" />
                      {repo.stargazers_count}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitFork className="w-3 h-3" />
                      {repo.forks_count}
                    </span>
                  </div>
                </div>

                {/* Inline Terminal Clone Strip */}
                <button
                  onClick={() => copyCloneCommand(repo.html_url, repo.name)}
                  className="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-lg bg-[#101217] border border-white/[0.06] hover:border-white/[0.14] text-[11px] font-mono text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer text-left"
                >
                  <span className="truncate">
                    <span className="text-zinc-600 select-none">$ </span>
                    git clone github.com/naiknabnit/{repo.name}.git
                  </span>
                  {copiedRepo === repo.name ? (
                    <span className="inline-flex items-center gap-1 text-emerald-400 shrink-0">
                      <Check className="w-3 h-3" />
                      Copied
                    </span>
                  ) : (
                    <Copy className="w-3 h-3 text-zinc-500 shrink-0" />
                  )}
                </button>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      {/* Bottom Telemetry Bento */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Overview & Contribution Rhythm */}
        <div className="lg:col-span-7">
          <ScrollReveal direction="up" delay={120} className="h-full">
            <div className="h-full rounded-2xl bg-[#161820] border border-white/[0.08] p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/[0.06]">
                  <div className="flex items-center gap-2 text-xs font-medium text-zinc-200">
                    <GithubIcon className="w-4 h-4 text-zinc-400" />
                    <span>GitHub Overview</span>
                  </div>
                  <span className="text-[11px] font-mono text-zinc-500">
                    @{githubUser?.login || 'naiknabnit'}
                  </span>
                </div>

                {/* Honest Metric Row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                  {[
                    { label: 'Public Repos', value: githubUser?.public_repos ?? repos.length },
                    { label: 'Followers', value: githubUser?.followers ?? 1 },
                    { label: 'Total Stars', value: totalStars },
                    { label: 'Total Forks', value: totalForks },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="p-3.5 rounded-xl bg-[#101217] border border-white/[0.06]"
                    >
                      <div className="text-xl font-semibold text-zinc-100 tabular-nums">
                        {stat.value}
                      </div>
                      <div className="text-[11px] text-zinc-500 mt-0.5">{stat.label}</div>
                    </div>
                  ))}
                </div>

                {/* Refined Contribution Cadence Strip */}
                <div className="p-4 rounded-xl bg-[#101217] border border-white/[0.06]">
                  <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 mb-3">
                    <span>Recent Activity Cadence</span>
                    <span>Last 10 Weeks</span>
                  </div>

                  <div className="grid grid-cols-14 gap-1.5">
                    {[
                      1, 2, 0, 3, 2, 1, 0, 2, 3, 2, 1, 2, 3, 2,
                      2, 1, 2, 0, 3, 2, 1, 3, 2, 1, 2, 3, 1, 2,
                      0, 2, 3, 2, 1, 2, 3, 1, 2, 3, 2, 1, 3, 2,
                    ].map((lvl, idx) => (
                      <div
                        key={idx}
                        className={`aspect-square rounded-[3px] ${
                          lvl === 3
                            ? 'bg-emerald-400/90'
                            : lvl === 2
                            ? 'bg-emerald-500/50'
                            : lvl === 1
                            ? 'bg-emerald-500/20'
                            : 'bg-white/[0.04]'
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center justify-end gap-1.5 text-[10px] font-mono text-zinc-500 mt-3">
                    <span>Less</span>
                    <span className="w-2.5 h-2.5 rounded-[2px] bg-white/[0.04]" />
                    <span className="w-2.5 h-2.5 rounded-[2px] bg-emerald-500/20" />
                    <span className="w-2.5 h-2.5 rounded-[2px] bg-emerald-500/50" />
                    <span className="w-2.5 h-2.5 rounded-[2px] bg-emerald-400/90" />
                    <span>More</span>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Language Distribution & Account Summary */}
        <div className="lg:col-span-5">
          <ScrollReveal direction="up" delay={180} className="h-full">
            <div className="h-full rounded-2xl bg-[#161820] border border-white/[0.08] p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/[0.06]">
                  <span className="text-xs font-medium text-zinc-200">
                    Language Distribution
                  </span>
                  <span className="text-[11px] font-mono text-zinc-500">
                    {languageStats.length} languages
                  </span>
                </div>

                {/* Proportional Stacked Bar */}
                <div className="h-2 w-full rounded-full overflow-hidden flex gap-0.5 bg-white/[0.04] mb-5">
                  {languageStats.map((item) => (
                    <div
                      key={item.name}
                      style={{ width: `${item.percentage}%` }}
                      className={`${item.color} h-full first:rounded-l-full last:rounded-r-full`}
                      title={`${item.name}: ${item.percentage}%`}
                    />
                  ))}
                </div>

                {/* Clean Language List */}
                <div className="space-y-2.5">
                  {languageStats.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between text-xs py-1.5 border-b border-white/[0.04] last:border-0"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className={`w-2 h-2 rounded-full ${item.color}`} />
                        <span className="text-zinc-200 font-medium">{item.name}</span>
                      </div>
                      <div className="flex items-center gap-3 font-mono text-[11px] tabular-nums">
                        <span className="text-zinc-500">
                          {item.count} {item.count === 1 ? 'repo' : 'repos'}
                        </span>
                        <span className="text-zinc-300 w-8 text-right">{item.percentage}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer Profile CTA */}
              <div className="pt-5 mt-5 border-t border-white/[0.06] flex items-center justify-between">
                <span className="text-[11px] font-mono text-zinc-500">
                  Member since {joinedYear}
                </span>
                <a
                  href="https://github.com/naiknabnit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-200 hover:text-white transition-colors"
                >
                  <span>Full GitHub Profile</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" />
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
