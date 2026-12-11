import React from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      className="border-b border-slate-200/80 py-16 sm:py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-medium text-emerald-600 dark:text-emerald-400">
              07. Services
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl [text-wrap:balance]">
              Web engineering with a security-first baseline.
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Through my freelance agency, I build fast websites, storefronts, and web applications—hardened against common vulnerabilities from day one.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            <span>Hire Me</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_DATA.services.map((service) => (
            <div
              key={service.index}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-emerald-500/40 dark:border-slate-800 dark:bg-[#0D1117] dark:hover:border-emerald-500/40"
            >
              <div>
                <div className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
                  {service.index}.
                </div>
                <h3 className="mt-2 font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {service.description}
                </p>
              </div>

              <div className="mt-5 flex items-start gap-2 border-t border-slate-200/80 pt-4 text-xs text-slate-600 dark:border-slate-800/80 dark:text-slate-400">
                <ShieldCheck
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                />
                <span>
                  <strong className="text-slate-800 dark:text-slate-200">
                    Security angle:{' '}
                  </strong>
                  {service.securityAngle}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
