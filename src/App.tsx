import { useCallback, useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { ContactSection } from './components/ContactSection';
import { CredentialsBand, ProjectsSection } from './components/EditorialSections';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectDetailModal, ProjectsArchiveModal } from './components/ProjectModals';
import type { ProjectItem } from './data/portfolioData';

const FULLPAGE_SLIDES = [
  { id: 'top', label: 'Hero' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Education, Skills & Experience' },
  { id: 'contact', label: 'Contact' },
] as const;

export default function App() {
  const [activeSlide, setActiveSlide] = useState<string>('top');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3000);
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
    // Keep Experience and Skills snapping cleanly to the top of Slide 3 on desktop
    const targetId =
      sectionId === 'experience' && window.innerWidth >= 1024 ? 'skills' : sectionId;
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const navActiveSection = activeSlide === 'top' ? '' : activeSlide;

  return (
    <div className="min-h-screen bg-[#090909] text-[#F4F4F5]">
      <Navbar activeSection={navActiveSection} onNavigate={handleNavigate} />

      <main>
        <HeroSection
          onViewProjects={() => handleNavigate('projects')}
          onContact={() => handleNavigate('contact')}
        />
        <ProjectsSection
          onSelectProject={setActiveProject}
          onOpenArchive={() => setArchiveOpen(true)}
        />
        <CredentialsBand />
      </main>

      <ContactSection onNotify={showToast} />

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
        onClose={() => setActiveProject(null)}
        onSelectProject={setActiveProject}
      />

      <ProjectsArchiveModal
        open={archiveOpen}
        onClose={() => setArchiveOpen(false)}
        onSelectProject={setActiveProject}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="toast-in fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-sm border border-zinc-700 bg-[#141414] px-4 py-3 text-xs font-medium text-white shadow-[0_16px_40px_-10px_rgba(0,0,0,0.9)]"
        >
          <Check className="h-4 w-4 shrink-0 text-[#EF4444]" aria-hidden="true" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
