import { ArrowUpRight, Download, Gamepad2, Mail, MapPin } from 'lucide-react';
import { TRANSLATIONS, type Language } from '../data/i18n';
import { HERO_ASSETS, PROFILE } from '../data/profile';
import { SKILL_STATIONS } from '../data/skills';

interface RecruiterModeProps {
  language: Language;
  onReturnToGame: () => void;
  onOpenPoster: () => void;
}

export function RecruiterMode({
  language,
  onReturnToGame,
  onOpenPoster,
}: RecruiterModeProps) {
  const t = TRANSLATIONS[language];
  const r = t.resume;

  return (
    <main className="flex-1 overflow-y-auto bg-[#141320] text-[#f4ede4]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-10 sm:py-14">
        {/* Hero Split */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-start pb-12 border-b border-[#342b42]">
          <div className="md:col-span-8">
            <p className="font-pixel text-xs text-[#e6a96c] mb-3">{r.kicker}</p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#fff8ee]">
              {r.name}
            </h1>
            <p className="mt-2 text-base sm:text-lg text-[#e6b3a7] font-medium">{r.role}</p>
            <p className="mt-1 text-sm text-[#cbbcd1]">{r.education}</p>

            <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-[#e8dde7] max-w-2xl">
              {r.fullBio}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noreferrer"
                className="pixel-btn cursor-pointer inline-flex items-center gap-2 bg-[#8c233b] hover:bg-[#a62c48] text-[#fff8ee] text-sm font-medium px-5 py-2.5 whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4" />
                <span>{r.openCvPdf}</span>
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                className="pixel-btn-secondary cursor-pointer inline-flex items-center gap-2 bg-[#231e33] hover:bg-[#2f2844] text-[#f4ede4] text-sm font-medium px-5 py-2.5 whitespace-nowrap shrink-0"
              >
                <Mail className="w-4 h-4 text-[#e6a96c]" />
                <span>{r.email}</span>
              </a>

              <button
                type="button"
                onClick={onReturnToGame}
                className="cursor-pointer inline-flex items-center gap-1.5 text-sm text-[#e6a96c] hover:text-[#f5d2a4] px-2 py-2 transition-colors whitespace-nowrap shrink-0"
              >
                <Gamepad2 className="w-4 h-4" />
                <span>{r.backToGame}</span>
              </button>
            </div>
          </div>

          <div className="md:col-span-4 flex flex-col gap-3">
            <button
              type="button"
              onClick={onOpenPoster}
              className="group cursor-pointer pixel-panel p-2 text-left transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="aspect-square w-full overflow-hidden bg-[#1e2235]">
                <img
                  src={HERO_ASSETS.portrait}
                  alt={t.dialogue.portraitAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover pixelated"
                />
              </div>
              <div className="pt-2.5 px-1 flex items-center justify-between text-xs text-[#cbbcd1]">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#e6a96c]" />
                  <span>{r.location}</span>
                </span>
                <span className="inline-flex items-center gap-1 text-[#e6a96c] group-hover:underline">
                  <span>{r.posterLink}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          </div>
        </section>

        {/* Skills Overview */}
        <section className="py-12 border-b border-[#342b42]">
          <h2 className="font-pixel text-sm sm:text-base text-[#f5d2a4] mb-6">{r.secSkills}</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-sm font-semibold text-[#fff6ea] mb-3">
                {r.technicalSkillsHeading}
              </h3>
              <ul className="space-y-2 text-sm text-[#e0d4e3]">
                {r.technicalSkills.map((skill) => (
                  <li key={skill} className="pb-2 border-b border-[#2a2236]">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[#fff6ea] mb-3">
                {r.designSkillsHeading}
              </h3>
              <ul className="space-y-2 text-sm text-[#e0d4e3]">
                {r.designSkills.map((skill) => (
                  <li key={skill} className="pb-2 border-b border-[#2a2236]">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <h3 className="text-sm font-semibold text-[#fff6ea] mb-4">{r.shrinesHeading}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SKILL_STATIONS.map((station) => {
              const sc = t.stations[station.id];
              return (
                <div
                  key={station.id}
                  className="bg-[#1c1829] border border-[#3a3048] p-4 flex flex-col justify-between"
                >
                  <div>
                    <p className="font-pixel text-[10px] mb-1" style={{ color: station.accentColor }}>
                      {sc.levelLabel}
                    </p>
                    <h4 className="text-sm font-semibold text-[#fff6ea]">{sc.label}</h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#d6c8d8]">{sc.tagline}</p>
                  </div>
                  <p className="mt-3 pt-2.5 border-t border-[#2f263d] text-[11px] text-[#cbbcd1]">
                    {sc.skills.join(' · ')}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Projects */}
        <section className="py-12 border-b border-[#342b42]">
          <h2 className="font-pixel text-sm sm:text-base text-[#f5d2a4] mb-6">{r.secProjects}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROFILE.projects.map((project) => {
              const pc = r.projects[project.id] ?? project;
              return (
                <article
                  key={project.id}
                  className="bg-[#1c1829] border border-[#3a3048] p-5 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs text-[#e6a96c] mb-1.5">
                      {pc.category} · {pc.period}
                    </p>
                    <h3 className="text-base font-semibold text-[#fff6ea]">{pc.title}</h3>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#dfd2e2]">
                      {pc.summary}
                    </p>
                    <ul className="mt-3 space-y-1.5 text-xs text-[#cbbcd1]">
                      {pc.highlights.map((h) => (
                        <li key={h}>• {h}</li>
                      ))}
                    </ul>
                  </div>
                  <p className="mt-4 pt-3 border-t border-[#2f263d] text-[11px] text-[#b9a9c2]">
                    {pc.tools.join(' · ')}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        {/* Experience & Core Strengths */}
        <section className="py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-7">
            <h2 className="font-pixel text-sm sm:text-base text-[#f5d2a4] mb-6">
              {r.secExperience}
            </h2>
            <div className="space-y-6">
              {PROFILE.experience.map((exp) => {
                const ec = r.experience[exp.id] ?? exp;
                return (
                  <div key={exp.id} className="pb-5 border-b border-[#2c2438]">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-base font-semibold text-[#fff6ea]">{ec.role}</h3>
                      <span className="text-xs text-[#cbbcd1]">{ec.organization}</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#dfd2e2]">{ec.summary}</p>
                    <p className="mt-2 text-xs text-[#e6a96c]">{ec.strengthsBuilt.join(' · ')}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="md:col-span-5">
            <h2 className="font-pixel text-sm sm:text-base text-[#f5d2a4] mb-6">
              {r.secStrengths}
            </h2>
            <ul className="space-y-2.5 text-sm text-[#e5d9e7]">
              {r.coreStrengths.map((strength) => (
                <li key={strength} className="pb-2.5 border-b border-[#2a2236]">
                  {strength}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Footer */}
        <footer className="pt-8 border-t border-[#342b42] flex flex-wrap items-center justify-between gap-4 text-xs text-[#b9a9c2]">
          <span>
            {r.name} · {r.education}
          </span>
          <a href={`mailto:${PROFILE.email}`} className="text-[#e6a96c] hover:underline">
            {PROFILE.email}
          </a>
        </footer>
      </div>
    </main>
  );
}
