import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { DialogueBox } from './components/DialogueBox';
import { HudOverlay } from './components/HudOverlay';
import { PosterModal } from './components/PosterModal';
import { RecruiterMode } from './components/RecruiterMode';
import { SkillInspectCard } from './components/SkillInspectCard';
import { TitleScreen } from './components/TitleScreen';
import { TouchControls } from './components/TouchControls';
import { TRANSLATIONS, type Language } from './data/i18n';
import { SKILL_STATIONS, type SkillStationId } from './data/skills';
import { ChiptuneAudio } from './engine/audioSynth';
import { PortfolioGameEngine } from './engine/gameEngine';
import type { EngineSnapshot, GamePhase, InputState, ViewMode } from './engine/types';

const LANG_STORAGE_KEY = 'player01_portfolio_lang';

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
  return saved === 'mn' || saved === 'en' ? saved : 'en';
}

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<PortfolioGameEngine | null>(null);
  const audio = useMemo(() => new ChiptuneAudio(), []);

  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [viewMode, setViewMode] = useState<ViewMode>('GAME');
  const [phase, setPhase] = useState<GamePhase>('TITLE');
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const [bgmEnabled, setBgmEnabled] = useState(true);
  const [crtEnabled, setCrtEnabled] = useState(true);
  const [posterOpen, setPosterOpen] = useState(false);
  const [pointerOnInteractive, setPointerOnInteractive] = useState(false);
  const [allVisitedNotice, setAllVisitedNotice] = useState(false);
  const [allShardsNotice, setAllShardsNotice] = useState(false);

  const [snapshot, setSnapshot] = useState<EngineSnapshot>({
    phase: 'TITLE',
    nearbyStationId: null,
    activeStationId: null,
    visitedStationIds: [],
    collectedShardIds: [],
    totalShards: 5,
    fps: 60,
  });

  const t = TRANSLATIONS[language];

  const activeStation = useMemo(
    () => SKILL_STATIONS.find((s) => s.id === snapshot.activeStationId) ?? null,
    [snapshot.activeStationId]
  );

  // Sync language to localStorage, <html lang="...">, and Canvas engine
  useEffect(() => {
    window.localStorage.setItem(LANG_STORAGE_KEY, language);
    document.documentElement.lang = language;
    engineRef.current?.setLanguage(language);
  }, [language]);

  // Initialize Canvas Game Engine once
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const engine = new PortfolioGameEngine(canvas, audio, {
      onSnapshot: (snap) => setSnapshot(snap),
      onPhaseChange: (nextPhase) => setPhase(nextPhase),
      onOpenStation: () => {
        // Active station comes through snapshot
      },
      onAllVisited: () => setAllVisitedNotice(true),
      onAllShardsCollected: () => setAllShardsNotice(true),
    });

    engine.setLanguage(getInitialLanguage());
    engineRef.current = engine;
    engine.start();

    const onResize = () => engine.handleResize();
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      audio.destroy();
      engine.destroy();
      engineRef.current = null;
    };
  }, [audio]);

  // Resize canvas cleanly whenever switching back to Game View
  useEffect(() => {
    if (viewMode === 'GAME') {
      const id = window.requestAnimationFrame(() => engineRef.current?.handleResize());
      return () => window.cancelAnimationFrame(id);
    }
  }, [viewMode]);

  // Global keyboard bindings for gameplay
  useEffect(() => {
    if (viewMode !== 'GAME' || posterOpen) return;

    const setKey = (code: string, pressed: boolean): boolean => {
      const engine = engineRef.current;
      if (!engine) return false;
      switch (code) {
        case 'ArrowLeft':
        case 'KeyA':
          engine.setInput({ left: pressed });
          return true;
        case 'ArrowRight':
        case 'KeyD':
          engine.setInput({ right: pressed });
          return true;
        case 'ArrowUp':
        case 'KeyW':
          engine.setInput({ up: pressed });
          return true;
        case 'ArrowDown':
        case 'KeyS':
          engine.setInput({ down: pressed });
          return true;
        default:
          return false;
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (phase === 'TITLE' && (e.code === 'Enter' || e.code === 'Space')) {
        e.preventDefault();
        engineRef.current?.beginIntro();
        return;
      }

      if (setKey(e.code, true)) {
        if (phase === 'SANCTUM') e.preventDefault();
        return;
      }

      if (phase === 'SANCTUM' && (e.code === 'KeyE' || e.code === 'Space')) {
        e.preventDefault();
        if (snapshot.activeStationId) {
          engineRef.current?.clearActiveStation();
        } else {
          engineRef.current?.triggerInteract();
        }
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      setKey(e.code, false);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [viewMode, posterOpen, phase, snapshot.activeStationId]);

  const handleChangeLanguage = useCallback(
    (next: Language) => {
      audio.unlock();
      audio.playUiSwitch();
      setLanguage(next);
    },
    [audio]
  );

  const handleToggleSfx = useCallback(() => {
    const next = audio.toggle();
    setSfxEnabled(next);
  }, [audio]);

  const handleToggleBgm = useCallback(() => {
    const next = audio.toggleBgm();
    setBgmEnabled(next);
  }, [audio]);

  const handleToggleViewMode = useCallback(
    (next: ViewMode) => {
      audio.unlock();
      audio.playUiSwitch();
      setViewMode(next);
    },
    [audio]
  );

  const handleStart = useCallback(() => {
    engineRef.current?.beginIntro();
  }, []);

  const handleSkipToSkills = useCallback(() => {
    engineRef.current?.skipToSanctum();
  }, []);

  const handleMeetSkills = useCallback(() => {
    engineRef.current?.enterSanctum();
  }, []);

  const handleSelectStation = useCallback((stationId: SkillStationId) => {
    engineRef.current?.walkToStation(stationId);
  }, []);

  const handleTouchInput = useCallback((next: Partial<InputState>) => {
    engineRef.current?.setInput(next);
  }, []);

  return (
    <div className="min-h-screen h-screen flex flex-col overflow-hidden bg-[#141320]">
      <HudOverlay
        language={language}
        viewMode={viewMode}
        phase={phase}
        sfxEnabled={sfxEnabled}
        bgmEnabled={bgmEnabled}
        crtEnabled={crtEnabled}
        visitedCount={snapshot.visitedStationIds.length}
        totalStations={SKILL_STATIONS.length}
        shardCount={snapshot.collectedShardIds.length}
        totalShards={snapshot.totalShards}
        onChangeLanguage={handleChangeLanguage}
        onToggleViewMode={handleToggleViewMode}
        onToggleSfx={handleToggleSfx}
        onToggleBgm={handleToggleBgm}
        onToggleCrt={() => {
          audio.playBlip(540, 0.04, 'triangle', 0.03);
          setCrtEnabled((v) => !v);
        }}
        onOpenPoster={() => {
          audio.playBlip(620, 0.05, 'triangle', 0.035);
          setPosterOpen(true);
        }}
      />

      {/* Interactive 16-bit Game View (kept mounted so canvas state persists seamlessly) */}
      <div
        className={`relative flex-1 overflow-hidden ${viewMode === 'GAME' ? 'flex flex-col' : 'hidden'}`}
      >
        <div className="relative flex-1 w-full h-full overflow-hidden">
          <canvas
            ref={canvasRef}
            onClick={(e) => engineRef.current?.handleCanvasClick(e.clientX, e.clientY)}
            onPointerMove={(e) => {
              const hit = engineRef.current?.handlePointerMove(e.clientX, e.clientY) ?? false;
              if (hit !== pointerOnInteractive) setPointerOnInteractive(hit);
            }}
            onPointerLeave={() => setPointerOnInteractive(false)}
            className={`block w-full h-full pixelated ${
              phase === 'SANCTUM'
                ? pointerOnInteractive
                  ? 'cursor-pointer'
                  : 'cursor-crosshair'
                : 'cursor-default'
            }`}
          />

          {/* Subtle optional CRT scanlines + dusk vignette */}
          {crtEnabled && (
            <div
              className="pointer-events-none absolute inset-0 z-10 crt-scanlines crt-vignette opacity-60"
              aria-hidden="true"
            />
          )}

          {/* Phase: Title / Loading */}
          {phase === 'TITLE' && (
            <TitleScreen
              language={language}
              sfxEnabled={sfxEnabled}
              bgmEnabled={bgmEnabled}
              onStart={handleStart}
              onSkipToSkills={handleSkipToSkills}
              onToggleSfx={handleToggleSfx}
              onToggleBgm={handleToggleBgm}
              onOpenPoster={() => setPosterOpen(true)}
              onOpenResume={() => handleToggleViewMode('RESUME')}
            />
          )}

          {/* Phase: Intro Dialogue Box */}
          {phase === 'DIALOGUE' && (
            <DialogueBox language={language} audio={audio} onMeetSkills={handleMeetSkills} />
          )}

          {/* Phase: Skill Sanctum quick shrine nav + celebration notices */}
          {phase === 'SANCTUM' && (
            <div className="pointer-events-none absolute inset-x-0 top-3 sm:top-4 z-20 flex flex-col items-center gap-2 px-4">
              <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 pixel-panel px-2.5 py-1.5">
                {SKILL_STATIONS.map((station) => {
                  const visited = snapshot.visitedStationIds.includes(station.id);
                  const active = snapshot.activeStationId === station.id;
                  return (
                    <button
                      key={station.id}
                      type="button"
                      onClick={() => handleSelectStation(station.id)}
                      className={`cursor-pointer font-pixel text-[10px] px-2.5 py-1 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5d2a4] ${
                        active
                          ? 'bg-[#8c233b] text-[#fff8ee]'
                          : visited
                            ? 'text-[#f5d2a4] hover:bg-[#322943]'
                            : 'text-[#d6c8d8] hover:bg-[#2c243c] hover:text-[#fff6ea]'
                      }`}
                    >
                      {t.stations[station.id].label}
                    </button>
                  );
                })}
              </div>

              {(allVisitedNotice || allShardsNotice) && !activeStation && (
                <div className="pointer-events-auto pixel-panel px-4 py-2 flex flex-wrap items-center justify-center gap-3 text-xs">
                  <span className="font-pixel text-[11px] text-[#f5d2a4]">
                    {allShardsNotice && allVisitedNotice
                      ? `${t.sanctum.allExplored} · ${t.sanctum.allShards}`
                      : allShardsNotice
                        ? t.sanctum.allShards
                        : t.sanctum.allExplored}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleToggleViewMode('RESUME')}
                    className="cursor-pointer underline underline-offset-4 text-[#fff6ea] hover:text-[#f5d2a4]"
                  >
                    {t.sanctum.openQuickResume}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAllVisitedNotice(false);
                      setAllShardsNotice(false);
                    }}
                    className="cursor-pointer text-[#cbbcd1] hover:text-[#fff6ea]"
                  >
                    {t.sanctum.dismiss}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Subtle keyboard hint along bottom when no inspection card is open */}
          {phase === 'SANCTUM' && !activeStation && (
            <div className="hidden sm:flex pointer-events-none absolute inset-x-0 bottom-4 z-20 justify-center px-4">
              <div className="bg-[#171425]/82 border border-[#453a54] px-4 py-1.5 text-[11px] text-[#d6c8d8] text-center">
                {t.sanctum.controlsHint} · {t.sanctum.fpsLabel}{' '}
                <span className="font-mono tabular-nums text-[#e6a96c]">{snapshot.fps}</span>
              </div>
            </div>
          )}

          {/* Active Station Inspection Card */}
          {phase === 'SANCTUM' && activeStation && (
            <SkillInspectCard
              language={language}
              station={activeStation}
              visitedIds={snapshot.visitedStationIds}
              onClose={() => engineRef.current?.clearActiveStation()}
              onSelectStation={handleSelectStation}
            />
          )}

          {/* Mobile/touch movement controls when in Sanctum */}
          {phase === 'SANCTUM' && !activeStation && (
            <div className="absolute inset-x-0 bottom-0 z-20 pointer-events-none">
              <TouchControls
                language={language}
                onInputChange={handleTouchInput}
                onInteract={() => engineRef.current?.triggerInteract()}
                canInteract={snapshot.nearbyStationId !== null}
              />
            </div>
          )}
        </div>
      </div>

      {/* Accessible Recruiter / Quick Resume Mode */}
      {viewMode === 'RESUME' && (
        <RecruiterMode
          language={language}
          onReturnToGame={() => handleToggleViewMode('GAME')}
          onOpenPoster={() => setPosterOpen(true)}
        />
      )}

      {/* Fullscreen Hero Poster Modal */}
      {posterOpen && <PosterModal language={language} onClose={() => setPosterOpen(false)} />}
    </div>
  );
}
