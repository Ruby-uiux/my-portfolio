import { SKILL_STATIONS, WORLD_CONFIG, type SkillStationId } from '../data/skills';
import type { InputState, PlayerState } from './types';

/**
 * Character movement controller and animation state machine.
 * Handles both keyboard (WASD / Arrows) and click/touch auto-walk targets.
 */

export function createInitialPlayer(): PlayerState {
  return {
    x: WORLD_CONFIG.virtualWidth / 2,
    y: 170, // starts back near the dusk horizon path
    depthScale: 0.45,
    facing: 'front',
    anim: 'idle',
    animTimer: 0,
    targetX: null,
    targetY: null,
    pendingStationId: null,
    stepTimer: 0,
  };
}

export function clearAutoWalk(player: PlayerState): void {
  player.targetX = null;
  player.targetY = null;
  player.pendingStationId = null;
}

export function findNearestStationId(player: PlayerState): SkillStationId | null {
  let closestId: SkillStationId | null = null;
  let closestDist: number = WORLD_CONFIG.interactDistance;

  for (const station of SKILL_STATIONS) {
    const dx = Math.abs(player.x - station.worldX);
    if (dx <= closestDist) {
      closestDist = dx;
      closestId = station.id;
    }
  }
  return closestId;
}

export function updateSanctumPlayer(
  player: PlayerState,
  input: InputState,
  dt: number,
  callbacks: {
    onStep: () => void;
    onArriveStation: (stationId: SkillStationId) => void;
  }
): void {
  let moveX = 0;
  let moveY = 0;

  if (input.left) moveX -= 1;
  if (input.right) moveX += 1;
  if (input.up) moveY -= 1;
  if (input.down) moveY += 1;

  // Manual keyboard input cancels click-to-walk target
  if (moveX !== 0 || moveY !== 0) {
    clearAutoWalk(player);
  } else if (player.targetX !== null) {
    const dx = player.targetX - player.x;
    const dy = (player.targetY ?? WORLD_CONFIG.defaultPlayerY) - player.y;
    const dist = Math.hypot(dx, dy);

    if (dist <= 4) {
      player.x = player.targetX;
      player.y = player.targetY ?? WORLD_CONFIG.defaultPlayerY;
      const arrivedStation = player.pendingStationId;
      clearAutoWalk(player);
      if (arrivedStation) {
        player.facing = 'front';
        player.anim = 'interact';
        player.animTimer = 0.45;
        callbacks.onArriveStation(arrivedStation);
        return;
      }
    } else {
      moveX = dx / dist;
      moveY = dy / dist;
    }
  }

  // Keep interact pose briefly when triggered
  if (player.anim === 'interact' && player.animTimer > 0 && moveX === 0 && moveY === 0) {
    player.animTimer -= dt;
    if (player.animTimer <= 0) {
      player.anim = 'idle';
      player.facing = 'front';
    }
    return;
  }

  const isMoving = Math.abs(moveX) > 0.01 || Math.abs(moveY) > 0.01;
  if (isMoving) {
    const len = Math.hypot(moveX, moveY) || 1;
    const nx = moveX / len;
    const ny = moveY / len;

    player.x += nx * WORLD_CONFIG.playerSpeed * dt;
    player.y += ny * (WORLD_CONFIG.playerSpeed * 0.48) * dt;

    // Clamp cleanly inside walkable courtyard terrace
    player.x = Math.max(36, Math.min(WORLD_CONFIG.worldWidth - 36, player.x));
    player.y = Math.max(WORLD_CONFIG.floorTopY, Math.min(WORLD_CONFIG.floorBottomY, player.y));

    if (Math.abs(nx) >= Math.abs(ny) * 0.65) {
      player.facing = nx < 0 ? 'left' : 'right';
      player.anim = 'walk_side';
    } else {
      player.facing = 'front';
      player.anim = 'walk_forward';
    }

    player.stepTimer += dt;
    if (player.stepTimer >= 0.25) {
      player.stepTimer = 0;
      callbacks.onStep();
    }
  } else {
    player.anim = 'idle';
    player.stepTimer = 0.12;
  }

  // Subtle 2.5D depth scaling on the stone courtyard terrace
  const depthRatio =
    (player.y - WORLD_CONFIG.floorTopY) / (WORLD_CONFIG.floorBottomY - WORLD_CONFIG.floorTopY);
  player.depthScale = 0.96 + depthRatio * 0.2;
}
