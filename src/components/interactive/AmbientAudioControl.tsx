"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

/**
 * Muted-by-default original Web Audio API warm ambient chord soundscape.
 * Never autoplays; user-initiated toggle only.
 */
export function AmbientAudioControl({
  variant = "header",
}: {
  variant?: "header" | "drawer";
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.25);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);

  useEffect(() => {
    if (masterGainRef.current && audioCtxRef.current) {
      masterGainRef.current.gain.setTargetAtTime(
        isPlaying ? volume * 0.08 : 0,
        audioCtxRef.current.currentTime,
        0.18
      );
    }
  }, [volume, isPlaying]);

  useEffect(() => {
    return () => {
      oscillatorsRef.current.forEach((osc) => {
        try {
          osc.stop();
        } catch {
          // Ignore already stopped oscillators
        }
      });
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        void audioCtxRef.current.close();
      }
    };
  }, []);

  const toggleAudio = async () => {
    if (!isPlaying) {
      try {
        const AudioContextClass =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        if (!AudioContextClass) return;

        if (!audioCtxRef.current) {
          const ctx = new AudioContextClass();
          const masterGain = ctx.createGain();
          masterGain.gain.setValueAtTime(0, ctx.currentTime);

          const filter = ctx.createBiquadFilter();
          filter.type = "lowpass";
          filter.frequency.setValueAtTime(420, ctx.currentTime);

          filter.connect(masterGain);
          masterGain.connect(ctx.destination);

          const freqs = [174.61, 220.0, 261.63, 329.63];
          const oscs = freqs.map((freq, index) => {
            const osc = ctx.createOscillator();
            osc.type = index % 2 === 0 ? "sine" : "triangle";
            osc.frequency.setValueAtTime(freq, ctx.currentTime);
            const oscGain = ctx.createGain();
            oscGain.gain.setValueAtTime(0.22 / freqs.length, ctx.currentTime);
            osc.connect(oscGain);
            oscGain.connect(filter);
            osc.start();
            return osc;
          });

          audioCtxRef.current = ctx;
          masterGainRef.current = masterGain;
          oscillatorsRef.current = oscs;
        }

        if (audioCtxRef.current.state === "suspended") {
          await audioCtxRef.current.resume();
        }
        masterGainRef.current?.gain.setTargetAtTime(
          volume * 0.08,
          audioCtxRef.current.currentTime,
          0.35
        );
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      if (audioCtxRef.current && masterGainRef.current) {
        masterGainRef.current.gain.setTargetAtTime(
          0,
          audioCtxRef.current.currentTime,
          0.2
        );
      }
      setIsPlaying(false);
    }
  };

  if (variant === "drawer") {
    return (
      <div className="flex items-center justify-between gap-3 py-2">
        <button
          type="button"
          onClick={toggleAudio}
          aria-pressed={isPlaying}
          aria-label={isPlaying ? "Mute studio ambience" : "Play studio ambience"}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#012549] min-h-[44px]"
        >
          {isPlaying ? (
            <Volume2 className="w-4 h-4 text-[#C68401]" aria-hidden="true" />
          ) : (
            <VolumeX className="w-4 h-4 text-[#4B5563]" aria-hidden="true" />
          )}
          <span>{isPlaying ? "Studio Ambience: On" : "Studio Ambience: Off"}</span>
        </button>

        {isPlaying ? (
          <label className="inline-flex items-center gap-2 text-xs text-[#4B5563]">
            <span className="sr-only">Ambience volume</span>
            <input
              type="range"
              min={0.05}
              max={1}
              step={0.05}
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="w-24 accent-[#012549] cursor-pointer"
            />
          </label>
        ) : null}
      </div>
    );
  }

  return (
    <div
      aria-label="Studio Sound Control"
      className="inline-flex items-center gap-2"
    >
      <button
        type="button"
        onClick={toggleAudio}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? "Mute studio ambience" : "Play studio ambience"}
        title={isPlaying ? "Mute studio ambience" : "Play studio ambience"}
        className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-2.5 border border-[#E2E5EA] rounded-sm text-xs font-medium text-[#012549] hover:border-[#012549] transition-colors"
      >
        {isPlaying ? (
          <Volume2 className="w-3.5 h-3.5 text-[#C68401]" aria-hidden="true" />
        ) : (
          <VolumeX className="w-3.5 h-3.5 text-[#4B5563]" aria-hidden="true" />
        )}
        <span className="hidden xl:inline">
          {isPlaying ? "Sound On" : "Sound"}
        </span>
      </button>

      {isPlaying ? (
        <label className="inline-flex items-center">
          <span className="sr-only">Ambience volume</span>
          <input
            type="range"
            min={0.05}
            max={1}
            step={0.05}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="w-14 accent-[#012549] cursor-pointer"
          />
        </label>
      ) : null}
    </div>
  );
}
