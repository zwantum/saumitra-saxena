"use client";

import React, { useRef, useState, useEffect } from "react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";

interface AudioPlayerProps {
  src: string;
  title: string;
  subtitle?: string;
  durationLabel?: string;
  accentColor?: string;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function AudioPlayer({
  src,
  title,
  subtitle,
  durationLabel,
  accentColor = "#14666B",
}: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onLoadedMetadata = () => setDuration(audio.duration);
    const onEnded = () => setIsPlaying(false);

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.removeEventListener("ended", onEnded);
    };
  }, []);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      await audio.play();
      setIsPlaying(true);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio) return;
    const val = Number(e.target.value);
    audio.currentTime = val;
    setCurrentTime(val);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio) return;
    const val = Number(e.target.value);
    audio.volume = val;
    setVolume(val);
    setMuted(val === 0);
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const nextMuted = !muted;
    audio.muted = nextMuted;
    setMuted(nextMuted);
  };

  const cycleRate = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const rates = [1, 1.25, 1.5, 0.75];
    const nextRate = rates[(rates.indexOf(playbackRate) + 1) % rates.length];
    audio.playbackRate = nextRate;
    setPlaybackRate(nextRate);
  };

  const progressPct = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="bg-white border border-[#E8E5DF] rounded-sm p-4 sm:p-5 transition-colors hover:border-[#14666B]/40">
      <audio ref={audioRef} src={src} preload="none" />

      <div className="flex items-start sm:items-center gap-4">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? `Pause ${title}` : `Play ${title}`}
          style={{ backgroundColor: accentColor }}
          className="w-11 h-11 rounded-full text-white flex items-center justify-center flex-none shadow-sm hover:opacity-90 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#14666B]"
        >
          {isPlaying ? (
            <Pause className="w-4 h-4 fill-current" />
          ) : (
            <Play className="w-4 h-4 fill-current ml-0.5" />
          )}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h4 className="font-display text-lg font-medium text-[#242424] truncate">
              {title}
            </h4>
            <span className="font-sans text-xs text-[#777777] tabular-nums">
              {formatTime(currentTime)} /{" "}
              {duration > 0 ? formatTime(duration) : durationLabel || "0:00"}
            </span>
          </div>
          {subtitle && (
            <p className="text-sm text-[#777777] mt-0.5 line-clamp-1">{subtitle}</p>
          )}

          {/* Progress Bar */}
          <div className="mt-2.5 flex items-center gap-3">
            <input
              type="range"
              min={0}
              max={duration || 100}
              step={0.1}
              value={currentTime}
              onChange={handleSeek}
              aria-label={`Seek ${title}`}
              className="w-full h-1.5 bg-[#E8E5DF] rounded-lg appearance-none cursor-pointer accent-[#14666B]"
              style={{
                background: `linear-gradient(to right, ${accentColor} ${progressPct}%, #E8E5DF ${progressPct}%)`,
              }}
            />
          </div>

          {/* Controls row */}
          <div className="mt-2.5 flex items-center justify-between gap-4 font-sans text-xs text-[#777777]">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? "Unmute" : "Mute"}
                className="p-1 hover:text-[#242424] transition-colors"
              >
                {muted ? (
                  <VolumeX className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={muted ? 0 : volume}
                onChange={handleVolumeChange}
                aria-label="Volume"
                className="w-20 h-1 bg-[#E8E5DF] rounded-lg appearance-none cursor-pointer accent-[#14666B]"
              />
            </div>

            <button
              type="button"
              onClick={cycleRate}
              aria-label="Playback speed"
              className="px-2 py-0.5 rounded border border-[#E8E5DF] hover:border-[#14666B] hover:text-[#14666B] transition-colors tabular-nums"
            >
              {playbackRate}×
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
