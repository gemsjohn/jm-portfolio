import { useState } from 'react';
import { HARDWARE_PROJECTS, type HardwareProject, type ProjectCategory } from '../data/portfolioData';
import { ProjectCard } from './ProjectCard';

interface ProjectGalleryProps {
  onSelectProject: (project: HardwareProject) => void;
}

const FILTER_OPTIONS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Hardware' },
  { id: 'flight-controllers', label: 'Flight Controllers' },
  { id: 'power-esc', label: 'Power & ESC' },
  { id: 'wireless', label: 'ESP32 & Wireless' },
];

export function ProjectGallery({ onSelectProject }: ProjectGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');

  const filteredProjects =
    activeCategory === 'all'
      ? HARDWARE_PROJECTS
      : HARDWARE_PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20 border-t border-zinc-200">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-3">
            Selected Hardware Projects
          </h2>
          <p className="text-base text-slate-600 max-w-2xl">
            Custom circuit boards designed in KiCad, assembled via SMT and manual soldering, and verified through testing.
          </p>
        </div>

        {/* Interactive segmented filter control */}
        {/* <div
          role="tablist"
          aria-label="Filter hardware projects by category"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-zinc-200/70 rounded-lg self-start md:self-auto"
        >
          {FILTER_OPTIONS.map((option) => {
            const isActive = activeCategory === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(option.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div> */}
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            isFeaturedLayout={activeCategory === 'all' && index === 0}
            onSelect={onSelectProject}
          />
        ))}
      </div>
    </section>
  );
}
