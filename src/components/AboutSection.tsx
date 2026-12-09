import React, { useState } from 'react';
import { Cpu, Globe, Cloud, Code2, Copy, Check } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

interface AboutSectionProps {
  githubUser: {
    login: string;
    name: string;
    avatar_url: string;
    bio: string | null;
    company: string | null;
    public_repos: number;
    followers: number;
    following: number;
    created_at: string;
  } | null;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ githubUser }) => {
  const [copied, setCopied] = useState(false);

  const copyProfileJson = () => {
    if (!githubUser) return;
    navigator.clipboard.writeText(JSON.stringify(githubUser, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const pillars = [
    {
      index: '01',
      icon: Cpu,
      title: 'AI & Agentic Systems',
      desc: 'LLMs, retrieval-augmented generation (RAG), LangGraph workflows, and autonomous multi-agent pipelines built for reliable reasoning.',
    },
    {
      index: '02',
      icon: Globe,
      title: 'Full-Stack Web',
      desc: 'Performant web applications crafted with Next.js, React, TypeScript, Tailwind CSS, Prisma, and type-safe APIs.',
    },
    {
      index: '03',
      icon: Cloud,
      title: 'Cloud & Infrastructure',
      desc: 'Containerized deployments with Docker, Kubernetes primitives, AWS services, and reproducible CI/CD environments.',
    },
    {
      index: '04',
      icon: Code2,
      title: 'Systems Engineering',
      desc: 'Clean architecture, maintainable abstractions, and turning ambitious prototypes into durable production software.',
    },
  ];

  const focusAreas = [
    {
      label: 'Intelligence',
      detail: 'LLM reasoning, vector retrieval, LangGraph multi-agent orchestration',
    },
    {
      label: 'Architecture',
      detail: 'High-throughput Next.js & React 19 apps, Prisma ORM, resilient state',
    },
    {
      label: 'Infrastructure',
      detail: 'Docker containers, AWS cloud primitives, automated delivery pipelines',
    },
  ];

  const joinedYear = githubUser?.created_at
    ? new Date(githubUser.created_at).getFullYear()
    : 2024;

  return (
    <section id="about" className="relative py-24 md:py-32 px-6 max-w-6xl mx-auto z-10">
      {/* Section Header */}
      <ScrollReveal direction="up">
        <div className="max-w-2xl mb-14">
          <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-500 mb-4">
            <span>01</span>
            <span className="w-6 h-px bg-zinc-700" />
            <span>About</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-zinc-100 leading-[1.15]">
            Engineering intelligence and modern web systems.
          </h2>
          <p className="mt-4 text-zinc-400 text-base leading-relaxed">
            Computer Science Engineering student focused on combining generative AI,
            agentic workflows, and disciplined full-stack craftsmanship.
          </p>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Column: Editorial Profile Panel */}
        <div className="lg:col-span-5 flex flex-col">
          <ScrollReveal direction="up" delay={80} className="h-full">
            <div className="relative h-full rounded-2xl bg-[#161820] border border-white/[0.08] p-6 md:p-7 flex flex-col justify-between overflow-hidden">
              {/* Top subtle hairline sheen */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.14] to-transparent" />

              <div>
                {/* Identity Row */}
                <div className="flex items-center gap-4 pb-6 border-b border-white/[0.06]">
                  <div className="relative shrink-0">
                    <img
                      src={githubUser?.avatar_url || 'https://avatars.githubusercontent.com/u/175724208?v=4'}
                      alt="Nabnit Naik"
                      className="w-16 h-16 rounded-xl object-cover ring-1 ring-white/[0.12] bg-zinc-900"
                    />
                    <span
                      className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 ring-2 ring-[#161820]"
                      title="Available for collaboration"
                    />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold text-zinc-100 tracking-tight truncate">
                      {githubUser?.name || 'Nabnit Naik'}
                    </h3>
                    <p className="text-xs font-mono text-zinc-400">
                      @{githubUser?.login || 'naiknabnit'}
                    </p>
                    <p className="mt-1.5 text-xs text-zinc-500">
                      {githubUser?.company ? `${githubUser.company.toUpperCase()} · CSE` : 'ITER · Computer Science'}
                    </p>
                  </div>
                </div>

                {/* Quote & Narrative */}
                <div className="py-6 border-b border-white/[0.06]">
                  <blockquote className="text-zinc-200 text-sm md:text-[15px] italic leading-relaxed border-l border-zinc-700 pl-4">
                    "Curious by nature. Builder by choice."
                  </blockquote>
                  <p className="mt-4 text-sm text-zinc-400 leading-relaxed">
                    I bridge language models, retrieval architectures, and clean frontend engineering
                    to ship software that feels fast, clear, and genuinely useful.
                  </p>
                </div>

                {/* Crisp Tabular Metrics */}
                <div className="grid grid-cols-3 divide-x divide-white/[0.06] py-5 border-b border-white/[0.06]">
                  <div className="pr-3">
                    <div className="text-xl font-semibold text-zinc-100 tabular-nums">
                      {githubUser?.public_repos ?? 4}
                    </div>
                    <div className="text-[11px] text-zinc-500 mt-0.5">Public Repos</div>
                  </div>
                  <div className="px-4">
                    <div className="text-xl font-semibold text-zinc-100 tabular-nums">
                      {githubUser?.followers ?? 1}
                    </div>
                    <div className="text-[11px] text-zinc-500 mt-0.5">Followers</div>
                  </div>
                  <div className="pl-4">
                    <div className="text-xl font-semibold text-zinc-100 tabular-nums">
                      {joinedYear}
                    </div>
                    <div className="text-[11px] text-zinc-500 mt-0.5">Since</div>
                  </div>
                </div>
              </div>

              {/* Footer Action */}
              <div className="pt-5 flex items-center justify-between text-xs">
                <span className="text-zinc-500 font-mono text-[11px]">
                  github.com/{githubUser?.login || 'naiknabnit'}
                </span>
                <button
                  onClick={copyProfileJson}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-zinc-300 hover:text-white font-mono text-[11px] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <Check className="w-3 h-3 text-emerald-400" />
                  ) : (
                    <Copy className="w-3 h-3 text-zinc-400" />
                  )}
                  <span>{copied ? 'Copied' : 'Copy JSON'}</span>
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Right Column: Hairline 2x2 Capability Grid + Focus Strip */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <ScrollReveal direction="up" delay={140}>
            <div className="rounded-2xl bg-[#161820] border border-white/[0.08] overflow-hidden grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:gap-px sm:bg-white/[0.06]">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.index}
                    className="group bg-[#161820] hover:bg-[#1b1e28] p-6 transition-colors duration-200 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-300 group-hover:text-white group-hover:border-white/[0.16] transition-colors">
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-[11px] font-mono text-zinc-600">
                          {pillar.index}
                        </span>
                      </div>
                      <h4 className="text-[15px] font-semibold text-zinc-100 tracking-tight mb-2">
                        {pillar.title}
                      </h4>
                      <p className="text-xs md:text-[13px] text-zinc-400 leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>

          {/* Active Focus Strip */}
          <ScrollReveal direction="up" delay={200}>
            <div className="rounded-2xl bg-[#161820] border border-white/[0.08] p-6">
              <div className="flex items-center justify-between mb-5">
                <span className="text-xs font-medium text-zinc-200">
                  Current Engineering Focus
                </span>
                <span className="text-[11px] font-mono text-zinc-500">
                  2026 Roadmap
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-0 md:divide-x divide-white/[0.06]">
                {focusAreas.map((area, idx) => (
                  <div
                    key={area.label}
                    className={idx === 0 ? 'md:pr-5' : idx === 1 ? 'md:px-5' : 'md:pl-5'}
                  >
                    <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                      0{idx + 1} · {area.label}
                    </div>
                    <p className="text-xs text-zinc-500 leading-relaxed">
                      {area.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
