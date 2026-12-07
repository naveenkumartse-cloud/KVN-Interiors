"use client";

import { useSyncExternalStore } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { studioAudio, type AudioSnapshot } from "@/lib/studio-audio";

const SERVER_SNAPSHOT: AudioSnapshot = {
  enabled: false,
  volume: 0.65,
  contextState: "idle",
};

function getServerSnapshot(): AudioSnapshot {
  return SERVER_SNAPSHOT;
}

/**
 * Muted-by-default global Studio Sound toggle synchronized across header and mobile drawer.
 */
export function AmbientAudioControl({
  variant = "header",
}: {
  variant?: "header" | "drawer";
}) {
  const { enabled, volume, contextState } = useSyncExternalStore(
    studioAudio.subscribe,
    studioAudio.getSnapshot,
    getServerSnapshot
  );

  const handleToggle = () => {
    void studioAudio.toggle();
  };

  if (variant === "drawer") {
    return (
      <div className="flex items-center justify-between gap-3 py-2">
        <button
          type="button"
          onClick={handleToggle}
          aria-pressed={enabled}
          data-audio-state={enabled ? contextState : "muted"}
          aria-label={enabled ? "Mute studio ambience and UI acoustics" : "Enable studio ambience and UI acoustics"}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#012549] min-h-[44px] cursor-pointer"
        >
          {enabled ? (
            <Volume2 className="w-4 h-4 text-[#C68401]" aria-hidden="true" />
          ) : (
            <VolumeX className="w-4 h-4 text-[#4B5563]" aria-hidden="true" />
          )}
          <span>{enabled ? "Studio Sound: On" : "Studio Sound: Off"}</span>
        </button>

        {enabled ? (
          <label className="inline-flex items-center gap-2 text-xs text-[#4B5563]">
            <span className="sr-only">Sound volume</span>
            <input
              type="range"
              min={0.1}
              max={1}
              step={0.05}
              value={volume}
              onChange={(e) => studioAudio.setVolume(Number(e.target.value))}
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
        onClick={handleToggle}
        aria-pressed={enabled}
        data-audio-state={enabled ? contextState : "muted"}
        aria-label={enabled ? "Mute studio ambience and UI acoustics" : "Enable studio ambience and UI acoustics"}
        title={enabled ? "Mute studio sound" : "Turn on calm studio sound"}
        className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-2.5 border border-[#E2E5EA] rounded-sm text-xs font-medium text-[#012549] hover:border-[#012549] transition-colors cursor-pointer"
      >
        {enabled ? (
          <Volume2 className="w-3.5 h-3.5 text-[#C68401]" aria-hidden="true" />
        ) : (
          <VolumeX className="w-3.5 h-3.5 text-[#4B5563]" aria-hidden="true" />
        )}
        <span className="hidden xl:inline">
          {enabled ? "Sound On" : "Sound"}
        </span>
      </button>

      {enabled ? (
        <label className="inline-flex items-center">
          <span className="sr-only">Sound volume</span>
          <input
            type="range"
            min={0.1}
            max={1}
            step={0.05}
            value={volume}
            onChange={(e) => studioAudio.setVolume(Number(e.target.value))}
            className="w-14 accent-[#012549] cursor-pointer"
          />
        </label>
      ) : null}
    </div>
  );
}
