import { useCallback, useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { ContactSection } from './components/ContactSection';
import {
  ExperienceAndFocusSection,
  LeadProjectSection,
  SelectedWorkSection,
  SkillsAndEducationSection,
} from './components/EditorialSections';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectDetailModal } from './components/ProjectModals';
import { PROJECTS, type ProjectItem } from './data/portfolioData';

const FULLPAGE_SLIDES = [
  { id: 'top', label: 'Hero', navId: '' },
  { id: 'work', label: 'Featured Work', navId: 'work' },
  { id: 'more-work', label: 'Project index', navId: 'work' },
  { id: 'capabilities', label: 'Skills & Education', navId: 'capabilities' },
  { id: 'experience', label: 'Experience & Focus', navId: 'experience' },
  { id: 'contact', label: 'Contact', navId: 'contact' },
] as const;

function linkedProject() {
  const id = new URLSearchParams(window.location.search).get('project');
  return PROJECTS.find(item => item.id === id) ?? null;
}

export default function App() {
  const [activeSlide, setActiveSlide] = useState<string>('top');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(linkedProject);
  const selectProject = useCallback((project: ProjectItem | null) => {
    const url = new URL(window.location.href);
    if (project) url.searchParams.set('project', project.id);
    else url.searchParams.delete('project');
    window.history.replaceState(window.history.state, '', url);
    setActiveProject(project);
  }, []);
  const closeProject = useCallback(() => selectProject(null), [selectProject]);
  const [referencedProject, setReferencedProject] = useState<ProjectItem | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSlide(visible[0].target.id);
        }
      },
      { threshold: [0.35, 0.55, 0.75] }
    );

    FULLPAGE_SLIDES.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
    }
  }, []);

  const handleReferenceProject = useCallback(
    (project: ProjectItem) => {
      setReferencedProject(project);
      requestAnimationFrame(() => {
        handleNavigate('contact');
        document.getElementById('project-chat')?.focus({ preventScroll: true });
      });
      showToast(`${project.title} selected for your inquiry`);
    },
    [handleNavigate, showToast]
  );

  const activeNav = FULLPAGE_SLIDES.find((slide) => slide.id === activeSlide)?.navId ?? '';

  return (
    <div className="min-h-screen bg-[#090909] text-[#F4F4F5]">
      <Navbar activeSection={activeNav} onNavigate={handleNavigate} />

      <main>
        <HeroSection
          onViewProjects={() => handleNavigate('work')}
          onContact={() => handleNavigate('contact')}
        />
        <LeadProjectSection
          onSelectProject={selectProject}
          onReferenceProject={handleReferenceProject}
        />
        <SelectedWorkSection
          onSelectProject={selectProject}
          onReferenceProject={handleReferenceProject}
        />
        <SkillsAndEducationSection />
        <ExperienceAndFocusSection onStartDraft={() => handleNavigate('contact')} />
      </main>

      <ContactSection
        referencedProject={referencedProject}
        onClearReferencedProject={() => setReferencedProject(null)}
        onNotify={showToast}
      />

      {/* Minimal full-page slide indicator (desktop only) */}
      <nav
        aria-label="Page sections"
        className="fixed top-1/2 right-4 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex"
      >
        {FULLPAGE_SLIDES.map((slide) => {
          const isCurrent = activeSlide === slide.id;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => handleNavigate(slide.id)}
              aria-label={`Jump to ${slide.label}`}
              aria-current={isCurrent ? 'step' : undefined}
              className="group flex h-5 w-5 cursor-pointer items-center justify-center"
            >
              <span
                className={`block rounded-full transition-all duration-200 ${
                  isCurrent
                    ? 'h-5 w-1.5 bg-[#DC2626]'
                    : 'h-1.5 w-1.5 bg-zinc-600 group-hover:bg-zinc-300'
                }`}
              />
            </button>
          );
        })}
      </nav>

      <ProjectDetailModal
        project={activeProject}
        onClose={closeProject}
        onSelectProject={selectProject}
        onReferenceProject={handleReferenceProject}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="toast-in fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-sm border border-zinc-700 bg-[#141416] px-4 py-3 text-sm font-medium text-white shadow-[0_16px_40px_-10px_rgba(0,0,0,0.9)]"
        >
          <Check className="h-4 w-4 shrink-0 text-[#EF4444]" aria-hidden="true" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
