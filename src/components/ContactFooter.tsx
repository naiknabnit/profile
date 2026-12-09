import React, { useState } from 'react';
import { Mail, ArrowUp, Check, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './icons';
import { ScrollReveal } from './ScrollReveal';

const currentYear = new Date().getFullYear();

export const ContactFooter: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const email = 'nabnitnaik@gmail.com';

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="relative pt-24 pb-12 px-6 max-w-6xl mx-auto z-10 border-t border-white/[0.06]">
      {/* Editorial Contact Panel */}
      <ScrollReveal direction="up">
        <div className="relative rounded-2xl bg-[#161820] border border-white/[0.08] p-8 md:p-14 mb-16 overflow-hidden">
          {/* Subtle top specular hairline */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.15] to-transparent" />

          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-500 mb-4">
              <span>05</span>
              <span className="w-6 h-px bg-zinc-700" />
              <span>Contact</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold text-zinc-100 tracking-tight leading-[1.15]">
              Let&apos;s build something meaningful.
            </h2>
            <p className="mt-4 text-zinc-400 text-sm md:text-base leading-relaxed">
              Open to collaborating on agentic AI systems, full-stack web products,
              and scalable engineering challenges. Feel free to reach out directly.
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-8">
              <a
                href="https://www.linkedin.com/in/nabnitnaik/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-950 font-semibold text-sm transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span>Connect on LinkedIn</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                onClick={copyEmail}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] text-zinc-200 text-sm font-medium transition-colors cursor-pointer"
              >
                {copiedEmail ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Mail className="w-4 h-4 text-zinc-400" />
                )}
                <span>{copiedEmail ? 'Copied: nabnitnaik@gmail.com' : 'Copy Email'}</span>
              </button>

              <a
                href="https://github.com/naiknabnit"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] text-zinc-300 hover:text-white text-sm font-medium transition-colors"
              >
                <GithubIcon className="w-4 h-4 text-zinc-400" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* Footer Bottom Bar */}
      <ScrollReveal direction="up" delay={120}>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 border-t border-white/[0.06] text-xs text-zinc-500">
          <div>
            <span className="text-zinc-300 font-medium">Nabnit Naik</span> · © {currentYear}
          </div>

          <div className="flex items-center gap-6">
            <a
              href="https://github.com/naiknabnit"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-200 transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/nabnitnaik/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-200 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://www.unionchurch.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-200 transition-colors"
            >
              Union Church
            </a>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-zinc-300 hover:text-white transition-colors cursor-pointer"
              title="Back to top"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </ScrollReveal>
    </footer>
  );
};
