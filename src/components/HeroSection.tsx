import React, { useEffect, useState } from 'react';
import { ArrowRight, Download, Mail, Terminal } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenTerminal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenTerminal }) => {
  const { identity } = PORTFOLIO_DATA;
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState(identity.typingRoles[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [photoError, setPhotoError] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setDisplayedText(identity.typingRoles[0]);
      return;
    }

    const currentRole = identity.typingRoles[roleIndex];
    let timeoutId: number;

    if (!isDeleting && displayedText === currentRole) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && displayedText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % identity.typingRoles.length);
    } else {
      const nextText = isDeleting
        ? currentRole.slice(0, displayedText.length - 1)
        : currentRole.slice(0, displayedText.length + 1);
      timeoutId = window.setTimeout(
        () => setDisplayedText(nextText),
        isDeleting ? 36 : 65
      );
    }

    return () => window.clearTimeout(timeoutId);
  }, [displayedText, isDeleting, roleIndex, identity.typingRoles]);

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80 cyber-grid-bg"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Core Positioning & CTAs */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="font-mono text-xs sm:text-sm text-emerald-600 dark:text-emerald-400 tracking-wide">
                {identity.university} · {identity.location}
              </p>

              <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08] [text-wrap:balance]">
                {identity.fullName}
              </h1>

              {/* Animated Terminal Typing Role Line */}
              <div
                aria-live="polite"
                className="mt-5 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white/90 px-3.5 py-2 font-mono text-sm text-slate-800 dark:border-slate-800 dark:bg-[#0D1117]/90 dark:text-slate-200"
              >
                <span className="text-emerald-600 dark:text-emerald-400 select-none">
                  timilehin@lasu:~$
                </span>
                <span>{displayedText}</span>
                <span
                  aria-hidden="true"
                  className="inline-block h-4 w-2 bg-emerald-600 dark:bg-emerald-400 animate-terminal-cursor"
                />
              </div>

              <p className="mt-6 max-w-2xl text-lg sm:text-xl font-medium leading-relaxed text-slate-700 dark:text-slate-300">
                {identity.heroLine}
              </p>

              <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
                Computer Science student going all-in on security engineering—combining backend systems fluency in Python and FastAPI with network diagnostics, Linux hardening, and SOC defense.
              </p>

              {/* Credentials / Recognition as clean unboxed typographic line */}
              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                {identity.heroBadges.map((badge, index) => (
                  <React.Fragment key={badge}>
                    {index > 0 && (
                      <span aria-hidden="true" className="text-emerald-600 dark:text-emerald-400">
                        ·
                      </span>
                    )}
                    <span className="font-medium text-slate-800 dark:text-slate-200">
                      {badge}
                    </span>
                  </React.Fragment>
                ))}
                <span aria-hidden="true" className="text-emerald-600 dark:text-emerald-400">
                  ·
                </span>
                <span>CGPA {identity.cgpa}</span>
              </div>
            </div>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 pt-2">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                >
                  <span>View Projects</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-700 dark:bg-[#0D1117] dark:text-slate-100 dark:hover:border-emerald-400 dark:hover:text-emerald-400 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                >
                  <Mail className="h-4 w-4" />
                  <span>Contact Me</span>
                </a>

                <a
                  href={identity.cvDownloadPath}
                  download="Timilehin_Oyinlola_CV.pdf"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-100/80 px-4 py-2.5 text-sm font-medium text-slate-700 hover:border-emerald-500/60 hover:text-emerald-600 dark:border-slate-800 dark:bg-[#11161E] dark:text-slate-300 dark:hover:border-emerald-400/60 dark:hover:text-emerald-400 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                >
                  <Download className="h-4 w-4" />
                  <span>Download CV</span>
                </a>
              </div>

              {/* Terminal Easter Egg Subtle Prompt */}
              <div className="mt-5 flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                <button
                  type="button"
                  onClick={onOpenTerminal}
                  className="inline-flex items-center gap-1.5 font-mono hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded"
                >
                  <Terminal className="h-3.5 w-3.5" />
                  <span>Open interactive terminal (press ` or Ctrl+K)</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Terminal-Framed Profile Portrait */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-200 hover:border-emerald-500/50 dark:border-slate-800 dark:bg-[#0D1117] dark:hover:border-emerald-500/40 dark:hover:shadow-[0_0_32px_-12px_rgba(16,185,129,0.28)]">
              {/* Terminal Window Bar */}
              <div className="flex items-center justify-between border-b border-slate-200 px-4 py-2.5 font-mono text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <span>timilehin@lasu: ~/profile</span>
                <span>{identity.tagline}</span>
              </div>

              {/* Photo Container */}
              <div className="relative flex-1 min-h-[300px] sm:min-h-[340px] bg-slate-100 dark:bg-[#090C11]">
                {!photoError ? (
                  <img
                    src={identity.profilePhoto}
                    alt="Portrait of Timilehin Oyinlola, Computer Science student and aspiring security engineer"
                    referrerPolicy="no-referrer"
                    onError={() => setPhotoError(true)}
                    className="h-full w-full object-cover object-top lg:absolute lg:inset-0"
                  />
                ) : (
                  <div className="flex h-full min-h-[300px] items-center justify-center bg-gradient-to-br from-emerald-500/10 to-slate-900/20 p-6 text-center">
                    <div>
                      <p className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
                        {identity.fullName}
                      </p>
                      <p className="mt-1 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                        {identity.tagline}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Caption Strip */}
              <div className="flex items-center justify-between border-t border-slate-200 px-4 py-3 font-mono text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
                <span>{identity.degree}</span>
                <span className="text-emerald-600 dark:text-emerald-400">
                  {identity.secondaryMotto}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
