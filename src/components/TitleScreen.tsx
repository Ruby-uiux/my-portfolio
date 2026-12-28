import { Image as ImageIcon, Music, Volume2, VolumeX } from 'lucide-react';
import { TRANSLATIONS, type Language } from '../data/i18n';
import { HERO_ASSETS } from '../data/profile';

interface TitleScreenProps {
  language: Language;
  sfxEnabled: boolean;
  bgmEnabled: boolean;
  onStart: () => void;
  onSkipToSkills: () => void;
  onToggleSfx: () => void;
  onToggleBgm: () => void;
  onOpenPoster: () => void;
  onOpenResume: () => void;
}

export function TitleScreen({
  language,
  sfxEnabled,
  bgmEnabled,
  onStart,
  onSkipToSkills,
  onToggleSfx,
  onToggleBgm,
  onOpenPoster,
  onOpenResume,
}: TitleScreenProps) {
  const t = TRANSLATIONS[language].title;

  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center p-4 sm:p-8 lg:p-12">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left: Primary Title & Press Start */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          <p className="font-pixel text-xs tracking-widest text-[#e6a96c] mb-3">
            {t.kicker}
          </p>

          <h1
            className="font-pixel text-3xl sm:text-5xl lg:text-[3.1rem] leading-[1.15] text-[#fff6ea] drop-shadow-[0_4px_0_#2b1625]"
            style={{ textWrap: 'balance' }}
          >
            {t.headingLine1}
            <br />
            {t.headingLine2}
          </h1>

          <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#e8dce6]/92">
            {t.subtitle}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onStart}
              className="pixel-btn cursor-pointer bg-[#8c233b] hover:bg-[#a62c48] text-[#fff8ee] font-pixel text-sm sm:text-base px-6 py-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d2a4]"
            >
              {t.pressStart}
            </button>

            <button
              type="button"
              onClick={onSkipToSkills}
              className="pixel-btn-secondary cursor-pointer bg-[#231e33]/90 hover:bg-[#2f2844] text-[#f4ede4] font-pixel text-xs px-4 py-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d2a4]"
            >
              {t.skillSanctum}
            </button>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-[#d6c8d8]">
            <button
              type="button"
              onClick={onToggleBgm}
              className="cursor-pointer inline-flex items-center gap-1.5 hover:text-[#f5d2a4] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d2a4]"
            >
              <Music className={`w-4 h-4 ${bgmEnabled ? 'text-[#e6a96c]' : 'text-[#8e7e99]'}`} />
              <span>{bgmEnabled ? t.bgmOn : t.bgmOff}</span>
            </button>

            <span className="text-[#5f506e]" aria-hidden="true">·</span>

            <button
              type="button"
              onClick={onToggleSfx}
              className="cursor-pointer inline-flex items-center gap-1.5 hover:text-[#f5d2a4] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d2a4]"
            >
              {sfxEnabled ? <Volume2 className="w-4 h-4 text-[#e6a96c]" /> : <VolumeX className="w-4 h-4" />}
              <span>{sfxEnabled ? t.sfxOn : t.sfxOff}</span>
            </button>

            <span className="text-[#5f506e]" aria-hidden="true">·</span>

            <button
              type="button"
              onClick={onOpenResume}
              className="cursor-pointer hover:text-[#f5d2a4] transition-colors underline underline-offset-4 decoration-[#6b5a78] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d2a4]"
            >
              {t.quickResumeView}
            </button>

            <button
              type="button"
              onClick={onOpenPoster}
              className="cursor-pointer inline-flex items-center gap-1.5 hover:text-[#f5d2a4] transition-colors whitespace-nowrap shrink-0 lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d2a4]"
            >
              <ImageIcon className="w-3.5 h-3.5 text-[#e6a96c]" />
              <span>{t.heroPoster}</span>
            </button>
          </div>
        </div>

        {/* Right: Framed custom 2:3 pixel-art hero poster */}
        <div className="hidden lg:flex lg:col-span-5 justify-end">
          <button
            type="button"
            onClick={onOpenPoster}
            aria-label={t.viewFullPoster}
            className="group cursor-pointer pixel-panel p-2.5 max-w-[300px] w-full transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5d2a4]"
          >
            <div className="relative aspect-[2/3] w-full overflow-hidden bg-[#241b2c]">
              <img
                src={HERO_ASSETS.poster}
                alt={t.posterAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover pixelated transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#141020]/90 via-[#141020]/30 to-transparent px-3 py-2 text-right opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="font-pixel text-[10px] text-[#f5d2a4]">{t.viewFullPoster}</span>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
