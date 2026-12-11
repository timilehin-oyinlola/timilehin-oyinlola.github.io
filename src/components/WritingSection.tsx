import React from 'react';
import { ArrowUpRight, BookOpen, FileText } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const WritingSection: React.FC = () => {
  const { writing, links } = PORTFOLIO_DATA;

  return (
    <section
      id="writing"
      className="border-b border-slate-200/80 bg-white/50 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#090D12]/60"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-medium text-emerald-600 dark:text-emerald-400">
              06. Writing &amp; Content
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl [text-wrap:balance]">
              {writing.seriesName} — translating security for everyone.
            </h2>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
              {writing.seriesDescription}
            </p>
          </div>

          <a
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            <span>Read on LinkedIn</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* LinkedIn Series Post Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {writing.posts.map((post) => (
            <article
              key={post.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-emerald-500/40 dark:border-slate-800 dark:bg-[#0D1117] dark:hover:border-emerald-500/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                  <span>{post.series}</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="mt-2 font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {post.summary}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-200/80 dark:border-slate-800/80">
                {post.url ? (
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-emerald-600 hover:underline dark:text-emerald-400"
                  >
                    <span>Open post on LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-500">
                    Post link placeholder — available via LinkedIn profile
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* CTF Writeups & Security Notes */}
        <div className="mt-10">
          <div className="flex items-center gap-2 font-mono text-xs font-medium text-slate-600 dark:text-slate-400">
            <BookOpen className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <span>CTF Write-Ups &amp; Security Notes</span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {writing.notesArea.map((note) => (
              <div
                key={note.id}
                className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1117]"
              >
                <FileText
                  aria-hidden="true"
                  className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400"
                />
                <div className="min-w-0 flex-1">
                  <div className="font-mono text-xs text-emerald-600 dark:text-emerald-400">
                    {note.category}
                  </div>
                  <h4 className="mt-1 font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                    {note.title}
                  </h4>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    {note.summary}
                  </p>
                  {note.url ? (
                    <a
                      href={note.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 font-mono text-xs font-medium text-emerald-600 hover:underline dark:text-emerald-400"
                    >
                      <span>Read note</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
