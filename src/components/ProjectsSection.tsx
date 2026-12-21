'use client';

import { useState } from 'react';
import { ArrowUpRight, Award, Box, Globe, Layers } from 'lucide-react';
import {
  PROJECT_FILTERS,
  PROJECTS,
  type Project,
  type ProjectArtIcon,
  type ProjectCategory,
} from '@/data/portfolio';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

function ProjectArtIconGlyph({ icon, className }: { icon?: ProjectArtIcon; className: string }) {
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

export default function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects =
    activeFilter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section id="work" className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 border-t theme-border">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-xs font-mono uppercase tracking-widest accent-text mb-2">
            Selected Work
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Systems &amp; products
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {PROJECT_FILTERS.map((filter) => {
            const active = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={
                  active
                    ? 'pill-active px-3.5 py-1.5 rounded-lg text-xs font-medium border transition cursor-pointer'
                    : 'px-3.5 py-1.5 rounded-lg text-xs font-medium border theme-border theme-surface theme-muted hover:opacity-90 transition cursor-pointer'
                }
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => {
          const showImage = Boolean(project.image) && !failedImages[project.id];

          return (
            <article
              key={project.id}
              className="group rounded-2xl border theme-border theme-card overflow-hidden flex flex-col transition hover:-translate-y-1 hover:shadow-lg shadow-sm"
            >
              <div className="aspect-[4/3] overflow-hidden border-b theme-border relative">
                {showImage ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={project.image}
                    alt={project.title}
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                    }
                    className="w-full h-full object-cover max-w-full group-hover:scale-105 transition duration-500"
                  />
                ) : (
                  <div
                    className={`w-full h-full ${project.artClass} flex flex-col items-center justify-center gap-2 p-4 text-center`}
                  >
                    <ProjectArtIconGlyph
                      icon={project.artIcon}
                      className="w-9 h-9 text-[#FFF5F5]"
                    />
                    <span className="text-[11px] font-mono tracking-widest text-[#FFF5F5]/90">
                      {project.artTag || project.categoryLabel.toUpperCase()}
                    </span>
                  </div>
                )}

                <span
                  className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[11px] font-mono backdrop-blur-sm border border-white/40"
                  style={{ background: 'rgba(255, 245, 245, 0.9)', color: '#4A4A4A' }}
                >
                  {project.categoryLabel}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col gap-3">
                <div>
                  <h3 className="font-semibold text-base tracking-tight">{project.title}</h3>
                  <p className="text-xs accent-text font-medium mt-0.5">{project.subtitle}</p>
                </div>

                <p className="text-xs sm:text-sm theme-muted leading-relaxed flex-1">
                  {project.summary}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-md text-[11px] border theme-border theme-surface theme-muted"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.stack.length > 3 && (
                    <span className="px-2 py-0.5 rounded-md text-[11px] border theme-border theme-surface theme-muted">
                      +{project.stack.length - 3}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="mt-2 w-full py-2 rounded-xl border theme-border theme-surface text-xs font-medium flex items-center justify-center gap-1.5 hover:bg-[#F7D6D0]/50 transition cursor-pointer"
                >
                  <span>View Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
