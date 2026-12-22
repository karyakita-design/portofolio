import { useState } from 'react';
import { ArrowDownRight, MapPin, User } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  onViewProjects: () => void;
  onContact: () => void;
}

export function HeroSection({ onViewProjects, onContact }: HeroSectionProps) {
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <section
      id="top"
      className="fullpage-section relative flex min-h-svh flex-col justify-between overflow-hidden border-b border-zinc-900 bg-[#090909] pt-16 lg:h-svh"
    >
      {/* Crimson stage illumination behind the portrait */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_54%_38%,rgba(185,28,28,0.28)_0%,rgba(69,6,6,0.16)_34%,rgba(9,9,9,0)_68%)]"
        aria-hidden="true"
      />

      <div className="relative flex w-full flex-1 flex-col justify-between px-5 pt-5 pb-10 sm:px-8 sm:pt-6 sm:pb-12 lg:px-12 lg:pt-6 lg:pb-0 xl:px-16">
        {/* Top editorial metadata row */}
        <div className="flex flex-wrap items-center justify-between gap-4 text-[11px] font-medium tracking-[0.12em] text-zinc-400 uppercase">
          <div className="flex items-center gap-3">
            <span>{PROFILE.topLeftRoles[0]}</span>
            <span className="text-zinc-600" aria-hidden="true">
              ·
            </span>
            <span>{PROFILE.topLeftRoles[1]}</span>
          </div>
          <div className="text-zinc-300">
            <span>{PROFILE.availabilityText}</span>
          </div>
        </div>

        {/* Main Hero Stage */}
        <div className="relative mt-4 flex flex-1 flex-col justify-end lg:mt-2">
          {/* Oversized display wordmark backdrop */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 z-0 flex justify-center overflow-hidden select-none lg:top-2"
            aria-hidden="true"
          >
            <p className="hero-wordmark font-display text-[clamp(5.2rem,20vw,21rem)] leading-[0.82] font-bold tracking-[-0.02em] whitespace-nowrap uppercase opacity-95">
              PORTFOLIO
            </p>
          </div>

          {/* 3-Column Editorial Foreground Grid */}
          <div className="relative z-10 grid grid-cols-1 items-end gap-8 pt-10 sm:pt-12 lg:grid-cols-12 lg:gap-4 lg:pt-6">
            {/* Left Column: Script Greeting, Name, Role, Bio, Location */}
            <div className="editorial-reveal relative z-20 order-2 lg:order-1 lg:col-span-4 lg:pb-10 xl:pb-14">
              <p className="font-script text-4xl leading-none font-semibold text-zinc-100 sm:text-[42px]">
                {PROFILE.greeting}
              </p>

              <h1 className="font-display mt-2 text-[clamp(3.25rem,6vw,5.2rem)] leading-[0.88] font-bold tracking-[-0.015em] text-balance text-white uppercase">
                {PROFILE.displayFirst}
                <br />
                {PROFILE.displayLast}
              </h1>

              <p className="mt-4 max-w-[340px] text-sm font-semibold leading-snug tracking-[0.06em] text-[#EF4444] uppercase">
                {PROFILE.roleHeadline}
              </p>

              <p className="mt-4 max-w-[380px] text-sm leading-relaxed text-zinc-300">
                {PROFILE.bio}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onViewProjects}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-sm bg-[#DC2626] px-5 py-2.5 text-xs font-semibold tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#B91C1C]"
                >
                  <span>View Projects</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onContact}
                  className="inline-flex min-h-[42px] cursor-pointer items-center rounded-sm border border-zinc-700 px-5 py-2.5 text-xs font-semibold tracking-[0.08em] text-zinc-200 uppercase transition-colors hover:border-zinc-400 hover:text-white"
                >
                  Contact Me
                </button>
              </div>

              <div className="mt-6 flex items-center gap-2 text-xs font-medium tracking-[0.06em] text-zinc-400 uppercase">
                <MapPin className="h-3.5 w-3.5 text-[#EF4444]" aria-hidden="true" />
                <span>{PROFILE.locationShort}</span>
                <span className="text-zinc-600" aria-hidden="true">
                  ·
                </span>
                <span>{PROFILE.institution}</span>
              </div>
            </div>

            {/* Center Column: Studio-Graded Cutout Portrait Overlapping PORTFOLIO Text */}
            <div className="editorial-reveal-delay-1 order-1 flex justify-center lg:order-2 lg:col-span-5 lg:items-end">
              <div className="relative flex w-full max-w-[min(76vw,360px)] items-end justify-center sm:max-w-[490px] lg:-mx-[8%] lg:w-[116%] lg:max-w-none">
                {/* Soft crimson backlight bloom aligned with the photo's rim light */}
                <div
                  className="pointer-events-none absolute inset-x-10 top-10 bottom-12 rounded-full bg-[radial-gradient(circle_at_38%_42%,rgba(220,38,38,0.32),transparent_66%)] blur-2xl"
                  aria-hidden="true"
                />

                {portraitFailed ? (
                  <div className="flex aspect-[4/5] w-full flex-col items-center justify-center p-6 text-center">
                    <User className="h-12 w-12 text-zinc-600" aria-hidden="true" />
                    <p className="mt-3 text-xs font-medium tracking-[0.08em] text-zinc-400 uppercase">
                      {PROFILE.fullName}
                    </p>
                  </div>
                ) : (
                  <div className="relative w-full">
                    <img
                      fetchPriority="high" src={PROFILE.portraitUrl}
                      alt={PROFILE.portraitAlt}
                      width={863}
                      height={1024}
                      fetchPriority="high"
                      onError={() => setPortraitFailed(true)}
                      className="relative z-10 mx-auto block h-auto w-full object-contain object-bottom drop-shadow-[0_24px_48px_rgba(0,0,0,0.75)] lg:max-h-[calc(100svh-9rem)] lg:w-auto"
                    />
                    {/* Seamless obsidian floor melt along bottom edge of jacket */}
                    <div
                      className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-[#090909] via-[#090909]/60 to-transparent"
                      aria-hidden="true"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Tagline & Factual KPI Stack */}
            <div className="editorial-reveal-delay-2 relative z-20 order-3 flex flex-col justify-between gap-6 lg:col-span-3 lg:pb-10 xl:pb-14">
              <div className="border-b border-zinc-800/80 pb-6 lg:border-b-0 lg:pb-0">
                <p className="max-w-[220px] text-xs leading-relaxed text-zinc-300">
                  {PROFILE.sideNote}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 border-t border-zinc-800 pt-6 lg:grid-cols-1 lg:gap-0 lg:border-t-0 lg:pt-8">
                {PROFILE.metrics.map((metric, idx) => (
                  <div
                    key={metric.label}
                    className={`flex flex-col gap-1 lg:flex-row lg:items-center lg:gap-4 lg:py-4 ${
                      idx !== PROFILE.metrics.length - 1 ? 'lg:border-b lg:border-zinc-800/90' : ''
                    }`}
                  >
                    <span className="font-display tabular-nums text-3xl leading-none font-bold text-[#EF4444] sm:text-4xl lg:min-w-[68px]">
                      {metric.value}
                    </span>
                    <span className="text-[11px] font-medium leading-tight tracking-[0.06em] text-zinc-300 uppercase">
                      {metric.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
