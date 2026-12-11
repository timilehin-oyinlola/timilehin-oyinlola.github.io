/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SecurityFocusSection } from './components/SecurityFocusSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { WritingSection } from './components/WritingSection';
import { CommunityAndLearningSection } from './components/CommunityAndLearningSection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { BootSequence } from './components/BootSequence';
import { TerminalModal } from './components/TerminalModal';
import { NotFoundView } from './components/NotFoundView';

const SECTION_IDS = [
  'hero',
  'about',
  'security',
  'skills',
  'experience',
  'projects',
  'writing',
  'services',
  'achievements',
  'leadership',
  'learning',
  'contact',
];

const Reveal: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 14 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
  >
    {children}
  </motion.div>
);

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');
  const [bootComplete, setBootComplete] = useState(() => {
    try { return sessionStorage.getItem('booted') === '1'; } catch { return false; }
  });
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [isNotFound, setIsNotFound] = useState(() => {
    if (typeof window === 'undefined') return false;
    const path = window.location.pathname;
    const hash = window.location.hash;
    const validPath = path === '/' || path === '/index.html';
    return !validPath || hash === '#/404';
  });

  // Sync `.dark` class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  // Active section tracking for sticky navbar
  useEffect(() => {
    if (isNotFound) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isNotFound]);

  // Keyboard shortcut (` or Ctrl+K / Cmd+K) for hidden terminal easter egg
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTypingField =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      } else if (e.key === '`' && !isTypingField) {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleResetNotFound = () => {
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    } else if (window.location.hash === '#/404') {
      window.history.pushState({}, '', '/');
    }
    setIsNotFound(false);
  };

  if (isNotFound) {
    return (
      <NotFoundView
        attemptedPath={
          typeof window !== 'undefined'
            ? window.location.pathname + window.location.hash
            : '/404'
        }
        onReset={handleResetNotFound}
      />
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F6F8FA] text-slate-900 dark:bg-[#07090D] dark:text-slate-100 transition-colors duration-200">
        {!bootComplete && (
          <BootSequence
            onComplete={() => {
              try { sessionStorage.setItem('booted', '1'); } catch { /* ignore */ }
              setBootComplete(true);
            }}
          />
        )}

        <Navbar
          activeSection={activeSection}
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          onOpenTerminal={() => setTerminalOpen(true)}
        />

        <main>
          <HeroSection onOpenTerminal={() => setTerminalOpen(true)} />

          <Reveal>
            <AboutSection />
          </Reveal>

          <Reveal>
            <SecurityFocusSection />
          </Reveal>

          <Reveal>
            <SkillsSection />
          </Reveal>

          <Reveal>
            <ExperienceSection />
          </Reveal>

          <Reveal>
            <ProjectsSection />
          </Reveal>

          <Reveal>
            <WritingSection />
          </Reveal>

          <Reveal>
            <CommunityAndLearningSection />
          </Reveal>

          <Reveal>
            <ContactFooterSection onOpenTerminal={() => setTerminalOpen(true)} />
          </Reveal>
        </main>

        <TerminalModal
          isOpen={terminalOpen}
          onClose={() => setTerminalOpen(false)}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          onTrigger404={() => setIsNotFound(true)}
        />
      </div>
    </MotionConfig>
  );
}
