import {
  FileText,
  Gamepad2,
  Gem,
  Image as ImageIcon,
  Monitor,
  Music,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { TRANSLATIONS, type Language } from '../data/i18n';
import { PROFILE } from '../data/profile';
import type { GamePhase, ViewMode } from '../engine/types';

interface HudOverlayProps {
  language: Language;
  viewMode: ViewMode;
  phase: GamePhase;
  sfxEnabled: boolean;
  bgmEnabled: boolean;
  crtEnabled: boolean;
  visitedCount: number;
  totalStations: number;
  shardCount: number;
  totalShards: number;
  onChangeLanguage: (lang: Language) => void;
  onToggleViewMode: (next: ViewMode) => void;
  onToggleSfx: () => void;
  onToggleBgm: () => void;
  onToggleCrt: () => void;
  onOpenPoster: () => void;
}

export function HudOverlay({
  language,
  viewMode,
  phase,
  sfxEnabled,
  bgmEnabled,
  crtEnabled,
  visitedCount,
  totalStations,
  shardCount,
  totalShards,
  onChangeLanguage,
  onToggleViewMode,
  onToggleSfx,
  onToggleBgm,
  onToggleCrt,
  onOpenPoster,
}: HudOverlayProps) {
  const t = TRANSLATIONS[language].hud;

  return (
    <header className="relative z-40 flex items-center justify-between gap-3 sm:gap-5 px-3 sm:px-6 h-14 bg-[#171425]/94 border-b border-[#3a3048] backdrop-blur-sm">
      {/* Zone 1: Single-line wordmark */}
      <button
        type="button"
        onClick={() => onToggleViewMode('GAME')}
        className="cursor-pointer font-pixel text-xs sm:text-sm text-[#fff5e8] hover:text-[#f5d2a4] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d2a4]"
      >
        {language === 'mn' ? 'Тоглогч 01' : PROFILE.playerTag}
      </button>

      {/* Zone 2: Minimal utility toggles + MN|EN segmented switch + live counters */}
      <nav
        className="flex items-center gap-2.5 sm:gap-4 text-xs text-[#d6c8d8] overflow-x-auto no-scrollbar"
        aria-label="Portfolio controls"
      >
        {viewMode === 'GAME' && phase === 'SANCTUM' && (
          <>
            <span className="inline-flex items-center gap-1 font-mono tabular-nums text-[11px] text-[#f5d2a4] whitespace-nowrap shrink-0">
              <Gem className="w-3.5 h-3.5 text-[#e6a96c]" />
              <span>{t.shardsCounter(shardCount, totalShards)}</span>
            </span>

            <span className="hidden lg:inline font-mono tabular-nums text-[11px] text-[#cbbcd1] whitespace-nowrap shrink-0">
              {t.shrinesCounter(visitedCount, totalStations)}
            </span>
          </>
        )}

        {/* Crisp MN | EN Language Toggle */}
        <div
          className="flex items-center bg-[#231d32] border border-[#4d425c] p-0.5 shrink-0"
          role="group"
          aria-label={t.langSwitchAria}
        >
          <button
            type="button"
            onClick={() => onChangeLanguage('mn')}
            aria-pressed={language === 'mn'}
            className={`cursor-pointer font-pixel text-[10px] px-2 py-0.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#f5d2a4] ${
              language === 'mn'
                ? 'bg-[#8c233b] text-[#fff8ee]'
                : 'text-[#b8a9c0] hover:text-[#fff6ea]'
            }`}
          >
            MN
          </button>
          <button
            type="button"
            onClick={() => onChangeLanguage('en')}
            aria-pressed={language === 'en'}
            className={`cursor-pointer font-pixel text-[10px] px-2 py-0.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#f5d2a4] ${
              language === 'en'
                ? 'bg-[#8c233b] text-[#fff8ee]'
                : 'text-[#b8a9c0] hover:text-[#fff6ea]'
            }`}
          >
            EN
          </button>
        </div>

        <button
          type="button"
          onClick={onOpenPoster}
          className="hidden sm:inline-flex cursor-pointer items-center gap-1.5 hover:text-[#f5d2a4] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d2a4]"
          title={t.posterTitle}
        >
          <ImageIcon className="w-4 h-4" />
          <span className="hidden xl:inline">{t.poster}</span>
        </button>

        {viewMode === 'GAME' && (
          <button
            type="button"
            onClick={onToggleCrt}
            className={`hidden md:inline-flex cursor-pointer items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d2a4] ${
              crtEnabled ? 'text-[#f5d2a4]' : 'text-[#9d8ea8] hover:text-[#e6d8ea]'
            }`}
            title={t.crtTitle}
          >
            <Monitor className="w-4 h-4" />
            <span className="hidden xl:inline">{t.crt}</span>
          </button>
        )}

        {/* BGM toggle */}
        <button
          type="button"
          onClick={onToggleBgm}
          aria-label={bgmEnabled ? t.bgmAriaMute : t.bgmAriaEnable}
          title={bgmEnabled ? t.bgmAriaMute : t.bgmAriaEnable}
          className={`cursor-pointer inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d2a4] ${
            bgmEnabled ? 'text-[#f5d2a4]' : 'text-[#9d8ea8] hover:text-[#e6d8ea]'
          }`}
        >
          <Music className="w-4 h-4" />
          <span className="hidden lg:inline">{bgmEnabled ? t.bgmOn : t.bgmOff}</span>
        </button>

        {/* SFX toggle */}
        <button
          type="button"
          onClick={onToggleSfx}
          aria-label={sfxEnabled ? t.sfxAriaMute : t.sfxAriaEnable}
          title={sfxEnabled ? t.sfxAriaMute : t.sfxAriaEnable}
          className="cursor-pointer inline-flex items-center gap-1.5 hover:text-[#f5d2a4] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d2a4]"
        >
          {sfxEnabled ? <Volume2 className="w-4 h-4 text-[#e6a96c]" /> : <VolumeX className="w-4 h-4" />}
          <span className="hidden lg:inline">{sfxEnabled ? t.sfxOn : t.sfxOff}</span>
        </button>
      </nav>

      {/* Zone 3: Single primary mode switch */}
      <div className="shrink-0">
        {viewMode === 'GAME' ? (
          <button
            type="button"
            onClick={() => onToggleViewMode('RESUME')}
            className="cursor-pointer inline-flex items-center gap-2 px-3 py-2 text-xs font-medium bg-[#282238] hover:bg-[#352d4a] text-[#f4ede4] border border-[#68597a] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d2a4]"
          >
            <FileText className="w-3.5 h-3.5 text-[#e6a96c]" />
            <span className="hidden sm:inline">{t.quickResume}</span>
            <span className="sm:hidden">CV</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onToggleViewMode('GAME')}
            className="cursor-pointer inline-flex items-center gap-2 px-3 py-2 text-xs font-medium bg-[#8c233b] hover:bg-[#a62c48] text-[#fff8ee] border border-[#f5d2a4]/80 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d2a4]"
          >
            <Gamepad2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t.gameView}</span>
          </button>
        )}
      </div>
    </header>
  );
}
