"use client";

import { useRef, useState } from "react";
import { birthday } from "@/content/birthday";
import { useExperience } from "@/context/ExperienceContext";
import { gsap, useGSAP } from "@/lib/gsap";
import { Heart } from "@/components/ui/Heart";

/** Chapter 0: a sealed envelope. Opening it starts the music and unlocks scrolling. */
export function EnvelopeGate() {
  const { opened, open, startMusic } = useExperience();
  const root = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState(false);

  // gentle entrance for the envelope itself
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".gate-env", { y: 80, rotate: -6, opacity: 0, duration: 1.1, ease: "back.out(1.6)" });
        gsap.from(".gate-text > *", { y: 20, opacity: 0, stagger: 0.15, delay: 0.3, duration: 0.8, ease: "power3.out" });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const { contextSafe } = useGSAP({ scope: root });

  const handleOpen = contextSafe(() => {
    if (busy) return;
    setBusy(true);
    startMusic(); // a tap is required by browsers before audio can play

    const tl = gsap.timeline({ onComplete: open });
    tl.to(".gate-seal", { scale: 1.25, duration: 0.15, ease: "power1.out" })
      .to(".gate-seal", { scale: 0, rotate: 120, opacity: 0, duration: 0.35, ease: "back.in(2)" })
      .to(".gate-flap", { rotateX: 180, duration: 0.7, ease: "power2.inOut" }, "-=0.05")
      .set(".gate-flap", { zIndex: 1 })
      .to(".gate-text", { opacity: 0, y: -24, duration: 0.4 }, "<")
      .to(".gate-letter", { yPercent: -62, duration: 0.9, ease: "power3.out" })
      .to(".gate-env", { scale: 1.5, y: 60, opacity: 0, duration: 0.8, ease: "power2.in" }, "+=0.55")
      .to(root.current, { autoAlpha: 0, duration: 0.7, ease: "power1.out" }, "-=0.35");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) tl.timeScale(3);
  });

  if (opened) return null;

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-gradient-to-b from-blush via-peach to-lavender px-6"
    >
      {/* scattered decor */}
      {["left-[10%] top-[14%]", "right-[12%] top-[22%]", "left-[18%] bottom-[16%]", "right-[20%] bottom-[12%]"].map(
        (pos, i) => (
          <Heart key={pos} className={`animate-bob absolute h-8 w-8 opacity-40 ${pos}`} fill={i % 2 ? "#c9b6ff" : "#ff6fa3"} />
        ),
      )}

      <div className="flex flex-col items-center gap-10">
        <div className="gate-text text-center">
          <p className="font-display text-lg text-ink/70 md:text-xl">{birthday.gate.line}</p>
          <p className="font-hand text-6xl leading-none text-rose md:text-7xl">{birthday.friendName} 💌</p>
        </div>

        <div className="gate-env relative aspect-[1.45] w-[min(86vw,420px)]" style={{ perspective: 900 }}>
          {/* back of envelope */}
          <div className="absolute inset-0 rounded-2xl bg-[#f7a8c0] shadow-[0_30px_60px_-20px_rgba(91,58,85,0.45)]" />

          {/* the letter inside */}
          <div className="gate-letter absolute inset-x-[7%] top-[6%] bottom-[6%] z-[2] flex flex-col items-center justify-start rounded-lg bg-cream pt-[8%] shadow-inner">
            <p className="font-hand text-3xl text-rose md:text-4xl">Happy Birthday!</p>
            <p className="font-display text-sm text-ink/60">{birthday.gate.letterPeek}</p>
          </div>

          {/* front pocket */}
          <div className="pointer-events-none absolute inset-0 z-[3] overflow-hidden rounded-2xl">
            <div className="absolute inset-0 bg-[#ffc2d3]" style={{ clipPath: "polygon(0 0, 52% 56%, 0 100%)" }} />
            <div className="absolute inset-0 bg-[#ffc2d3]" style={{ clipPath: "polygon(100% 0, 48% 56%, 100% 100%)" }} />
            <div className="absolute inset-0 bg-[#ffb0c6]" style={{ clipPath: "polygon(0 100%, 50% 44%, 100% 100%)" }} />
          </div>

          {/* top flap */}
          <div
            className="gate-flap absolute inset-x-0 top-0 z-[4] h-[60%] origin-top bg-[#ff9fbc]"
            style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)", borderRadius: "16px 16px 0 0" }}
          />

          {/* wax seal */}
          <button
            type="button"
            onClick={handleOpen}
            aria-label="Open the envelope"
            className="gate-seal absolute left-1/2 top-[60%] z-[5] grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-rose shadow-[0_8px_20px_rgba(255,111,163,0.55),inset_0_-6px_0_rgba(0,0,0,0.12)] ring-4 ring-[#ff8fb6] transition-transform hover:scale-110"
          >
            <Heart className="h-9 w-9 text-white" />
          </button>
        </div>

        <p className="gate-text animate-nudge font-hand text-2xl text-ink/70">{birthday.gate.hint} ✨</p>
      </div>
    </div>
  );
}
