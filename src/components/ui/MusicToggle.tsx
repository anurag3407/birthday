"use client";

import { AnimatePresence, motion } from "motion/react";
import { useExperience } from "@/context/ExperienceContext";

/** Spinning vinyl that plays / pauses the background song */
export function MusicToggle() {
  const { opened, hasMusic, musicOn, toggleMusic } = useExperience();

  return (
    <AnimatePresence>
      {opened && hasMusic && (
        <motion.button
          type="button"
          onClick={toggleMusic}
          aria-label={musicOn ? "Pause music" : "Play music"}
          initial={{ scale: 0, rotate: -90 }}
          animate={{ scale: 1, rotate: 0 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          transition={{ type: "spring", stiffness: 260, damping: 16, delay: 1.2 }}
          className="fixed bottom-5 right-5 z-[80] grid h-14 w-14 place-items-center rounded-full bg-ink shadow-xl ring-4 ring-white/80"
        >
          <span
            className="animate-spin-slow absolute inset-1.5 rounded-full"
            style={{
              animationPlayState: musicOn ? "running" : "paused",
              background: "repeating-radial-gradient(circle, #3a2236 0 2px, #5b3a55 2px 4px)",
            }}
          />
          <span className="relative grid h-5 w-5 place-items-center rounded-full bg-rose text-[9px] text-white">
            {musicOn ? "♪" : "❚❚"}
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
