import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const ExperienceSection: React.FC = () => {
  return (
    <section
      id="experience"
      className="border-b border-slate-200/80 bg-white/50 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#090D12]/60"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs font-medium text-emerald-600 dark:text-emerald-400">
            04. Experience
          </span>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl [text-wrap:balance]">
            Security training and internships. Full history is in the CV.
          </h2>
        </div>

        <ol className="mt-10 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-[#0D1117]">
          {PORTFOLIO_DATA.experience
            .filter((item) => (PORTFOLIO_DATA.featuredExperienceIds as readonly string[]).includes(item.id))
            .map((item) => (
            <li key={item.id} className="p-6 sm:p-8">
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                {/* Left Metadata Column */}
                <div className="lg:col-span-4">
                  <div className="font-mono text-xs font-medium text-emerald-600 dark:text-emerald-400 tabular-nums">
                    {item.period}
                  </div>
                  <h3 className="mt-1 font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                    {item.role}
                  </h3>
                  <div className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    {item.organization} · {item.location}
                  </div>
                  <div className="mt-2 font-mono text-xs text-slate-500 dark:text-slate-500">
                    Track: {item.type}
                  </div>
                </div>

                {/* Right Highlights Column */}
                <div className="lg:col-span-8">
                  <ul className="space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {item.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
