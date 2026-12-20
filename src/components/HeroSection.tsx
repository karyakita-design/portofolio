import { useState } from 'react';
import { User } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  onViewWork: () => void;
  onContact: () => void;
}

export function HeroSection({ onViewWork, onContact }: HeroSectionProps) {
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <section
      id="top"
      className="border-b border-zinc-900 bg-[#090909]"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-end gap-7 px-5 pt-6 pb-12 sm:gap-10 sm:px-8 sm:pt-12 sm:pb-16 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-12 lg:gap-12 lg:px-12 lg:pt-10 lg:pb-0">
        {/* Left: Clear 3-second opening copy */}
        <div className="order-2 flex flex-col justify-end lg:order-1 lg:col-span-6 lg:pb-16 xl:pb-20">
          <h1 className="font-display text-[clamp(3.1rem,8.4vw,6.8rem)] leading-[0.92] font-bold tracking-[-0.02em] text-white">
            {PROFILE.fullName}
          </h1>

          <p className="mt-3.5 max-w-xl text-base font-medium leading-snug text-zinc-100 sm:mt-5 sm:text-xl">
            {PROFILE.roleLine}
          </p>

          <p className="mt-3 max-w-lg text-sm leading-relaxed text-zinc-400 sm:mt-4 sm:text-base">
            {PROFILE.bio}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 sm:mt-8">
            <button
              type="button"
              onClick={onViewWork}
              className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-sm bg-[#DC2626] px-6 py-3 text-[15px] font-medium text-white transition-colors hover:bg-[#B91C1C]"
            >
              View selected work
            </button>

            <button
              type="button"
              onClick={onContact}
              className="inline-flex min-h-[46px] cursor-pointer items-center text-[15px] font-medium text-zinc-200 underline decoration-zinc-600 underline-offset-8 transition-colors hover:text-white hover:decoration-[#DC2626]"
            >
              Start an email draft
            </button>
          </div>

          <p className="mt-10 border-t border-zinc-800/90 pt-5 text-sm text-zinc-400">
            {PROFILE.institution} · {PROFILE.locationShort}
          </p>
        </div>

        {/* Right: Studio-graded cutout portrait */}
        <div className="order-1 flex justify-center lg:order-2 lg:col-span-6 lg:justify-end">
          <div className="portrait-stage-backdrop relative w-full max-w-[440px] overflow-hidden border border-zinc-900 sm:max-w-[500px] lg:max-w-[540px] lg:border-b-0">
            {portraitFailed ? (
              <div className="flex aspect-[4/5] w-full flex-col items-center justify-center p-8 text-center">
                <User className="h-12 w-12 text-zinc-600" aria-hidden="true" />
                <p className="mt-3 text-sm text-zinc-400">{PROFILE.fullName}</p>
              </div>
            ) : (
              <div className="relative pt-4 sm:pt-8">
                <img
                  src={PROFILE.portraitUrl}
                  alt={PROFILE.portraitAlt}
                  width={863}
                  height={1024}
                  fetchPriority="high"
                  onError={() => setPortraitFailed(true)}
                  className="relative z-10 mx-auto block h-auto max-h-[260px] w-auto object-contain object-bottom sm:max-h-[360px] lg:max-h-[calc(100svh-8rem)]"
                />
                {/* Soft dark edge grounding at the base of the blazer */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-[#090909] via-[#090909]/70 to-transparent"
                  aria-hidden="true"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
