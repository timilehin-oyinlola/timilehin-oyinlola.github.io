import React, { useMemo, useState } from 'react';
import { ExternalLink, FolderGit2, Maximize2, X } from 'lucide-react';
import { PORTFOLIO_DATA, ProjectCategory, ProjectItem } from '../data/portfolioData';

type FilterTab = 'All' | ProjectCategory;

const FILTER_TABS: FilterTab[] = [
  'All',
  'Security',
  'AI',
  'Backend',
  'Web',
  'Hackathon',
];

export const ProjectsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [showAll, setShowAll] = useState(false);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PORTFOLIO_DATA.projects;
    return PORTFOLIO_DATA.projects.filter((project) =>
      project.categories.includes(activeFilter)
    );
  }, [activeFilter]);

  // Default view shows only featured work; any non-"All" filter or "Show all" reveals the rest.
  const FEATURED_IDS = PORTFOLIO_DATA.featuredProjectIds as readonly string[];
  const visibleProjects =
    activeFilter === 'All' && !showAll
      ? filteredProjects.filter((p) => FEATURED_IDS.includes(p.id))
      : filteredProjects;
  const hiddenCount = filteredProjects.length - visibleProjects.length;

  const counts = useMemo(() => {
    const map: Record<FilterTab, number> = {
      All: PORTFOLIO_DATA.projects.length,
      Security: 0,
      AI: 0,
      Backend: 0,
      Web: 0,
      Hackathon: 0,
    };
    PORTFOLIO_DATA.projects.forEach((p) => {
      p.categories.forEach((c) => {
        map[c] += 1;
      });
    });
    return map;
  }, []);

  return (
    <section
      id="projects"
      className="border-b border-slate-200/80 py-16 sm:py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="font-mono text-xs font-medium text-emerald-600 dark:text-emerald-400">
              05. Featured Projects
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl [text-wrap:balance]">
              Security tooling, hackathon builds, and live client systems.
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="flex flex-wrap items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-100/80 p-1 dark:border-slate-800 dark:bg-[#0D1117]"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab)}
                  className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                    isSelected
                      ? 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  <span>{tab}</span>
                  <span className="font-mono text-[11px] opacity-80 tabular-nums">
                    {counts[tab]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Card Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-200 hover:border-emerald-500/50 dark:border-slate-800 dark:bg-[#0D1117] dark:hover:border-emerald-500/40 dark:hover:shadow-[0_0_28px_-12px_rgba(16,185,129,0.24)]"
            >
              {/* Screenshot or Bespoke Schematic Preview */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-[#090C11]">
                {project.screenshot ? (
                  <img
                    src={project.screenshot}
                    alt={`${project.title} screenshot`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-between p-4 cyber-grid-bg">
                    <div className="flex items-center justify-between font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      <span className="truncate">
                        {project.categories.join(' / ')}
                      </span>
                      <span className="shrink-0 text-emerald-600 dark:text-emerald-400">
                        {project.status}
                      </span>
                    </div>
                    <div className="my-auto py-2">
                      <div className="font-display text-base font-semibold text-slate-800 dark:text-slate-200 line-clamp-2">
                        {project.screenshotPlaceholderLabel || project.title}
                      </div>
                      <div className="mt-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        Screenshot pending attachment
                      </div>
                    </div>
                    <div className="font-mono text-[11px] text-slate-500 dark:text-slate-500 truncate">
                      {project.accentNote || project.stack.slice(0, 3).join(' · ')}
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect ${project.title} details`}
                  className="absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200/90 bg-white/90 text-slate-700 opacity-90 hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-700/90 dark:bg-[#0D1117]/90 dark:text-slate-300 dark:hover:border-emerald-400 dark:hover:text-emerald-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Card Content */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  {/* Quiet 1-line unboxed metadata */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                    <span>{project.categories.join(' · ')}</span>
                    <span aria-hidden="true">/</span>
                    <span
                      className={
                        project.status.toLowerCase().includes('winner')
                          ? 'font-semibold text-emerald-600 dark:text-emerald-400'
                          : 'text-slate-700 dark:text-slate-300'
                      }
                    >
                      {project.status}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50">
                    {project.title}
                  </h3>

                  <div className="mt-3 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    <p>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        Problem:{' '}
                      </span>
                      {project.problem}
                    </p>
                    <p>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        Solution:{' '}
                      </span>
                      {project.solution}
                    </p>
                  </div>
                </div>

                {/* Stack & Links */}
                <div className="mt-5 border-t border-slate-200/80 pt-4 dark:border-slate-800/80">
                  <div className="font-mono text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {project.stack.join(' · ')}
                  </div>

                  {(project.liveUrl ||
                    project.githubUrl ||
                    project.devpostUrl ||
                    project.pitchDeckUrl) && (
                    <div className="mt-4 flex flex-wrap items-center gap-2.5">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                        >
                          <span>Live</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-800 hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-700 dark:bg-[#0D1117] dark:text-slate-200 dark:hover:border-emerald-400 dark:hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                        >
                          <FolderGit2 className="h-3.5 w-3.5" />
                          <span>GitHub</span>
                        </a>
                      )}
                      {project.devpostUrl && (
                        <a
                          href={project.devpostUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-800 hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-700 dark:bg-[#0D1117] dark:text-slate-200 dark:hover:border-emerald-400 dark:hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>Devpost</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {project.pitchDeckUrl && (
                        <a
                          href={project.pitchDeckUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-800 hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-700 dark:bg-[#0D1117] dark:text-slate-200 dark:hover:border-emerald-400 dark:hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>Pitch Deck</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {activeFilter === 'All' && (hiddenCount > 0 || showAll) && (
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:border-emerald-500 dark:border-slate-700 dark:text-slate-200"
            >
              {showAll ? 'Show featured only' : `Show ${hiddenCount} more projects`}
            </button>
            <a
              href={PORTFOLIO_DATA.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-emerald-600 hover:underline dark:text-emerald-400"
            >
              All repositories on GitHub
            </a>
          </div>
        )}
      </div>

      {/* Project Detail Lightbox Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0D1117]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="font-mono text-xs text-emerald-600 dark:text-emerald-400">
                  {selectedProject.categories.join(' · ')} · {selectedProject.status}
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-slate-50"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 dark:border-slate-800 dark:text-slate-400 dark:hover:text-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {selectedProject.screenshot && (
              <div className="mt-5 overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800">
                <img
                  src={selectedProject.screenshot}
                  alt={`${selectedProject.title} preview`}
                  referrerPolicy="no-referrer"
                  className="max-h-72 w-full object-cover"
                />
              </div>
            )}

            <div className="mt-5 space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              <p>
                <strong className="text-slate-900 dark:text-slate-100">
                  Problem:{' '}
                </strong>
                {selectedProject.problem}
              </p>
              <p>
                <strong className="text-slate-900 dark:text-slate-100">
                  Solution:{' '}
                </strong>
                {selectedProject.solution}
              </p>
              <p className="font-mono text-xs text-slate-500 dark:text-slate-400 pt-2">
                Stack: {selectedProject.stack.join(' · ')}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500 dark:bg-emerald-500 dark:text-slate-950"
                >
                  <span>Visit Live Site</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              {selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:text-slate-200"
                >
                  <FolderGit2 className="h-3.5 w-3.5" />
                  <span>View Repository</span>
                </a>
              )}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="inline-flex min-h-[40px] items-center rounded-lg border border-slate-200 px-4 py-2 text-xs font-medium text-slate-700 dark:border-slate-800 dark:text-slate-300"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
