/**
 * Lightweight Web Audio API 16-bit chiptune synthesizer.
 * Includes separate SFX and Mario-inspired light looping BGM (~124 BPM)
 * using a gentle bouncy pulse/square lead and warm triangle bassline.
 * Zero external audio assets required; unlocks cleanly on first user gesture.
 */

const NOTE_FREQ: Record<string, number> = {
  C3: 130.81,
  D3: 146.83,
  E3: 164.81,
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  B3: 246.94,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  A5: 880.0,
  B5: 987.77,
  C6: 1046.5,
  E6: 1318.51,
};

// 64 eighth-note steps (8 bars of 4/4 at 124 BPM) — original bouncy sunlit-retro tune
const BGM_LEAD: (string | null)[] = [
  // Bar 1 (C)
  'E5', 'G5', null, 'E5', 'C5', null, 'D5', 'E5',
  // Bar 2 (G)
  'D5', null, 'B4', null, 'G4', null, null, null,
  // Bar 3 (Am)
  'A4', 'C5', null, 'E5', 'D5', null, 'C5', null,
  // Bar 4 (F -> G)
  'F5', null, 'E5', 'D5', 'G5', null, null, null,
  // Bar 5 (C)
  'E5', 'G5', null, 'A5', 'G5', null, 'E5', 'C5',
  // Bar 6 (Dm -> G)
  'D5', 'F5', null, 'A5', 'G5', null, 'F5', 'E5',
  // Bar 7 (Am -> Em)
  'C5', null, 'E5', null, 'G5', null, 'E5', 'D5',
  // Bar 8 (F -> G -> C turnaround)
  'C5', 'D5', 'E5', null, 'D5', null, 'C5', null,
];

const BGM_BASS: (string | null)[] = [
  // Bar 1 (C)
  'C3', null, 'G3', null, 'C3', null, 'G3', null,
  // Bar 2 (G)
  'G3', null, 'D3', null, 'G3', null, 'B3', null,
  // Bar 3 (Am)
  'A3', null, 'E3', null, 'A3', null, 'E3', null,
  // Bar 4 (F -> G)
  'F3', null, 'C3', null, 'G3', null, 'D3', null,
  // Bar 5 (C)
  'C3', null, 'G3', null, 'E3', null, 'C3', null,
  // Bar 6 (Dm -> G)
  'D3', null, 'A3', null, 'G3', null, 'D3', null,
  // Bar 7 (Am -> Em)
  'A3', null, 'E3', null, 'E3', null, 'B3', null,
  // Bar 8 (F -> G -> C)
  'F3', null, 'G3', null, 'C3', null, 'G3', null,
];

const BPM = 124;
const EIGHTH_SEC = 60 / BPM / 2; // ~0.2419s per 8th note

export class ChiptuneAudio {
  private ctx: AudioContext | null = null;
  private sfxEnabled = true;
  private bgmEnabled = true;
  private bgmPlaying = false;
  private bgmTimer: number | null = null;
  private bgmNextNoteTime = 0;
  private bgmStep = 0;
  private bgmMasterGain: GainNode | null = null;

  public isEnabled(): boolean {
    return this.sfxEnabled;
  }

  public isBgmEnabled(): boolean {
    return this.bgmEnabled;
  }

  public setEnabled(enabled: boolean): void {
    this.sfxEnabled = enabled;
    if (enabled) {
      this.unlock();
    }
  }

  public toggle(): boolean {
    this.setEnabled(!this.sfxEnabled);
    if (this.sfxEnabled) {
      this.playBlip(587.33, 0.06, 'square', 0.045);
    }
    return this.sfxEnabled;
  }

  public toggleBgm(): boolean {
    this.bgmEnabled = !this.bgmEnabled;
    if (this.bgmEnabled) {
      this.unlock();
      this.startBgm();
      if (this.sfxEnabled) {
        this.playBlip(659.25, 0.05, 'triangle', 0.035);
      }
    } else {
      this.stopBgm();
    }
    return this.bgmEnabled;
  }

  public unlock(): void {
    if (typeof window === 'undefined') return;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    if (!this.bgmMasterGain && this.ctx) {
      this.bgmMasterGain = this.ctx.createGain();
      this.bgmMasterGain.gain.value = 0.55;
      this.bgmMasterGain.connect(this.ctx.destination);
    }
  }

  public startBgm(): void {
    if (!this.bgmEnabled || typeof window === 'undefined') return;
    this.unlock();
    if (!this.ctx || !this.bgmMasterGain) return;
    if (this.bgmPlaying) return;

    this.bgmPlaying = true;
    this.bgmNextNoteTime = this.ctx.currentTime + 0.08;

    this.bgmTimer = window.setInterval(() => {
      if (!this.bgmPlaying || !this.bgmEnabled || !this.ctx || !this.bgmMasterGain) return;
      const lookAhead = 0.16;
      while (this.bgmNextNoteTime < this.ctx.currentTime + lookAhead) {
        this.scheduleBgmStep(this.bgmStep, this.bgmNextNoteTime);
        this.bgmNextNoteTime += EIGHTH_SEC;
        this.bgmStep = (this.bgmStep + 1) % BGM_LEAD.length;
      }
    }, 45);
  }

  public stopBgm(): void {
    this.bgmPlaying = false;
    if (this.bgmTimer !== null) {
      window.clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  public setBgmDuck(ducked: boolean): void {
    if (!this.bgmMasterGain || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.bgmMasterGain.gain.cancelScheduledValues(now);
    this.bgmMasterGain.gain.setTargetAtTime(ducked ? 0.28 : 0.55, now, 0.08);
  }

  private scheduleBgmStep(step: number, time: number): void {
    if (!this.ctx || !this.bgmMasterGain) return;

    const leadNote = BGM_LEAD[step];
    if (leadNote && NOTE_FREQ[leadNote]) {
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(NOTE_FREQ[leadNote], time);
      // Warm gentle low-pass so the square lead feels cozy & never piercing
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2100, time);

      const dur = EIGHTH_SEC * 0.72;
      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.linearRampToValueAtTime(0.032, time + 0.009);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + dur);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.bgmMasterGain);
      osc.start(time);
      osc.stop(time + dur + 0.02);
    }

    const bassNote = BGM_BASS[step];
    if (bassNote && NOTE_FREQ[bassNote]) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(NOTE_FREQ[bassNote], time);

      const dur = EIGHTH_SEC * 0.85;
      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.linearRampToValueAtTime(0.055, time + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + dur);

      osc.connect(gain);
      gain.connect(this.bgmMasterGain);
      osc.start(time);
      osc.stop(time + dur + 0.02);
    }
  }

  public destroy(): void {
    this.stopBgm();
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType,
    volume: number,
    delay = 0,
    endFreq?: number
  ): void {
    if (!this.sfxEnabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq !== undefined) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
      }
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(volume, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch {
      // Audio playback gracefully ignored if browser blocks context
    }
  }

  public playBlip(freq = 520, duration = 0.045, type: OscillatorType = 'square', volume = 0.035): void {
    this.playTone(freq, duration, type, volume);
  }

  public playStartFanfare(): void {
    this.unlock();
    const notes = [392.0, 493.88, 587.33, 783.99];
    notes.forEach((n, idx) => {
      this.playTone(n, idx === notes.length - 1 ? 0.28 : 0.11, 'square', 0.045, idx * 0.075);
      this.playTone(n / 2, idx === notes.length - 1 ? 0.28 : 0.11, 'triangle', 0.04, idx * 0.075);
    });
    if (this.bgmEnabled) {
      window.setTimeout(() => this.startBgm(), 260);
    }
  }

  public playStep(soft = false): void {
    const base = soft ? 125 : 145;
    const jitter = (Math.random() - 0.5) * 18;
    this.playTone(base + jitter, 0.035, 'triangle', soft ? 0.022 : 0.028, 0, 75);
  }

  public playWave(): void {
    this.playTone(523.25, 0.09, 'triangle', 0.05, 0);
    this.playTone(659.25, 0.11, 'triangle', 0.05, 0.09);
    this.playTone(783.99, 0.16, 'square', 0.03, 0.18);
  }

  public playVoiceTick(pitchOffset = 0): void {
    this.playTone(430 + pitchOffset * 35 + Math.random() * 40, 0.028, 'triangle', 0.022);
  }

  public playTransition(): void {
    this.playTone(261.63, 0.1, 'triangle', 0.04, 0, 392.0);
    this.playTone(392.0, 0.18, 'square', 0.028, 0.08, 587.33);
  }

  public playShrineInspect(): void {
    this.playTone(523.25, 0.09, 'square', 0.035, 0);
    this.playTone(659.25, 0.1, 'square', 0.035, 0.055);
    this.playTone(1046.5, 0.22, 'triangle', 0.05, 0.11);
  }

  /** Classic bright retro coin/shard pickup chime (B5 -> E6) */
  public playShardPickup(): void {
    this.playTone(NOTE_FREQ.B5, 0.075, 'square', 0.042, 0);
    this.playTone(NOTE_FREQ.E6, 0.24, 'square', 0.04, 0.068);
    this.playTone(NOTE_FREQ.E5, 0.22, 'triangle', 0.035, 0.068);
  }

  public playAllVisitedChime(): void {
    const melody = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    melody.forEach((freq, i) => {
      this.playTone(freq, i === melody.length - 1 ? 0.42 : 0.11, 'triangle', 0.055, i * 0.08);
      if (i === melody.length - 1) {
        this.playTone(freq / 2, 0.42, 'square', 0.025, i * 0.08);
      }
    });
  }

  public playUiSwitch(): void {
    this.playTone(440, 0.045, 'triangle', 0.035, 0, 660);
  }
}
