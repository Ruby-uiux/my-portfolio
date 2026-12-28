import { useEffect } from 'react';
import { Download, X } from 'lucide-react';
import { TRANSLATIONS, type Language } from '../data/i18n';
import { HERO_ASSETS } from '../data/profile';

interface PosterModalProps {
  language: Language;
  onClose: () => void;
}

export function PosterModal({ language, onClose }: PosterModalProps) {
  const t = TRANSLATIONS[language].posterModal;
  const tResume = TRANSLATIONS[language].resume;
  const tTitle = TRANSLATIONS[language].title;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0d0a16]/88 backdrop-blur-sm p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={t.heading}
      onClick={onClose}
    >
      <div
        className="pixel-panel relative max-w-md w-full p-3 sm:p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 mb-3">
          <div>
            <p className="font-pixel text-xs text-[#f5d2a4]">{t.heading}</p>
            <p className="text-xs text-[#cbbcd1]">{tResume.name}</p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={HERO_ASSETS.poster}
              download="ariunbaigal-player01-poster.jpg"
              className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 text-xs bg-[#282238] hover:bg-[#352d4a] text-[#f4ede4] border border-[#594c69] transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5 text-[#e6a96c]" />
              <span>{t.save}</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.closeAria}
              className="cursor-pointer w-8 h-8 flex items-center justify-center border border-[#594c69] text-[#d6c8d8] hover:text-[#fff6ea] hover:border-[#e6a96c] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="aspect-[2/3] w-full overflow-hidden bg-[#1e1726]">
          <img
            src={HERO_ASSETS.poster}
            alt={tTitle.posterAlt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover pixelated"
          />
        </div>
      </div>
    </div>
  );
}
