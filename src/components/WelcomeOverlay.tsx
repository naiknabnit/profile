import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ArrowRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './icons';

interface WelcomeOverlayProps {
  onEnter: () => void;
  onClose?: () => void;
}

export const WelcomeOverlay: React.FC<WelcomeOverlayProps> = ({
  onEnter,
  onClose,
}) => {
  const [phase, setPhase] = useState<'loading' | 'landing'>('loading');
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const rafRef = useRef<number | null>(null);
  const timerRef = useRef<number | null>(null);

  const doEnter = useCallback(() => {
    if (exiting) return;
    setExiting(true);
    window.setTimeout(() => {
      onEnter();
    }, 520);
  }, [exiting, onEnter]);

  const doClose = useCallback(() => {
    if (exiting) return;
    setExiting(true);
    window.setTimeout(() => {
      if (onClose) onClose();
      else onEnter();
    }, 520);
  }, [exiting, onClose, onEnter]);

  /* ── Crisp preloader counter 0 → 100 over ~1.5 s ── */
  useEffect(() => {
    if (phase !== 'loading') return;

    const start = performance.now();
    const duration = 1500;

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      // Smooth cubic ease-out progression
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        timerRef.current = window.setTimeout(() => setPhase('landing'), 220);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [phase]);

  /* ── Keyboard shortcuts ── */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Enter') doEnter();
      if (e.key === 'Escape') doClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [doEnter, doClose]);

  return (
    <div
      className={`welcome-root ${exiting ? 'welcome-root--exit' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio landing screen"
    >
      {/* Subtle architectural grid & soft studio top light */}
      <div className="welcome-grid" aria-hidden="true" />
      <div className="welcome-light" aria-hidden="true" />

      {/* ================================================================
          PHASE 1: MINIMAL EDITORIAL PRELOADER
          ================================================================ */}
      <div
        className={`welcome-phase welcome-preloader ${
          phase === 'loading' ? 'welcome-phase--active' : 'welcome-phase--gone'
        }`}
      >
        <div className="preloader-card">
          <div className="preloader-monogram">NN</div>
          <div className="preloader-counter">
            <span className="preloader-pct">{String(progress).padStart(2, '0')}</span>
            <span className="preloader-pct-unit">%</span>
          </div>
          <div className="preloader-bar-track" aria-hidden="true">
            <div className="preloader-bar-fill" style={{ width: `${progress}%` }} />
          </div>
          <div className="preloader-meta">
            <span>NABNIT NAIK</span>
            <span>PORTFOLIO</span>
          </div>
        </div>
      </div>

      {/* ================================================================
          PHASE 2: SENIOR EDITORIAL LANDING VIEW
          ================================================================ */}
      <div
        className={`welcome-phase welcome-landing ${
          phase === 'landing' ? 'welcome-phase--active' : 'welcome-phase--hidden'
        }`}
      >
        <div className="landing-shell">
          {/* LEFT COLUMN */}
          <div className="landing-left">
            {/* Clean availability status */}
            <div className="landing-eyebrow">
              <span className="landing-status-dot" aria-hidden="true" />
              <span>Available for select projects &amp; roles</span>
            </div>

            {/* Editorial Headline */}
            <h1 className="landing-heading">
              Hi, I&apos;m <span className="landing-name-accent">Nabnit.</span>
            </h1>

            <p className="landing-role">
              Computer Science Engineer · AI &amp; Full-Stack
            </p>

            <p className="landing-subtitle">
              I design and build agentic AI workflows, resilient full-stack applications,
              and thoughtful software products.
            </p>

            <blockquote className="landing-tagline">
              &ldquo;Curious by nature. Builder by choice.&rdquo;
            </blockquote>

            {/* Primary & Secondary CTAs */}
            <div className="landing-ctas">
              <button
                id="welcome-enter-btn"
                onClick={doEnter}
                className="landing-cta-primary"
              >
                <span>Enter Portfolio</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </button>
              <button onClick={doClose} className="landing-cta-secondary">
                Skip Intro
              </button>
            </div>

            {/* Footer Socials + Keyboard Hint */}
            <div className="landing-footer-row">
              <div className="landing-socials">
                <a
                  href="https://github.com/naiknabnit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="landing-social-link"
                  aria-label="GitHub"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/nabnitnaik/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="landing-social-link"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://x.com/naiknabnit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="landing-social-link"
                  aria-label="X (Twitter)"
                >
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.259 5.631 5.905-5.631zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
              </div>

              <span className="landing-keyboard-hint">
                Press <kbd>Enter</kbd> or <kbd>Esc</kbd>
              </span>
            </div>
          </div>

          {/* RIGHT COLUMN: Framed Editorial Portrait Card */}
          <div className="landing-right">
            <div className="landing-profile-card">
              <div className="landing-profile-shine" aria-hidden="true" />

              {/* Framed Portrait */}
              <div className="landing-avatar-frame">
                <img
                  src="https://avatars.githubusercontent.com/u/175724208?v=4"
                  alt="Nabnit Naik"
                  className="landing-avatar-photo"
                  loading="eager"
                />
              </div>

              {/* Clean Identity Caption */}
              <div className="landing-profile-caption">
                <div>
                  <div className="landing-profile-name">Nabnit Naik</div>
                  <div className="landing-profile-handle">@naiknabnit · ITER CSE</div>
                </div>
                <span className="landing-profile-pill">2026</span>
              </div>

              {/* 3-Column Domain Strip */}
              <div className="landing-stats">
                <div className="landing-stat">
                  <span className="landing-stat-value">AI</span>
                  <span className="landing-stat-label">Systems</span>
                </div>
                <div className="landing-stat-sep" />
                <div className="landing-stat">
                  <span className="landing-stat-value">Full</span>
                  <span className="landing-stat-label">Stack</span>
                </div>
                <div className="landing-stat-sep" />
                <div className="landing-stat">
                  <span className="landing-stat-value">Cloud</span>
                  <span className="landing-stat-label">Native</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
