import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ExternalLink,
  X,
} from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolioData';
import { ProjectPreview } from './ProjectMockups';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectDetailModal({
  project,
  onClose,
  onSelectProject,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const currentIndex = PROJECTS.findIndex((item) => item.id === project.id);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && currentIndex !== -1) {
        onSelectProject(PROJECTS[(currentIndex + 1) % PROJECTS.length]);
      } else if (event.key === 'ArrowLeft' && currentIndex !== -1) {
        onSelectProject(PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length]);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, onSelectProject]);

  if (!project) return null;

  const currentIndex = PROJECTS.findIndex((item) => item.id === project.id);
  const prevProject = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <div
      className="modal-backdrop-in fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="modal-panel-in relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-zinc-800 bg-[#101010] shadow-[0_32px_90px_-16px_rgba(0,0,0,0.95)]"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-zinc-800 bg-[#101010]/95 px-5 py-4 backdrop-blur-sm sm:px-7">
          <div className="flex min-w-0 items-center gap-3 text-xs text-zinc-400">
            <span className="font-display tabular-nums text-lg font-bold text-[#EF4444]">
              {project.index}
            </span>
            <span className="text-zinc-600" aria-hidden="true">
              /
            </span>
            <span className="truncate uppercase tracking-[0.08em]">{project.category}</span>
            <span className="text-zinc-600" aria-hidden="true">
              ·
            </span>
            <span className="shrink-0">{project.year}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-zinc-800 text-zinc-300 transition-colors hover:border-zinc-500 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Visual preview */}
        <div className="border-b border-zinc-800 bg-[#0A0A0A]">
          <ProjectPreview theme={project.visualTheme} large />
        </div>

        {/* Content */}
        <div className="px-5 py-6 sm:px-7 sm:py-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
            <div>
              <h2
                id="project-modal-title"
                className="font-display text-3xl font-bold tracking-[0.03em] text-white uppercase sm:text-4xl"
              >
                {project.title}
              </h2>
              <p className="mt-1 text-sm text-zinc-400">
                {project.subtitle} · {project.role}
              </p>
            </div>

            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-sm bg-[#DC2626] px-5 py-2.5 text-xs font-semibold tracking-[0.08em] whitespace-nowrap text-white uppercase transition-colors hover:bg-[#B91C1C]"
            >
              <span>Visit Live Site</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-zinc-300">{project.overview}</p>

          <div className="mt-6 border-t border-zinc-800 pt-5">
            <h3 className="text-xs font-semibold tracking-[0.12em] text-[#EF4444] uppercase">
              Key Highlights
            </h3>
            <ul className="mt-3 space-y-2.5">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-300">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#EF4444]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800 pt-5 text-xs text-zinc-400">
            <span className="tabular-nums">{project.domain}</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onSelectProject(prevProject)}
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-sm border border-zinc-800 px-3 py-1.5 font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectProject(nextProject)}
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-sm border border-zinc-800 px-3 py-1.5 font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:text-white"
              >
                <span>Next</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ProjectsArchiveModalProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

const ARCHIVE_FILTERS: Array<'All' | ProjectCategory> = [
  'All',
  'Web Studio',
  'Analytics',
  'Portal',
];

export function ProjectsArchiveModal({
  open,
  onClose,
  onSelectProject,
}: ProjectsArchiveModalProps) {
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All');

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const filteredProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((item) => item.category === filter);

  return (
    <div
      className="modal-backdrop-in fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="archive-modal-title"
      onClick={onClose}
    >
      <div
        className="modal-panel-in relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-zinc-800 bg-[#101010] shadow-[0_32px_90px_-16px_rgba(0,0,0,0.95)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-zinc-800 bg-[#101010]/95 px-5 py-4 backdrop-blur-sm sm:px-7">
          <div>
            <h2
              id="archive-modal-title"
              className="font-display text-2xl font-bold tracking-[0.04em] text-white uppercase"
            >
              Project Archive
            </h2>
            <p className="text-xs text-zinc-400">
              {PROJECTS.length} live websites listed · Additional links will be added soon.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project archive"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-zinc-800 text-zinc-300 transition-colors hover:border-zinc-500 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="px-5 py-6 sm:px-7">
          {/* Interactive category filter controls */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2 border-b border-zinc-800 pb-5"
          >
            {ARCHIVE_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={filter === cat}
                onClick={() => setFilter(cat)}
                className={`cursor-pointer rounded-sm px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  filter === cat
                    ? 'bg-[#DC2626] text-white'
                    : 'bg-zinc-900 text-zinc-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-5 divide-y divide-zinc-800/80">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-center"
              >
                <div className="flex min-w-0 items-baseline gap-4">
                  <span className="font-display tabular-nums text-xl font-bold text-[#EF4444]">
                    {project.index}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-xl font-bold tracking-[0.03em] text-white uppercase">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-zinc-400">
                      {project.category} · {project.subtitle}
                    </p>
                    <p className="mt-1 max-w-xl text-xs leading-relaxed text-zinc-300">
                      {project.summary}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectProject(project);
                    }}
                    className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-sm border border-zinc-700 px-3 py-1.5 text-xs font-medium whitespace-nowrap text-zinc-200 transition-colors hover:border-zinc-400 hover:text-white"
                  >
                    Details
                  </button>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-sm bg-[#DC2626] px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#B91C1C]"
                  >
                    <span>Live</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 border border-dashed border-zinc-700 bg-[#0B0B0B] px-4 py-3 text-xs text-zinc-400">
            More web and app projects are currently in progress and will be linked here soon.
          </div>
        </div>
      </div>
    </div>
  );
}
