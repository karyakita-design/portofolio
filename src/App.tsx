import { useCallback, useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { ContactSection, SiteFooter } from './components/ContactSection';
import {
  CapabilitiesSection,
  EducationSection,
  ExperienceSection,
  LeadProjectSection,
  PrincipleSection,
  SelectedWorkSection,
} from './components/EditorialSections';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectDetailModal } from './components/ProjectModals';
import type { ProjectItem } from './data/portfolioData';

const TRACKED_SECTIONS = [
  { id: 'top', navId: '' },
  { id: 'work', navId: 'work' },
  { id: 'more-work', navId: 'work' },
  { id: 'capabilities', navId: 'capabilities' },
  { id: 'experience', navId: 'experience' },
  { id: 'education', navId: 'education' },
  { id: 'focus', navId: 'education' },
  { id: 'contact', navId: 'contact' },
] as const;

export default function App() {
  const [activeNav, setActiveNav] = useState<string>('');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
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
        const topId = visible[0]?.target.id;
        if (!topId) return;
        const match = TRACKED_SECTIONS.find((section) => section.id === topId);
        if (match) {
          setActiveNav(match.navId);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    TRACKED_SECTIONS.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleReferenceProject = useCallback(
    (project: ProjectItem) => {
      setReferencedProject(project);
      handleNavigate('inquiry-form');
      showToast(`${project.title} added to your email draft`);
    },
    [handleNavigate, showToast]
  );

  return (
    <div className="min-h-screen bg-[#090909] text-[#F4F4F5]">
      <Navbar activeSection={activeNav} onNavigate={handleNavigate} />

      <main>
        <HeroSection
          onViewWork={() => handleNavigate('work')}
          onContact={() => handleNavigate('inquiry-form')}
        />
        <LeadProjectSection
          onSelectProject={setActiveProject}
          onReferenceProject={handleReferenceProject}
        />
        <SelectedWorkSection
          onSelectProject={setActiveProject}
          onReferenceProject={handleReferenceProject}
        />
        <CapabilitiesSection />
        <ExperienceSection />
        <EducationSection />
        <PrincipleSection onStartDraft={() => handleNavigate('inquiry-form')} />
        <ContactSection
          referencedProject={referencedProject}
          onClearReferencedProject={() => setReferencedProject(null)}
          onNotify={showToast}
        />
      </main>

      <SiteFooter />

      <ProjectDetailModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onSelectProject={setActiveProject}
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
