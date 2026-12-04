"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { birthday } from "@/content/birthday";
import { useExperience } from "@/context/ExperienceContext";
import { Heart } from "./Heart";

/** A tiny glinting heart hidden somewhere on the page. Click it to read a secret note. */
export function SecretNote({ id, className = "" }: { id: string; className?: string }) {
  const { notesFound, findNote } = useExperience();
  const [open, setOpen] = useState(false);
  const note = birthday.secretNotes.find((n) => n.id === id);
  const index = birthday.secretNotes.findIndex((n) => n.id === id) + 1;
  const found = notesFound.includes(id);

  if (!note) return null;

  return (
    <>
      <button
        type="button"
        aria-label="A secret note"
        onClick={() => {
          findNote(id);
          setOpen(true);
        }}
        className={`group absolute z-20 grid h-9 w-9 cursor-pointer place-items-center rounded-full transition-opacity ${
          found ? "opacity-50" : "opacity-90"
        } ${className}`}
      >
        <span className="absolute inset-0 rounded-full bg-white/50 blur-md transition group-hover:bg-white/90" />
        <Heart className="animate-twinkle relative h-5 w-5 text-rose drop-shadow" />
      </button>
      <NoteModal open={open} onClose={() => setOpen(false)} title={`psst… secret note #${index} 💌`} text={note.text} />
    </>
  );
}

export function NoteModal({
  open,
  onClose,
  title,
  text,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  text: string;
}) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[110] grid place-items-center bg-ink/25 p-6 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            className="relative w-full max-w-sm rounded-3xl bg-cream p-7 text-center shadow-2xl ring-4 ring-white"
            initial={{ scale: 0.6, rotate: -8, y: 40 }}
            animate={{ scale: 1, rotate: -1.5, y: 0 }}
            exit={{ scale: 0.7, rotate: 6, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute -top-4 left-1/2 h-7 w-24 -translate-x-1/2 rotate-2 rounded-sm bg-rose/40" />
            <p className="font-hand text-2xl text-rose">{title}</p>
            <p className="mt-3 font-display text-lg leading-relaxed">{text}</p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-full bg-rose px-6 py-2 font-display font-medium text-white shadow-md transition hover:scale-105 active:scale-95"
            >
              aww, okay 💗
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
