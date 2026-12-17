import { Download, Printer } from 'lucide-react';
import { RESUME_EDUCATION, RESUME_EXPERIENCE } from '../data/portfolioData';

interface ResumeSectionProps {
  onDownloadResume: () => void;
}

export function ResumeSection({ onDownloadResume }: ResumeSectionProps) {
  return (
    <section id="resume" className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20 border-t border-zinc-200">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-3">
            Experience &amp; Resume
          </h2>
          <p className="text-base text-slate-600 max-w-2xl">
            Electrical engineering background focused on flight avionics, high-power motor drives,
            and production PCB bring-up.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 no-print">
          <button
            type="button"
            onClick={onDownloadResume}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download PDF Resume</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-zinc-200 rounded-lg hover:border-zinc-300 hover:bg-zinc-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Printer className="w-4 h-4 text-slate-500" aria-hidden="true" />
            <span>Print Page</span>
          </button>
        </div>
      </div>

      <div className="bg-white border border-zinc-200 rounded-xl p-6 sm:p-10 space-y-10">
        {/* Experience Timeline */}
        <div>
          <h3 className="text-sm font-semibold text-blue-600 tracking-wide mb-6">
            Engineering Experience
          </h3>

          <div className="divide-y divide-zinc-200">
            {RESUME_EXPERIENCE.map((item, idx) => (
              <div
                key={item.role}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 ${
                  idx === 0 ? 'pb-8' : 'pt-8'
                }`}
              >
                <div className="lg:col-span-4">
                  <div className="text-xs font-mono text-slate-500 tabular-nums mb-1">
                    {item.period}
                  </div>
                  <div className="text-base font-bold text-slate-900">{item.role}</div>
                  <div className="text-sm text-slate-600 mt-1">{item.organization}</div>
                </div>

                <ul className="lg:col-span-8 space-y-2.5 text-sm text-slate-600 leading-relaxed">
                  {item.bullets.map((bullet, bulletIdx) => (
                    <li key={bulletIdx} className="flex items-start gap-2.5">
                      <span className="text-slate-400 select-none" aria-hidden="true">
                        —
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="pt-8 border-t border-zinc-200 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8">
          <div className="lg:col-span-4">
            <h3 className="text-sm font-semibold text-blue-600 tracking-wide mb-2">Education</h3>
            <div className="text-xs font-mono text-slate-500 tabular-nums">
              Class of {RESUME_EDUCATION.year}
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="text-base font-bold text-slate-900">{RESUME_EDUCATION.degree}</div>
            <div className="text-sm text-slate-700 mt-0.5">{RESUME_EDUCATION.school}</div>
            <p className="text-sm text-slate-600 mt-2">{RESUME_EDUCATION.focus}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
