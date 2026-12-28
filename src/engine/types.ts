import type { SkillStationId } from '../data/skills';

export type GamePhase =
  | 'TITLE'
  | 'INTRO_WALK'
  | 'INTRO_WAVE'
  | 'DIALOGUE'
  | 'TRANSITION'
  | 'SANCTUM';

export type ViewMode = 'GAME' | 'RESUME';

export type CharacterAnimState = 'idle' | 'walk_forward' | 'walk_side' | 'wave' | 'interact';

export type FacingDirection = 'front' | 'left' | 'right';

export interface PlayerState {
  x: number;
  y: number;
  depthScale: number;
  facing: FacingDirection;
  anim: CharacterAnimState;
  animTimer: number;
  targetX: number | null;
  targetY: number | null;
  pendingStationId: SkillStationId | null;
  stepTimer: number;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  kind: 'dust' | 'spark' | 'puff';
}

export interface FloatingText {
  x: number;
  y: number;
  vy: number;
  life: number;
  maxLife: number;
  text: string;
  color: string;
}

export interface SkillShard {
  id: string;
  x: number;
  y: number;
  color: string;
  collected: boolean;
  bobOffset: number;
}

export interface HorizonWindow {
  x: number;
  y: number;
  w: number;
  h: number;
  phase: number;
  speed: number;
  warm: boolean;
}

export interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
}

export interface StarDot {
  x: number;
  y: number;
  phase: number;
  speed: number;
  big: boolean;
}

export interface CloudDrift {
  x: number;
  y: number;
  width: number;
  height: number;
  speed: number;
}

export interface CameraState {
  x: number;
  targetX: number;
  shakeTime: number;
  shakeIntensity: number;
}

export interface InputState {
  left: boolean;
  right: boolean;
  up: boolean;
  down: boolean;
}

export interface EngineSnapshot {
  phase: GamePhase;
  nearbyStationId: SkillStationId | null;
  activeStationId: SkillStationId | null;
  visitedStationIds: SkillStationId[];
  collectedShardIds: string[];
  totalShards: number;
  fps: number;
}
