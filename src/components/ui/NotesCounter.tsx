"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { birthday } from "@/content/birthday";
import { useExperience } from "@/context/ExperienceContext";
import { burst } from "@/lib/confetti";
import { NoteModal } from "./SecretNote";

export function NotesCounter() {
  const { opened, notesFound, totalNotes } = useExperience();
  const [bonusOpen, setBonusOpen] = useState(false);
  const celebrated = useRef(false);
  const count = notesFound.length;
  const complete = count >= totalNotes;

  useEffect(() => {
    if (!complete || celebrated.current) return;
    celebrated.current = true;
    // let the last note's modal be read first
    const t = window.setTimeout(() => {
      setBonusOpen(true);
      burst({ x: 0.5, y: 0.5 });
    }, 2500);
    return () => window.clearTimeout(t);
  }, [complete]);

  return (
    <>
      <AnimatePresence>
        {opened && (
          <motion.button
            type="button"
            onClick={() => complete && setBonusOpen(true)}
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.6, type: "spring", stiffness: 200, damping: 18 }}
            className="fixed bottom-5 left-5 z-[80] flex items-center gap-2 rounded-full bg-white/85 px-4 py-2 font-display text-sm shadow-lg ring-1 ring-rose/20 backdrop-blur"
            aria-label={`${count} of ${totalNotes} secret notes found`}
          >
            <motion.span key={count} initial={{ scale: 1.8 }} animate={{ scale: 1 }} className="text-lg">
              💌
            </motion.span>
            <span>
              <b className="text-rose">{count}</b>/{totalNotes}
              <span className="hidden sm:inline"> {complete ? "all found! tap me" : "secret notes hidden"}</span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>
      <NoteModal
        open={bonusOpen}
        onClose={() => setBonusOpen(false)}
        title="🎉 you found them all!"
        text={birthday.bonusMessage}
      />
    </>
  );
}
