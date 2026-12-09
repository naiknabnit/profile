import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './icons';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  onOpenIntro?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, onOpenIntro }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Horizon', id: 'hero' },
    { label: 'About', id: 'about' },
    { label: 'Projects', id: 'projects' },
    { label: 'Stack', id: 'stack' },
    { label: 'Repos', id: 'repos' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#101217]/85 backdrop-blur-xl border-b border-white/[0.1] py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Brand */}
        <button
          onClick={() => onNavigate('hero')}
          className="flex items-center gap-3 text-left group cursor-pointer"
        >
          <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-white/[0.12] flex items-center justify-center text-xs font-mono font-semibold text-zinc-100 group-hover:border-white/[0.24] transition-colors">
            NN
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold text-zinc-100 tracking-tight">
              Nabnit Naik
            </div>
            <div className="text-[11px] font-mono text-zinc-500">
              AI & Full-Stack
            </div>
          </div>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-0.5 bg-zinc-900/70 backdrop-blur-md px-1.5 py-1 rounded-full border border-white/[0.08]">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => onNavigate(link.id)}
              className="px-3.5 py-1.5 text-xs font-medium text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.06] rounded-full transition-colors cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Social Links */}
        <div className="hidden sm:flex items-center gap-2">
          {onOpenIntro && (
            <button
              onClick={onOpenIntro}
              className="px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-white bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.1] hover:border-white/[0.18] rounded-lg transition-all cursor-pointer"
            >
              Intro
            </button>
          )}
          <a
            href="https://github.com/naiknabnit"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-white bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.08] hover:border-white/[0.16] rounded-lg transition-all"
          >
            <GithubIcon className="w-3.5 h-3.5 text-zinc-400" />
            <span>GitHub</span>
          </a>

          <a
            href="https://www.linkedin.com/in/nabnitnaik/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-white bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.08] hover:border-white/[0.16] rounded-lg transition-all"
          >
            <LinkedinIcon className="w-3.5 h-3.5 text-zinc-400" />
            <span>LinkedIn</span>
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-zinc-400 hover:text-white transition-colors"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#101217]/95 border-b border-white/[0.1] px-6 py-4 flex flex-col gap-1 backdrop-blur-xl">
          {onOpenIntro && (
            <button
              onClick={() => {
                onOpenIntro();
                setMobileMenuOpen(false);
              }}
              className="text-left py-2.5 text-sm font-medium text-zinc-200 hover:text-white transition-colors"
            >
              Intro
            </button>
          )}
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                onNavigate(link.id);
                setMobileMenuOpen(false);
              }}
              className="text-left py-2.5 text-sm font-medium text-zinc-300 hover:text-white transition-colors"
            >
              {link.label}
            </button>
          ))}
          <div className="pt-3 mt-2 border-t border-white/[0.08] flex gap-2.5">
            <a
              href="https://github.com/naiknabnit"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center py-2 text-xs font-medium bg-white/[0.04] border border-white/[0.08] rounded-lg text-zinc-200 flex items-center justify-center gap-1.5"
            >
              <GithubIcon className="w-3.5 h-3.5 text-zinc-400" />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/nabnitnaik/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center py-2 text-xs font-medium bg-white/[0.04] border border-white/[0.08] rounded-lg text-zinc-200 flex items-center justify-center gap-1.5"
            >
              <LinkedinIcon className="w-3.5 h-3.5 text-zinc-400" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
