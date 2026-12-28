import type { SkillStationConfig } from '../data/skills';
import type { CharacterAnimState, FacingDirection } from './types';

/**
 * Procedural 16-bit pixel-art sprite renderer.
 * Draws Ariunbaigal's likeness (dark auburn wavy hair, burgundy crewneck sweatshirt,
 * charcoal jeans, cream sneakers) and the 5 animated Skill Sanctum stations
 * on crisp integer coordinates for authentic nearest-neighbor rendering.
 */

const PAL = {
  outline: '#1a111a',
  hairDark: '#361412',
  hairBase: '#5f261b',
  hairHi: '#96472b',
  skinBase: '#f3c6a8',
  skinShade: '#d9987a',
  blush: '#e39691',
  eye: '#1c141d',
  sweatDark: '#47111e',
  sweatBase: '#7c2136',
  sweatHi: '#a9344f',
  sweatRim: '#e6a96c',
  pantsDark: '#202030',
  pantsBase: '#35354c',
  shoe: '#efe6da',
  shoeShade: '#c3b5a4',
  stoneDark: '#231e30',
  stoneMid: '#3a324a',
  stoneLight: '#5a4f6e',
  stoneTop: '#7a6c8e',
  screenBg: '#111421',
  cream: '#f5ebdc',
} as const;

function px(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string
): void {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

export function drawHeroCharacter(
  ctx: CanvasRenderingContext2D,
  footX: number,
  footY: number,
  scale: number,
  anim: CharacterAnimState,
  facing: FacingDirection,
  time: number
): void {
  ctx.save();
  ctx.translate(Math.round(footX), Math.round(footY));

  // Ground contact shadow
  ctx.fillStyle = 'rgba(10, 7, 18, 0.48)';
  const shadowW = Math.round(18 * scale);
  const shadowH = Math.round(5 * scale);
  ctx.fillRect(-Math.round(shadowW / 2), -Math.round(shadowH / 2), shadowW, shadowH);

  ctx.scale(scale, scale);

  const isSide = facing === 'left' || facing === 'right';
  if (facing === 'left') {
    ctx.scale(-1, 1);
  }

  const walkCycle = Math.sin(time * 10);
  const stepPhase = Math.floor(time * 8) % 4;
  const blink = Math.floor(time * 1.1) % 7 === 0 && (time * 1.1) % 1 < 0.12;
  const breath = anim === 'idle' || anim === 'wave' ? (Math.floor(time * 2.2) % 2 === 0 ? 0 : 1) : 0;

  let bobY = breath;
  let leftLegOff = 0;
  let rightLegOff = 0;
  let leftArmOff = 0;
  let rightArmOff = 0;

  if (anim === 'walk_forward' || anim === 'walk_side') {
    bobY = stepPhase === 1 || stepPhase === 3 ? -1 : 0;
    leftLegOff = walkCycle > 0.25 ? -2 : walkCycle < -0.25 ? 1 : 0;
    rightLegOff = -leftLegOff;
    leftArmOff = rightLegOff;
    rightArmOff = leftLegOff;
  }

  // Offset coordinates so (0, 0) is bottom center between feet
  const ox = -10;
  const oy = -36 + bobY;

  if (isSide && anim === 'walk_side') {
    drawHeroSide(ctx, ox, oy, stepPhase, blink, anim);
  } else if (isSide) {
    drawHeroSide(ctx, ox, oy, 0, blink, anim);
  } else {
    drawHeroFront(ctx, ox, oy, leftLegOff, rightLegOff, leftArmOff, rightArmOff, blink, anim, time);
  }

  ctx.restore();
}

function drawHeroFront(
  ctx: CanvasRenderingContext2D,
  ox: number,
  oy: number,
  leftLegOff: number,
  rightLegOff: number,
  leftArmOff: number,
  rightArmOff: number,
  blink: boolean,
  anim: CharacterAnimState,
  time: number
): void {
  // Back hair silhouette framing head & shoulders
  px(ctx, ox + 3, oy + 1, 14, 2, PAL.outline);
  px(ctx, ox + 2, oy + 3, 16, 15, PAL.outline);
  px(ctx, ox + 1, oy + 8, 18, 9, PAL.outline);
  px(ctx, ox + 3, oy + 2, 14, 15, PAL.hairDark);
  px(ctx, ox + 2, oy + 8, 16, 9, PAL.hairBase);
  // Subtle wavy hair strands down left & right
  px(ctx, ox + 2, oy + 15, 3, 6, PAL.hairDark);
  px(ctx, ox + 15, oy + 15, 3, 6, PAL.hairDark);
  px(ctx, ox + 3, oy + 15, 2, 5, PAL.hairBase);
  px(ctx, ox + 15, oy + 15, 2, 5, PAL.hairBase);

  // Legs & shoes (dark jeans + cream sneakers)
  const ll = oy + 26 + leftLegOff;
  const rl = oy + 26 + rightLegOff;
  px(ctx, ox + 5, ll, 4, 8, PAL.pantsDark);
  px(ctx, ox + 6, ll, 3, 7, PAL.pantsBase);
  px(ctx, ox + 11, rl, 4, 8, PAL.pantsDark);
  px(ctx, ox + 11, rl, 3, 7, PAL.pantsBase);
  // Sneakers
  px(ctx, ox + 4, ll + 7, 5, 3, PAL.outline);
  px(ctx, ox + 5, ll + 7, 4, 2, PAL.shoe);
  px(ctx, ox + 5, ll + 9, 4, 1, PAL.shoeShade);
  px(ctx, ox + 11, rl + 7, 5, 3, PAL.outline);
  px(ctx, ox + 11, rl + 7, 4, 2, PAL.shoe);
  px(ctx, ox + 11, rl + 9, 4, 1, PAL.shoeShade);

  // Burgundy crewneck sweatshirt torso
  px(ctx, ox + 3, oy + 16, 14, 12, PAL.outline);
  px(ctx, ox + 4, oy + 16, 12, 11, PAL.sweatBase);
  px(ctx, ox + 4, oy + 24, 12, 3, PAL.sweatDark); // ribbed bottom hem
  px(ctx, ox + 7, oy + 15, 6, 2, PAL.sweatDark); // crewneck collar
  px(ctx, ox + 5, oy + 17, 10, 2, PAL.sweatHi); // warm chest highlight
  // Subtle dusk rim light on shoulders
  px(ctx, ox + 4, oy + 16, 2, 1, PAL.sweatRim);
  px(ctx, ox + 14, oy + 16, 2, 1, PAL.sweatRim);

  // Left arm (relaxed or swinging)
  px(ctx, ox + 1, oy + 17 + leftArmOff, 3, 9, PAL.outline);
  px(ctx, ox + 2, oy + 17 + leftArmOff, 2, 7, PAL.sweatBase);
  px(ctx, ox + 2, oy + 23 + leftArmOff, 2, 1, PAL.sweatDark);
  px(ctx, ox + 2, oy + 24 + leftArmOff, 2, 2, PAL.skinBase);

  // Right arm (waves cheerfully during 'wave' state!)
  if (anim === 'wave') {
    const waveTilt = Math.floor(time * 9) % 2 === 0 ? 0 : 2;
    px(ctx, ox + 16, oy + 11 + waveTilt, 3, 8, PAL.outline);
    px(ctx, ox + 16, oy + 12 + waveTilt, 2, 6, PAL.sweatBase);
    px(ctx, ox + 17, oy + 12 + waveTilt, 1, 2, PAL.sweatHi);
    px(ctx, ox + 16, oy + 8 + waveTilt, 3, 3, PAL.skinBase);
    // Tiny sparkle near waving hand
    if (waveTilt === 0) {
      px(ctx, ox + 20, oy + 6, 1, 3, '#f5d2a4');
      px(ctx, ox + 19, oy + 7, 3, 1, '#f5d2a4');
    }
  } else if (anim === 'interact') {
    px(ctx, ox + 16, oy + 16, 4, 4, PAL.outline);
    px(ctx, ox + 16, oy + 17, 3, 2, PAL.sweatBase);
    px(ctx, ox + 19, oy + 16, 2, 2, PAL.skinBase);
  } else {
    px(ctx, ox + 16, oy + 17 + rightArmOff, 3, 9, PAL.outline);
    px(ctx, ox + 16, oy + 17 + rightArmOff, 2, 7, PAL.sweatBase);
    px(ctx, ox + 16, oy + 23 + rightArmOff, 2, 1, PAL.sweatDark);
    px(ctx, ox + 16, oy + 24 + rightArmOff, 2, 2, PAL.skinBase);
  }

  // Face & neck
  px(ctx, ox + 8, oy + 13, 4, 3, PAL.skinShade);
  px(ctx, ox + 5, oy + 5, 10, 9, PAL.skinBase);
  px(ctx, ox + 6, oy + 13, 8, 1, PAL.skinShade);

  // Middle-parted wavy auburn hair bangs
  px(ctx, ox + 4, oy + 2, 12, 3, PAL.hairBase);
  px(ctx, ox + 5, oy + 2, 4, 2, PAL.hairHi);
  px(ctx, ox + 11, oy + 2, 4, 2, PAL.hairHi);
  px(ctx, ox + 9, oy + 2, 2, 2, PAL.hairDark); // part line
  px(ctx, ox + 4, oy + 4, 2, 9, PAL.hairBase);
  px(ctx, ox + 14, oy + 4, 2, 9, PAL.hairBase);
  px(ctx, ox + 4, oy + 4, 1, 5, PAL.hairHi);
  // Dusk rim glow along hair crown
  px(ctx, ox + 5, oy + 1, 3, 1, PAL.sweatRim);
  px(ctx, ox + 12, oy + 1, 3, 1, PAL.sweatRim);

  // Hair draping casually over burgundy sweatshirt shoulder
  px(ctx, ox + 4, oy + 16, 2, 5, PAL.hairDark);
  px(ctx, ox + 14, oy + 16, 2, 4, PAL.hairDark);

  // Expressive almond eyes
  if (blink) {
    px(ctx, ox + 6, oy + 9, 2, 1, PAL.eye);
    px(ctx, ox + 12, oy + 9, 2, 1, PAL.eye);
  } else {
    px(ctx, ox + 6, oy + 8, 2, 2, PAL.eye);
    px(ctx, ox + 12, oy + 8, 2, 2, PAL.eye);
    px(ctx, ox + 6, oy + 8, 1, 1, '#fff3e6');
    px(ctx, ox + 12, oy + 8, 1, 1, '#fff3e6');
  }
  // Soft eyebrows
  px(ctx, ox + 6, oy + 7, 2, 1, PAL.hairDark);
  px(ctx, ox + 12, oy + 7, 2, 1, PAL.hairDark);
  // Warm blush & gentle smile
  px(ctx, ox + 6, oy + 11, 1, 1, PAL.blush);
  px(ctx, ox + 13, oy + 11, 1, 1, PAL.blush);
  px(ctx, ox + 9, oy + 11, 2, 1, '#be6b69');
}

function drawHeroSide(
  ctx: CanvasRenderingContext2D,
  ox: number,
  oy: number,
  stepPhase: number,
  blink: boolean,
  anim: CharacterAnimState
): void {
  const stride = stepPhase === 1 ? 2 : stepPhase === 3 ? -2 : 0;

  // Back hair flow
  px(ctx, ox + 2, oy + 2, 13, 16, PAL.outline);
  px(ctx, ox + 3, oy + 3, 11, 14, PAL.hairDark);
  px(ctx, ox + 1, oy + 10, 4, 9, PAL.hairDark);
  px(ctx, ox + 2, oy + 11, 3, 7, PAL.hairBase);

  // Back leg
  px(ctx, ox + 7 - stride, oy + 26, 4, 8, PAL.pantsDark);
  px(ctx, ox + 7 - stride, oy + 33, 5, 3, PAL.outline);
  px(ctx, ox + 8 - stride, oy + 33, 4, 2, PAL.shoeShade);

  // Front leg
  px(ctx, ox + 8 + stride, oy + 26, 4, 8, PAL.pantsBase);
  px(ctx, ox + 8 + stride, oy + 33, 5, 3, PAL.outline);
  px(ctx, ox + 9 + stride, oy + 33, 4, 2, PAL.shoe);

  // Torso (burgundy crewneck)
  px(ctx, ox + 5, oy + 16, 10, 11, PAL.outline);
  px(ctx, ox + 6, oy + 16, 8, 10, PAL.sweatBase);
  px(ctx, ox + 6, oy + 24, 8, 2, PAL.sweatDark);
  px(ctx, ox + 8, oy + 17, 5, 2, PAL.sweatHi);
  px(ctx, ox + 6, oy + 16, 4, 1, PAL.sweatRim);

  // Arm swing or interact reach
  if (anim === 'interact') {
    px(ctx, ox + 11, oy + 17, 6, 3, PAL.outline);
    px(ctx, ox + 11, oy + 18, 5, 1, PAL.sweatBase);
    px(ctx, ox + 16, oy + 17, 2, 2, PAL.skinBase);
  } else {
    const armShift = -stride;
    px(ctx, ox + 8 + armShift, oy + 17, 3, 8, PAL.outline);
    px(ctx, ox + 9 + armShift, oy + 17, 2, 6, PAL.sweatHi);
    px(ctx, ox + 9 + armShift, oy + 23, 2, 2, PAL.skinBase);
  }

  // Head side profile
  px(ctx, ox + 8, oy + 5, 7, 9, PAL.skinBase);
  px(ctx, ox + 8, oy + 13, 6, 1, PAL.skinShade);
  px(ctx, ox + 15, oy + 9, 1, 2, PAL.skinBase); // nose silhouette

  // Hair cap & side wave
  px(ctx, ox + 4, oy + 2, 11, 4, PAL.hairBase);
  px(ctx, ox + 5, oy + 2, 6, 2, PAL.hairHi);
  px(ctx, ox + 5, oy + 1, 4, 1, PAL.sweatRim);
  px(ctx, ox + 4, oy + 5, 5, 12, PAL.hairBase);
  px(ctx, ox + 5, oy + 15, 3, 5, PAL.hairDark);

  // Eye & mouth
  if (blink) {
    px(ctx, ox + 12, oy + 9, 2, 1, PAL.eye);
  } else {
    px(ctx, ox + 12, oy + 8, 2, 2, PAL.eye);
    px(ctx, ox + 13, oy + 8, 1, 1, '#fff3e6');
  }
  px(ctx, ox + 12, oy + 7, 2, 1, PAL.hairDark);
  px(ctx, ox + 13, oy + 12, 1, 1, '#be6b69');
}

/**
 * Renders an interactive Skill Sanctum Shrine pedestal + custom animated icon.
 */
export function drawSkillStation(
  ctx: CanvasRenderingContext2D,
  station: SkillStationConfig,
  groundY: number,
  time: number,
  isNearby: boolean,
  isActive: boolean,
  isVisited: boolean,
  labelOverride?: string,
  useCyrillicFont?: boolean
): void {
  const x = Math.round(station.worldX);
  const y = Math.round(groundY);
  const energy = isActive ? 2.2 : isNearby ? 1.55 : 1.0;

  ctx.save();
  ctx.translate(x, y);

  // Ground glow pool
  const glowRadius = isActive ? 34 : isNearby ? 28 : 22;
  const grad = ctx.createRadialGradient(0, 0, 2, 0, 0, glowRadius);
  grad.addColorStop(0, station.glowColor);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(-glowRadius, -12, glowRadius * 2, 20);

  // Stone shrine pedestal base
  px(ctx, -20, -4, 40, 6, PAL.stoneDark);
  px(ctx, -18, -10, 36, 6, PAL.stoneMid);
  px(ctx, -15, -14, 30, 4, PAL.stoneLight);
  px(ctx, -17, -15, 34, 2, isActive || isNearby ? station.accentColor : PAL.stoneTop);

  // Small decorative corner pillars on pedestal
  px(ctx, -17, -10, 3, 6, PAL.stoneLight);
  px(ctx, 14, -10, 3, 6, PAL.stoneLight);

  // Visited gem indicator inset on pedestal front
  px(ctx, -2, -8, 4, 4, isVisited ? station.accentColor : PAL.stoneDark);
  if (isVisited) {
    px(ctx, -1, -7, 2, 2, '#fff5e6');
  }

  // Subtle hover lift for the animated emblem above pedestal
  const floatY = Math.round(Math.sin(time * 2.6 * (isActive ? 1.5 : 1) + station.worldX * 0.03) * 2.5);
  ctx.save();
  ctx.translate(0, -42 + floatY);

  switch (station.id) {
    case 'frontend':
      drawFrontendShrine(ctx, time * energy, station.accentColor, isActive || isNearby);
      break;
    case 'backend':
      drawBackendShrine(ctx, time * energy, station.accentColor, isActive || isNearby);
      break;
    case 'ai':
      drawAiShrine(ctx, time * energy, station.accentColor, isActive || isNearby);
      break;
    case 'canvas':
      drawCanvasShrine(ctx, time * energy, station.accentColor, isActive || isNearby);
      break;
    case 'tooling':
      drawToolingShrine(ctx, time * energy, station.accentColor, isActive || isNearby);
      break;
  }

  ctx.restore();

  // Floating pixel label above station
  const labelY = -74;
  ctx.font = useCyrillicFont
    ? 'bold 8px "Pixelify Sans", "Manrope", monospace'
    : 'bold 7px "Silkscreen", "Pixelify Sans", monospace';
  ctx.textAlign = 'center';
  const label = labelOverride ?? station.shortLabel;
  const textW = Math.ceil(ctx.measureText(label).width);
  px(ctx, -textW / 2 - 4, labelY - 7, textW + 8, 11, 'rgba(18, 15, 28, 0.88)');
  px(ctx, -textW / 2 - 4, labelY - 7, textW + 8, 1, isNearby || isActive ? station.accentColor : '#594c69');
  px(ctx, -textW / 2 - 4, labelY + 3, textW + 8, 1, isNearby || isActive ? station.accentColor : '#594c69');
  ctx.fillStyle = isNearby || isActive ? '#fff7eb' : '#d5c8dc';
  ctx.fillText(label, 0, labelY + 1);

  // Action prompt arrow when nearby
  if (isNearby && !isActive) {
    const bounce = Math.floor(time * 5) % 2 === 0 ? 0 : 2;
    px(ctx, -3, labelY - 14 + bounce, 6, 1, station.accentColor);
    px(ctx, -2, labelY - 13 + bounce, 4, 1, station.accentColor);
    px(ctx, -1, labelY - 12 + bounce, 2, 1, station.accentColor);
  }

  ctx.restore();
}

/**
 * Renders a collectible floating pixel skill-shard along the courtyard path.
 */
export function drawSkillShard(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  color: string,
  time: number,
  bobOffset: number
): void {
  const bob = Math.round(Math.sin(time * 4.2 + bobOffset) * 3);
  const spinFrame = Math.floor(time * 6 + bobOffset) % 4;
  const halfW = spinFrame === 1 || spinFrame === 3 ? 3 : spinFrame === 2 ? 2 : 4;

  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  // Soft ground shadow
  ctx.fillStyle = 'rgba(10, 7, 18, 0.36)';
  ctx.fillRect(-halfW, 1, halfW * 2, 2);

  // Subtle glowing halo behind shard
  const halo = ctx.createRadialGradient(0, -10 + bob, 1, 0, -10 + bob, 12);
  halo.addColorStop(0, `${color}66`);
  halo.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(-12, -22 + bob, 24, 24);

  // Pixel diamond shard silhouette
  const sy = -14 + bob;
  px(ctx, -1, sy - 2, 2, 2, '#fff8eb'); // top tip
  px(ctx, -halfW, sy, halfW * 2, 4, PAL.outline);
  px(ctx, -(halfW - 1), sy - 1, (halfW - 1) * 2, 6, PAL.outline);
  px(ctx, -(halfW - 1), sy, (halfW - 1) * 2, 4, color);
  px(ctx, -1, sy - 1, 2, 6, color);
  px(ctx, -1, sy + 5, 2, 2, PAL.outline);
  px(ctx, 0, sy + 5, 1, 1, color);
  // Crisp highlight glint
  if (spinFrame !== 2) {
    px(ctx, -(halfW - 1), sy, 1, 2, '#fff8e8');
  }

  // Tiny orbiting twinkle spark
  if (Math.floor(time * 5 + bobOffset) % 3 === 0) {
    px(ctx, halfW + 2, sy - 2, 1, 1, '#fff6df');
  }

  ctx.restore();
}

function drawFrontendShrine(
  ctx: CanvasRenderingContext2D,
  t: number,
  accent: string,
  lit: boolean
): void {
  const pulseW = Math.round(Math.sin(t * 2.2) * 3);
  const w = 32 + pulseW;
  const h = 24;
  const lx = -Math.round(w / 2);
  const ty = -10;

  // Outer glowing viewport frame
  px(ctx, lx - 1, ty - 1, w + 2, h + 2, lit ? '#f5d2a4' : accent);
  px(ctx, lx, ty, w, h, PAL.screenBg);
  // Window top bar
  px(ctx, lx, ty, w, 5, '#2b243b');
  px(ctx, lx + 2, ty + 2, 2, 1, '#d9848f');
  px(ctx, lx + 5, ty + 2, 2, 1, accent);
  px(ctx, lx + 8, ty + 2, 2, 1, '#5fa8ab');
  // Wireframe layout inside
  px(ctx, lx + 3, ty + 8, w - 6, 5, lit ? accent : '#4c4361');
  px(ctx, lx + 3, ty + 15, Math.floor((w - 8) / 2), 6, '#39465c');
  px(ctx, lx + 5 + Math.floor((w - 8) / 2), ty + 15, Math.floor((w - 8) / 2), 6, '#5c2635');

  // Animated drafting cursor moving corner-to-corner
  const cx = lx + w - 2 + Math.round(Math.cos(t * 2.5) * 4);
  const cy = ty + h - 4 + Math.round(Math.sin(t * 2.5) * 3);
  px(ctx, cx, cy, 1, 6, PAL.cream);
  px(ctx, cx + 1, cy + 1, 1, 4, PAL.cream);
  px(ctx, cx + 2, cy + 2, 1, 2, PAL.cream);
  px(ctx, cx + 3, cy + 3, 2, 1, PAL.cream);
}

function drawPixelGear(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  angle: number,
  color: string,
  inner: string
): void {
  // 8 teeth
  for (let i = 0; i < 8; i++) {
    const a = angle + (i * Math.PI) / 4;
    const tx = cx + Math.cos(a) * (r + 1.5);
    const ty = cy + Math.sin(a) * (r + 1.5);
    px(ctx, tx - 1.5, ty - 1.5, 3, 3, color);
  }
  px(ctx, cx - r, cy - r, r * 2, r * 2, color);
  px(ctx, cx - r + 2, cy - r + 2, (r - 2) * 2, (r - 2) * 2, inner);
}

function drawBackendShrine(
  ctx: CanvasRenderingContext2D,
  t: number,
  accent: string,
  lit: boolean
): void {
  // Connecting pipe beam
  px(ctx, -18, 2, 36, 4, '#24303a');
  // Animated packet pulses traveling across pipe
  const p1 = -16 + ((Math.floor(t * 22) % 32));
  const p2 = 16 - ((Math.floor(t * 22 + 16) % 32));
  px(ctx, p1, 3, 3, 2, lit ? '#f5d2a4' : accent);
  px(ctx, p2, 3, 3, 2, '#f5d2a4');

  // Spinning interlocking gears
  drawPixelGear(ctx, -9, -1, 7, t * 1.8, accent, '#1a2430');
  drawPixelGear(ctx, 8, -5, 5, -t * 2.5 + 0.4, '#e6a96c', '#2a1f2d');

  // Small server pillar indicator on right
  px(ctx, 13, -10, 6, 18, '#2b2a3c');
  px(ctx, 14, -8 + (Math.floor(t * 4) % 3) * 4, 4, 2, lit ? '#7be3d6' : accent);
}

function drawAiShrine(
  ctx: CanvasRenderingContext2D,
  t: number,
  accent: string,
  lit: boolean
): void {
  // Mini terminal base card
  px(ctx, -16, 4, 32, 12, PAL.screenBg);
  px(ctx, -17, 3, 34, 1, accent);
  px(ctx, -17, 16, 34, 1, accent);
  // Scrolling terminal readout bars
  const lineW1 = 10 + (Math.floor(t * 4) % 14);
  const lineW2 = 18 - (Math.floor(t * 3) % 10);
  px(ctx, -13, 7, lineW1, 2, accent);
  px(ctx, -13, 11, lineW2, 2, lit ? '#f5d2a4' : '#7b6c8e');

  // Pulsing neural network nodes above terminal
  const nodes: [number, number][] = [
    [-12, -8],
    [0, -16],
    [12, -8],
    [0, -2],
  ];
  // Connection lines
  ctx.strokeStyle = lit ? 'rgba(245, 210, 164, 0.7)' : 'rgba(217, 132, 143, 0.55)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(nodes[0][0], nodes[0][1]);
  ctx.lineTo(nodes[1][0], nodes[1][1]);
  ctx.lineTo(nodes[2][0], nodes[2][1]);
  ctx.lineTo(nodes[3][0], nodes[3][1]);
  ctx.lineTo(nodes[0][0], nodes[0][1]);
  ctx.moveTo(nodes[1][0], nodes[1][1]);
  ctx.lineTo(nodes[3][0], nodes[3][1]);
  ctx.stroke();

  const activeIdx = Math.floor(t * 3.5) % nodes.length;
  nodes.forEach(([nx, ny], i) => {
    const hot = i === activeIdx;
    const size = hot ? 5 : 4;
    px(ctx, nx - size / 2, ny - size / 2, size, size, hot ? '#fff5dc' : accent);
  });
}

function drawCanvasShrine(
  ctx: CanvasRenderingContext2D,
  t: number,
  accent: string,
  lit: boolean
): void {
  // Mini arcade/canvas frame
  px(ctx, -18, -14, 36, 26, PAL.screenBg);
  px(ctx, -19, -15, 38, 1, lit ? '#fff0cf' : accent);
  px(ctx, -19, 12, 38, 1, accent);
  px(ctx, -19, -15, 1, 28, accent);
  px(ctx, 18, -15, 1, 28, accent);

  // Squash-and-stretch bouncing pixel sprite inside canvas
  const bouncePhase = Math.abs(Math.sin(t * 3.8));
  const by = 4 - Math.round(bouncePhase * 13);
  const squashed = bouncePhase < 0.16;
  const sw = squashed ? 10 : 8;
  const sh = squashed ? 6 : 8;
  px(ctx, -sw / 2, 7, sw, 2, 'rgba(242,193,121,0.28)'); // shadow
  px(ctx, -sw / 2, by, sw, sh, accent);
  px(ctx, -sw / 2 + 1, by + 1, sw - 2, 2, '#fff1d1');
  px(ctx, -2, by + 3, 1, 2, PAL.outline);
  px(ctx, 1, by + 3, 1, 2, PAL.outline);

  // Mini animated FPS bar readout along right side of canvas
  for (let i = 0; i < 4; i++) {
    const barH = 3 + ((Math.floor(t * 6 + i * 2) % 3) * 2);
    px(ctx, 9 + i * 2, 9 - barH, 1, barH, i === 3 ? '#7be3b2' : '#f2c179');
  }
}

function drawToolingShrine(
  ctx: CanvasRenderingContext2D,
  t: number,
  accent: string,
  lit: boolean
): void {
  // Deploy lighthouse beacon dome at center top
  const beaconOn = Math.floor(t * 4) % 2 === 0;
  px(ctx, -3, -16, 6, 12, '#3c3952');
  px(ctx, -5, -18, 10, 4, '#242234');
  px(ctx, -3, -21, 6, 3, beaconOn || lit ? '#f5d2a4' : '#e6a96c');
  if (beaconOn || lit) {
    px(ctx, -9, -20, 4, 1, 'rgba(245, 210, 164, 0.55)');
    px(ctx, 5, -20, 4, 1, 'rgba(245, 210, 164, 0.55)');
  }

  // Conveyor belt base
  px(ctx, -20, 2, 40, 8, '#282538');
  px(ctx, -21, 3, 42, 6, '#3e3954');
  const treadShift = Math.floor(t * 18) % 6;
  for (let tx = -18 + treadShift; tx < 18; tx += 6) {
    px(ctx, tx, 4, 2, 4, '#1b1829');
  }

  // Shipping crates riding across conveyor
  const c1 = -20 + ((Math.floor(t * 16)) % 34);
  const c2 = -20 + ((Math.floor(t * 16) + 17) % 34);
  px(ctx, c1, -5, 8, 7, '#a86f46');
  px(ctx, c1 + 1, -4, 6, 5, '#d69963');
  px(ctx, c1 + 1, -2, 6, 1, '#a86f46');

  px(ctx, c2, -5, 8, 7, '#436270');
  px(ctx, c2 + 1, -4, 6, 5, accent);
  px(ctx, c2 + 1, -2, 6, 1, '#436270');
}
