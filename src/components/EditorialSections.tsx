import { useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  Camera,
  Palette,
  Quote,
  Shield,
  Users,
} from 'lucide-react';
import {
  EDUCATION,
  EXPERIENCES,
  INTERESTS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type ExperienceItem,
  type ProjectItem,
} from '../data/portfolioData';
import { ProjectPreview } from './ProjectMockups';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onOpenArchive: () => void;
}

export function ProjectsSection({ onSelectProject, onOpenArchive }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="fullpage-section flex min-h-svh flex-col justify-center overflow-hidden border-b border-zinc-900 bg-[#0D0D0D] pt-24 pb-16 lg:h-svh lg:pt-16 lg:pb-6"
    >
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col justify-between gap-4 border-b border-zinc-800/90 pb-5 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-[0.04em] text-white uppercase sm:text-4xl">
              Selected Projects
            </h2>
            <p className="mt-1.5 text-sm text-zinc-400">
              Verified live websites shipped across web design, analytics, and campus portals.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenArchive}
            className="group inline-flex shrink-0 cursor-pointer items-center gap-2 self-start text-xs font-semibold tracking-[0.1em] whitespace-nowrap text-zinc-300 uppercase transition-colors hover:text-white sm:self-auto"
          >
            <span>View All Projects</span>
            <ArrowRight
              className="h-4 w-4 text-[#EF4444] transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-7">
          {PROJECTS.map((project) => (
            <article key={project.id} className="group flex flex-col">
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="block w-full cursor-pointer text-left focus-visible:outline-[#EF4444]"
              >
                <div className="overflow-hidden border border-zinc-800 bg-[#141414] transition-colors duration-200 group-hover:border-[#DC2626]/70">
                  <div className="transition-transform duration-300 ease-out group-hover:scale-[1.025]">
                    <ProjectPreview theme={project.visualTheme} />
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-4">
                  <div className="flex min-w-0 items-baseline gap-3">
                    <span className="font-display tabular-nums text-2xl font-bold text-[#EF4444]">
                      {project.index}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display truncate text-xl font-bold tracking-[0.03em] text-white uppercase transition-colors group-hover:text-[#EF4444]">
                        {project.title}
                      </h3>
                      <p className="truncate text-xs text-zinc-400">{project.subtitle}</p>
                    </div>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-zinc-500 transition-all duration-200 group-hover:translate-x-1 group-hover:text-white"
                    aria-hidden="true"
                  />
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceIcon({ icon }: { icon: ExperienceItem['icon'] }) {
  const iconClass = 'h-4 w-4 text-zinc-200';
  switch (icon) {
    case 'briefcase':
      return <Briefcase className={iconClass} aria-hidden="true" />;
    case 'shield':
      return <Shield className={iconClass} aria-hidden="true" />;
    case 'palette':
      return <Palette className={iconClass} aria-hidden="true" />;
    case 'camera':
      return <Camera className={iconClass} aria-hidden="true" />;
    case 'users':
      return <Users className={iconClass} aria-hidden="true" />;
  }
}

export function CredentialsBand() {
  const [selectedSkillGroup, setSelectedSkillGroup] = useState<string>('all');

  const visibleGroups =
    selectedSkillGroup === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === selectedSkillGroup);

  return (
    <section
      id="skills"
      className="fullpage-section flex min-h-svh flex-col border-b border-zinc-900 bg-[#090909] pt-16"
    >
      <div className="grid w-full flex-1 grid-cols-1 lg:grid-cols-12">
        {/* Column 1: Education & Skills */}
        <div className="flex flex-col justify-center border-b border-zinc-800/80 px-5 py-10 sm:px-8 lg:col-span-4 lg:border-r lg:border-b-0 lg:px-10 lg:py-8 xl:px-14">
          <h2 className="font-display text-3xl font-bold tracking-[0.04em] text-white uppercase">
            Education &amp; Skills
          </h2>

          {/* Education */}
          <div className="mt-5">
            <h3 className="text-xs font-semibold tracking-[0.12em] text-[#EF4444] uppercase">
              Education
            </h3>
            <ul className="mt-3 divide-y divide-zinc-800/80">
              {EDUCATION.map((item) => (
                <li
                  key={`${item.institution}-${item.period}`}
                  className="flex items-start justify-between gap-4 py-2.5 first:pt-0"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white">{item.degree}</p>
                    <p className="mt-0.5 text-xs text-zinc-400">{item.institution}</p>
                  </div>
                  <span className="tabular-nums shrink-0 text-[11px] font-medium text-[#EF4444]">
                    {item.period}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Skills with functional filter tabs */}
          <div className="mt-6 border-t border-zinc-800/80 pt-5">
            <h3 className="text-xs font-semibold tracking-[0.12em] text-[#EF4444] uppercase">
              Skills
            </h3>

            <div
              role="tablist"
              aria-label="Filter skills by category"
              className="mt-4 flex flex-wrap gap-1.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedSkillGroup === 'all'}
                onClick={() => setSelectedSkillGroup('all')}
                className={`cursor-pointer rounded-sm px-2.5 py-1.5 text-[11px] font-medium whitespace-nowrap transition-colors ${
                  selectedSkillGroup === 'all'
                    ? 'bg-[#DC2626] text-white'
                    : 'bg-zinc-900 text-zinc-400 hover:text-white'
                }`}
              >
                All
              </button>
              {SKILL_GROUPS.map((group) => (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedSkillGroup === group.id}
                  onClick={() => setSelectedSkillGroup(group.id)}
                  className={`cursor-pointer rounded-sm px-2.5 py-1.5 text-[11px] font-medium whitespace-nowrap transition-colors ${
                    selectedSkillGroup === group.id
                      ? 'bg-[#DC2626] text-white'
                      : 'bg-zinc-900 text-zinc-400 hover:text-white'
                  }`}
                >
                  {group.label}
                </button>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2">
              {visibleGroups.flatMap((group) =>
                group.items.map((skill) => (
                  <div
                    key={`${group.id}-${skill}`}
                    className="flex min-h-[38px] items-center rounded-sm border border-zinc-800 bg-[#111111] px-3 py-2 text-[11px] font-medium tracking-[0.04em] text-zinc-200 transition-colors hover:border-zinc-600"
                  >
                    <span className="truncate">{skill}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Column 2: Experience & Leadership Timeline (01-05) */}
        <div
          id="experience"
          className="flex flex-col justify-center border-b border-zinc-800/80 px-5 py-10 sm:px-8 lg:col-span-5 lg:border-r lg:border-b-0 lg:px-10 lg:py-8 xl:px-14"
        >
          <h2 className="font-display text-3xl font-bold tracking-[0.04em] text-white uppercase">
            Experience &amp; Roles
          </h2>

          <div className="relative mt-6 space-y-4">
            {/* Subtle connecting vertical line */}
            <div
              className="pointer-events-none absolute top-5 bottom-5 left-[49px] hidden w-px bg-zinc-800 sm:block"
              aria-hidden="true"
            />

            {EXPERIENCES.map((exp) => (
              <div key={exp.id} className="relative flex items-start gap-4">
                <span className="font-display tabular-nums mt-2 w-6 shrink-0 text-lg font-bold text-[#EF4444]">
                  {exp.index}
                </span>

                <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DC2626]/45 bg-[#121212]">
                  <ExperienceIcon icon={exp.icon} />
                </div>

                <div className="min-w-0 flex-1 pt-0.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-bold tracking-[0.03em] text-white uppercase">
                      {exp.title}
                    </h3>
                    <span className="tabular-nums text-[11px] font-medium text-zinc-400">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-[11px] font-medium text-[#EF4444]">{exp.organization}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Column 3: Crimson Quote & Interests Panel */}
        <aside className="crimson-quote-surface relative flex flex-col justify-between overflow-hidden px-6 py-10 sm:px-8 lg:col-span-3 lg:px-8 lg:py-10 xl:px-10">
          <div>
            <Quote className="h-9 w-9 text-[#FCA5A5]/80" aria-hidden="true" />
            <blockquote className="mt-6 text-xl font-medium leading-snug text-white">
              &ldquo;{PROFILE.quote}&rdquo;
            </blockquote>

            <p className="font-script mt-7 text-4xl font-semibold text-white">
              {PROFILE.signature}
            </p>
          </div>

          <div className="mt-12 border-t border-white/20 pt-6">
            <h3 className="text-[11px] font-semibold tracking-[0.12em] text-red-100 uppercase">
              Focus &amp; Interests
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-red-50/90">
              {INTERESTS.join(' · ')}
            </p>

            <div className="mt-8">
              <p className="text-[11px] font-semibold leading-snug tracking-[0.08em] text-white uppercase">
                {PROFILE.quoteCallout}
              </p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
