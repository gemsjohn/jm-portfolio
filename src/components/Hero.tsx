import { ArrowRight, Cpu, Download, Github, Linkedin } from 'lucide-react';
import { useState } from 'react';
import { ENGINEER_PROFILE, HERO_METRICS } from '../data/portfolioData';

interface HeroProps {
  onDownloadResume: () => void;
}

export function Hero({ onDownloadResume }: HeroProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="max-w-[1200px] mx-auto px-6 pt-12 pb-16 lg:pt-16 lg:pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        {/* Left column: Typographic hierarchy */}
        <div className="lg:col-span-6 flex flex-col justify-between py-2">
          <div>
            <div className="flex items-center gap-2 text-sm font-medium text-slate-600 mb-5">
              <span>{ENGINEER_PROFILE.role}</span>
              <span aria-hidden="true">·</span>
              <span>{ENGINEER_PROFILE.location}</span>
            </div>

            <h1
              className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.08] mb-6"
              style={{ textWrap: 'balance' }}
            >
              KiCad PCB prototyping, assembly, and bench testing.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mb-8">
              Physics graduate with five years of regulated QA and validation experience, pivoting into
              hands-on electronics testing and hardware support. My builds include an STM32F4 flight
              controller, a 1S MOSFET-driven motor controller, and a custom ESP32-S3 micocontroller board 
              designed in KiCad, assembled via SMT and manual soldering, and verified through bench diagnostics 
              and/or practical testing.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-10">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Hardware</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-slate-800 bg-white border border-zinc-200 rounded-lg hover:border-zinc-300 hover:bg-zinc-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4 text-slate-600" aria-hidden="true" />
                <span>Download Resume</span>
              </button>
            </div>
          </div>

          <div className="pt-6 border-t border-zinc-200 flex flex-wrap items-center gap-6 text-sm font-medium text-slate-600">
            <a
              href={ENGINEER_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <span className="text-zinc-300" aria-hidden="true">
              /
            </span>
            <a
              href={ENGINEER_PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              <Linkedin className="w-4 h-4" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <span className="text-zinc-300" aria-hidden="true">
              /
            </span>
            <a
              href="#contact"
              className="hover:text-blue-600 transition-colors whitespace-nowrap shrink-0"
            >
              {ENGINEER_PROFILE.email}
            </a>
          </div>
        </div>

        {/* Right column: Dominant visual workbench container */}
        <div className="lg:col-span-6">
          <div className="relative h-72 sm:h-96 lg:h-full min-h-[340px] rounded-xl overflow-hidden border border-zinc-200 bg-slate-900">
            {!imgError ? (
              <img
                src={ENGINEER_PROFILE.heroImage}
                alt={ENGINEER_PROFILE.heroImageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900 text-slate-300 p-8 text-center">
                <Cpu className="w-10 h-10 mb-3 text-blue-400" aria-hidden="true" />
                <p className="text-sm font-medium">Hardware Bench</p>
              </div>
            )}

            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/45 to-transparent px-6 py-5">
              <p className="text-xs font-mono text-zinc-200 tracking-tight">
                Hardware Bench · STM32F4 based custom mini drone
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-column engineering metrics strip */}
      {/* <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 border border-zinc-200 bg-white rounded-xl divide-y sm:divide-y-0 sm:divide-x divide-zinc-200">
        {HERO_METRICS.map((metric) => (
          <div key={metric.label} className="px-6 py-5">
            <div className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 font-mono tabular-nums">
              {metric.value}
            </div>
            <div className="mt-1 text-sm text-slate-600">{metric.label}</div>
          </div>
        ))}
      </div> */}
    </section>
  );
}
