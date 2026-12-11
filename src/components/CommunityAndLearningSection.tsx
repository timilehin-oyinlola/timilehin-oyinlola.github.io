import React, { useState } from 'react';
import { Award, ChevronLeft, ChevronRight, ExternalLink, Users } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const CommunityAndLearningSection: React.FC = () => {
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const testimonials = PORTFOLIO_DATA.testimonials;
  const activeTestimonial = testimonials[testimonialIndex];

  const handlePrev = () => {
    setTestimonialIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <>
      {/* 08. Achievements & Certifications */}
      <section
        id="achievements"
        className="border-b border-slate-200/80 bg-white/50 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#090D12]/60"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-xs font-medium text-emerald-600 dark:text-emerald-400">
              08. Achievements &amp; Certifications
            </span>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl [text-wrap:balance]">
              Verified training, hackathon wins, and academic honours.
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {PORTFOLIO_DATA.achievements.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-emerald-500/40 dark:border-slate-800 dark:bg-[#0D1117] dark:hover:border-emerald-500/40"
              >
                <div>
                  {item.certificateImage ? (
                    <div className="mb-4 overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800">
                      <img
                        src={item.certificateImage}
                        alt={`${item.title} certificate`}
                        referrerPolicy="no-referrer"
                        className="h-28 w-full object-cover"
                      />
                    </div>
                  ) : null}

                  <div className="flex items-center justify-between gap-2 font-mono text-xs">
                    <span className="text-emerald-600 dark:text-emerald-400">
                      {item.category}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                      {item.date}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                    {item.title}
                  </h3>
                  <div className="mt-0.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                    {item.issuer}
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.details}
                  </p>
                </div>

                {item.credentialUrl ? (
                  <a
                    href={item.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1 font-mono text-xs font-medium text-emerald-600 hover:underline dark:text-emerald-400"
                  >
                    <span>Verify credential</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <div className="mt-4 flex items-center gap-1.5 font-mono text-[11px] text-slate-400 dark:text-slate-500">
                    <Award className="h-3.5 w-3.5" />
                    <span>Credential on CV</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 09. Leadership & Community */}
      <section
        id="leadership"
        className="border-b border-slate-200/80 py-16 sm:py-20 dark:border-slate-800/80"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-xs font-medium text-emerald-600 dark:text-emerald-400">
              09. Leadership &amp; Community
            </span>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl [text-wrap:balance]">
              Mentoring student defenders and leading campus tech communities.
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PORTFOLIO_DATA.leadership.map((role) => (
              <div
                key={role.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0D1117]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                    <span>{role.organization}</span>
                    <Users className="h-4 w-4 shrink-0" />
                  </div>
                  <h3 className="mt-2 font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                    {role.role}
                  </h3>
                  <div className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {role.period}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {role.description}
                  </p>
                </div>

                <ul className="mt-4 space-y-1.5 border-t border-slate-200/80 pt-4 text-xs leading-relaxed text-slate-600 dark:border-slate-800/80 dark:text-slate-400">
                  {role.highlights.map((hl, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-600 dark:bg-emerald-400"
                      />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Currently Learning & 11. Testimonials */}
      <section
        id="learning"
        className="border-b border-slate-200/80 bg-white/50 py-16 sm:py-20 dark:border-slate-800/80 dark:bg-[#090D12]/60"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Currently Learning */}
            <div className="lg:col-span-7">
              <span className="font-mono text-xs font-medium text-emerald-600 dark:text-emerald-400">
                10. Currently Learning
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                Active study &amp; daily reps.
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {PORTFOLIO_DATA.currentlyLearning.map((item) => (
                  <div
                    key={item.topic}
                    className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0D1117]"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {item.topic}
                      </h3>
                      <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400 tabular-nums">
                        {item.progress}%
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                      {item.focus}
                    </p>
                    <div
                      role="progressbar"
                      aria-valuenow={item.progress}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`${item.topic} study progress`}
                      className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800"
                    >
                      <div
                        className="h-full rounded-full bg-emerald-600 dark:bg-emerald-400"
                        style={{ width: `${item.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Testimonials Carousel */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs font-medium text-emerald-600 dark:text-emerald-400">
                  11. Testimonials
                </span>
                <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
                  Client &amp; mentee feedback.
                </h2>
                <p className="mt-1 text-xs font-mono text-amber-600 dark:text-amber-400">
                  Placeholder entries — ready to swap with verified quotes
                </p>
              </div>

              <div className="mt-6 flex flex-1 flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0D1117]">
                <div>
                  <div className="flex items-center justify-between font-mono text-xs text-slate-500 dark:text-slate-400">
                    <span>
                      Quote 0{testimonialIndex + 1} / 0{testimonials.length}
                    </span>
                    {activeTestimonial.isPlaceholder && (
                      <span className="text-amber-600 dark:text-amber-400">
                        Placeholder
                      </span>
                    )}
                  </div>

                  <blockquote className="mt-4 text-base leading-relaxed text-slate-700 dark:text-slate-300">
                    “{activeTestimonial.quote}”
                  </blockquote>
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-slate-200 pt-4 dark:border-slate-800">
                  <div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {activeTestimonial.author}
                    </div>
                    <div className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {activeTestimonial.role} · {activeTestimonial.organization}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous testimonial"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-800 dark:text-slate-300 dark:hover:border-emerald-400 dark:hover:text-emerald-400 transition-colors"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next testimonial"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:border-emerald-500 hover:text-emerald-600 dark:border-slate-800 dark:text-slate-300 dark:hover:border-emerald-400 dark:hover:text-emerald-400 transition-colors"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
