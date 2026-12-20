import { ArrowUpRight, BookOpen, Globe, LayoutGrid, ShieldCheck, TrendingUp } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectPreviewProps {
  theme: ProjectItem['visualTheme'];
  large?: boolean;
}

export function ProjectPreview({ theme, large = false }: ProjectPreviewProps) {
  if (theme === 'karyakita') {
    return (
      <div
        className={`relative w-full overflow-hidden bg-[#0D0D0E] ${
          large ? 'aspect-[16/10]' : 'aspect-[16/10]'
        }`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_82%_28%,rgba(220,38,38,0.22),transparent_55%)]" />
        <div className="flex h-full flex-col justify-between p-4 sm:p-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="font-display text-[11px] font-semibold tracking-[0.14em] text-white uppercase">
              KaryaKita
            </span>
            <span className="text-[10px] tracking-[0.08em] text-zinc-400">
              Web Design Studio · Jember
            </span>
          </div>

          <div className="my-auto grid grid-cols-12 items-center gap-3 pt-2">
            <div className="col-span-7">
              <p className="font-display text-2xl leading-[0.95] font-bold tracking-tight text-white sm:text-[26px]">
                KARYA
                <br />
                <span className="text-[#EF4444]">KITA</span> STUDIO
              </p>
              <p className="mt-2 max-w-[190px] text-[10px] leading-relaxed text-zinc-400">
                Modern website catalog &amp; free design previews for businesses across Indonesia.
              </p>
            </div>
            <div className="col-span-5 space-y-2">
              <div className="border border-white/10 bg-zinc-900/90 p-2">
                <div className="mb-1.5 flex items-center justify-between">
                  <LayoutGrid className="h-3 w-3 text-[#EF4444]" aria-hidden="true" />
                  <span className="text-[9px] text-zinc-500">Preview</span>
                </div>
                <div className="h-1.5 w-4/5 bg-white/80" />
                <div className="mt-1 h-1 w-3/5 bg-zinc-600" />
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                <div className="h-8 border border-white/10 bg-[#1B1010] p-1.5">
                  <div className="h-1 w-full bg-[#DC2626]/70" />
                  <div className="mt-1.5 h-1 w-2/3 bg-zinc-600" />
                </div>
                <div className="h-8 border border-white/10 bg-zinc-900 p-1.5">
                  <div className="h-1 w-4/5 bg-zinc-300" />
                  <div className="mt-1.5 h-1 w-1/2 bg-zinc-700" />
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] text-zinc-400">
            <span className="tabular-nums">karyakita.keismartfarm.my.id</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#EF4444]" aria-hidden="true" />
          </div>
        </div>
      </div>
    );
  }

  if (theme === 'cmtaquant') {
    const bars = [26, 38, 32, 48, 42, 58, 52, 68, 60, 78, 72, 86];
    return (
      <div
        className={`relative w-full overflow-hidden bg-[#ECEAE6] text-[#111111] ${
          large ? 'aspect-[16/10]' : 'aspect-[16/10]'
        }`}
      >
        <div className="flex h-full flex-col justify-between p-4 sm:p-5">
          <div className="flex items-center justify-between border-b border-black/10 pb-2">
            <span className="font-display text-[11px] font-bold tracking-[0.14em] text-[#111111] uppercase">
              CMTA Quant
            </span>
            <span className="text-[10px] font-medium text-zinc-600">5-Factor Engine</span>
          </div>

          <div className="my-auto grid grid-cols-12 items-end gap-3 pt-2">
            <div className="col-span-6">
              <p className="font-display text-2xl leading-[0.95] font-bold tracking-tight text-[#111111] sm:text-[26px]">
                Market
                <br />
                Regime
                <br />
                Terminal
              </p>
              <div className="mt-2.5 flex items-center gap-1.5 text-[10px] font-semibold text-[#991B1B]">
                <TrendingUp className="h-3 w-3" aria-hidden="true" />
                <span>Multi-Timeframe Confluence</span>
              </div>
            </div>
            <div className="col-span-6 bg-[#111111] p-3 text-white">
              <div className="mb-2 flex items-center justify-between text-[9px] text-zinc-400">
                <span>Trend Score</span>
                <span className="tabular-nums text-[#EF4444]">Walk-Forward</span>
              </div>
              <div className="flex h-16 items-end gap-1">
                {bars.map((height, idx) => (
                  <div
                    key={idx}
                    className={`flex-1 ${
                      idx >= 8 ? 'bg-[#DC2626]' : idx % 3 === 0 ? 'bg-zinc-600' : 'bg-zinc-300'
                    }`}
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-black/10 pt-2 text-[10px] text-zinc-700">
            <span className="tabular-nums">cmtaquant.cure.my.id</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#991B1B]" aria-hidden="true" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full overflow-hidden bg-[#121212] ${
        large ? 'aspect-[16/10]' : 'aspect-[16/10]'
      }`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_60%,rgba(185,28,28,0.28),transparent_58%)]" />
      <div className="flex h-full flex-col justify-between p-4 sm:p-5">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <span className="font-display text-[11px] font-semibold tracking-[0.14em] text-white uppercase">
            HMI Komperta
          </span>
          <span className="text-[10px] text-zinc-400">Universitas Jember</span>
        </div>

        <div className="my-auto grid grid-cols-12 items-center gap-3 pt-2">
          <div className="col-span-7">
            <p className="font-display text-2xl leading-[0.95] font-bold tracking-tight text-white sm:text-[26px]">
              OFFICIAL
              <br />
              CHAPTER
              <br />
              PORTAL
            </p>
            <p className="mt-2 text-[10px] leading-relaxed text-zinc-400">
              Member dashboard, digital literacy, book lending, and LK-1 registration.
            </p>
          </div>
          <div className="col-span-5 space-y-2 border border-white/10 bg-black/50 p-2.5">
            <div className="flex items-center gap-2 border-b border-white/10 pb-1.5 text-[10px] text-zinc-200">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#EF4444]" aria-hidden="true" />
              <span className="truncate">Cadre Access</span>
            </div>
            <div className="flex items-center gap-2 border-b border-white/10 pb-1.5 text-[10px] text-zinc-300">
              <BookOpen className="h-3.5 w-3.5 shrink-0 text-zinc-400" aria-hidden="true" />
              <span className="truncate">Library &amp; News</span>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-zinc-300">
              <Globe className="h-3.5 w-3.5 shrink-0 text-zinc-400" aria-hidden="true" />
              <span className="truncate">LK-1 Portal</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[10px] text-zinc-400">
          <span className="tabular-nums">hmikompertajember.cure.my.id</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-[#EF4444]" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

export function LaptopShowcase() {
  return (
    <div className="relative mx-auto w-full max-w-[400px] select-none" aria-hidden="true">
      <div className="relative overflow-hidden rounded-t-xl border border-zinc-700/80 bg-[#0A0A0A] p-2 shadow-[0_32px_60px_-20px_rgba(0,0,0,0.9)]">
        <div className="mb-1.5 flex items-center justify-center">
          <span className="h-1.5 w-1.5 rounded-full bg-zinc-700" />
        </div>
        <div className="relative overflow-hidden border border-zinc-800 bg-[#090909] p-4">
          <div className="pointer-events-none absolute -top-12 -right-8 h-44 w-44 rounded-full bg-[#DC2626]/25 blur-3xl" />
          <div className="relative z-10 grid grid-cols-12 items-center gap-4">
            <div className="col-span-6">
              <p className="font-display text-2xl leading-[0.95] font-bold tracking-tight text-white">
                BUILD
                <br />
                DIGITAL
                <br />
                <span className="text-[#EF4444]">EXPERIENCES</span>
              </p>
              <p className="mt-2.5 text-[10px] leading-relaxed text-zinc-400">
                Websites, apps, and graphic design tailored for real impact.
              </p>
            </div>
            <div className="col-span-6 space-y-2">
              <div className="border border-zinc-800 bg-zinc-950/90 p-2">
                <div className="flex items-center justify-between text-[9px] text-zinc-400">
                  <span>01</span>
                  <span className="text-zinc-200">KaryaKita</span>
                </div>
                <div className="mt-1.5 h-1 w-full bg-[#DC2626]" />
              </div>
              <div className="border border-zinc-800 bg-zinc-950/90 p-2">
                <div className="flex items-center justify-between text-[9px] text-zinc-400">
                  <span>02</span>
                  <span className="text-zinc-200">CMTA Quant</span>
                </div>
                <div className="mt-1.5 h-1 w-4/5 bg-zinc-500" />
              </div>
              <div className="border border-zinc-800 bg-zinc-950/90 p-2">
                <div className="flex items-center justify-between text-[9px] text-zinc-400">
                  <span>03</span>
                  <span className="text-zinc-200">HMI Komperta</span>
                </div>
                <div className="mt-1.5 h-1 w-3/5 bg-zinc-700" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="relative mx-auto h-3 w-[106%] -translate-x-[3%] rounded-b-xl border-x border-b border-zinc-700/70 bg-gradient-to-b from-zinc-800 to-zinc-950">
        <div className="mx-auto h-1.5 w-20 rounded-b bg-zinc-950/80" />
      </div>
    </div>
  );
}
