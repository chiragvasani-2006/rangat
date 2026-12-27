"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import type { OccasionTheme } from "@/data/brand";
import type { MusicBlockData, SiteMediaItem } from "@/lib/blocks/types";

export interface MusicBlockProps {
  data: MusicBlockData;
  theme: OccasionTheme;
  mediaById: Readonly<Record<string, SiteMediaItem>>;
}

export function MusicBlock({ data, theme, mediaById }: MusicBlockProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const track = mediaById[data.mediaId];
  const hasAudio = Boolean(track && track.kind === "audio" && track.url);

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;

    const handleEnded = () => setPlaying(false);
    const handlePause = () => setPlaying(false);
    const handlePlay = () => {
      setPlaying(true);
      setError(null);
    };

    el.addEventListener("ended", handleEnded);
    el.addEventListener("pause", handlePause);
    el.addEventListener("play", handlePlay);
    return () => {
      el.removeEventListener("ended", handleEnded);
      el.removeEventListener("pause", handlePause);
      el.removeEventListener("play", handlePlay);
    };
  }, [hasAudio]);

  const togglePlay = async () => {
    const el = audioRef.current;
    if (!el) return;

    if (playing) {
      el.pause();
      return;
    }

    try {
      await el.play();
    } catch {
      setError("Could not start playback. Tap again to play.");
    }
  };

  const toggleMute = () => {
    const el = audioRef.current;
    if (!el) return;
    const next = !muted;
    el.muted = next;
    setMuted(next);
  };

  const title = data.title ?? track?.caption ?? "Celebration soundtrack";

  return (
    <section className="bg-pearl py-10 sm:py-14" aria-label="Background music">
      <Container>
        <div
          className="mx-auto flex max-w-2xl flex-col gap-4 rounded-3xl border border-mist p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
          style={{ backgroundColor: theme.softHex }}
        >
          <div className="flex items-center gap-4">
            <span
              aria-hidden="true"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
              style={{ backgroundColor: theme.hex, color: theme.onHex }}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 18V5l12-2v13" />
                <circle cx="6" cy="18" r="3" />
                <circle cx="18" cy="16" r="3" />
              </svg>
            </span>

            <div className="min-w-0">
              <p className="truncate font-display text-lg font-semibold text-ink sm:text-xl">
                {title}
              </p>
              <p className="text-xs text-ink/70 sm:text-sm">
                {hasAudio
                  ? playing
                    ? muted
                      ? "Playing (muted)"
                      : "Now playing"
                    : "Tap play to start music"
                  : "Audio track will play here once added"}
              </p>
            </div>
          </div>

          {hasAudio && track ? (
            <div className="flex items-center gap-2">
              <audio
                ref={audioRef}
                src={track.url}
                loop
                preload="none"
                playsInline
              />
              <button
                type="button"
                onClick={togglePlay}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold cursor-pointer transition-[filter,transform] duration-200 hover:brightness-95 motion-safe:active:scale-[0.98]"
                style={{ backgroundColor: theme.hex, color: theme.onHex }}
              >
                {playing ? "Pause" : "Play music"}
              </button>
              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? "Unmute music" : "Mute music"}
                aria-pressed={muted}
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-ink/25 bg-white px-4 text-sm font-semibold text-ink cursor-pointer transition-colors duration-200 hover:border-ink"
              >
                {muted ? "Unmute" : "Mute"}
              </button>
            </div>
          ) : null}
        </div>

        {error ? (
          <p
            role="alert"
            className="mx-auto mt-3 max-w-2xl text-center text-sm font-medium text-sindoor"
          >
            {error}
          </p>
        ) : null}
      </Container>
    </section>
  );
}
