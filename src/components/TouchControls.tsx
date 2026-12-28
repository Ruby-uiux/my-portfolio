import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { TRANSLATIONS, type Language } from '../data/i18n';
import type { InputState } from '../engine/types';

interface TouchControlsProps {
  language: Language;
  onInputChange: (next: Partial<InputState>) => void;
  onInteract: () => void;
  canInteract: boolean;
}

export function TouchControls({
  language,
  onInputChange,
  onInteract,
  canInteract,
}: TouchControlsProps) {
  const t = TRANSLATIONS[language].touch;

  return (
    <div className="flex sm:hidden items-center justify-between gap-4 px-4 pb-4 pt-2 pointer-events-none">
      <div className="flex items-center gap-2 pointer-events-auto">
        <button
          type="button"
          aria-label={t.moveLeft}
          onPointerDown={() => onInputChange({ left: true })}
          onPointerUp={() => onInputChange({ left: false })}
          onPointerLeave={() => onInputChange({ left: false })}
          onPointerCancel={() => onInputChange({ left: false })}
          className="pixel-panel w-12 h-12 flex items-center justify-center text-[#f4ede4] active:bg-[#3a304d]"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          aria-label={t.moveRight}
          onPointerDown={() => onInputChange({ right: true })}
          onPointerUp={() => onInputChange({ right: false })}
          onPointerLeave={() => onInputChange({ right: false })}
          onPointerCancel={() => onInputChange({ right: false })}
          className="pixel-panel w-12 h-12 flex items-center justify-center text-[#f4ede4] active:bg-[#3a304d]"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <button
        type="button"
        onClick={onInteract}
        disabled={!canInteract}
        className={`pointer-events-auto pixel-btn inline-flex items-center gap-1.5 font-pixel text-xs px-4 h-12 ${
          canInteract
            ? 'bg-[#8c233b] text-[#fff8ee] opacity-100'
            : 'bg-[#2a2338] text-[#8d7f98] border-[#4b405c] opacity-65 shadow-none'
        }`}
      >
        <Sparkles className="w-3.5 h-3.5" />
        <span>{t.inspect}</span>
      </button>
    </div>
  );
}
