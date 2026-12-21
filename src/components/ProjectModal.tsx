'use client';

import { useEffect, useState } from 'react';
import { Award, Box, Globe, Layers, X } from 'lucide-react';
import type { Project, ProjectArtIcon } from '@/data/portfolio';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

function ModalArtIconGlyph({ icon, className }: { icon?: ProjectArtIcon; className: string }) {
  switch (icon) {
    case 'layers':
      return <Layers className={className} />;
    case 'box':
      return <Box className={className} />;
    case 'award':
      return <Award className={className} />;
    case 'globe':
    default:
      return <Globe className={className} />;
  }
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const showImage = Boolean(project.image) && !imageError;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-overlay backdrop-blur-sm"
    >
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border theme-border theme-card shadow-2xl">
        <div
          className={
            showImage
              ? 'h-48 sm:h-56 relative overflow-hidden border-b theme-border'
              : `h-44 sm:h-52 relative overflow-hidden border-b theme-border ${project.artClass} flex flex-col items-center justify-center gap-2`
          }
        >
          {showImage ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={project.image}
              alt={project.title}
              onError={() => setImageError(true)}
              className="w-full h-full object-cover max-w-full"
            />
          ) : (
            <>
              <ModalArtIconGlyph icon={project.artIcon} className="w-10 h-10 text-[#FFF5F5]" />
              <span className="text-xs font-mono tracking-widest text-[#FFF5F5]">
                {project.artTag || project.categoryLabel.toUpperCase()}
              </span>
            </>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div>
            <span className="px-2.5 py-1 rounded-md text-xs font-mono accent-badge border">
              {project.categoryLabel}
            </span>
            <h3 id="modalTitle" className="text-2xl font-bold mt-3">
              {project.title}
            </h3>
            <p className="text-sm theme-muted mt-1">{project.subtitle}</p>
          </div>

          <p className="text-sm leading-relaxed">{project.description}</p>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider accent-text mb-2">
              Key Highlights
            </h4>
            <ul className="space-y-1.5 text-sm theme-muted list-disc pl-5">
              {project.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider accent-text mb-2">
              Technology Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-lg text-xs border theme-border theme-surface"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
