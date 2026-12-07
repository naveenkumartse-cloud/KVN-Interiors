/**
 * Muted-by-default studio acoustic engine using Web Audio API.
 * Strictly user-gesture unlocked, globally synchronized across UI controls,
 * responsive to tab visibility, and tailored to KVN Interiors & uPVC actions.
 */

export interface AudioSnapshot {
  enabled: boolean;
  volume: number;
  contextState: "idle" | AudioContextState;
}

export type WindowActionSound = "closed" | "casement" | "sliding";

const DEFAULT_VOLUME = 0.65;
// Maps normalized UI volume (0..1) into a comfortable, clearly audible room tone ceiling (~ -16 dBFS)
const AMBIENCE_CEILING_GAIN = 0.22;

export function computeMasterGain(volume: number, enabled: boolean): number {
  if (!enabled) return 0;
  const safeVolume = Math.max(0.05, Math.min(1, Number.isFinite(volume) ? volume : DEFAULT_VOLUME));
  return Number((safeVolume * AMBIENCE_CEILING_GAIN).toFixed(4));
}

class StudioAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private ambienceNodes: AudioNode[] = [];
  private listeners = new Set<() => void>();
  private visibilityBound = false;

  private state: AudioSnapshot = {
    enabled: false,
    volume: DEFAULT_VOLUME,
    contextState: "idle",
  };

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    this.ensureVisibilityListener();
    return () => {
      this.listeners.delete(listener);
    };
  };

  getSnapshot = (): AudioSnapshot => {
    return this.state;
  };

  private emit(next: Partial<AudioSnapshot>) {
    this.state = { ...this.state, ...next };
    for (const listener of this.listeners) {
      listener();
    }
  }

  private ensureVisibilityListener() {
    if (this.visibilityBound || typeof document === "undefined") return;
    this.visibilityBound = true;
    document.addEventListener("visibilitychange", () => {
      if (!this.ctx || !this.masterGain) return;
      const now = this.ctx.currentTime;
      if (document.hidden) {
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setTargetAtTime(0, now, 0.08);
      } else if (this.state.enabled && this.ctx.state === "running") {
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setTargetAtTime(
          computeMasterGain(this.state.volume, true),
          now,
          0.25
        );
      }
    });
  }

  private createPinkNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const length = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99765 * b0 + white * 0.099046;
      b1 = 0.963 * b1 + white * 0.2965164;
      b2 = 0.57 * b2 + white * 1.0526913;
      data[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + white * 0.1848) * 0.08));
    }
    return buffer;
  }

  private buildAmbienceGraph(ctx: AudioContext) {
    if (this.masterGain) return;

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0, ctx.currentTime);
    masterGain.connect(ctx.destination);

    // 1. Warm acoustic studio chord pad (soft Gmaj7 warm timbre)
    const chordFilter = ctx.createBiquadFilter();
    chordFilter.type = "lowpass";
    chordFilter.frequency.setValueAtTime(1250, ctx.currentTime);
    chordFilter.Q.setValueAtTime(0.7, ctx.currentTime);
    chordFilter.connect(masterGain);

    const freqs = [196.0, 246.94, 293.66, 369.99];
    const padNodes: AudioNode[] = [chordFilter];

    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx % 2 === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.detune.setValueAtTime(idx === 1 ? 3 : idx === 3 ? -3 : 0, ctx.currentTime);

      const oscGain = ctx.createGain();
      oscGain.gain.setValueAtTime(0.24 / freqs.length, ctx.currentTime);

      osc.connect(oscGain);
      oscGain.connect(chordFilter);
      osc.start();
      padNodes.push(osc, oscGain);
    });

    // 2. Soft courtyard room-breeze texture (gentle filtered air ambience)
    const noiseBuf = this.createPinkNoiseBuffer(ctx);
    this.noiseBuffer = noiseBuf;

    const noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = noiseBuf;
    noiseSrc.loop = true;

    const breezeFilter = ctx.createBiquadFilter();
    breezeFilter.type = "bandpass";
    breezeFilter.frequency.setValueAtTime(380, ctx.currentTime);
    breezeFilter.Q.setValueAtTime(0.65, ctx.currentTime);

    const breezeGain = ctx.createGain();
    breezeGain.gain.setValueAtTime(0.24, ctx.currentTime);

    noiseSrc.connect(breezeFilter);
    breezeFilter.connect(breezeGain);
    breezeGain.connect(masterGain);
    noiseSrc.start();

    padNodes.push(noiseSrc, breezeFilter, breezeGain, masterGain);
    this.masterGain = masterGain;
    this.ambienceNodes = padNodes;
  }

  async toggle(): Promise<boolean> {
    if (typeof window === "undefined") return false;

    if (!this.state.enabled) {
      try {
        const AudioContextCtor =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext;
        if (!AudioContextCtor) return false;

        if (!this.ctx || this.ctx.state === "closed") {
          this.ctx = new AudioContextCtor();
          this.masterGain = null;
          this.buildAmbienceGraph(this.ctx);
        } else if (!this.masterGain) {
          this.buildAmbienceGraph(this.ctx);
        }

        if (this.ctx.state === "suspended") {
          await this.ctx.resume();
        }

        const now = this.ctx.currentTime;
        const targetGain = computeMasterGain(this.state.volume, true);
        if (this.masterGain) {
          this.masterGain.gain.cancelScheduledValues(now);
          this.masterGain.gain.setTargetAtTime(targetGain, now, 0.22);
        }

        this.emit({
          enabled: true,
          contextState: this.ctx.state === "running" ? "running" : "suspended",
        });
        this.playUiDetent(true);
        return true;
      } catch {
        this.emit({ enabled: false });
        return false;
      }
    } else {
      if (this.ctx && this.masterGain) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setTargetAtTime(0, now, 0.14);
      }
      this.emit({
        enabled: false,
        contextState: this.ctx?.state ?? "idle",
      });
      return false;
    }
  }

  setVolume(nextVolume: number) {
    const clamped = Math.max(0.05, Math.min(1, nextVolume));
    if (this.ctx && this.masterGain && this.state.enabled && !document.hidden) {
      this.masterGain.gain.setTargetAtTime(
        computeMasterGain(clamped, true),
        this.ctx.currentTime,
        0.12
      );
    }
    this.emit({ volume: clamped });
  }

  /** Soft wooden/drafting tap cue for UI controls (only when user turned Sound On). */
  playUiDetent(force = false) {
    if ((!this.state.enabled && !force) || !this.ctx || this.ctx.state !== "running") {
      return;
    }
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(75, now + 0.04);
    gain.gain.setValueAtTime(0.14 * this.state.volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.05);
  }

  /** Cushioned wooden glide sound when inspecting kitchen cabinetry & drawers. */
  playCabinetGlide() {
    if (!this.state.enabled || !this.ctx || this.ctx.state !== "running") return;
    const now = this.ctx.currentTime;

    if (this.noiseBuffer) {
      const noise = this.ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(640, now);
      filter.frequency.exponentialRampToValueAtTime(220, now + 0.18);

      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0.001, now);
      env.gain.linearRampToValueAtTime(0.22 * this.state.volume, now + 0.03);
      env.gain.exponentialRampToValueAtTime(0.001, now + 0.19);

      noise.connect(filter);
      filter.connect(env);
      env.connect(this.ctx.destination);
      noise.start(now);
      noise.stop(now + 0.2);
    }

    // Soft wooden latch cushion
    const thump = this.ctx.createOscillator();
    const thumpGain = this.ctx.createGain();
    thump.type = "triangle";
    thump.frequency.setValueAtTime(110, now);
    thump.frequency.exponentialRampToValueAtTime(52, now + 0.07);
    thumpGain.gain.setValueAtTime(0.16 * this.state.volume, now);
    thumpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
    thump.connect(thumpGain);
    thumpGain.connect(this.ctx.destination);
    thump.start(now);
    thump.stop(now + 0.08);
  }

  /** Mechanism-matched acoustic cue for Closed Latch, Casement Arc, or Sliding Track. */
  playWindowAction(mode: WindowActionSound) {
    if (!this.state.enabled || !this.ctx || this.ctx.state !== "running") return;
    const now = this.ctx.currentTime;

    if (mode === "closed") {
      // Firm damped latch closure click
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(105, now + 0.055);
      gain.gain.setValueAtTime(0.18 * this.state.volume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.065);
      return;
    }

    if (this.noiseBuffer) {
      const noise = this.ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      if (mode === "casement") {
        filter.frequency.setValueAtTime(280, now);
        filter.frequency.linearRampToValueAtTime(520, now + 0.09);
        filter.frequency.linearRampToValueAtTime(320, now + 0.2);
        filter.Q.setValueAtTime(1.1, now);
      } else {
        // Sliding track brushed rail contour
        filter.frequency.setValueAtTime(520, now);
        filter.frequency.linearRampToValueAtTime(360, now + 0.22);
        filter.Q.setValueAtTime(1.4, now);
      }

      const env = this.ctx.createGain();
      env.gain.setValueAtTime(0.001, now);
      env.gain.linearRampToValueAtTime(0.24 * this.state.volume, now + 0.04);
      env.gain.exponentialRampToValueAtTime(0.001, now + 0.23);

      noise.connect(filter);
      filter.connect(env);
      env.connect(this.ctx.destination);
      noise.start(now);
      noise.stop(now + 0.24);
    }
  }

  dispose() {
    for (const node of this.ambienceNodes) {
      if ("stop" in node && typeof (node as AudioScheduledSourceNode).stop === "function") {
        try {
          (node as AudioScheduledSourceNode).stop();
        } catch {
          // Ignore already stopped
        }
      }
    }
    this.ambienceNodes = [];
    this.masterGain = null;
    if (this.ctx && this.ctx.state !== "closed") {
      void this.ctx.close();
    }
    this.ctx = null;
    this.emit({ enabled: false, contextState: "closed" });
  }
}

export const studioAudio = new StudioAudioEngine();
