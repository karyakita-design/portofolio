import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { ProjectPreview } from './ProjectMockups';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onReferenceProject: (project: ProjectItem) => void;
}

export function ProjectDetailModal({
  project,
  onClose,
  onSelectProject,
  onReferenceProject,
}: ProjectDetailModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;

    if (!previousFocusRef.current) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const dialog = closeButtonRef.current?.closest('[role="dialog"]');
    if (closeButtonRef.current?.parentElement?.parentElement) {
      closeButtonRef.current.parentElement.parentElement.scrollTop = 0;
    }
    closeButtonRef.current?.focus({ preventScroll: true });

    const currentIndex = PROJECTS.findIndex((item) => item.id === project.id);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Tab' && dialog) {
        const controls = dialog.querySelectorAll<HTMLElement>('button:not(:disabled), a[href]');
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (!dialog.contains(document.activeElement) ||
            document.activeElement === (event.shiftKey ? first : last)) {
          event.preventDefault();
          (event.shiftKey ? last : first)?.focus();
        }
        return;
      }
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

  useEffect(() => {
    if (project === null && previousFocusRef.current) {
      previousFocusRef.current.focus({ preventScroll: true });
      previousFocusRef.current = null;
    }
  }, [project]);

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
        className="modal-panel-in relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-zinc-800 bg-[#101012] shadow-[0_32px_90px_-16px_rgba(0,0,0,0.95)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-zinc-800 bg-[#101012]/95 px-5 py-4 backdrop-blur-sm sm:px-7">
          <p className="truncate text-sm text-zinc-400">
            {project.category} · {project.status} · {project.domain}
          </p>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-zinc-800 text-zinc-200 transition-colors hover:border-zinc-500 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="border-b border-zinc-800 bg-[#0A0A0A]">
          <ProjectPreview project={project} mode="modal" />
        </div>

        <div className="px-5 py-6 sm:px-7 sm:py-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
            <div>
              <h2
                id="project-modal-title"
                className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
              >
                {project.title}
              </h2>
              <p className="mt-1 text-base text-zinc-400">
                {project.subtitle} · {project.role}
              </p>
            </div>

            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-sm bg-[#DC2626] px-5 py-2.5 text-sm font-medium whitespace-nowrap text-white transition-colors hover:bg-[#B91C1C]"
            >
              <span>Visit live site</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <p className="mt-5 text-base leading-relaxed text-zinc-300">{project.overview}</p>

          <div className="mt-6 border-t border-zinc-800 pt-5">
            <h3 className="text-sm font-semibold text-white">Project scope</h3>
            <ul className="mt-3 space-y-2.5">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DC2626]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-800 pt-5">
            <button
              type="button"
              onClick={() => {
                onClose();
                onReferenceProject(project);
              }}
              className="inline-flex min-h-[40px] cursor-pointer items-center text-sm font-medium text-zinc-200 underline decoration-zinc-600 underline-offset-6 transition-colors hover:text-white hover:decoration-[#DC2626]"
            >
              Discuss {project.title}
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onSelectProject(prevProject)}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-sm border border-zinc-800 px-3.5 py-1.5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectProject(nextProject)}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-sm border border-zinc-800 px-3.5 py-1.5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:text-white"
              >
                <span>Next</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
