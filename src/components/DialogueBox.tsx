import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { TRANSLATIONS, type Language } from '../data/i18n';
import { HERO_ASSETS } from '../data/profile';
import type { ChiptuneAudio } from '../engine/audioSynth';

interface DialogueBoxProps {
  language: Language;
  audio: ChiptuneAudio;
  onMeetSkills: () => void;
}

export function DialogueBox({ language, audio, onMeetSkills }: DialogueBoxProps) {
  const t = TRANSLATIONS[language].dialogue;
  const fullText = t.bio;
  const [charCount, setCharCount] = useState(0);
  const [portraitFailed, setPortraitFailed] = useState(false);

  const isTyping = charCount < fullText.length;

  useEffect(() => {
    setCharCount(0);
  }, [fullText]);

  useEffect(() => {
    if (!isTyping) return;
    const timer = window.setTimeout(() => {
      setCharCount((prev) => {
        const next = prev + 1;
        if (next % 3 === 0) {
          audio.playVoiceTick((next % 5) - 2);
        }
        return next;
      });
    }, 22);
    return () => window.clearTimeout(timer);
  }, [charCount, isTyping, audio]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        if (isTyping) {
          setCharCount(fullText.length);
        } else {
          onMeetSkills();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isTyping, fullText.length, onMeetSkills]);

  return (
    <div className="absolute inset-x-0 bottom-5 sm:bottom-8 z-20 flex justify-center px-4">
      <div className="pixel-panel w-full max-w-3xl p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 items-start">
          {/* Custom 16-bit Pixel Portrait Bust */}
          <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 border-2 border-[#e6a96c] bg-[#1e2235] overflow-hidden">
            {!portraitFailed ? (
              <img
                src={HERO_ASSETS.portrait}
                alt={t.portraitAlt}
                referrerPolicy="no-referrer"
                onError={() => setPortraitFailed(true)}
                className="w-full h-full object-cover pixelated"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center font-pixel text-lg text-[#e6a96c]">
                AE
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
              <h2 className="font-pixel text-sm sm:text-base text-[#f5d2a4] tracking-wide">
                {t.name}
              </h2>
              <span className="text-xs text-[#cbbcd1]">
                {t.education}
              </span>
            </div>

            <p className="text-xs font-medium text-[#d99592] mb-2">
              {t.role}
            </p>

            <p className="text-sm sm:text-[15px] leading-relaxed text-[#f4ede4] min-h-[3.2rem]">
              {fullText.slice(0, charCount)}
              {isTyping ? (
                <span className="inline-block w-2 h-4 ml-1 align-middle bg-[#e6a96c] animate-cursor-blink" />
              ) : null}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#3b314a]">
              <span className="text-xs text-[#b8a9c0]">
                {isTyping ? t.typingHint : t.readyHint}
              </span>

              <button
                type="button"
                onClick={() => {
                  if (isTyping) {
                    setCharCount(fullText.length);
                  } else {
                    onMeetSkills();
                  }
                }}
                className="pixel-btn cursor-pointer inline-flex items-center gap-2 bg-[#8c233b] hover:bg-[#a62c48] text-[#fff8ee] font-pixel text-xs px-4 py-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d2a4]"
              >
                <span>{isTyping ? t.skipText : t.meetMySkills}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
