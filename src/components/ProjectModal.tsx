import {
  Cpu,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ZoomIn,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type {
  HardwareProject,
  ProjectImage,
  RevisionHistoryEntry,
  RevisionHistoryItem,
} from '../data/portfolioData';

interface ProjectModalProps {
  project: HardwareProject | null;
  onClose: () => void;
}

function normalizeRevisionItem(item: RevisionHistoryItem): RevisionHistoryEntry {
  if (typeof item === 'string') {
    return { text: item };
  }
  return item;
}

function getMinimizedPreview(text: string, maxChars = 65): string {
  const trimmed = text.trim();
  if (trimmed.length <= maxChars) return trimmed;
  const sliced = trimmed.slice(0, maxChars);
  const lastSpace = sliced.lastIndexOf(' ');
  const preview = lastSpace > 20 ? sliced.slice(0, lastSpace) : sliced;
  return `${preview.trimEnd()}...`;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});
  const [failedRevImages, setFailedRevImages] = useState<Record<string, boolean>>({});
  const [expandedRevs, setExpandedRevs] = useState<Record<number, boolean>>({ 0: true });
  const [lightboxImage, setLightboxImage] = useState<ProjectImage | null>(null);

  const images = project
    ? project.images && project.images.length > 0
      ? project.images
      : [{ src: project.thumbnail, alt: project.thumbnailAlt }]
    : [];

  const revisionItems = project
    ? project.revHistory
        .map(normalizeRevisionItem)
        .filter((entry) => entry.text.trim().length > 0 || (entry.images && entry.images.length > 0))
    : [];

  useEffect(() => {
    setCurrentImageIndex(0);
    setFailedImages({});
    setFailedRevImages({});
    setExpandedRevs({ 0: true });
    setLightboxImage(null);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (lightboxImage) {
          setLightboxImage(null);
        } else {
          onClose();
        }
      } else if (!lightboxImage && images.length > 1 && event.key === 'ArrowLeft') {
        setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
      } else if (!lightboxImage && images.length > 1 && event.key === 'ArrowRight') {
        setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose, images.length, lightboxImage]);

  if (!project) return null;

  const hasMultipleImages = images.length > 1;
  const activeImage = images[currentImageIndex] ?? images[0];
  const imgFailed = Boolean(failedImages[currentImageIndex]);

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const toggleRevision = (index: number) => {
    setExpandedRevs((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-zinc-200 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 backdrop-blur-xs border-b border-zinc-200">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>{project.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.revision}</span>
            <span aria-hidden="true">·</span>
            <span>{project.stackup}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-zinc-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="relative lg:col-span-6 rounded-xl overflow-hidden border border-zinc-200 bg-zinc-100 aspect-[4/3]">
              {!imgFailed ? (
                <button
                  type="button"
                  onClick={() => setLightboxImage(activeImage)}
                  aria-label="Enlarge project image"
                  className="group relative w-full h-full cursor-zoom-in"
                >
                  <img
                    src={activeImage.src}
                    alt={activeImage.alt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [currentImageIndex]: true }))
                    }
                    className="w-full h-full object-contain p-4"
                  />
                  <span className="absolute top-2.5 right-2.5 inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/90 text-slate-700 border border-zinc-200/80 shadow-xs opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-4 h-4" aria-hidden="true" />
                  </span>
                </button>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-slate-600 p-6">
                  <Cpu className="w-8 h-8 mb-2" aria-hidden="true" />
                  <span className="text-sm font-medium">{project.title}</span>
                </div>
              )}

              {hasMultipleImages && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevImage}
                    aria-label="Previous project image"
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/90 hover:bg-white text-slate-700 hover:text-slate-900 border border-zinc-200/80 shadow-xs transition-all cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={handleNextImage}
                    aria-label="Next project image"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/90 hover:bg-white text-slate-700 hover:text-slate-900 border border-zinc-200/80 shadow-xs transition-all cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 px-2 py-1 rounded-full bg-white/85 backdrop-blur-xs border border-zinc-200/80">
                    {images.map((image, idx) => (
                      <button
                        key={`${image.src}-${idx}`}
                        type="button"
                        onClick={() => setCurrentImageIndex(idx)}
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

            <div className="lg:col-span-6">
              <h2
                id="project-modal-title"
                className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-3"
              >
                {project.title} ({project.revision})
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                {project.summary}
              </p>

              <dl className="grid grid-cols-2 gap-x-6 gap-y-3 py-4 border-y border-zinc-200 mb-6">
                {project.keySpecs.map((spec) => (
                  <div key={spec.label}>
                    <dt className="text-xs text-slate-500">{spec.label}</dt>
                    <dd className="text-sm font-medium text-slate-900 font-mono tabular-nums">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-zinc-200">
            <div>
              <h3 className="text-base font-bold text-slate-900 mb-3">
                Engineering &amp; Layout Decisions
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
                {project.architectureNotes.map((note, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs text-blue-600 pt-1 tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-base font-bold text-slate-900 mb-3">
                Revision History
              </h3>
              {revisionItems.length > 0 ? (
                <ul className="divide-y divide-zinc-200 border border-zinc-200 rounded-xl bg-zinc-50/70 overflow-hidden">
                  {revisionItems.map((entry, idx) => {
                    const isExpanded = Boolean(expandedRevs[idx]);
                    const revImages = entry.images ?? [];

                    return (
                      <li key={`${idx}-${entry.text.slice(0, 24)}`}>
                        <button
                          type="button"
                          onClick={() => toggleRevision(idx)}
                          aria-expanded={isExpanded}
                          className="w-full flex items-start justify-between gap-3 px-4 py-3 text-left hover:bg-zinc-100/80 transition-colors cursor-pointer"
                        >
                          <span className="text-sm text-slate-700 font-mono leading-relaxed min-w-0 flex-1">
                            {isExpanded ? entry.text : getMinimizedPreview(entry.text)}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 text-slate-500 shrink-0 mt-1 transition-transform duration-200 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>

                        {isExpanded && revImages.length > 0 && (
                          <div className="px-4 pb-4 grid grid-cols-2 gap-2.5">
                            {revImages.map((revImg, imgIdx) => {
                              const key = `${idx}-${imgIdx}`;
                              const revImgFailed = Boolean(failedRevImages[key]);

                              return (
                                <div
                                  key={`${revImg.src}-${imgIdx}`}
                                  className="relative rounded-lg overflow-hidden border border-zinc-200 bg-white aspect-[4/3]"
                                >
                                  {!revImgFailed ? (
                                    <button
                                      type="button"
                                      onClick={() => setLightboxImage(revImg)}
                                      aria-label={`Enlarge ${revImg.alt}`}
                                      className="group relative w-full h-full cursor-zoom-in"
                                    >
                                      <img
                                        src={revImg.src}
                                        alt={revImg.alt}
                                        referrerPolicy="no-referrer"
                                        onError={() =>
                                          setFailedRevImages((prev) => ({
                                            ...prev,
                                            [key]: true,
                                          }))
                                        }
                                        className="w-full h-full object-contain p-1.5"
                                      />
                                      <span className="absolute top-1.5 right-1.5 inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/90 text-slate-700 border border-zinc-200/80 shadow-xs opacity-0 group-hover:opacity-100 transition-opacity">
                                        <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                                      </span>
                                    </button>
                                  ) : (
                                    <div className="w-full h-full flex items-center justify-center text-slate-400">
                                      <Cpu className="w-5 h-5" aria-hidden="true" />
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="px-4 py-3 text-sm text-slate-500 border border-zinc-200 rounded-xl bg-zinc-50/70">
                  Initial release ({project.revision}) — no prior revisions recorded.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged image preview"
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-xs"
          onClick={(event) => {
            event.stopPropagation();
            setLightboxImage(null);
          }}
        >
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setLightboxImage(null);
            }}
            aria-label="Close enlarged image"
            className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <img
            src={lightboxImage.src}
            alt={lightboxImage.alt}
            referrerPolicy="no-referrer"
            onClick={(event) => event.stopPropagation()}
            className="max-w-full max-h-[85vh] object-contain rounded-xl bg-white p-2 shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}