import type { ProjectItem } from '../data/portfolioData';

interface ProjectPreviewProps {
  theme: ProjectItem['visualTheme'];
  aspect?: 'wide' | 'standard' | 'tall';
}

export function ProjectPreview({ theme, aspect = 'standard' }: ProjectPreviewProps) {
  const aspectClass =
    aspect === 'wide'
      ? 'sm:aspect-[16/10]'
      : aspect === 'tall'
        ? 'sm:aspect-[16/11]'
        : 'sm:aspect-[16/10]';

  if (theme === 'karyakita') {
    const samples = [
      { name: 'Company Profile', note: 'Clean service layout' },
      { name: 'Local Storefront', note: 'Product showcase' },
      { name: 'Custom Landing', note: 'Responsive build' },
    ];

    return (
      <div className={`relative w-full overflow-hidden bg-[#121214] text-white ${aspectClass}`}>
        <div className="flex h-full flex-col justify-between gap-5 p-5 sm:gap-0 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-zinc-800 pb-3 text-xs text-zinc-400">
            <span className="font-display text-sm font-semibold text-white">KaryaKita</span>
            <span>Jember · Web Design Studio</span>
          </div>

          <div className="my-auto grid grid-cols-1 gap-5 py-2 sm:grid-cols-12 sm:items-end sm:py-4">
            <div className="sm:col-span-6">
              <p className="font-display text-2xl leading-[0.98] font-bold tracking-tight text-white sm:text-4xl">
                Ready-made previews for Indonesian businesses.
              </p>
              <p className="mt-3 max-w-xs text-xs leading-relaxed text-zinc-400 sm:text-sm">
                Browse live layout demos before commissioning a custom website build.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:col-span-6">
              {samples.map((sample, idx) => (
                <div
                  key={sample.name}
                  className={`flex flex-wrap items-center justify-between gap-2 border px-3.5 py-2.5 ${
                    idx === 0
                      ? 'border-[#DC2626]/60 bg-[#1B0E0E]'
                      : 'border-zinc-800 bg-[#18181B]'
                  }`}
                >
                  <span className="text-xs font-semibold text-zinc-100 sm:text-sm">
                    {sample.name}
                  </span>
                  <span className="text-xs text-zinc-400">{sample.note}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800 pt-3 text-xs text-zinc-400">
            <span className="[overflow-wrap:anywhere]">karyakita.keismartfarm.my.id</span>
            <span className="text-zinc-200">Catalog preview</span>
          </div>
        </div>
      </div>
    );
  }

  if (theme === 'cmtaquant') {
    const bars = [
      { label: '1H', value: 42, active: false },
      { label: '2H', value: 54, active: false },
      { label: '4H', value: 64, active: false },
      { label: '6H', value: 58, active: false },
      { label: '12H', value: 76, active: true },
      { label: '1D', value: 84, active: true },
      { label: '3D', value: 79, active: true },
      { label: '1W', value: 91, active: true },
    ];

    return (
      <div className={`relative w-full overflow-hidden bg-[#ECEAE4] text-[#141414] ${aspectClass}`}>
        <div className="flex h-full flex-col justify-between gap-5 p-5 sm:gap-0 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-black/12 pb-3 text-xs text-zinc-600">
            <span className="font-display text-sm font-bold text-[#141414]">CMTA Quant</span>
            <span>5-Factor Trend Engine</span>
          </div>

          <div className="my-auto grid grid-cols-1 gap-5 py-2 sm:grid-cols-12 sm:items-end sm:py-4">
            <div className="sm:col-span-5">
              <p className="font-display text-2xl leading-[0.98] font-bold tracking-tight text-[#141414] sm:text-4xl">
                Market Regime Terminal
              </p>
              <p className="mt-3 text-xs leading-relaxed text-zinc-700 sm:text-sm">
                Multi-timeframe confluence, derivatives context, and walk-forward backtesting.
              </p>
            </div>

            <div className="bg-[#141414] p-4 text-white sm:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
                <span>Confluence profile</span>
                <span className="text-[#EF4444]">Walk-forward view</span>
              </div>

              <div className="mt-4 flex h-24 items-end gap-1.5 sm:h-28 sm:gap-2" aria-hidden="true">
                {bars.map((bar) => (
                  <div key={bar.label} className="flex flex-1 flex-col items-center gap-1.5">
                    <div className="flex h-20 w-full items-end sm:h-24">
                      <div
                        className={`w-full ${bar.active ? 'bg-[#DC2626]' : 'bg-zinc-600'}`}
                        style={{ height: `${bar.value}%` }}
                      />
                    </div>
                    <span className="tabular-nums text-[10px] text-zinc-400 sm:text-[11px]">
                      {bar.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-black/12 pt-3 text-xs text-zinc-700">
            <span className="[overflow-wrap:anywhere]">cmtaquant.cure.my.id</span>
            <span className="font-medium text-[#991B1B]">Illustrative preview</span>
          </div>
        </div>
      </div>
    );
  }

  const modules = [
    { name: 'Member Dashboard', detail: 'Sign-in & cadre profile' },
    { name: 'New Member Registration', detail: 'Online intake workflow' },
    { name: 'Digital Literacy & Library', detail: 'Book lending & reading archive' },
    { name: 'LK-1 & Chapter News', detail: 'Program info & announcements' },
  ];

  return (
    <div className={`relative w-full overflow-hidden bg-[#141416] text-white ${aspectClass}`}>
      <div className="flex h-full flex-col justify-between gap-5 p-5 sm:gap-0 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-zinc-800 pb-3 text-xs text-zinc-400">
          <span className="font-display text-sm font-semibold text-white">
            HMI Komperta Jember
          </span>
          <span>Faculty of Agriculture · UNEJ</span>
        </div>

        <div className="my-auto grid grid-cols-1 gap-5 py-2 sm:grid-cols-12 sm:items-center sm:py-4">
          <div className="sm:col-span-5">
            <p className="font-display text-2xl leading-[0.98] font-bold tracking-tight text-white sm:text-4xl">
              Official Chapter Portal
            </p>
            <p className="mt-3 text-xs leading-relaxed text-zinc-400 sm:text-sm">
              Central workspace for student organization members, literacy resources, and updates.
            </p>
          </div>

          <div className="divide-y divide-zinc-800 border border-zinc-800 bg-[#0E0E10] sm:col-span-7">
            {modules.map((mod) => (
              <div
                key={mod.name}
                className="flex flex-wrap items-baseline justify-between gap-2 px-3.5 py-2.5"
              >
                <span className="text-xs font-semibold text-zinc-100 sm:text-sm">{mod.name}</span>
                <span className="text-xs text-zinc-400">{mod.detail}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-800 pt-3 text-xs text-zinc-400">
          <span className="[overflow-wrap:anywhere]">hmikompertajember.cure.my.id</span>
          <span className="text-zinc-200">Portal structure</span>
        </div>
      </div>
    </div>
  );
}
