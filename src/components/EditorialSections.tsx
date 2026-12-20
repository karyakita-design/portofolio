import { useState } from 'react';
import { ExternalLink, Quote } from 'lucide-react';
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
 * Slide 2: Lead case study at full editorial scale (KaryaKita).
 */
export function LeadProjectSection({ onSelectProject, onReferenceProject }: WorkSectionProps) {
  const lead = PROJECTS[0];

  return (
    <section
      id="work"
      className="fullpage-section flex min-h-svh flex-col justify-center overflow-hidden border-b border-zinc-900 bg-[#0D0D0D] pt-24 pb-16 lg:h-svh lg:pt-16 lg:pb-6"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-14 xl:px-16">
        <div className="flex flex-col justify-between gap-3 border-b border-zinc-800/90 pb-4 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-[clamp(2rem,4vw,2.75rem)] leading-none font-bold tracking-tight text-white">
              Featured work
            </h2>
            <p className="mt-1.5 max-w-xl text-sm text-zinc-400">
              Three live websites built and deployed across web design, market analytics, and campus
              administration.
            </p>
          </div>
          <p className="text-xs text-zinc-400 [overflow-wrap:anywhere]">
            {lead.status} · {lead.domain}
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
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
              <p className="text-xs font-medium text-[#EF4444]">
                {lead.category} · {lead.role}
              </p>
              <h3 className="font-display mt-1.5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {lead.title}
              </h3>
              <p className="mt-0.5 text-sm text-zinc-300">{lead.subtitle}</p>

              <p className="mt-4 text-sm leading-relaxed text-zinc-400">{lead.overview}</p>

              <ul className="mt-4 space-y-2 border-t border-zinc-800/90 pt-4 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                {lead.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DC2626]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href={lead.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-sm bg-[#DC2626] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#B91C1C]"
              >
                <span>Visit live site</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => onSelectProject(lead)}
                className="inline-flex min-h-[40px] cursor-pointer items-center rounded-sm border border-zinc-700 px-4 py-2 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:text-white"
              >
                Inspect details
              </button>

              <button
                type="button"
                onClick={() => onReferenceProject(lead)}
                className="inline-flex min-h-[40px] cursor-pointer items-center text-sm font-medium text-zinc-300 underline decoration-zinc-600 underline-offset-6 transition-colors hover:text-white hover:decoration-[#DC2626]"
              >
                Ask about similar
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
 * Slide 3: Side-by-side showcase for remaining projects + Visual / By name toggle inside one full-page viewport.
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
      className="fullpage-section flex min-h-svh flex-col justify-center overflow-hidden border-b border-zinc-900 bg-[#090909] pt-24 pb-16 lg:h-svh lg:pt-16 lg:pb-6"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-14 xl:px-16">
        <div className="flex flex-col justify-between gap-4 border-b border-zinc-800/90 pb-4 lg:flex-row lg:items-end">
          <div>
            <h2 className="font-display text-[clamp(2rem,4vw,2.75rem)] leading-none font-bold tracking-tight text-white">
              More live projects
            </h2>
            <p className="mt-1.5 max-w-xl text-sm text-zinc-400">
              Browse visually or switch to the compact index to scan every shipped website by name.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Browse projects display mode"
              className="inline-flex rounded-sm border border-zinc-800 bg-[#111111] p-0.5"
            >
              <button
                type="button"
                aria-pressed={viewMode === 'visual'}
                onClick={() => setViewMode('visual')}
                className={`min-h-[34px] cursor-pointer rounded-sm px-3 py-1 text-xs font-medium transition-colors ${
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
                className={`min-h-[34px] cursor-pointer rounded-sm px-3 py-1 text-xs font-medium transition-colors ${
                  viewMode === 'name'
                    ? 'bg-[#DC2626] text-white'
                    : 'text-zinc-300 hover:text-white'
                }`}
              >
                By name ({PROJECTS.length})
              </button>
            </div>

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
                  className={`min-h-[34px] cursor-pointer rounded-sm border px-2.5 py-1 text-xs font-medium transition-colors ${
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
          <div
            className={`mt-7 grid grid-cols-1 gap-7 ${
              visualProjects.length > 1 ? 'lg:grid-cols-12' : 'lg:grid-cols-12'
            }`}
          >
            {visualProjects.map((project, idx) => (
              <article
                key={project.id}
                className={`flex flex-col ${
                  visualProjects.length === 1
                    ? 'lg:col-span-8'
                    : idx === 0
                      ? 'lg:col-span-6'
                      : 'lg:col-span-6'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="block w-full cursor-pointer overflow-hidden border border-zinc-800 text-left transition-colors hover:border-zinc-600"
                  aria-label={`Inspect ${project.title} project details`}
                >
                  <ProjectPreview theme={project.visualTheme} aspect="wide" />
                </button>

                <div className="mt-4 flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-2xl font-bold tracking-tight text-white">
                        {project.title}
                      </h3>
                      <span className="text-xs font-medium text-[#EF4444]">
                        {project.category} · {project.role}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-4">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-sm border border-zinc-700 bg-[#141414] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:border-[#DC2626] hover:bg-[#DC2626]"
                    >
                      <span>Visit live site</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex min-h-[38px] cursor-pointer items-center text-xs font-medium text-zinc-200 underline decoration-zinc-600 underline-offset-4 transition-colors hover:text-white hover:decoration-[#DC2626]"
                    >
                      Details
                    </button>

                    <button
                      type="button"
                      onClick={() => onReferenceProject(project)}
                      className="inline-flex min-h-[38px] cursor-pointer items-center text-xs text-zinc-400 transition-colors hover:text-white"
                    >
                      Reference in draft
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-6 divide-y divide-zinc-800/90 border-b border-zinc-800/90">
            {indexProjects.map((project) => (
              <div
                key={project.id}
                className="grid grid-cols-1 items-center gap-4 py-5 lg:grid-cols-12"
              >
                <div className="lg:col-span-4">
                  <h3 className="font-display text-2xl font-bold text-white">{project.title}</h3>
                  <p className="mt-0.5 text-xs text-zinc-400">{project.subtitle}</p>
                </div>

                <div className="lg:col-span-3">
                  <p className="text-sm font-medium text-zinc-200">{project.role}</p>
                  <p className="mt-0.5 text-xs text-zinc-400">{project.category}</p>
                </div>

                <div className="lg:col-span-2">
                  <p className="truncate text-xs text-zinc-400">{project.domain}</p>
                </div>

                <div className="flex flex-wrap items-center gap-3 lg:col-span-3 lg:justify-end">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex min-h-[38px] cursor-pointer items-center rounded-sm border border-zinc-700 px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:text-white"
                  >
                    Details
                  </button>
                  <button
                    type="button"
                    onClick={() => onReferenceProject(project)}
                    className="inline-flex min-h-[38px] cursor-pointer items-center text-xs text-zinc-300 underline decoration-zinc-600 underline-offset-4 transition-colors hover:text-white"
                  >
                    Draft
                  </button>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-sm bg-[#DC2626] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#B91C1C]"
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
 * Slide 4: Skills & Craft + Education & Agriculture balanced in one crisp full-page slide.
 */
export function SkillsAndEducationSection() {
  const [selectedGroup, setSelectedGroup] = useState<string>('all');
  const currentStudy = EDUCATION[0];

  const visibleGroups =
    selectedGroup === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === selectedGroup);

  return (
    <section
      id="capabilities"
      className="fullpage-section flex min-h-svh flex-col justify-center overflow-hidden border-b border-zinc-900 bg-[#0D0D0D] pt-24 pb-16 lg:h-svh lg:pt-16 lg:pb-6"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-14 xl:px-16">
        {/* Left: Skills & Craft */}
        <div className="lg:col-span-7">
          <div className="flex flex-col justify-between gap-4 border-b border-zinc-800/90 pb-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-[clamp(2rem,4vw,2.75rem)] leading-none font-bold tracking-tight text-white">
                Skills &amp; craft
              </h2>
              <p className="mt-1.5 text-sm text-zinc-400">
                Web &amp; app engineering paired with graphic design, art, and leadership.
              </p>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter capabilities by discipline"
            className="mt-4 flex flex-wrap gap-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedGroup === 'all'}
              onClick={() => setSelectedGroup('all')}
              className={`min-h-[34px] cursor-pointer rounded-sm border px-3 py-1 text-xs font-medium transition-colors ${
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
                className={`min-h-[34px] cursor-pointer rounded-sm border px-3 py-1 text-xs font-medium transition-colors ${
                  selectedGroup === group.id
                    ? 'border-[#DC2626] bg-[#DC2626] text-white'
                    : 'border-zinc-800 bg-[#131315] text-zinc-300 hover:border-zinc-600 hover:text-white'
                }`}
              >
                {group.label}
              </button>
            ))}
          </div>

          <div className="mt-4 divide-y divide-zinc-800/90 border-t border-b border-zinc-800/90">
            {visibleGroups.map((group) => (
              <div
                key={group.id}
                className="grid grid-cols-1 gap-2 py-3.5 sm:grid-cols-12 sm:items-center sm:gap-4"
              >
                <div className="sm:col-span-4">
                  <h3 className="font-display text-lg font-bold text-white">{group.label}</h3>
                  <p className="text-xs text-zinc-400">{group.summary}</p>
                </div>

                <ul className="flex flex-wrap gap-x-5 gap-y-1.5 sm:col-span-8">
                  {group.items.map((skill) => (
                    <li
                      key={`${group.id}-${skill}`}
                      className="flex items-center gap-2 text-sm font-medium text-zinc-100"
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

        {/* Right: Education & Agriculture */}
        <div
          id="education"
          className="flex flex-col justify-between lg:col-span-5 lg:border-l lg:border-zinc-800/90 lg:pl-10"
        >
          <div>
            <h2 className="font-display text-[clamp(2rem,4vw,2.75rem)] leading-none font-bold tracking-tight text-white">
              Education &amp; agriculture
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              Currently studying{' '}
              <span className="font-semibold text-white">{currentStudy.degree}</span> at{' '}
              <span className="font-semibold text-white">{currentStudy.institution}</span> (
              {currentStudy.period})—keeping digital work grounded in real field and campus needs.
            </p>
          </div>

          <ol className="mt-6 divide-y divide-zinc-800/90 border-t border-b border-zinc-800/90">
            {EDUCATION.map((item) => (
              <li
                key={`${item.institution}-${item.period}`}
                className="flex items-baseline justify-between gap-4 py-3.5"
              >
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-white sm:text-base">{item.degree}</h3>
                  <p className="text-xs text-zinc-400">{item.institution}</p>
                </div>
                <span className="tabular-nums shrink-0 text-xs font-medium text-[#EF4444]">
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

interface ExperienceAndFocusProps {
  onStartDraft: () => void;
}

/**
 * Slide 5: Experience & Campus Roles + Crimson Working Principle Panel in one full-page slide.
 */
export function ExperienceAndFocusSection({ onStartDraft }: ExperienceAndFocusProps) {
  return (
    <section
      id="experience"
      className="fullpage-section flex min-h-svh flex-col overflow-hidden border-b border-zinc-900 bg-[#090909] pt-16 lg:h-svh"
    >
      <div className="grid w-full flex-1 grid-cols-1 lg:grid-cols-12">
        {/* Left: Experience & Campus Leadership */}
        <div className="flex flex-col justify-center px-5 py-12 sm:px-8 lg:col-span-8 lg:px-14 lg:py-6 xl:px-16">
          <div className="max-w-3xl">
            <h2 className="font-display text-[clamp(2rem,4vw,2.75rem)] leading-none font-bold tracking-tight text-white">
              Experience &amp; campus roles
            </h2>
            <p className="mt-1.5 text-sm text-zinc-400">
              Post-graduation work in Bali followed by committee leadership, publication design, and
              student organizations at Universitas Jember.
            </p>
          </div>

          <ol className="mt-6 divide-y divide-zinc-800/90 border-t border-b border-zinc-800/90">
            {EXPERIENCES.map((exp) => (
              <li
                key={exp.id}
                className="grid grid-cols-1 gap-1.5 py-3.5 md:grid-cols-12 md:items-baseline md:gap-6"
              >
                <div className="md:col-span-4">
                  <p className="tabular-nums text-xs font-medium text-[#EF4444]">{exp.period}</p>
                  <p className="text-xs text-zinc-400">{exp.organization}</p>
                </div>

                <div className="md:col-span-8">
                  <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                    {exp.title}
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                    {exp.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Right: Strong Crimson Quote, Script Signature & Focus Panel */}
        <aside
          id="focus"
          className="crimson-editorial-surface relative flex flex-col justify-between overflow-hidden px-6 py-10 sm:px-8 lg:col-span-4 lg:px-10 lg:py-10 xl:px-12"
        >
          <div className="pt-2">
            <Quote className="h-9 w-9 text-[#FCA5A5]/80" aria-hidden="true" />
            <blockquote className="mt-6 text-xl font-medium leading-snug text-white sm:text-2xl">
              &ldquo;{PROFILE.statement}&rdquo;
            </blockquote>

            <p className="font-script mt-7 text-4xl font-semibold text-white sm:text-[42px]">
              {PROFILE.signature}
            </p>
          </div>

          <div className="mt-10 border-t border-white/20 pt-6">
            <h3 className="text-[11px] font-semibold tracking-[0.12em] text-red-100 uppercase">
              Focus &amp; Interests
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-red-50/90 sm:text-sm">
              {FOCUS_AREAS.join(' · ')}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="text-[11px] font-semibold leading-snug tracking-[0.08em] text-white uppercase">
                {PROFILE.quoteCallout}
              </p>
              <button
                type="button"
                onClick={onStartDraft}
                className="inline-flex min-h-[38px] cursor-pointer items-center justify-center rounded-sm bg-white px-4 py-2 text-xs font-semibold text-[#18181B] transition-colors hover:bg-zinc-200"
              >
                Draft a message
              </button>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
