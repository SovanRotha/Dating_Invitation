"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import { invitation } from "@/config/invitation";
import type { Track } from "@/config/types";

interface AudioContextValue {
  audioRef: RefObject<HTMLAudioElement | null>;
  track: Track | undefined;
  index: number;
  playing: boolean;
  failed: boolean;
  volume: number;
  play: (index?: number) => void;
  pause: () => void;
  toggle: () => void;
  step: (by: number) => void;
  setVolume: (volume: number) => void;
}

const Context = createContext<AudioContextValue | null>(null);
const tracks = invitation.playlist;

/** One player for the whole site: the top-bar button and the playlist chapter control the same music. */
export function AudioProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [volume, setVolumeState] = useState(0.6);

  // Only ever called from a tap or when a song she started has ended.
  const play = useCallback((next?: number) => {
    const audio = audioRef.current;
    if (!audio || tracks.length === 0) return;
    const wanted = next === undefined ? index : (next + tracks.length) % tracks.length;
    const src = tracks[wanted]?.src;
    if (!src) return;
    if (audio.getAttribute("src") !== src) audio.src = src;
    audio.volume = volume;
    setIndex(wanted);
    setFailed(false);
    audio.play().catch((error: unknown) => {
      if (error instanceof DOMException && error.name === "AbortError") return; // another song was chosen meanwhile
      setPlaying(false);
      setFailed(true);
    });
  }, [index, volume]);

  const pause = useCallback(() => audioRef.current?.pause(), []);
  const setVolume = useCallback((v: number) => {
    setVolumeState(v);
    if (audioRef.current) audioRef.current.volume = v;
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio && !audio.getAttribute("src") && tracks[0]) audio.src = tracks[0].src;
  }, []);

  const value = useMemo<AudioContextValue>(() => ({
    audioRef, track: tracks[index], index, playing, failed, volume, play, pause, setVolume,
    toggle: () => (playing ? pause() : play()),
    step: (by) => play(index + by),
  }), [index, playing, failed, volume, play, pause, setVolume]);

  return (
    <Context value={value}>
      {children}
      <audio ref={audioRef} preload="metadata" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => play(index + 1)} />
    </Context>
  );
}

export function useAudio(): AudioContextValue {
  const value = useContext(Context);
  if (!value) throw new Error("useAudio must be used inside AudioProvider");
  return value;
}

/** Position in the song. Kept apart so that only the progress bar redraws while music plays. */
export function useAudioProgress() {
  const { audioRef } = useAudio();
  const [progress, setProgress] = useState({ time: 0, duration: 0 });
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const read = () => setProgress({ time: audio.currentTime, duration: Number.isFinite(audio.duration) ? audio.duration : 0 });
    const events = ["timeupdate", "loadedmetadata", "seeked", "emptied"] as const;
    events.forEach((e) => audio.addEventListener(e, read));
    read();
    return () => events.forEach((e) => audio.removeEventListener(e, read));
  }, [audioRef]);
  const seek = (time: number) => { if (audioRef.current) audioRef.current.currentTime = time; };
  return { ...progress, seek };
}
