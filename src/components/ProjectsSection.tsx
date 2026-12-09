import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './icons';
import { ScrollReveal } from './ScrollReveal';

export const ProjectsSection: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'ai' | 'web'>('all');

  const projects = [
    {
      id: 'agentic-ai',
      category: 'ai',
      categoryLabel: 'AI & Autonomous Systems',
      title: 'Agentic AI Workflows',
      description:
        'Multi-agent orchestration and retrieval-augmented generation (RAG) platform leveraging LangGraph, vector search, and structured LLM reasoning pipelines.',
      tags: ['Python', 'RAG', 'LangGraph', 'LLMs', 'ChromaDB'],
      image:
        'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=900&q=80',
      githubUrl: 'https://github.com/naiknabnit',
      liveUrl: null,
      status: 'State Machine Architecture',
    },
    {
      id: 'carcare-ai',
      category: 'ai',
      categoryLabel: 'AI Application',
      title: 'CarCareAI',
      description:
        'Automotive web application delivering AI-assisted diagnostics, smart maintenance scheduling, and structured vehicle telemetry guidance.',
      tags: ['React', 'JavaScript', 'AI Diagnostics', 'Tailwind CSS', 'Vite'],
      image:
        'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80',
      githubUrl: 'https://github.com/naiknabnit/CarCareAI',
      liveUrl: null,
      status: 'Diagnostics Core',
    },
    {
      id: 'union-church',
      category: 'web',
      categoryLabel: 'Production Platform',
      title: 'Union Church Bhubaneswar',
      description:
        'Full-scale production web platform serving the church community with event schedules, announcements, authentication, and fast content delivery.',
      tags: ['Next.js', 'React', 'Prisma', 'SQLite', 'NextAuth.js'],
      image:
        'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=900&q=80',
      githubUrl: 'https://github.com/naiknabnit/cocuc-web',
      liveUrl: 'https://www.unionchurch.in/',
      status: 'Live in Production',
    },
    {
      id: 'website-v',
      category: 'web',
      categoryLabel: 'Web Experiment',
      title: 'website.v Platform',
      description:
        'Minimalist digital canvas exploring interactive UI components, editorial typography layouts, and client-side rendering performance.',
      tags: ['JavaScript', 'HTML5', 'Modern CSS', 'Vite'],
      image:
        'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=900&q=80',
      githubUrl: 'https://github.com/naiknabnit/website.v',
      liveUrl: null,
      status: 'UI Sandbox',
    },
  ];

  const filteredProjects =
    filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative py-24 md:py-32 px-6 max-w-6xl mx-auto z-10">
      <ScrollReveal direction="up">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-500 mb-4">
              <span>02</span>
              <span className="w-6 h-px bg-zinc-700" />
              <span>Selected Work</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-zinc-100 leading-[1.15]">
              Engineered works & products.
            </h2>
            <p className="mt-3 text-zinc-400 text-sm md:text-base leading-relaxed">
              Selected explorations across artificial intelligence, autonomous agents,
              and production web engineering.
            </p>
          </div>

          {/* Segmented Control Filter */}
          <div className="inline-flex items-center p-1 rounded-lg bg-[#161820] border border-white/[0.08] text-xs font-medium self-start md:self-auto">
            {[
              { id: 'all', label: `All (${projects.length})` },
              { id: 'ai', label: 'AI & Agents' },
              { id: 'web', label: 'Web Apps' },
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setFilter(tab.id as 'all' | 'ai' | 'web')}
                  className={`px-3.5 py-1.5 rounded-md transition-colors cursor-pointer ${
                    active
                      ? 'bg-zinc-100 text-zinc-950'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </ScrollReveal>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProjects.map((project, idx) => (
          <ScrollReveal key={project.id} direction="up" delay={idx * 90}>
            <article className="group relative h-full rounded-2xl bg-[#161820] border border-white/[0.08] hover:border-white/[0.16] overflow-hidden transition-colors duration-300 flex flex-col justify-between">
              {/* Top specular edge */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.12] to-transparent z-10" />

              <div>
                {/* Framed Image Header */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-950 border-b border-white/[0.06]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover opacity-80 grayscale-[20%] group-hover:grayscale-0 group-hover:opacity-95 group-hover:scale-[1.03] transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#161820] via-transparent to-black/20" />

                  {/* Single understated metadata caption */}
                  <div className="absolute top-3.5 left-3.5">
                    <span className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[#09090b]/80 backdrop-blur-md border border-white/[0.1] text-zinc-300">
                      {project.categoryLabel}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 pb-5">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-xl font-semibold text-zinc-100 tracking-tight group-hover:text-white transition-colors">
                      {project.title}
                    </h3>
                    <span className="shrink-0 text-[11px] font-mono text-zinc-500 pt-1">
                      {project.status}
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Chips */}
                  <div className="flex flex-wrap gap-1.5 mt-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.06] text-zinc-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer Links */}
              <div className="px-6 py-4 border-t border-white/[0.06] flex items-center justify-between gap-3 bg-white/[0.01]">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-medium text-zinc-300 hover:text-white transition-colors"
                  >
                    <GithubIcon className="w-3.5 h-3.5 text-zinc-400" />
                    <span>Source Code</span>
                  </a>
                )}

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-950 text-xs font-semibold transition-colors"
                  >
                    <span>Visit Live</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-mono text-zinc-500 hover:text-zinc-200 transition-colors"
                  >
                    <span>Explore</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                )}
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
};
