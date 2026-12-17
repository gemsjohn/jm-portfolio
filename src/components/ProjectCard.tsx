import { ArrowUpRight, ChevronLeft, ChevronRight, Cpu } from 'lucide-react';
import { useState } from 'react';
import type { HardwareProject } from '../data/portfolioData';

interface ProjectCardProps {
  project: HardwareProject;
  isFeaturedLayout?: boolean;
  onSelect: (project: HardwareProject) => void;
}

export function ProjectCard({ project, isFeaturedLayout = false, onSelect }: ProjectCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  const images =
    project.images && project.images.length > 0
      ? project.images
      : [{ src: project.thumbnail, alt: project.thumbnailAlt }];

  const hasMultipleImages = images.length > 1;
  const activeImage = images[currentImageIndex] ?? images[0];
  const imgFailed = Boolean(failedImages[currentImageIndex]);

  const handlePrevImage = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <article
      className={`group bg-white border border-zinc-200 rounded-xl overflow-hidden hover:border-zinc-300 transition-colors flex flex-col ${
        isFeaturedLayout ? 'lg:col-span-2 lg:grid lg:grid-cols-12' : ''
      }`}
    >
      {/* Thumbnail */}
      <div
        className={`relative bg-zinc-100 overflow-hidden ${
          isFeaturedLayout ? 'lg:col-span-7 aspect-[4/3] lg:aspect-auto lg:h-full' : 'aspect-[4/3]'
        }`}
      >
        {!imgFailed ? (
          <img
            src={activeImage.src}
            alt={activeImage.alt}
            referrerPolicy="no-referrer"
            onError={() =>
              setFailedImages((prev) => ({ ...prev, [currentImageIndex]: true }))
            }
            className="w-full h-full object-contain p-4 group-hover:scale-[1.02] transition-transform duration-200 ease-out"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-zinc-100 to-zinc-200 text-slate-600 p-6 text-center">
            <Cpu className="w-8 h-8 mb-2 text-slate-500" aria-hidden="true" />
            <span className="text-sm font-medium text-slate-800">{project.title}</span>
            <span className="text-xs text-slate-500 mt-1">{project.revision}</span>
          </div>
        )}

        {hasMultipleImages && (
          <>
            <button
              type="button"
              onClick={handlePrevImage}
              aria-label={`Previous image for ${project.title}`}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/90 hover:bg-white text-slate-700 hover:text-slate-900 border border-zinc-200/80 shadow-xs transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleNextImage}
              aria-label={`Next image for ${project.title}`}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/90 hover:bg-white text-slate-700 hover:text-slate-900 border border-zinc-200/80 shadow-xs transition-all cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>

            {/* Indicator dots */}
            <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 px-2 py-1 rounded-full bg-white/85 backdrop-blur-xs border border-zinc-200/80">
              {images.map((image, idx) => (
                <button
                  key={`${image.src}-${idx}`}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentImageIndex(idx);
                  }}
                  aria-label={`View image ${idx + 1} of ${images.length}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === currentImageIndex
                      ? 'w-4 bg-blue-600'
                      : 'w-1.5 bg-zinc-300 hover:bg-zinc-400'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Content (unchanged) */}
      <div
        className={`p-6 flex flex-col justify-between flex-1 ${
          isFeaturedLayout ? 'lg:col-span-5 lg:p-8' : ''
        }`}
      >
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-2.5">
            <span>{project.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.revision}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.year}</span>
          </div>

          <h3 className="text-xl font-bold tracking-tight text-slate-900 mb-2.5">
            {project.title}
          </h3>

          <p className="text-sm text-slate-600 leading-relaxed mb-5">{project.summary}</p>
        </div>

        <div>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-2.5 py-4 border-t border-zinc-100 mb-4">
            {project.keySpecs.slice(0, 4).map((spec) => (
              <div key={spec.label}>
                <dt className="text-[11px] text-slate-500">{spec.label}</dt>
                <dd className="text-xs font-medium text-slate-800 font-mono tabular-nums truncate">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>

          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors cursor-pointer"
          >
            <span>Inspect schematic &amp; specs</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}