import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { TRANSLATIONS, type Language } from '../data/i18n';
import { SKILL_STATIONS, type SkillStationConfig, type SkillStationId } from '../data/skills';

interface SkillInspectCardProps {
  language: Language;
  station: SkillStationConfig;
  visitedIds: SkillStationId[];
  onClose: () => void;
  onSelectStation: (stationId: SkillStationId) => void;
}

export function SkillInspectCard({
  language,
  station,
  visitedIds,
  onClose,
  onSelectStation,
}: SkillInspectCardProps) {
  const t = TRANSLATIONS[language];
  const copy = t.stations[station.id];
  const idx = SKILL_STATIONS.findIndex((s) => s.id === station.id);
  const prevStation = SKILL_STATIONS[(idx - 1 + SKILL_STATIONS.length) % SKILL_STATIONS.length];
  const nextStation = SKILL_STATIONS[(idx + 1) % SKILL_STATIONS.length];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      className="absolute inset-x-0 bottom-4 sm:bottom-6 z-30 flex justify-center px-4 pointer-events-none"
      role="dialog"
      aria-label={copy.label}
    >
      <div className="pixel-panel pointer-events-auto w-full max-w-2xl p-4 sm:p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="font-pixel text-[11px] tracking-wider mb-1" style={{ color: station.accentColor }}>
              {copy.levelLabel} · {idx + 1} / {SKILL_STATIONS.length}
            </p>
            <h3 className="font-pixel text-base sm:text-lg text-[#fff6ea]">
              {copy.label}
            </h3>
            <p className="text-xs sm:text-sm text-[#cbbcd1] mt-0.5">{copy.tagline}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.sanctum.closeCardAria}
            className="cursor-pointer w-9 h-9 flex items-center justify-center border border-[#594c69] text-[#d6c8d8] hover:text-[#fff6ea] hover:border-[#e6a96c] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d2a4]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#f0e6dc]">{copy.summary}</p>

        <div className="mt-3 pt-3 border-t border-[#3b314a] grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <p className="font-pixel text-[10px] text-[#cbbcd1] mb-1.5">{t.sanctum.toolsHeading}</p>
            <p className="text-xs sm:text-sm leading-relaxed text-[#fff5e8]">
              {copy.skills.join(' · ')}
            </p>
          </div>
          <div>
            <p className="font-pixel text-[10px] text-[#cbbcd1] mb-1.5">{copy.evidenceTitle}</p>
            <p className="text-xs leading-relaxed text-[#e0d4e3]">{copy.evidenceText}</p>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-[#3b314a] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelectStation(prevStation.id)}
            className="cursor-pointer inline-flex items-center gap-1.5 text-xs text-[#e0d4e3] hover:text-[#f5d2a4] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d2a4]"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>{t.stations[prevStation.id].label}</span>
          </button>

          <span className="font-mono tabular-nums text-[11px] text-[#b8a9c0]">
            {t.sanctum.exploredFraction(visitedIds.length, SKILL_STATIONS.length)}
          </span>

          <button
            type="button"
            onClick={() => onSelectStation(nextStation.id)}
            className="cursor-pointer inline-flex items-center gap-1.5 text-xs text-[#e0d4e3] hover:text-[#f5d2a4] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d2a4]"
          >
            <span>{t.stations[nextStation.id].label}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
