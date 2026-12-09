import React, { useState } from 'react';
import { Layers, Cpu, Globe, Database, Cloud } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

interface Skill {
  name: string;
  category: 'ai' | 'frontend' | 'backend' | 'cloud';
  categoryLabel: string;
  level: 'Advanced' | 'Proficient' | 'Exploring';
  desc: string;
}

export const TechStackSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'ai' | 'frontend' | 'backend' | 'cloud'>('all');

  const categories = [
    { id: 'all', label: 'All', icon: Layers },
    { id: 'ai', label: 'AI & Agents', icon: Cpu },
    { id: 'frontend', label: 'Frontend', icon: Globe },
    { id: 'backend', label: 'Backend & Data', icon: Database },
    { id: 'cloud', label: 'Cloud & DevOps', icon: Cloud },
  ] as const;

  const skills: Skill[] = [
    // AI
    {
      name: 'LLMs',
      category: 'ai',
      categoryLabel: 'AI & Agents',
      level: 'Advanced',
      desc: 'Prompt engineering, structured outputs, reasoning architectures, and tool calling.',
    },
    {
      name: 'RAG',
      category: 'ai',
      categoryLabel: 'AI & Agents',
      level: 'Advanced',
      desc: 'Dense vector retrieval, hybrid semantic search, chunking, and reranking workflows.',
    },
    {
      name: 'LangGraph',
      category: 'ai',
      categoryLabel: 'AI & Agents',
      level: 'Proficient',
      desc: 'Cyclic stateful multi-agent orchestration and deterministic workflow graphs.',
    },
    {
      name: 'Python',
      category: 'ai',
      categoryLabel: 'AI & Agents',
      level: 'Advanced',
      desc: 'AI agent backends, NumPy, async services, and scientific computation.',
    },

    // Frontend
    {
      name: 'React 19',
      category: 'frontend',
      categoryLabel: 'Frontend',
      level: 'Advanced',
      desc: 'Server components, concurrent transitions, custom hooks, and state design.',
    },
    {
      name: 'Next.js',
      category: 'frontend',
      categoryLabel: 'Frontend',
      level: 'Advanced',
      desc: 'App Router architecture, server actions, and hybrid SSR/SSG pipelines.',
    },
    {
      name: 'TypeScript',
      category: 'frontend',
      categoryLabel: 'Frontend',
      level: 'Advanced',
      desc: 'Strict type contracts, generic abstractions, and end-to-end compile safety.',
    },
    {
      name: 'Tailwind CSS',
      category: 'frontend',
      categoryLabel: 'Frontend',
      level: 'Advanced',
      desc: 'Design-token systems, responsive layout grids, and micro-interaction craft.',
    },
    {
      name: 'Three.js',
      category: 'frontend',
      categoryLabel: 'Frontend',
      level: 'Proficient',
      desc: 'WebGL scenes, custom GLSL shaders, procedural geometry, and post-processing.',
    },
    {
      name: 'GSAP',
      category: 'frontend',
      categoryLabel: 'Frontend',
      level: 'Proficient',
      desc: 'ScrollTrigger choreography, staggered timelines, and fluid motion curves.',
    },

    // Backend
    {
      name: 'Node.js',
      category: 'backend',
      categoryLabel: 'Backend & Data',
      level: 'Advanced',
      desc: 'Event-driven API services, authentication flows, and real-time sockets.',
    },
    {
      name: 'Prisma ORM',
      category: 'backend',
      categoryLabel: 'Backend & Data',
      level: 'Advanced',
      desc: 'Declarative schemas, automated migrations, and type-safe relational queries.',
    },
    {
      name: 'SQLite',
      category: 'backend',
      categoryLabel: 'Backend & Data',
      level: 'Advanced',
      desc: 'Fast embedded transactional storage and lightweight local edge queries.',
    },
    {
      name: 'MongoDB',
      category: 'backend',
      categoryLabel: 'Backend & Data',
      level: 'Proficient',
      desc: 'Document modeling, compound indexing strategies, and aggregation pipelines.',
    },
    {
      name: 'Java',
      category: 'backend',
      categoryLabel: 'Backend & Data',
      level: 'Proficient',
      desc: 'Object-oriented systems, concurrency, and algorithmic data structures.',
    },
    {
      name: 'C++',
      category: 'backend',
      categoryLabel: 'Backend & Data',
      level: 'Proficient',
      desc: 'Systems programming, memory discipline, and performance-critical algorithms.',
    },

    // Cloud & DevOps
    {
      name: 'Docker',
      category: 'cloud',
      categoryLabel: 'Cloud & DevOps',
      level: 'Proficient',
      desc: 'Multi-stage container builds, service isolation, and Compose environments.',
    },
    {
      name: 'Kubernetes',
      category: 'cloud',
      categoryLabel: 'Cloud & DevOps',
      level: 'Exploring',
      desc: 'Pod lifecycle orchestration, cluster networking, and declarative scaling.',
    },
    {
      name: 'AWS Cloud',
      category: 'cloud',
      categoryLabel: 'Cloud & DevOps',
      level: 'Proficient',
      desc: 'S3 storage, EC2 compute, serverless Lambda, and cloud architecture.',
    },
    {
      name: 'Git & GitHub',
      category: 'cloud',
      categoryLabel: 'Cloud & DevOps',
      level: 'Advanced',
      desc: 'Branching strategy, PR review workflows, Actions CI/CD, and release tooling.',
    },
  ];

  const filteredSkills =
    activeTab === 'all' ? skills : skills.filter((s) => s.category === activeTab);

  const getLevelBars = (level: Skill['level']) => {
    if (level === 'Advanced') return 3;
    if (level === 'Proficient') return 2;
    return 1;
  };

  return (
    <section id="stack" className="relative py-24 md:py-32 px-6 max-w-6xl mx-auto z-10">
      {/* Header & Category Filter */}
      <ScrollReveal direction="up">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-6">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-500 mb-4">
              <span>03</span>
              <span className="w-6 h-px bg-zinc-700" />
              <span>Technical Stack</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-zinc-100 leading-[1.15]">
              Tools, languages & infrastructure.
            </h2>
            <p className="mt-3 text-zinc-400 text-sm md:text-base leading-relaxed">
              The core technologies I use to architect AI pipelines, web applications,
              and cloud-native deployments.
            </p>
          </div>

          {/* Segmented Category Filter */}
          <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#161820] border border-white/[0.08] text-xs font-medium self-start lg:self-auto">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-zinc-100 text-zinc-950'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </ScrollReveal>

      {/* Architectural Hairline Matrix */}
      <ScrollReveal direction="up" delay={100}>
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.06] overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px">
          {filteredSkills.map((skill) => {
            const bars = getLevelBars(skill.level);
            return (
              <div
                key={skill.name}
                className="group bg-[#161820] hover:bg-[#1b1e28] p-5 transition-colors duration-200 flex flex-col justify-between min-h-[148px]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <h3 className="text-[15px] font-semibold text-zinc-100 tracking-tight group-hover:text-white transition-colors">
                      {skill.name}
                    </h3>
                    {/* Subtle 3-bar proficiency meter */}
                    <div
                      className="flex items-center gap-0.5"
                      title={skill.level}
                      aria-label={`Proficiency: ${skill.level}`}
                    >
                      {[1, 2, 3].map((step) => (
                        <span
                          key={step}
                          className={`w-1.5 h-3 rounded-[1px] transition-colors ${
                            step <= bars
                              ? 'bg-zinc-300 group-hover:bg-white'
                              : 'bg-white/[0.1]'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {skill.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/[0.05] flex items-center justify-between text-[11px] font-mono">
                  <span className="text-zinc-500">{skill.categoryLabel}</span>
                  <span className="text-zinc-400">{skill.level}</span>
                </div>
              </div>
            );
          })}
        </div>
      </ScrollReveal>
    </section>
  );
};
