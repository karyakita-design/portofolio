import { EDUCATION, EXPERIENCES, PROFILE, PROJECTS, SKILL_GROUPS } from '../data/portfolioData';

export function Resume() {
  const projects = PROJECTS.filter(p => ['karyakita', 'keismartfarm', 'hmi-komperta-jember'].includes(p.id));
  return (
    <main className="min-h-screen bg-white px-5 py-8 text-zinc-900 print:p-0">
      <div className="mx-auto max-w-3xl text-sm leading-relaxed print:text-[10pt]">
        <nav className="mb-10 flex items-center justify-between print:hidden">
          <a href="./" className="underline underline-offset-4">← Portfolio</a>
          <button type="button" onClick={() => window.print()} className="cursor-pointer bg-red-700 px-4 py-3 font-bold text-white">Print / Save PDF</button>
        </nav>
        <header className="border-b-2 border-zinc-900 pb-5">
          <h1 className="font-display text-5xl font-bold uppercase">{PROFILE.fullName}</h1>
          <p className="mt-3 font-bold text-red-700">{PROFILE.roleHeadline}</p>
          <p className="mt-2">{PROFILE.locationFull} · <a href={PROFILE.emailHref}>{PROFILE.email}</a> · {PROFILE.phoneDisplay}</p>
        </header>
        <p className="mt-4">{PROFILE.bio}</p>
        <div className="mt-6 grid gap-8 sm:grid-cols-[2fr_1fr] print:grid-cols-[2fr_1fr]">
          <div>
            <h2 className="font-display text-2xl font-semibold">Selected work</h2>
            {projects.map(p => (
              <section key={p.id} className="mt-3 break-inside-avoid">
                <a className="font-bold underline underline-offset-2" href={p.liveUrl}>{p.title}</a>
                <p>{p.summary}</p>
              </section>
            ))}
            <h2 className="mt-6 font-display text-2xl font-semibold">Experience</h2>
            {EXPERIENCES.map(e => (
              <section key={e.id} className="mt-3 break-inside-avoid">
                <h3 className="font-bold">{e.title}</h3>
                <p className="text-zinc-600">{e.organization} · {e.period}</p>
              </section>
            ))}
          </div>
          <aside>
            <h2 className="font-display text-2xl font-semibold">Skills</h2>
            {SKILL_GROUPS.map(g => (
              <section key={g.id} className="mt-3 break-inside-avoid">
                <h3 className="font-bold">{g.label}</h3>
                <p>{g.items.join(' · ')}</p>
              </section>
            ))}
            <h2 className="mt-6 font-display text-2xl font-semibold">Education</h2>
            {EDUCATION.slice(0,2).map(e => (
              <section key={e.degree} className="mt-3 break-inside-avoid">
                <h3 className="font-bold">{e.degree}</h3>
                <p>{e.institution}</p>
                <p>{e.period}</p>
              </section>
            ))}
          </aside>
        </div>
      </div>
    </main>
  );
}
