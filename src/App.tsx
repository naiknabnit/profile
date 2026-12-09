import React, { useState, useEffect } from 'react';
import { Component as HorizonHeroSection } from '@/components/ui/horizon-hero-section';
import { Navbar } from '@/components/Navbar';
import { WelcomeOverlay } from '@/components/WelcomeOverlay';
import { AboutSection } from '@/components/AboutSection';
import { ProjectsSection } from '@/components/ProjectsSection';
import { TechStackSection } from '@/components/TechStackSection';
import { GitHubStatsSection } from '@/components/GitHubStatsSection';
import { ContactFooter } from '@/components/ContactFooter';

interface GitHubUserData {
  login: string;
  name: string;
  avatar_url: string;
  bio: string | null;
  company: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

export function App() {
  const [welcomeOpen, setWelcomeOpen] = useState<boolean>(() => {
    try {
      return !sessionStorage.getItem('nabnit_intro_seen_v2');
    } catch {
      return true;
    }
  });

  const [githubUser, setGithubUser] = useState<GitHubUserData>({
    login: 'naiknabnit',
    name: 'Nabnit Naik',
    avatar_url: 'https://avatars.githubusercontent.com/u/175724208?v=4',
    bio: 'Computer Science Engineering • Developer • Problem Solver',
    company: 'iter',
    public_repos: 4,
    followers: 1,
    following: 1,
    created_at: '2024-07-16T14:52:58Z',
  });

  useEffect(() => {
    const loadUserData = async () => {
      try {
        const res = await fetch('https://api.github.com/users/naiknabnit');
        if (res.ok) {
          const data = await res.json();
          setGithubUser({
            login: data.login || 'naiknabnit',
            name: data.name || 'Nabnit Naik',
            avatar_url: data.avatar_url || 'https://avatars.githubusercontent.com/u/175724208?v=4',
            bio: data.bio || 'Computer Science Engineering • Developer • Problem Solver',
            company: data.company || 'iter',
            public_repos: data.public_repos ?? 4,
            followers: data.followers ?? 1,
            following: data.following ?? 1,
            created_at: data.created_at || '2024-07-16T14:52:58Z',
          });
        }
      } catch (err) {
        console.warn('GitHub user fetch fallback used', err);
      }
    };
    loadUserData();
  }, []);

  const handleNavigate = (sectionId: string) => {
    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleScrollToContent = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: window.innerHeight * 2.8, behavior: 'smooth' });
    }
  };

  const handleDismissWelcome = () => {
    try {
      sessionStorage.setItem('nabnit_intro_seen_v2', 'true');
    } catch {
      // ignore
    }
    setWelcomeOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#101217] text-zinc-100 selection:bg-zinc-100 selection:text-zinc-950">
      {/* Restyled Editorial Welcome Landing Overlay */}
      {welcomeOpen && (
        <WelcomeOverlay
          onEnter={handleDismissWelcome}
          onClose={handleDismissWelcome}
        />
      )}

      {/* Top Floating Navbar */}
      <Navbar
        onNavigate={handleNavigate}
        onOpenIntro={() => setWelcomeOpen(true)}
      />

      {/* 3D Horizon Hero Section */}
      <div id="hero" className="relative">
        <HorizonHeroSection onScrollToContent={handleScrollToContent} />
      </div>

      {/* Content Container positioned seamlessly beneath 3D flight */}
      <main className="relative z-20 bg-[#101217] bg-[radial-gradient(ellipse_80%_30%_at_50%_0%,rgba(148,163,184,0.09),transparent)] border-t border-white/[0.1]">
        {/* Section 01: About & Persona */}
        <AboutSection githubUser={githubUser} />

        <div className="max-w-6xl mx-auto px-6">
          <div className="h-px w-full bg-white/[0.08]" />
        </div>

        {/* Section 02: Featured Projects */}
        <ProjectsSection />

        <div className="max-w-6xl mx-auto px-6">
          <div className="h-px w-full bg-white/[0.08]" />
        </div>

        {/* Section 03: Tech Stack Matrix */}
        <TechStackSection />

        <div className="max-w-6xl mx-auto px-6">
          <div className="h-px w-full bg-white/[0.08]" />
        </div>

        {/* Section 04: GitHub Live Repos & Analytics */}
        <GitHubStatsSection githubUser={githubUser} />

        {/* Section 05: Contact & Footer */}
        <ContactFooter />
      </main>
    </div>
  );
}

export default App;
