import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'capabilities', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
] as const;

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-zinc-800/90 bg-[#090909]/95 backdrop-blur-md'
          : 'border-b border-zinc-900 bg-[#090909]/90 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-18 w-full max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <a
          href="#top"
          onClick={(event) => {
            event.preventDefault();
            handleLinkClick('top');
          }}
          className="font-display shrink-0 text-[22px] font-semibold tracking-tight whitespace-nowrap text-white transition-colors hover:text-zinc-200"
        >
          {PROFILE.fullName}
        </a>

        <div className="flex items-center gap-8">
          <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(event) => {
                    event.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  aria-current={isActive ? 'location' : undefined}
                  className={`py-1 text-base font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? 'text-white underline decoration-[#DC2626] decoration-2 underline-offset-8'
                      : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <a
            href="#contact"
            onClick={(event) => {
              event.preventDefault();
              handleLinkClick('contact');
            }}
            className="hidden min-h-[42px] shrink-0 items-center justify-center rounded-sm bg-[#DC2626] px-5 py-2 text-[15px] font-medium whitespace-nowrap text-white transition-colors hover:bg-[#B91C1C] md:inline-flex"
          >
            Contact
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-zinc-800 text-zinc-200 transition-colors hover:border-zinc-600 hover:text-white md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-menu" className="border-t border-zinc-800 bg-[#0D0D0D] md:hidden">
          <nav aria-label="Mobile navigation" className="mx-auto flex max-w-7xl flex-col px-5 py-4 sm:px-8">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(event) => {
                    event.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  aria-current={isActive ? 'location' : undefined}
                  className={`flex min-h-[46px] items-center justify-between border-b border-zinc-800/80 text-base font-medium transition-colors ${
                    isActive ? 'text-white' : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && <span className="text-xs text-[#EF4444]">Current</span>}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={(event) => {
                event.preventDefault();
                handleLinkClick('contact');
              }}
              className="mt-4 inline-flex min-h-[46px] items-center justify-center rounded-sm bg-[#DC2626] px-5 py-2.5 text-base font-medium text-white transition-colors hover:bg-[#B91C1C]"
            >
              Contact
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
