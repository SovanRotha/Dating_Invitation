"use client";

import { motion } from "framer-motion";
import { Mic, Pause, Play, SkipBack, SkipForward, Volume2 } from "lucide-react";
import type { ChapterProps } from "@/components/layout/experience";
import { IconButton } from "@/components/ui/button";
import { Chapter } from "@/components/ui/chapter";
import { invitation } from "@/config/invitation";
import { ui } from "@/config/ui";
import { useAudio, useAudioProgress } from "@/providers/audio-provider";
import { useInvitation } from "@/providers/invitation-provider";
import { Cover } from "./cover";

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export function Playlist({ go }: ChapterProps) {
  const { t } = useInvitation();
  const { track, index, playing, failed, volume, play, pause, toggle, step, setVolume } = useAudio();
  const voice = invitation.voiceMessage;

  return (
    <Chapter wide title={t(ui.playlistTitle)} lead={t(ui.playlistLead)} next={{ label: t(ui.playlistNext), go: () => go("question") }}>
      {track && (
        <div className="card mx-auto grid max-w-4xl gap-6 p-[clamp(1rem,4vw,2rem)] md:grid-cols-2 md:gap-10">
          <motion.div key={track.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-3xl shadow-soft">
            <Cover track={track} index={index} />
          </motion.div>
          <div className="flex flex-col justify-center">
            <h2 className="font-heading text-3xl">{track.title}</h2>
            <p>{track.artist}</p>
            <ProgressBar />
            <div className="mt-2 flex items-center justify-center gap-4">
              <IconButton label={t(ui.prevTrack)} onClick={() => step(-1)}><SkipBack size={20} aria-hidden /></IconButton>
              <IconButton label={t(playing ? ui.pause : ui.play)} onClick={toggle} className="size-16! bg-primary! shadow-soft">
                {playing ? <Pause size={26} aria-hidden /> : <Play size={26} aria-hidden className="ml-1" />}
              </IconButton>
              <IconButton label={t(ui.nextTrack)} onClick={() => step(1)}><SkipForward size={20} aria-hidden /></IconButton>
            </div>
            <label className="mt-3 flex min-h-11 items-center gap-3">
              <Volume2 size={18} aria-hidden /><span className="sr-only">{t(ui.volume)}</span>
              <input type="range" min={0} max={1} step={0.05} value={volume} onChange={(e) => setVolume(Number(e.target.value))} className="w-full" />
            </label>
            <p role="status" className="text-sm">{failed && t(ui.trackError)}</p>
            <ol className="mt-3 grid gap-1">
              {invitation.playlist.map((song, i) => (
                <li key={song.id}>
                  <button type="button" onClick={() => play(i)} aria-current={i === index} className={`flex min-h-12 w-full items-center gap-3 rounded-2xl p-2 pr-4 text-left hover:bg-blush ${i === index ? "bg-blush font-medium" : ""}`}>
                    <span className="size-10 shrink-0 overflow-hidden rounded-xl"><Cover track={song} index={i} /></span>
                    <span className="min-w-0 flex-1 truncate">{song.title}</span>
                    {i === index && playing && <Equalizer />}
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}
      {voice && (
        <div className="card mx-auto mt-5 flex max-w-4xl flex-wrap items-center gap-4 p-5">
          <Mic aria-hidden className="text-rose" />
          <p className="flex-1 font-hand text-2xl">{t(voice.title)}</p>
          <audio controls preload="none" src={voice.src} onPlay={pause} className="w-full sm:w-72" />
        </div>
      )}
    </Chapter>
  );
}

function ProgressBar() {
  const { t } = useInvitation();
  const { time, duration, seek } = useAudioProgress();
  return (
    <div className="mt-4">
      <input
        type="range" min={0} max={duration || 1} step={1} value={Math.min(time, duration || 1)} disabled={!duration} aria-label={t(ui.seek)} aria-valuetext={clock(time)}
        onChange={(e) => seek(Number(e.target.value))} className="h-6 w-full"
      />
      <div className="flex justify-between text-sm tabular-nums"><span>{clock(time)}</span><span>{clock(duration)}</span></div>
    </div>
  );
}

function Equalizer() {
  return (
    <span className="flex h-4 items-end gap-0.5" aria-hidden="true">
      {[0.5, 0.8, 0.6].map((d) => (
        <motion.span key={d} className="h-full w-1 origin-bottom rounded-full bg-rose" animate={{ scaleY: [0.3, 1, 0.3] }} transition={{ duration: d, repeat: Infinity }} />
      ))}
    </span>
  );
}
