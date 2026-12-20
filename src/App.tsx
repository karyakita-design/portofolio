import { useCallback, useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { ContactSection } from './components/ContactSection';
import { CredentialsBand, ProjectsSection } from './components/EditorialSections';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectDetailModal, ProjectsArchiveModal } from './components/ProjectModals';
import type { ProjectItem } from './data/portfolioData';

const SECTION_IDS = ['projects', 'skills', 'experience', 'contact'] as const;

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('projects');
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
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    SECTION_IDS.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#090909] text-[#F4F4F5]">
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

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
