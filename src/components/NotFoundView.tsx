import React from 'react';
import { ArrowLeft, Terminal } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface NotFoundViewProps {
  attemptedPath: string;
  onReset: () => void;
}

export const NotFoundView: React.FC<NotFoundViewProps> = ({
  attemptedPath,
  onReset,
}) => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F6F8FA] px-4 py-16 text-slate-900 dark:bg-[#07090D] dark:text-slate-100 cyber-grid-bg">
      <div className="w-full max-w-xl rounded-xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-[#0D1117]">
        <div className="flex items-center gap-2 font-mono text-xs text-emerald-600 dark:text-emerald-400">
          <Terminal className="h-4 w-4" />
          <span>HTTP 404 · Route Not Found</span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Path not resolved.
        </h1>

        <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-xs text-slate-700 dark:border-slate-800 dark:bg-[#090C11] dark:text-slate-300">
          <div>timilehin@lasu:~$ curl -I {attemptedPath || '/unknown'}</div>
          <div className="mt-1 text-amber-600 dark:text-amber-400">
            Status: 404 — The requested route does not exist on this portfolio.
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {PORTFOLIO_DATA.identity.tagline} Return to the main portfolio to explore security research, backend builds, and contact options.
        </p>

        <div className="mt-6">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Return to Portfolio</span>
          </button>
        </div>
      </div>
    </main>
  );
};
