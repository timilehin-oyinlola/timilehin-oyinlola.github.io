import React from 'react';
import { PORTFOLIO_DATA, ProficiencyLevel } from '../data/portfolioData';

const LEVEL_STYLES: Record<ProficiencyLevel, string> = {
  Strong: 'text-emerald-600 dark:text-emerald-400',
  'Working knowledge': 'text-slate-700 dark:text-slate-300',
  Learning: 'text-amber-600 dark:text-amber-400',
};

export const SkillsSection: React.FC = () => {
  return (
    <section
      id="skills"
      className="border-b border-slate-200/80 py-16 sm:py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-xs font-medium text-emerald-600 dark:text-emerald-400">
              03. Skills
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl [text-wrap:balance]">
              Technical stack &amp; honest proficiency levels.
            </h2>
          </div>

          {/* Explicit text legend (never hue-only) */}
          <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-slate-600 dark:text-slate-400">
            <span>
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                Strong
              </span>{' '}
              — production &amp; teaching
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                Working knowledge
              </span>{' '}
              — shipped &amp; lab-tested
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <span className="font-semibold text-amber-600 dark:text-amber-400">
                Learning
              </span>{' '}
              — active study
            </span>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_DATA.skills.map((group) => (
            <div
              key={group.category}
              className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0D1117]"
            >
              <div>
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                  {group.category}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {group.summary}
                </p>
              </div>

              <ul className="mt-5 divide-y divide-slate-200/80 dark:divide-slate-800/80">
                {group.items.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex items-baseline justify-between gap-3 py-2.5 first:pt-0 last:pb-0 text-sm"
                  >
                    <span className="font-medium text-slate-800 dark:text-slate-200">
                      {skill.name}
                    </span>
                    <span
                      className={`font-mono text-xs shrink-0 ${LEVEL_STYLES[skill.level]}`}
                    >
                      {skill.level}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
