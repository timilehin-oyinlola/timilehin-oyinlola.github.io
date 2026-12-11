import React from 'react';
import { ExternalLink, Shield, Terminal } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const SecurityFocusSection: React.FC = () => {
  const { securityFocus } = PORTFOLIO_DATA;

  return (
    <section
      id="security"
      className="border-b border-slate-200/80 bg-white/50 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#090D12]/60"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs font-medium text-emerald-600 dark:text-emerald-400">
            02. Security Focus
          </span>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl [text-wrap:balance]">
            Core defensive domains, certification roadmap, and lab practice.
          </h2>
        </div>

        {/* Interests Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {securityFocus.interests.map((interest) => (
            <div
              key={interest.title}
              className="rounded-xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:border-emerald-500/40 dark:border-slate-800 dark:bg-[#0D1117] dark:hover:border-emerald-500/40"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                  {interest.title}
                </h3>
                <Shield
                  aria-hidden="true"
                  className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0"
                />
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {interest.description}
              </p>
            </div>
          ))}
        </div>

        {/* Certification Roadmap Timeline & Hands-On Practice */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Cert Roadmap Timeline */}
          <div className="lg:col-span-5">
            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
              Certification Roadmap
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Structured progression across SOC operations, networking, and enterprise security.
            </p>

            <ol className="mt-6 space-y-4">
              {securityFocus.certRoadmap.map((cert, index) => (
                <li
                  key={cert.name}
                  className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1117]"
                >
                  <div className="flex items-center justify-between gap-3 font-mono text-xs">
                    <span className="text-slate-500 dark:text-slate-400">
                      0{index + 1} · {cert.issuer}
                    </span>
                    <span
                      className={`font-medium ${
                        cert.status === 'Completed'
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : cert.status === 'In progress'
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {cert.status} · {cert.date}
                    </span>
                  </div>
                  <h4 className="mt-2 font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                    {cert.name}
                  </h4>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                    {cert.notes}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* Hands-on Practice Cards */}
          <div className="lg:col-span-7">
            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
              Hands-On Practice &amp; Labs
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Continuous blue-team investigation, enumeration, and virtualized network testing.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {securityFocus.handsOnPlatforms.map((platform) => (
                <div
                  key={platform.name}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-emerald-500/40 dark:border-slate-800 dark:bg-[#0D1117] dark:hover:border-emerald-500/40"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <Terminal className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                        {platform.status}
                      </span>
                    </div>
                    <h4 className="mt-2 font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                      {platform.name}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {platform.focus}
                    </p>
                  </div>

                  {platform.profileUrl ? (
                    <a
                      href={platform.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-emerald-600 hover:underline dark:text-emerald-400"
                    >
                      <span>View profile</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
