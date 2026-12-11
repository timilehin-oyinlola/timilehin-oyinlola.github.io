import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const AboutSection: React.FC = () => {
  const { about, identity } = PORTFOLIO_DATA;
  const [thumbError, setThumbError] = useState(false);

  return (
    <section
      id="about"
      className="border-b border-slate-200/80 py-16 sm:py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs font-medium text-emerald-600 dark:text-emerald-400">
            01. About
          </span>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl [text-wrap:balance]">
            Developer discipline applied to defensive security.
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Narrative Bio */}
          <div className="space-y-4 lg:col-span-7">
            {about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-slate-700 dark:text-slate-300"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Editorial Pull-Quote Card (No thick left accent bar; clean hairline frame) */}
          <div className="lg:col-span-5">
            <figure className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0D1117]">
              <span
                aria-hidden="true"
                className="block font-display text-4xl leading-none text-emerald-600 dark:text-emerald-400"
              >
                “
              </span>
              <blockquote className="mt-2 font-display text-lg sm:text-xl font-medium leading-snug text-slate-900 dark:text-slate-100">
                {about.pullQuote}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
                {!thumbError ? (
                  <img
                    src={identity.profilePhoto}
                    alt={`${identity.fullName} avatar`}
                    referrerPolicy="no-referrer"
                    onError={() => setThumbError(true)}
                    className="h-10 w-10 rounded-full object-cover object-top border border-slate-200 dark:border-slate-700"
                  />
                ) : (
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/15 font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    TO
                  </div>
                )}
                <div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {identity.fullName}
                  </div>
                  <div className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {identity.tagline} · {identity.secondaryMotto}
                  </div>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-Width 4-Column Quick Stats Row */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {about.quickStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-emerald-500/40 dark:border-slate-800 dark:bg-[#0D1117] dark:hover:border-emerald-500/40"
            >
              <div className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50 tabular-nums">
                {stat.value}
              </div>
              <div className="mt-1 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                {stat.label}
              </div>
              <div className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                {stat.context}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
