import React, { useEffect, useRef, useState } from 'react';
import { Terminal, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface TerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onToggleTheme: () => void;
  onTrigger404: () => void;
}

interface TerminalEntry {
  id: number;
  command?: string;
  output: string[];
}

export const TerminalModal: React.FC<TerminalModalProps> = ({
  isOpen,
  onClose,
  onToggleTheme,
  onTrigger404,
}) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<TerminalEntry[]>([
    {
      id: 0,
      output: [
        `Welcome to ${PORTFOLIO_DATA.identity.fullName}'s interactive shell.`,
        'Type "help" to list available commands: help, about, projects, contact, skills, theme, clear.',
      ],
    },
  ]);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    let output: string[] = [];

    switch (cmd) {
      case 'help':
        output = [
          'Available commands:',
          '  about      — Bio, education, and long-term vision',
          '  projects   — Key security, AI, backend, and web builds',
          '  contact    — Email, WhatsApp, GitHub, LinkedIn, Devpost',
          '  skills     — Security, backend, and tooling summary',
          '  theme      — Toggle dark / light appearance',
          '  404        — Preview custom 404 fallback route',
          '  clear      — Clear terminal output',
        ];
        break;

      case 'about':
        output = [
          `${PORTFOLIO_DATA.identity.fullName}`,
          `${PORTFOLIO_DATA.identity.degree} · CGPA ${PORTFOLIO_DATA.identity.cgpa}`,
          `Tagline: "${PORTFOLIO_DATA.identity.tagline}" · "${PORTFOLIO_DATA.identity.secondaryMotto}"`,
          PORTFOLIO_DATA.about.pullQuote,
        ];
        break;

      case 'projects':
        output = [
          `Featured Projects (${PORTFOLIO_DATA.projects.length} total):`,
          ...PORTFOLIO_DATA.projects
            .slice(0, 8)
            .map(
              (p) =>
                `  - ${p.title} [${p.status}] (${p.categories.join(', ')})`
            ),
          'Tip: Close terminal and filter by Security, AI, Backend, Web, or Hackathon.',
        ];
        break;

      case 'contact':
        output = [
          `Location : ${PORTFOLIO_DATA.identity.location}`,
          `Email    : ${PORTFOLIO_DATA.links.email}`,
          `GitHub   : ${PORTFOLIO_DATA.links.github}`,
          `LinkedIn : ${PORTFOLIO_DATA.links.linkedin}`,
          `Devpost  : ${PORTFOLIO_DATA.links.devpost}`,
          `WhatsApp : ${PORTFOLIO_DATA.links.whatsapp}`,
        ];
        break;

      case 'skills':
        output = PORTFOLIO_DATA.skills.map(
          (g) =>
            `  ${g.category}: ${g.items
              .slice(0, 5)
              .map((s) => s.name)
              .join(', ')}`
        );
        break;

      case 'theme':
        onToggleTheme();
        output = ['Toggled dark/light theme.'];
        break;

      case '404':
        onClose();
        onTrigger404();
        return;

      default:
        output = [
          `Command not found: "${cmd}". Type "help" for valid commands.`,
        ];
    }

    setHistory((prev) => [
      ...prev,
      { id: Date.now(), command: raw, output },
    ]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Interactive portfolio terminal"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-[440px] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-emerald-500/40 bg-[#0B0F14] font-mono text-xs sm:text-sm text-slate-200 shadow-2xl"
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
          <div className="flex items-center gap-2 text-emerald-400">
            <Terminal className="h-4 w-4" />
            <span>timilehin@lasu: ~/shell</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close terminal"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-slate-800 hover:text-slate-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Output History */}
        <div
          ref={scrollRef}
          className="flex-1 space-y-3 overflow-y-auto p-4 leading-relaxed"
        >
          {history.map((entry) => (
            <div key={entry.id} className="space-y-1">
              {entry.command && (
                <div className="text-emerald-400">
                  <span className="text-slate-500">timilehin@lasu:~$ </span>
                  {entry.command}
                </div>
              )}
              {entry.output.map((line, i) => (
                <div key={i} className="whitespace-pre-wrap text-slate-300">
                  {line}
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Quick Command Buttons + Input */}
        <div className="border-t border-slate-800 bg-[#07090D] p-3">
          <div className="mb-2 flex flex-wrap gap-1.5">
            {['help', 'about', 'projects', 'contact'].map((quick) => (
              <button
                key={quick}
                type="button"
                onClick={() => runCommand(quick)}
                className="rounded border border-slate-800 bg-[#0D1117] px-2 py-1 text-[11px] text-slate-400 hover:border-emerald-500/50 hover:text-emerald-400 transition-colors"
              >
                {quick}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <label htmlFor="terminal-command-input" className="text-emerald-400 shrink-0">
              timilehin@lasu:~$
            </label>
            <input
              ref={inputRef}
              id="terminal-command-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder='Type "help", "about", "projects", or "contact"...'
              autoComplete="off"
              className="w-full bg-transparent text-slate-100 placeholder:text-slate-600 focus:outline-none"
            />
          </form>
        </div>
      </div>
    </div>
  );
};
