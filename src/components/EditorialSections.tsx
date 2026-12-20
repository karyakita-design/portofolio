import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import {
  EDUCATION,
  EXPERIENCES,
  FOCUS_AREAS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { ProjectPreview } from './ProjectMockups';

interface WorkSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onReferenceProject: (project: ProjectItem) => void;
}

/**
 * Section 2: Lead case study at full editorial scale (KaryaKita).
 */
export function LeadProjectSection({ onSelectProject, onReferenceProject }: WorkSectionProps) {
  const lead = PROJECTS[0];

  return (
    <section
      id="work"
      className="fullpage-section flex flex-col justify-center border-b border-zinc-900 bg-[#0D0D0D] pt-24 pb-20 lg:min-h-svh lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-14 xl:px-16">
        <div className="flex flex-col justify-between gap-4 border-b border-zinc-800/90 pb-8 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-[clamp(2rem,5vw,3rem)] font-bold tracking-tight text-white">
              Featured work
            </h2>
            <p className="mt-2 max-w-xl text-base text-zinc-400">
              Three live websites built and deployed across web design, market analytics, and campus
              administration.
            </p>
          </div>
          <p className="text-sm text-zinc-400 [overflow-wrap:anywhere]">
            {lead.status} · {lead.domain}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <button
              type="button"
              onClick={() => onSelectProject(lead)}
              className="group block w-full cursor-pointer overflow-hidden border border-zinc-800 bg-[#121214] text-left transition-colors hover:border-zinc-600"
              aria-label={`Inspect ${lead.title} project details`}
            >
              <ProjectPreview theme={lead.visualTheme} aspect="wide" />
            </button>
          </div>

          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-sm font-medium text-[#EF4444]">
                {lead.category} · {lead.role}
              </p>
              <h3 className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {lead.title}
              </h3>
              <p className="mt-1 text-base text-zinc-300">{lead.subtitle}</p>

              <p className="mt-5 text-base leading-relaxed text-zinc-400">{lead.overview}</p>

              <ul className="mt-6 space-y-3 border-t border-zinc-800/90 pt-6 text-sm leading-relaxed text-zinc-300">
                {lead.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DC2626]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={lead.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#DC2626] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#B91C1C]"
              >
                <span>Visit live site</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => onSelectProject(lead)}
                className="inline-flex min-h-[44px] cursor-pointer items-center rounded-sm border border-zinc-700 px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:text-white"
              >
                Inspect details
              </button>

              <button
                type="button"
                onClick={() => onReferenceProject(lead)}
                className="inline-flex min-h-[44px] cursor-pointer items-center text-sm font-medium text-zinc-300 underline decoration-zinc-600 underline-offset-6 transition-colors hover:text-white hover:decoration-[#DC2626]"
              >
                Ask about similar work
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const CATEGORY_FILTERS: Array<'All' | ProjectCategory> = [
  'All',
  'Web Studio',
  'Analytics',
  'Portal',
];

/**
 * Section 3: Scale shift for remaining projects + visual/name browsing & category filter.
 */
export function SelectedWorkSection({ onSelectProject, onReferenceProject }: WorkSectionProps) {
  const [viewMode, setViewMode] = useState<'visual' | 'name'>('visual');
  const [category, setCategory] = useState<'All' | ProjectCategory>('All');

  const visualProjects =
    category === 'All'
      ? PROJECTS.slice(1)
      : PROJECTS.filter((project) => project.category === category);

  const indexProjects =
    category === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === category);

  return (
    <section
      id="more-work"
      className="fullpage-section flex flex-col justify-center border-b border-zinc-900 bg-[#090909] pt-24 pb-20 lg:min-h-svh lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-14 xl:px-16">
        <div className="flex flex-col justify-between gap-6 border-b border-zinc-800/90 pb-8 lg:flex-row lg:items-end">
          <div>
            <h2 className="font-display text-[clamp(2rem,5vw,3rem)] font-bold tracking-tight text-white">
              More live projects
            </h2>
            <p className="mt-2 max-w-xl text-base text-zinc-400">
              Browse visually or switch to the compact index to scan every shipped website by name.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {/* View toggle: Visual vs By name */}
            <div
              role="group"
              aria-label="Browse projects display mode"
              className="inline-flex rounded-sm border border-zinc-800 bg-[#111111] p-1"
            >
              <button
                type="button"
                aria-pressed={viewMode === 'visual'}
                onClick={() => setViewMode('visual')}
                className={`min-h-[38px] cursor-pointer rounded-sm px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  viewMode === 'visual'
                    ? 'bg-[#DC2626] text-white'
                    : 'text-zinc-300 hover:text-white'
                }`}
              >
                Visual
              </button>
              <button
                type="button"
                aria-pressed={viewMode === 'name'}
                onClick={() => setViewMode('name')}
                className={`min-h-[38px] cursor-pointer rounded-sm px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  viewMode === 'name'
                    ? 'bg-[#DC2626] text-white'
                    : 'text-zinc-300 hover:text-white'
                }`}
              >
                By name ({PROJECTS.length})
              </button>
            </div>

            {/* Category filter */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-1.5"
            >
              {CATEGORY_FILTERS.map((item) => (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={category === item}
                  onClick={() => setCategory(item)}
                  className={`min-h-[38px] cursor-pointer rounded-sm border px-3 py-1.5 text-sm font-medium transition-colors ${
                    category === item
                      ? 'border-zinc-500 bg-zinc-900 text-white'
                      : 'border-zinc-800 bg-transparent text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>

        {viewMode === 'visual' ? (
          <div className="mt-12 space-y-16 lg:space-y-20">
            {visualProjects.map((project, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <article
                  key={project.id}
                  className="grid grid-cols-1 items-center gap-8 border-b border-zinc-900 pb-14 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-12"
                >
                  {/* Vary visual distance: project 2 spans 8 cols, project 3 shifts to opposite side at 6 cols */}
                  <div
                    className={
                      reversed
                        ? 'lg:order-2 lg:col-span-6'
                        : 'lg:order-1 lg:col-span-7 xl:col-span-8'
                    }
                  >
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="block w-full cursor-pointer overflow-hidden border border-zinc-800 text-left transition-colors hover:border-zinc-600"
                      aria-label={`Inspect ${project.title} project details`}
                    >
                      <ProjectPreview
                        theme={project.visualTheme}
                        aspect={reversed ? 'tall' : 'wide'}
                      />
                    </button>
                  </div>

                  <div
                    className={
                      reversed
                        ? 'lg:order-1 lg:col-span-6'
                        : 'lg:order-2 lg:col-span-5 xl:col-span-4'
                    }
                  >
                    <p className="text-sm font-medium text-[#EF4444]">
                      {project.category} · {project.role}
                    </p>
                    <h3 className="font-display mt-2 text-3xl font-bold tracking-tight text-white">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm text-zinc-400 [overflow-wrap:anywhere]">
                      {project.domain}
                    </p>

                    <p className="mt-4 text-base leading-relaxed text-zinc-300">
                      {project.summary}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-4">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-sm border border-zinc-700 bg-[#141414] px-4 py-2 text-sm font-medium text-white transition-colors hover:border-[#DC2626] hover:bg-[#DC2626]"
                      >
                        <span>Visit live site</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>

                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex min-h-[42px] cursor-pointer items-center text-sm font-medium text-zinc-200 underline decoration-zinc-600 underline-offset-6 transition-colors hover:text-white hover:decoration-[#DC2626]"
                      >
                        Details
                      </button>

                      <button
                        type="button"
                        onClick={() => onReferenceProject(project)}
                        className="inline-flex min-h-[42px] cursor-pointer items-center text-sm text-zinc-400 transition-colors hover:text-white"
                      >
                        Reference in draft
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 divide-y divide-zinc-800/90 border-b border-zinc-800/90">
            {indexProjects.map((project) => (
              <div
                key={project.id}
                className="grid grid-cols-1 items-center gap-4 py-6 lg:grid-cols-12"
              >
                <div className="lg:col-span-4">
                  <h3 className="font-display text-2xl font-bold text-white">{project.title}</h3>
                  <p className="mt-0.5 text-sm text-zinc-400">{project.subtitle}</p>
                </div>

                <div className="lg:col-span-3">
                  <p className="text-sm font-medium text-zinc-200">{project.role}</p>
                  <p className="mt-0.5 text-sm text-zinc-400">{project.category}</p>
                </div>

                <div className="lg:col-span-2">
                  <p className="truncate text-sm text-zinc-400">{project.domain}</p>
                </div>

                <div className="flex flex-wrap items-center gap-3 lg:col-span-3 lg:justify-end">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex min-h-[40px] cursor-pointer items-center rounded-sm border border-zinc-700 px-3.5 py-1.5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:text-white"
                  >
                    Details
                  </button>
                  <button
                    type="button"
                    onClick={() => onReferenceProject(project)}
                    className="inline-flex min-h-[40px] cursor-pointer items-center text-sm text-zinc-300 underline decoration-zinc-600 underline-offset-6 transition-colors hover:text-white"
                  >
                    Draft
                  </button>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm bg-[#DC2626] px-3.5 py-1.5 text-sm font-medium text-white transition-colors hover:bg-[#B91C1C]"
                  >
                    <span>Live</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * Section 4: Dedicated Capabilities & Craft section with readable filter controls.
 */
export function CapabilitiesSection() {
  const [selectedGroup, setSelectedGroup] = useState<string>('all');

  const visibleGroups =
    selectedGroup === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === selectedGroup);

  return (
    <section
      id="capabilities"
      className="fullpage-section flex flex-col justify-center border-b border-zinc-900 bg-[#0D0D0D] pt-24 pb-20 lg:min-h-svh lg:py-24"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-14 xl:px-16">
        <div className="lg:col-span-4">
          <h2 className="font-display text-[clamp(2rem,5vw,3rem)] font-bold tracking-tight text-white">
            Skills &amp; craft
          </h2>
          <p className="mt-3 text-base leading-relaxed text-zinc-400">
            Hands-on web and app engineering paired with graphic design, traditional art, and team
            coordination.
          </p>

          <div
            role="tablist"
            aria-label="Filter capabilities by discipline"
            className="mt-7 flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedGroup === 'all'}
              onClick={() => setSelectedGroup('all')}
              className={`min-h-[40px] cursor-pointer rounded-sm border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                selectedGroup === 'all'
                  ? 'border-[#DC2626] bg-[#DC2626] text-white'
                  : 'border-zinc-800 bg-[#131315] text-zinc-300 hover:border-zinc-600 hover:text-white'
              }`}
            >
              All areas
            </button>
            {SKILL_GROUPS.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={selectedGroup === group.id}
                onClick={() => setSelectedGroup(group.id)}
                className={`min-h-[40px] cursor-pointer rounded-sm border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  selectedGroup === group.id
                    ? 'border-[#DC2626] bg-[#DC2626] text-white'
                    : 'border-zinc-800 bg-[#131315] text-zinc-300 hover:border-zinc-600 hover:text-white'
                }`}
              >
                {group.label}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-zinc-800/90 border-t border-b border-zinc-800/90 lg:col-span-8">
          {visibleGroups.map((group) => (
            <div
              key={group.id}
              className="grid grid-cols-1 gap-4 py-7 sm:grid-cols-12 sm:gap-6"
            >
              <div className="sm:col-span-5">
                <h3 className="font-display text-2xl font-bold text-white">{group.label}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{group.summary}</p>
              </div>

              <ul className="flex flex-wrap content-start gap-x-6 gap-y-2.5 sm:col-span-7 sm:pt-1">
                {group.items.map((skill) => (
                  <li
                    key={`${group.id}-${skill}`}
                    className="flex items-center gap-2.5 text-base font-medium text-zinc-100"
                  >
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#DC2626]"
                      aria-hidden="true"
                    />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Section 5: Clean editorial ledger of Work Experience & Campus Leadership.
 */
export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="fullpage-section flex flex-col justify-center border-b border-zinc-900 bg-[#090909] pt-24 pb-20 lg:min-h-svh lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-14 xl:px-16">
        <div className="max-w-2xl">
          <h2 className="font-display text-[clamp(2rem,5vw,3rem)] font-bold tracking-tight text-white">
            Experience &amp; campus roles
          </h2>
          <p className="mt-3 text-base leading-relaxed text-zinc-400">
            A year of post-graduation work in Bali followed by committee leadership, publication
            design, and student organization service at Universitas Jember.
          </p>
        </div>

        <ol className="mt-12 divide-y divide-zinc-800/90 border-t border-b border-zinc-800/90">
          {EXPERIENCES.map((exp) => (
            <li
              key={exp.id}
              className="grid grid-cols-1 gap-3 py-7 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-4">
                <p className="tabular-nums text-sm font-medium text-[#EF4444]">{exp.period}</p>
                <p className="mt-1 text-sm text-zinc-400">{exp.organization}</p>
              </div>

              <div className="md:col-span-8">
                <h3 className="font-display text-2xl font-bold text-white">{exp.title}</h3>
                <p className="mt-2 max-w-2xl text-base leading-relaxed text-zinc-300">
                  {exp.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/**
 * Section 6: Dedicated Education & Agriculture Context section.
 */
export function EducationSection() {
  const currentStudy = EDUCATION[0];

  return (
    <section
      id="education"
      className="fullpage-section flex flex-col justify-center border-b border-zinc-900 bg-[#0D0D0D] pt-24 pb-20 lg:min-h-svh lg:py-24"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-14 xl:px-16">
        <div className="lg:col-span-5">
          <h2 className="font-display text-[clamp(2rem,5vw,3rem)] font-bold tracking-tight text-white">
            Education &amp; agriculture
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-300">
            Currently studying <span className="font-semibold text-white">{currentStudy.degree}</span>{' '}
            at <span className="font-semibold text-white">{currentStudy.institution}</span> (
            {currentStudy.period}).
          </p>
          <p className="mt-3 text-base leading-relaxed text-zinc-400">
            {currentStudy.note} Studying agriculture keeps my software work grounded in real field
            needs—from student organization portals to agri-tech tools.
          </p>
        </div>

        <div className="lg:col-span-7">
          <ol className="divide-y divide-zinc-800/90 border-t border-b border-zinc-800/90">
            {EDUCATION.map((item) => (
              <li
                key={`${item.institution}-${item.period}`}
                className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-baseline sm:gap-6"
              >
                <div>
                  <h3 className="text-lg font-semibold text-white">{item.degree}</h3>
                  <p className="mt-0.5 text-sm text-zinc-400">{item.institution}</p>
                </div>
                <span className="tabular-nums shrink-0 text-sm font-medium text-[#EF4444]">
                  {item.period}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

interface PrincipleSectionProps {
  onStartDraft: () => void;
}

/**
 * Section 7: Full-width matte crimson statement, focus areas, and commissionable scope.
 */
export function PrincipleSection({ onStartDraft }: PrincipleSectionProps) {
  return (
    <section
      id="focus"
      className="crimson-editorial-surface border-b border-zinc-900 py-20 sm:py-24 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-14 xl:px-16">
        <div className="max-w-4xl">
          <blockquote className="font-display text-3xl leading-[1.12] font-semibold tracking-tight text-white sm:text-5xl">
            &ldquo;{PROFILE.statement}&rdquo;
          </blockquote>
          <p className="mt-5 text-base font-medium text-red-100/90">— {PROFILE.fullName}</p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-white/20 pt-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="text-sm font-semibold text-red-100">Current focus areas</h2>
            <p className="mt-3 text-base leading-relaxed text-white/90">
              {FOCUS_AREAS.join(' · ')}
            </p>
          </div>

          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm leading-relaxed text-red-100/90">{PROFILE.commissionNote}</p>
            <button
              type="button"
              onClick={onStartDraft}
              className="mt-4 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-sm bg-white px-5 py-2.5 text-sm font-semibold text-[#18181B] transition-colors hover:bg-zinc-200"
            >
              Draft a project message
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
