import { TRANSLATIONS, type Language } from '../data/i18n';
import { HERO_ASSETS } from '../data/profile';
import { SKILL_STATIONS, WORLD_CONFIG, type SkillStationId } from '../data/skills';
import { ChiptuneAudio } from './audioSynth';
import {
  clearAutoWalk,
  createInitialPlayer,
  findNearestStationId,
  updateSanctumPlayer,
} from './characterController';
import { drawHeroCharacter, drawSkillShard, drawSkillStation } from './spriteRenderer';
import type {
  CameraState,
  CloudDrift,
  EngineSnapshot,
  FloatingText,
  GamePhase,
  HorizonWindow,
  InputState,
  Particle,
  PlayerState,
  ShootingStar,
  SkillShard,
  StarDot,
} from './types';

/**
 * Core HTML5 Canvas game engine.
 * Renders onto an offscreen 480x270 16-bit virtual canvas and presents it
 * using crisp nearest-neighbor scaling with parallax layers, collectible
 * skill-shards, flickering Ulaanbaatar dusk windows, shooting stars,
 * ambient sparks, camera pan, and screen shake.
 */

export class PortfolioGameEngine {
  private displayCanvas: HTMLCanvasElement;
  private displayCtx: CanvasRenderingContext2D;
  private bufferCanvas: HTMLCanvasElement;
  private bctx: CanvasRenderingContext2D;

  private audio: ChiptuneAudio;
  private onSnapshot: (snap: EngineSnapshot) => void;
  private onPhaseChange: (phase: GamePhase) => void;
  private onOpenStation: (stationId: SkillStationId) => void;
  private onAllVisited: () => void;
  private onAllShardsCollected: () => void;

  private language: Language = 'en';
  private skyImg: HTMLImageElement | null = null;
  private skyLoaded = false;

  private rafId: number | null = null;
  private lastTimestamp = 0;
  private elapsed = 0;
  private phaseTimer = 0;

  private phase: GamePhase = 'TITLE';
  private player: PlayerState = createInitialPlayer();
  private camera: CameraState = { x: 0, targetX: 0, shakeTime: 0, shakeIntensity: 0 };
  private input: InputState = { left: false, right: false, up: false, down: false };

  private activeStationId: SkillStationId | null = null;
  private nearbyStationId: SkillStationId | null = null;
  private hoveredStationId: SkillStationId | null = null;
  private hoveredShardId: string | null = null;
  private visitedSet: Set<SkillStationId> = new Set();
  private celebratedAll = false;
  private celebratedAllShards = false;

  private shards: SkillShard[] = [];
  private floatingTexts: FloatingText[] = [];
  private particles: Particle[] = [];
  private stars: StarDot[] = [];
  private clouds: CloudDrift[] = [];
  private horizonWindows: HorizonWindow[] = [];
  private shootingStar: ShootingStar | null = null;
  private nextShootTimer = 4.5;

  private fpsCounter = 60;
  private fpsAccum = 0;
  private fpsFrames = 0;
  private snapshotTimer = 0;
  private transitionStartX = 0;

  private viewportScale = 1;
  private viewportOffsetX = 0;
  private viewportOffsetY = 0;

  constructor(
    canvas: HTMLCanvasElement,
    audio: ChiptuneAudio,
    callbacks: {
      onSnapshot: (snap: EngineSnapshot) => void;
      onPhaseChange: (phase: GamePhase) => void;
      onOpenStation: (stationId: SkillStationId) => void;
      onAllVisited: () => void;
      onAllShardsCollected: () => void;
    }
  ) {
    this.displayCanvas = canvas;
    const dctx = canvas.getContext('2d');
    if (!dctx) throw new Error('Could not initialize 2D display context');
    this.displayCtx = dctx;

    this.bufferCanvas = document.createElement('canvas');
    this.bufferCanvas.width = WORLD_CONFIG.virtualWidth;
    this.bufferCanvas.height = WORLD_CONFIG.virtualHeight;
    const bctx = this.bufferCanvas.getContext('2d');
    if (!bctx) throw new Error('Could not initialize virtual buffer context');
    this.bctx = bctx;
    this.bctx.imageSmoothingEnabled = false;

    this.audio = audio;
    this.onSnapshot = callbacks.onSnapshot;
    this.onPhaseChange = callbacks.onPhaseChange;
    this.onOpenStation = callbacks.onOpenStation;
    this.onAllVisited = callbacks.onAllVisited;
    this.onAllShardsCollected = callbacks.onAllShardsCollected;

    this.initShards();
    this.initAtmosphere();
    this.loadBackdrop();
    this.handleResize();
  }

  public setLanguage(lang: Language): void {
    this.language = lang;
  }

  private initShards(): void {
    this.shards = [
      { id: 'shard-1', x: 64, y: 214, color: '#e6a96c', collected: false, bobOffset: 0.2 },
      { id: 'shard-2', x: 172, y: 205, color: '#5fa8ab', collected: false, bobOffset: 1.4 },
      { id: 'shard-3', x: 292, y: 216, color: '#d9848f', collected: false, bobOffset: 2.6 },
      { id: 'shard-4', x: 412, y: 204, color: '#f2c179', collected: false, bobOffset: 3.9 },
      { id: 'shard-5', x: 528, y: 215, color: '#98a6d4', collected: false, bobOffset: 5.1 },
    ];
  }

  private initAtmosphere(): void {
    this.stars = Array.from({ length: 42 }, (_, i) => ({
      x: (i * 73 + 29) % WORLD_CONFIG.virtualWidth,
      y: 6 + ((i * 37) % 88),
      phase: i * 0.7,
      speed: 1.3 + (i % 5) * 0.45,
      big: i % 6 === 0,
    }));

    this.clouds = [
      { x: 30, y: 58, width: 68, height: 12, speed: 4.5 },
      { x: 210, y: 42, width: 92, height: 14, speed: 3.1 },
      { x: 390, y: 74, width: 74, height: 10, speed: 5.2 },
    ];

    // Subtle distant flickering windows aligned to the Ulaanbaatar dusk skyline
    this.horizonWindows = [];
    for (let i = 0; i < 38; i++) {
      const sideCluster = i < 20 ? 12 + (i * 19) % 190 : 300 + ((i - 20) * 21) % 195;
      this.horizonWindows.push({
        x: sideCluster,
        y: 152 + ((i * 13) % 28),
        w: i % 4 === 0 ? 3 : 2,
        h: 2,
        phase: i * 0.9,
        speed: 0.7 + (i % 4) * 0.35,
        warm: i % 5 !== 0,
      });
    }

    // Living dusk dust motes & subtle spark specks
    this.particles = Array.from({ length: 34 }, (_, i) => ({
      x: (i * 53) % WORLD_CONFIG.worldWidth,
      y: 42 + ((i * 41) % 185),
      vx: -4 + (i % 3) * 3,
      vy: -6 - (i % 4) * 2,
      life: 1 + (i % 5),
      maxLife: 4 + (i % 4),
      size: i % 5 === 0 ? 2 : 1,
      color: i % 4 === 0 ? '#fff0cf' : i % 2 === 0 ? '#f5d2a4' : '#e6a96c',
      kind: 'dust',
    }));
  }

  private loadBackdrop(): void {
    const img = new Image();
    img.src = HERO_ASSETS.skyBackdrop;
    img.onload = () => {
      this.skyImg = img;
      this.skyLoaded = true;
    };
  }

  public start(): void {
    if (this.rafId !== null) return;
    this.lastTimestamp = performance.now();
    const tick = (now: number) => {
      const rawDt = (now - this.lastTimestamp) / 1000;
      this.lastTimestamp = now;
      const dt = Math.min(rawDt, 0.05);

      this.update(dt);
      this.render();

      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  public destroy(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  public handleResize(): void {
    const parent = this.displayCanvas.parentElement;
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(320, Math.floor(rect.width));
    const h = Math.max(200, Math.floor(rect.height));

    this.displayCanvas.width = Math.floor(w * dpr);
    this.displayCanvas.height = Math.floor(h * dpr);
    this.displayCanvas.style.width = `${w}px`;
    this.displayCanvas.style.height = `${h}px`;
    this.displayCtx.imageSmoothingEnabled = false;
  }

  public setPhase(next: GamePhase): void {
    this.phase = next;
    this.phaseTimer = 0;
    this.audio.setBgmDuck(next === 'DIALOGUE');
    this.onPhaseChange(next);
    this.emitSnapshot();
  }

  public beginIntro(): void {
    this.audio.playStartFanfare();
    this.player = createInitialPlayer();
    this.player.x = WORLD_CONFIG.virtualWidth / 2;
    this.player.y = 166;
    this.player.depthScale = 0.48;
    this.player.facing = 'front';
    this.player.anim = 'walk_forward';
    this.camera.x = 0;
    this.camera.targetX = 0;
    this.activeStationId = null;
    this.setPhase('INTRO_WALK');
  }

  public enterSanctum(): void {
    this.audio.playTransition();
    this.activeStationId = null;
    this.player.x = 92;
    this.player.y = WORLD_CONFIG.defaultPlayerY;
    this.player.depthScale = 1.06;
    this.player.facing = 'right';
    this.player.anim = 'idle';
    this.transitionStartX = this.camera.x;
    this.camera.targetX = 0;
    this.setPhase('TRANSITION');
  }

  public skipToSanctum(): void {
    this.audio.unlock();
    if (this.audio.isBgmEnabled()) {
      this.audio.startBgm();
    }
    this.player.x = 112;
    this.player.y = WORLD_CONFIG.defaultPlayerY;
    this.player.depthScale = 1.06;
    this.player.facing = 'front';
    this.player.anim = 'idle';
    this.camera.x = 0;
    this.camera.targetX = 0;
    this.setPhase('SANCTUM');
  }

  public setInput(next: Partial<InputState>): void {
    this.input = { ...this.input, ...next };
  }

  public clearActiveStation(): void {
    this.activeStationId = null;
    this.emitSnapshot();
  }

  public triggerInteract(): void {
    if (this.phase !== 'SANCTUM') return;
    const near = findNearestStationId(this.player);
    if (near) {
      this.activateStation(near);
    }
  }

  public walkToStation(stationId: SkillStationId): void {
    if (this.phase !== 'SANCTUM') return;
    const target = SKILL_STATIONS.find((s) => s.id === stationId);
    if (!target) return;
    this.audio.playBlip(490, 0.04, 'triangle', 0.03);
    this.activeStationId = null;
    this.player.targetX = target.worldX;
    this.player.targetY = WORLD_CONFIG.defaultPlayerY;
    this.player.pendingStationId = stationId;
    this.spawnBurst(target.worldX, WORLD_CONFIG.floorTopY - 2, target.accentColor, 6);
  }

  public handleCanvasClick(clientX: number, clientY: number): void {
    if (this.phase !== 'SANCTUM') return;
    const vPos = this.screenToVirtual(clientX, clientY);
    if (!vPos) return;
    const worldX = vPos.x + this.camera.x;
    const worldY = vPos.y;

    // Clicking an uncollected skill shard auto-walks right to collect it
    for (const shard of this.shards) {
      if (shard.collected) continue;
      if (Math.abs(worldX - shard.x) <= 16 && Math.abs(worldY - (shard.y - 10)) <= 20) {
        this.audio.playBlip(587.33, 0.04, 'triangle', 0.03);
        this.activeStationId = null;
        this.player.targetX = shard.x;
        this.player.targetY = shard.y;
        this.player.pendingStationId = null;
        return;
      }
    }

    // Check if clicking near any skill shrine sprite/pedestal
    for (const station of SKILL_STATIONS) {
      if (Math.abs(worldX - station.worldX) <= 32 && worldY >= 96 && worldY <= 232) {
        if (Math.abs(this.player.x - station.worldX) <= WORLD_CONFIG.interactDistance) {
          this.activateStation(station.id);
        } else {
          this.walkToStation(station.id);
        }
        return;
      }
    }

    // Otherwise auto-walk to clicked terrace spot
    if (worldY >= 150 && worldY <= 255) {
      this.audio.playBlip(390, 0.035, 'triangle', 0.025);
      this.activeStationId = null;
      this.player.targetX = Math.max(36, Math.min(WORLD_CONFIG.worldWidth - 36, worldX));
      this.player.targetY = Math.max(
        WORLD_CONFIG.floorTopY,
        Math.min(WORLD_CONFIG.floorBottomY, worldY)
      );
      this.player.pendingStationId = null;
      this.spawnBurst(this.player.targetX, this.player.targetY, '#f5d2a4', 4);
      this.emitSnapshot();
    }
  }

  public handlePointerMove(clientX: number, clientY: number): boolean {
    if (this.phase !== 'SANCTUM') {
      this.hoveredStationId = null;
      this.hoveredShardId = null;
      return false;
    }
    const vPos = this.screenToVirtual(clientX, clientY);
    if (!vPos) return false;
    const worldX = vPos.x + this.camera.x;
    const worldY = vPos.y;

    let hitShard: string | null = null;
    for (const shard of this.shards) {
      if (shard.collected) continue;
      if (Math.abs(worldX - shard.x) <= 16 && Math.abs(worldY - (shard.y - 10)) <= 20) {
        hitShard = shard.id;
        break;
      }
    }
    this.hoveredShardId = hitShard;

    let hitStation: SkillStationId | null = null;
    for (const station of SKILL_STATIONS) {
      if (Math.abs(worldX - station.worldX) <= 32 && worldY >= 96 && worldY <= 232) {
        hitStation = station.id;
        break;
      }
    }
    this.hoveredStationId = hitStation;
    return hitShard !== null || hitStation !== null;
  }

  private screenToVirtual(clientX: number, clientY: number): { x: number; y: number } | null {
    const rect = this.displayCanvas.getBoundingClientRect();
    const dpr = this.displayCanvas.width / Math.max(1, rect.width);
    const px = (clientX - rect.left) * dpr;
    const py = (clientY - rect.top) * dpr;
    const vx = (px - this.viewportOffsetX) / this.viewportScale;
    const vy = (py - this.viewportOffsetY) / this.viewportScale;
    if (vx < 0 || vy < 0 || vx > WORLD_CONFIG.virtualWidth || vy > WORLD_CONFIG.virtualHeight) {
      return null;
    }
    return { x: vx, y: vy };
  }

  private activateStation(stationId: SkillStationId): void {
    const station = SKILL_STATIONS.find((s) => s.id === stationId);
    if (!station) return;
    this.activeStationId = stationId;
    this.player.anim = 'interact';
    this.player.animTimer = 0.48;
    this.player.facing = 'front';
    clearAutoWalk(this.player);

    this.triggerShake(0.18, 2.2);
    this.spawnBurst(station.worldX, WORLD_CONFIG.floorTopY - 38, station.accentColor, 14);
    this.audio.playShrineInspect();

    const wasNew = !this.visitedSet.has(stationId);
    this.visitedSet.add(stationId);
    this.onOpenStation(stationId);

    if (wasNew && this.visitedSet.size === SKILL_STATIONS.length && !this.celebratedAll) {
      this.celebratedAll = true;
      window.setTimeout(() => {
        this.audio.playAllVisitedChime();
        this.onAllVisited();
      }, 420);
    }

    this.emitSnapshot();
  }

  private checkShardCollisions(): void {
    for (const shard of this.shards) {
      if (shard.collected) continue;
      const dist = Math.hypot(this.player.x - shard.x, this.player.y - shard.y);
      if (dist <= 22) {
        shard.collected = true;
        this.audio.playShardPickup();
        this.triggerShake(0.1, 1.4);
        this.spawnBurst(shard.x, shard.y - 12, shard.color, 12);
        this.spawnBurst(shard.x, shard.y - 12, '#fff6df', 6);
        this.floatingTexts.push({
          x: shard.x,
          y: shard.y - 24,
          vy: -20,
          life: 1.05,
          maxLife: 1.05,
          text: TRANSLATIONS[this.language].sanctum.shardPop,
          color: '#fff3cf',
        });

        const collectedCount = this.shards.filter((s) => s.collected).length;
        if (collectedCount === this.shards.length && !this.celebratedAllShards) {
          this.celebratedAllShards = true;
          window.setTimeout(() => {
            this.audio.playAllVisitedChime();
            this.onAllShardsCollected();
          }, 260);
        }
        this.emitSnapshot();
      }
    }
  }

  private triggerShake(duration: number, intensity: number): void {
    this.camera.shakeTime = Math.max(this.camera.shakeTime, duration);
    this.camera.shakeIntensity = Math.max(this.camera.shakeIntensity, intensity);
  }

  private spawnBurst(x: number, y: number, color: string, count: number): void {
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const spd = 22 + Math.random() * 44;
      this.particles.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 12,
        life: 0.45 + Math.random() * 0.35,
        maxLife: 0.8,
        size: i % 3 === 0 ? 2 : 1,
        color,
        kind: 'spark',
      });
    }
  }

  private spawnStepPuff(x: number, y: number): void {
    this.particles.push({
      x: x + (Math.random() - 0.5) * 6,
      y: y - 1,
      vx: (Math.random() - 0.5) * 14,
      vy: -8 - Math.random() * 8,
      life: 0.32,
      maxLife: 0.32,
      size: 2,
      color: '#c9b7a8',
      kind: 'puff',
    });
  }

  private update(dt: number): void {
    this.elapsed += dt;
    this.phaseTimer += dt;

    // FPS estimate
    this.fpsAccum += dt;
    this.fpsFrames += 1;
    if (this.fpsAccum >= 0.5) {
      this.fpsCounter = Math.round(this.fpsFrames / this.fpsAccum);
      this.fpsAccum = 0;
      this.fpsFrames = 0;
    }

    // Drifting clouds
    for (const c of this.clouds) {
      c.x += c.speed * dt;
      if (c.x > WORLD_CONFIG.virtualWidth + 20) c.x = -c.width - 10;
    }

    // Occasional distant shooting star across twilight Ulaanbaatar sky
    if (this.shootingStar) {
      this.shootingStar.x += this.shootingStar.vx * dt;
      this.shootingStar.y += this.shootingStar.vy * dt;
      this.shootingStar.life -= dt;
      if (this.shootingStar.life <= 0) {
        this.shootingStar = null;
      }
    } else {
      this.nextShootTimer -= dt;
      if (this.nextShootTimer <= 0) {
        this.nextShootTimer = 7 + Math.random() * 8;
        this.shootingStar = {
          x: 60 + Math.random() * 280,
          y: 12 + Math.random() * 34,
          vx: 115 + Math.random() * 45,
          vy: 36 + Math.random() * 22,
          life: 0.72,
          maxLife: 0.72,
        };
      }
    }

    // Particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.kind === 'dust') {
        if (p.life <= 0 || p.y < 22) {
          p.x = Math.random() * WORLD_CONFIG.worldWidth;
          p.y = WORLD_CONFIG.floorBottomY - Math.random() * 110;
          p.life = 3 + Math.random() * 3;
          p.maxLife = p.life;
        }
      } else if (p.life <= 0) {
        this.particles.splice(i, 1);
      }
    }

    // Floating pickup text
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const ft = this.floatingTexts[i];
      ft.y += ft.vy * dt;
      ft.life -= dt;
      if (ft.life <= 0) {
        this.floatingTexts.splice(i, 1);
      }
    }

    // Screen shake decay
    if (this.camera.shakeTime > 0) {
      this.camera.shakeTime = Math.max(0, this.camera.shakeTime - dt);
    }

    // Phase-specific simulation
    if (this.phase === 'INTRO_WALK') {
      const dur = 1.95;
      const t = Math.min(1, this.phaseTimer / dur);
      const eased = 1 - Math.pow(1 - t, 2.2);
      this.player.x = WORLD_CONFIG.virtualWidth / 2;
      this.player.y = 166 + eased * 32;
      this.player.depthScale = 0.48 + eased * 1.16;
      this.player.anim = 'walk_forward';
      this.player.facing = 'front';
      this.player.stepTimer += dt;
      if (this.player.stepTimer >= 0.28) {
        this.player.stepTimer = 0;
        this.audio.playStep(true);
        this.spawnStepPuff(this.player.x, this.player.y);
      }
      if (t >= 1) {
        this.player.anim = 'wave';
        this.player.stepTimer = 0;
        this.audio.playWave();
        this.spawnBurst(this.player.x + 16, this.player.y - 42, '#f5d2a4', 8);
        this.setPhase('INTRO_WAVE');
      }
    } else if (this.phase === 'INTRO_WAVE') {
      this.player.anim = 'wave';
      this.player.facing = 'front';
      if (this.phaseTimer >= 1.25) {
        this.setPhase('DIALOGUE');
      }
    } else if (this.phase === 'DIALOGUE') {
      this.player.anim = this.phaseTimer < 0.8 ? 'wave' : 'idle';
      this.player.facing = 'front';
    } else if (this.phase === 'TRANSITION') {
      const dur = 0.9;
      const t = Math.min(1, this.phaseTimer / dur);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      this.camera.x = this.transitionStartX + (this.camera.targetX - this.transitionStartX) * eased;
      if (t >= 1) {
        this.setPhase('SANCTUM');
      }
    } else if (this.phase === 'SANCTUM') {
      updateSanctumPlayer(this.player, this.input, dt, {
        onStep: () => {
          this.audio.playStep(false);
          this.spawnStepPuff(this.player.x, this.player.y);
        },
        onArriveStation: (stationId) => this.activateStation(stationId),
      });

      this.checkShardCollisions();

      const maxCamX = WORLD_CONFIG.worldWidth - WORLD_CONFIG.virtualWidth;
      this.camera.targetX = Math.max(
        0,
        Math.min(maxCamX, this.player.x - WORLD_CONFIG.virtualWidth / 2)
      );
      this.camera.x += (this.camera.targetX - this.camera.x) * Math.min(1, dt * 6.5);

      const nextNear = findNearestStationId(this.player);
      if (nextNear !== this.nearbyStationId) {
        this.nearbyStationId = nextNear;
        this.emitSnapshot();
      }
    }

    this.snapshotTimer += dt;
    if (this.snapshotTimer >= 0.45) {
      this.snapshotTimer = 0;
      this.emitSnapshot();
    }
  }

  private emitSnapshot(): void {
    this.onSnapshot({
      phase: this.phase,
      nearbyStationId: this.nearbyStationId,
      activeStationId: this.activeStationId,
      visitedStationIds: Array.from(this.visitedSet),
      collectedShardIds: this.shards.filter((s) => s.collected).map((s) => s.id),
      totalShards: this.shards.length,
      fps: this.fpsCounter,
    });
  }

  private render(): void {
    const ctx = this.bctx;
    const VW = WORLD_CONFIG.virtualWidth;
    const VH = WORLD_CONFIG.virtualHeight;

    ctx.clearRect(0, 0, VW, VH);

    const shakeX =
      this.camera.shakeTime > 0
        ? Math.round((Math.random() - 0.5) * 2 * this.camera.shakeIntensity)
        : 0;
    const shakeY =
      this.camera.shakeTime > 0
        ? Math.round((Math.random() - 0.5) * 2 * this.camera.shakeIntensity)
        : 0;

    const camX = Math.round(this.camera.x) + shakeX;

    // 1. Far sky & dusk horizon backdrop
    this.renderSkyBackdrop(ctx, VW, VH, camX);

    // 2. Twinkling pixel stars, shooting star, distant flickering windows & clouds
    this.renderSkyDetails(ctx, camX);

    // 3. Mid-ground parallax pine hills & cozy ridge silhouette
    this.renderMidgroundHills(ctx, VW, camX);

    if (
      this.phase === 'TITLE' ||
      this.phase === 'INTRO_WALK' ||
      this.phase === 'INTRO_WAVE' ||
      this.phase === 'DIALOGUE'
    ) {
      this.renderIntroPerspectiveLane(ctx, VW, VH);
      if (this.phase !== 'TITLE') {
        drawHeroCharacter(
          ctx,
          this.player.x + shakeX,
          this.player.y + shakeY,
          this.player.depthScale,
          this.player.anim,
          this.player.facing,
          this.elapsed
        );
      }
      this.renderParticles(ctx, 0, shakeY);
    } else {
      const fadeOverlay =
        this.phase === 'TRANSITION' ? Math.sin(Math.min(1, this.phaseTimer / 0.9) * Math.PI) * 0.65 : 0;

      this.renderSanctumCourtyard(ctx, camX, shakeY);

      ctx.save();
      ctx.translate(-camX, shakeY);

      const stationCopy = TRANSLATIONS[this.language].stations;
      const isMn = this.language === 'mn';

      // Draw all 5 animated Skill Sanctum stations
      for (const station of SKILL_STATIONS) {
        drawSkillStation(
          ctx,
          station,
          WORLD_CONFIG.floorTopY + 4,
          this.elapsed,
          this.nearbyStationId === station.id || this.hoveredStationId === station.id,
          this.activeStationId === station.id,
          this.visitedSet.has(station.id),
          stationCopy[station.id].shortLabel,
          isMn
        );
      }

      // Draw uncollected pixel skill-shards along the path
      for (const shard of this.shards) {
        if (shard.collected) continue;
        drawSkillShard(
          ctx,
          shard.x,
          shard.y,
          this.hoveredShardId === shard.id ? '#fff4d4' : shard.color,
          this.elapsed,
          shard.bobOffset
        );
      }

      // Draw hero character along 2.5D terrace
      drawHeroCharacter(
        ctx,
        this.player.x,
        this.player.y,
        this.player.depthScale,
        this.player.anim,
        this.player.facing,
        this.elapsed
      );

      // World particles (sparks, puffs, dust)
      this.renderParticles(ctx, 0, 0);

      // Floating coin/shard pickup text
      this.renderFloatingTexts(ctx, isMn);

      ctx.restore();

      if (fadeOverlay > 0.01) {
        ctx.fillStyle = `rgba(20, 16, 30, ${fadeOverlay.toFixed(2)})`;
        ctx.fillRect(0, 0, VW, VH);
      }
    }

    // Subtle warm dusk bottom vignette inside buffer
    const vig = ctx.createLinearGradient(0, VH - 48, 0, VH);
    vig.addColorStop(0, 'rgba(15, 11, 22, 0)');
    vig.addColorStop(1, 'rgba(15, 11, 22, 0.72)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, VH - 48, VW, 48);

    // Blit virtual buffer onto display canvas with crisp nearest-neighbor scaling
    const dctx = this.displayCtx;
    const DW = this.displayCanvas.width;
    const DH = this.displayCanvas.height;

    dctx.fillStyle = '#141320';
    dctx.fillRect(0, 0, DW, DH);
    dctx.imageSmoothingEnabled = false;

    const scaleX = DW / VW;
    const scaleY = DH / VH;
    const scale = Math.max(scaleX, scaleY);
    const drawW = Math.round(VW * scale);
    const drawH = Math.round(VH * scale);
    const offsetX = Math.round((DW - drawW) / 2);
    const offsetY = Math.round((DH - drawH) / 2);

    this.viewportScale = scale;
    this.viewportOffsetX = offsetX;
    this.viewportOffsetY = offsetY;

    dctx.drawImage(this.bufferCanvas, offsetX, offsetY, drawW, drawH);
  }

  private renderSkyBackdrop(
    ctx: CanvasRenderingContext2D,
    VW: number,
    VH: number,
    camX: number
  ): void {
    if (this.skyLoaded && this.skyImg) {
      const parallax = Math.round(camX * 0.14);
      const drawW = VW + 64;
      ctx.drawImage(this.skyImg, -parallax, 0, drawW, Math.round(VH * 0.82));
      ctx.fillStyle = '#1a1524';
      ctx.fillRect(0, Math.round(VH * 0.82) - 4, VW, VH);
    } else {
      const bands = ['#2a2c44', '#403651', '#614658', '#986066', '#d6976c', '#ecc08a'];
      const bandH = 26;
      bands.forEach((c, i) => {
        ctx.fillStyle = c;
        ctx.fillRect(0, i * bandH, VW, bandH + 1);
      });
      ctx.fillStyle = '#1e192b';
      ctx.fillRect(0, 156, VW, VH - 156);
    }

    // Gentle breathing warm amber horizon glow pulse
    const pulse = 0.08 + (Math.sin(this.elapsed * 0.9) + 1) * 0.03;
    const hGlow = ctx.createLinearGradient(0, 92, 0, 166);
    hGlow.addColorStop(0, 'rgba(230, 169, 108, 0)');
    hGlow.addColorStop(1, `rgba(245, 200, 138, ${pulse.toFixed(3)})`);
    ctx.fillStyle = hGlow;
    ctx.fillRect(0, 92, VW, 74);
  }

  private renderSkyDetails(ctx: CanvasRenderingContext2D, camX: number): void {
    const pxOff = Math.round(camX * 0.12);
    for (const s of this.stars) {
      const twinkle = Math.sin(this.elapsed * s.speed + s.phase);
      if (twinkle < -0.2) continue;
      const sx =
        (((s.x - pxOff) % WORLD_CONFIG.virtualWidth) + WORLD_CONFIG.virtualWidth) %
        WORLD_CONFIG.virtualWidth;
      ctx.fillStyle = twinkle > 0.5 ? '#fff4d9' : '#d5b9be';
      if (s.big && twinkle > 0.55) {
        ctx.fillRect(sx - 1, s.y, 3, 1);
        ctx.fillRect(sx, s.y - 1, 1, 3);
      } else {
        ctx.fillRect(sx, s.y, 1, 1);
      }
    }

    // Distant shooting star streak
    if (this.shootingStar) {
      const st = this.shootingStar;
      const alpha = Math.max(0, st.life / st.maxLife);
      ctx.globalAlpha = alpha * 0.9;
      for (let t = 0; t < 6; t++) {
        ctx.fillStyle = t === 0 ? '#fff9e6' : '#e6a96c';
        ctx.fillRect(Math.round(st.x - t * 3), Math.round(st.y - t * 1.1), t === 0 ? 2 : 1, 1);
      }
      ctx.globalAlpha = 1;
    }

    // Subtle distant glowing windows twinkling gently across the Ulaanbaatar skyline
    const winOff = Math.round(camX * 0.14);
    for (const win of this.horizonWindows) {
      const glowWave = Math.sin(this.elapsed * win.speed + win.phase);
      if (glowWave < -0.35) continue;
      const wx = Math.round(win.x - winOff);
      if (wx < -4 || wx > WORLD_CONFIG.virtualWidth + 4) continue;
      ctx.fillStyle = win.warm
        ? glowWave > 0.45
          ? 'rgba(255, 224, 158, 0.85)'
          : 'rgba(230, 169, 108, 0.55)'
        : 'rgba(173, 214, 214, 0.5)';
      ctx.fillRect(wx, win.y, win.w, win.h);
    }

    // Soft pixel clouds drifting in dusk light
    const cOff = Math.round(camX * 0.18);
    for (const c of this.clouds) {
      const cx = Math.round(c.x - cOff);
      ctx.fillStyle = 'rgba(244, 198, 158, 0.2)';
      ctx.fillRect(cx + 8, c.y, c.width - 16, 4);
      ctx.fillRect(cx, c.y + 4, c.width, c.height - 4);
      ctx.fillStyle = 'rgba(130, 82, 92, 0.2)';
      ctx.fillRect(cx + 4, c.y + c.height - 3, c.width - 8, 3);
    }
  }

  private renderMidgroundHills(ctx: CanvasRenderingContext2D, VW: number, camX: number): void {
    const shift = Math.round(camX * 0.35);
    ctx.fillStyle = '#241c2c';
    ctx.fillRect(0, 166, VW, 26);

    for (let i = -2; i < 36; i++) {
      const tx = i * 26 - (shift % 26);
      const h = 10 + ((i * 19) % 10);
      ctx.fillStyle = '#2d2031';
      ctx.fillRect(tx, 168 - h, 4, h);
      ctx.fillRect(tx - 3, 168 - Math.floor(h * 0.65), 10, Math.floor(h * 0.45));
      ctx.fillRect(tx - 5, 168 - Math.floor(h * 0.35), 14, Math.floor(h * 0.35));
    }
  }

  private renderIntroPerspectiveLane(
    ctx: CanvasRenderingContext2D,
    VW: number,
    VH: number
  ): void {
    ctx.fillStyle = '#231b2c';
    ctx.fillRect(0, 168, VW, VH - 168);

    const topY = 168;
    const botY = VH;
    const steps = 18;
    for (let i = 0; i < steps; i++) {
      const r0 = i / steps;
      const r1 = (i + 1) / steps;
      const y0 = Math.round(topY + r0 * (botY - topY));
      const y1 = Math.round(topY + r1 * (botY - topY));
      const halfW = Math.round(18 + Math.pow(r0, 1.35) * 165);
      ctx.fillStyle = i % 2 === 0 ? '#3a3047' : '#32293e';
      ctx.fillRect(VW / 2 - halfW, y0, halfW * 2, y1 - y0 + 1);
      ctx.fillStyle = i % 2 === 0 ? '#6e586d' : '#53445a';
      ctx.fillRect(VW / 2 - halfW, y0, 4, y1 - y0);
      ctx.fillRect(VW / 2 + halfW - 4, y0, 4, y1 - y0);
    }

    const lanternPositions = [0.22, 0.56];
    for (const r of lanternPositions) {
      const ly = Math.round(topY + r * (botY - topY));
      const offset = Math.round(28 + Math.pow(r, 1.35) * 168);
      const scale = 0.65 + r * 0.7;
      for (const side of [-1, 1]) {
        const lx = Math.round(VW / 2 + side * offset);
        const pw = Math.round(4 * scale);
        const ph = Math.round(22 * scale);
        ctx.fillStyle = '#1b1424';
        ctx.fillRect(lx - pw / 2, ly - ph, pw, ph);
        const flicker = Math.sin(this.elapsed * 5 + lx) > 0 ? '#f5d2a4' : '#e6a96c';
        ctx.fillStyle = flicker;
        ctx.fillRect(lx - pw, ly - ph - pw, pw * 2, pw * 1.4);
        const glow = ctx.createRadialGradient(lx, ly - ph, 2, lx, ly - ph, 24 * scale);
        glow.addColorStop(0, 'rgba(245, 210, 164, 0.35)');
        glow.addColorStop(1, 'rgba(245, 210, 164, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(lx - 24 * scale, ly - ph - 24 * scale, 48 * scale, 48 * scale);
      }
    }
  }

  private renderSanctumCourtyard(
    ctx: CanvasRenderingContext2D,
    camX: number,
    shakeY: number
  ): void {
    const VW = WORLD_CONFIG.virtualWidth;
    const VH = WORLD_CONFIG.virtualHeight;
    const fTop = WORLD_CONFIG.floorTopY + shakeY;

    ctx.fillStyle = '#292136';
    ctx.fillRect(0, fTop - 22, VW, 22);
    ctx.fillStyle = '#473a58';
    ctx.fillRect(0, fTop - 24, VW, 3);

    ctx.save();
    ctx.translate(-camX, shakeY);
    for (let lx = 52; lx < WORLD_CONFIG.worldWidth; lx += 120) {
      ctx.fillStyle = '#20182b';
      ctx.fillRect(lx - 2, WORLD_CONFIG.floorTopY - 36, 4, 24);
      const glow = ctx.createRadialGradient(lx, WORLD_CONFIG.floorTopY - 36, 1, lx, WORLD_CONFIG.floorTopY - 36, 22);
      glow.addColorStop(0, 'rgba(245, 210, 164, 0.42)');
      glow.addColorStop(1, 'rgba(245, 210, 164, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(lx - 22, WORLD_CONFIG.floorTopY - 58, 44, 44);
      ctx.fillStyle = Math.sin(this.elapsed * 4 + lx) > -0.2 ? '#f5d2a4' : '#e6a96c';
      ctx.fillRect(lx - 3, WORLD_CONFIG.floorTopY - 39, 6, 5);
    }

    ctx.fillStyle = '#332b40';
    ctx.fillRect(0, WORLD_CONFIG.floorTopY, WORLD_CONFIG.worldWidth, VH - WORLD_CONFIG.floorTopY + 12);

    for (let row = 0; row < 5; row++) {
      const ry = WORLD_CONFIG.floorTopY + row * 12;
      const offset = row % 2 === 0 ? 0 : 12;
      for (let rx = -12; rx < WORLD_CONFIG.worldWidth + 12; rx += 24) {
        ctx.fillStyle = (rx + row * 7) % 3 === 0 ? '#3e344d' : '#362d44';
        ctx.fillRect(rx + offset + 1, ry + 1, 22, 10);
        if (row === 0) {
          ctx.fillStyle = '#6d5c78';
          ctx.fillRect(rx + offset + 1, ry, 22, 1);
        }
      }
    }

    ctx.fillStyle = '#221c2e';
    ctx.fillRect(0, WORLD_CONFIG.floorBottomY + 12, WORLD_CONFIG.worldWidth, 44);

    if (this.player.targetX !== null && this.player.pendingStationId === null) {
      const pulse = Math.floor(this.elapsed * 6) % 2 === 0 ? 6 : 8;
      ctx.fillStyle = 'rgba(245, 210, 164, 0.55)';
      ctx.fillRect(
        Math.round(this.player.targetX - pulse / 2),
        Math.round((this.player.targetY ?? WORLD_CONFIG.defaultPlayerY) - 2),
        pulse,
        2
      );
    }

    ctx.restore();
  }

  private renderParticles(ctx: CanvasRenderingContext2D, offsetX: number, offsetY: number): void {
    for (const p of this.particles) {
      const alpha = Math.max(0, Math.min(1, p.life / p.maxLife));
      ctx.globalAlpha = p.kind === 'dust' ? alpha * 0.5 : alpha;
      ctx.fillStyle = p.color;
      ctx.fillRect(Math.round(p.x + offsetX), Math.round(p.y + offsetY), p.size, p.size);
    }
    ctx.globalAlpha = 1;
  }

  private renderFloatingTexts(ctx: CanvasRenderingContext2D, useCyrillicFont: boolean): void {
    ctx.font = useCyrillicFont
      ? 'bold 8px "Pixelify Sans", "Manrope", monospace'
      : 'bold 7px "Silkscreen", "Pixelify Sans", monospace';
    ctx.textAlign = 'center';
    for (const ft of this.floatingTexts) {
      const alpha = Math.max(0, Math.min(1, ft.life / ft.maxLife));
      ctx.globalAlpha = alpha;
      ctx.fillStyle = '#181322';
      ctx.fillText(ft.text, Math.round(ft.x) + 1, Math.round(ft.y) + 1);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, Math.round(ft.x), Math.round(ft.y));
    }
    ctx.globalAlpha = 1;
  }
}
