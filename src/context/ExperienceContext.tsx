"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { birthday } from "@/content/birthday";

type Experience = {
  /** envelope has been opened and the story is unlocked */
  opened: boolean;
  open: () => void;
  hasMusic: boolean;
  musicOn: boolean;
  startMusic: () => void;
  toggleMusic: () => void;
  notesFound: string[];
  findNote: (id: string) => void;
  totalNotes: number;
};

const ExperienceContext = createContext<Experience | null>(null);

export function ExperienceProvider({ children }: { children: ReactNode }) {
  const [opened, setOpened] = useState(false);
  const [hasMusic, setHasMusic] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [notesFound, setNotesFound] = useState<string[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Only offer music if the file actually exists in /public/music
  useEffect(() => {
    let cancelled = false;
    fetch(birthday.musicSrc, { method: "HEAD" })
      .then((res) => {
        const type = res.headers.get("content-type") ?? "";
        if (cancelled || !res.ok || !type.startsWith("audio")) return;
        const audio = new Audio(birthday.musicSrc);
        audio.loop = true;
        audio.volume = 0.45;
        audioRef.current = audio;
        setHasMusic(true);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      audioRef.current?.pause();
    };
  }, []);

  const startMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio
      .play()
      .then(() => setMusicOn(true))
      .catch(() => setMusicOn(false));
  }, []);

  const toggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) startMusic();
    else {
      audio.pause();
      setMusicOn(false);
    }
  }, [startMusic]);

  const findNote = useCallback((id: string) => {
    setNotesFound((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const value = useMemo<Experience>(
    () => ({
      opened,
      open: () => setOpened(true),
      hasMusic,
      musicOn,
      startMusic,
      toggleMusic,
      notesFound,
      findNote,
      totalNotes: birthday.secretNotes.length,
    }),
    [opened, hasMusic, musicOn, startMusic, toggleMusic, notesFound, findNote],
  );

  return <ExperienceContext.Provider value={value}>{children}</ExperienceContext.Provider>;
}

export function useExperience() {
  const ctx = useContext(ExperienceContext);
  if (!ctx) throw new Error("useExperience must be used inside <ExperienceProvider>");
  return ctx;
}
