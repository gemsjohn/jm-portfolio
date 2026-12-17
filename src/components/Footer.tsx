import { ENGINEER_PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white no-print">
      <div className="max-w-[1200px] mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
        <div>
          © {new Date().getFullYear()} {ENGINEER_PROFILE.name}. {ENGINEER_PROFILE.role}.
        </div>

        <div className="flex items-center gap-6">
          <a href="#projects" className="hover:text-slate-900 transition-colors">
            Projects
          </a>
          <a href="#skills" className="hover:text-slate-900 transition-colors">
            Skills
          </a>
          <a
            href={ENGINEER_PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-900 transition-colors"
          >
            GitHub
          </a>
          <a
            href={ENGINEER_PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-900 transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
