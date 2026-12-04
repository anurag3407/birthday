"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { birthday } from "@/content/birthday";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { burst } from "@/lib/confetti";
import { useReveal } from "@/lib/useReveal";
import { ChapterHeading } from "@/components/ui/Heart";

const SPRINKLE_COLORS = ["#ff6fa3", "#8fd9b6", "#b9a3ff", "#ffcf6e", "#ffffff"];

function Drip({ color = "#fffaf3" }: { color?: string }) {
  return (
    <svg viewBox="0 0 200 40" preserveAspectRatio="none" className="cw-drip absolute inset-x-0 top-0 h-[55%] w-full origin-top" aria-hidden="true">
      <path
        fill={color}
        d="M0 0 H200 V14 C 192 14, 192 30, 184 30 S 176 14, 168 16 S 158 34, 148 32 S 140 14, 128 16 S 118 26, 108 26 S 98 12, 88 14 S 78 36, 66 34 S 58 14, 46 16 S 36 28, 26 26 S 14 12, 0 14 Z"
      />
    </svg>
  );
}

function Sprinkles({ count, seed }: { count: number; seed: number }) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => {
        const r = Math.abs(Math.sin((i + 1) * 9.13 + seed * 3.7));
        const r2 = Math.abs(Math.sin((i + 1) * 4.71 + seed * 1.3));
        return (
          <span
            key={i}
            className="cw-sprinkle absolute h-1.5 w-3 rounded-full"
            style={{
              left: `${(8 + r * 84).toFixed(1)}%`,
              top: `${(50 + r2 * 38).toFixed(1)}%`,
              rotate: `${Math.round(r * 180)}deg`,
              background: SPRINKLE_COLORS[i % SPRINKLE_COLORS.length],
            }}
          />
        );
      })}
    </>
  );
}

/** Chapter 6: the cake builds itself as you scroll; tap the candles to make a wish */
export function CakeWish() {
  const root = useRef<HTMLElement>(null);
  const total = birthday.cake.candles;
  const [out, setOut] = useState<boolean[]>(() => Array(total).fill(false));
  const outRef = useRef(out);
  const granted = out.every(Boolean);
  useReveal(root);

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.set(".cw-candles", { pointerEvents: "none" });
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top top", end: "+=170%", pin: true, scrub: 1 },
        });
        tl.from(".cw-plate", { scaleX: 0, opacity: 0, duration: 0.5, ease: "back.out(2)" })
          .from(".cw-tier", {
            y: () => -window.innerHeight,
            opacity: 0,
            duration: 1,
            ease: "bounce.out",
            stagger: { each: 0.6, from: "end" },
          })
          .from(".cw-drip", { scaleY: 0, transformOrigin: "50% 0%", duration: 0.5, stagger: 0.2, ease: "power2.out" })
          .from(".cw-sprinkle", { scale: 0, duration: 0.3, stagger: { each: 0.02, from: "random" }, ease: "back.out(3)" }, "-=0.3")
          .from(".cw-candle", { y: 30, opacity: 0, duration: 0.5, stagger: 0.1, ease: "back.out(2)" })
          .from(".cw-light", { scale: 0, opacity: 0, duration: 0.4, stagger: 0.12, ease: "back.out(3)" })
          .from(".cw-prompt", { y: 24, opacity: 0, duration: 0.5 })
          .set(".cw-candles", { pointerEvents: "auto" })
          .to({}, { duration: 0.6 });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const blow = contextSafe((i: number) => {
    if (outRef.current[i]) return;
    const candle = root.current!.querySelectorAll<HTMLElement>(".cw-candle")[i];
    gsap
      .timeline()
      .to(candle.querySelector(".cw-blow"), { scaleY: 0, scaleX: 0.4, opacity: 0, y: -6, duration: 0.35, ease: "power2.in" })
      .fromTo(
        candle.querySelector(".cw-smoke"),
        { opacity: 0.8, y: 0, scale: 0.6 },
        { opacity: 0, y: -50, x: gsap.utils.random(-12, 12), scale: 2.4, duration: 1.4, ease: "power1.out" },
        0.1,
      );

    const next = outRef.current.map((v, k) => (k === i ? true : v));
    outRef.current = next;
    setOut(next);
    if (next.every(Boolean)) {
      window.setTimeout(() => {
        burst({ x: 0.5, y: 0.55 });
        window.setTimeout(() => burst({ x: 0.25, y: 0.6 }), 250);
        window.setTimeout(() => burst({ x: 0.75, y: 0.6 }), 450);
      }, 350);
    }
  });

  const relight = contextSafe(() => {
    gsap.to(".cw-blow", { scaleY: 1, scaleX: 1, opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: "back.out(3)" });
    outRef.current = Array(total).fill(false);
    setOut(outRef.current);
  });

  return (
    <section
      ref={root}
      className="relative flex flex-col items-center overflow-hidden bg-gradient-to-b from-butter to-blush px-6 py-24 motion-safe:h-[100svh] motion-safe:justify-center motion-safe:py-0"
    >
      <ChapterHeading chapter="Chapter six" title="Make a wish" />

      {/* the cake */}
      <div className="relative mt-8 flex w-[min(78vw,340px)] md:mt-12 flex-col items-center">
        {/* candles */}
        <div className="cw-candles relative z-10 flex w-[56%] justify-evenly">
          {Array.from({ length: total }, (_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => blow(i)}
              aria-label={out[i] ? `Candle ${i + 1} is out` : `Blow out candle ${i + 1}`}
              className="cw-candle relative flex cursor-pointer flex-col items-center px-1.5 pt-10"
            >
              <span className="cw-smoke pointer-events-none absolute left-1/2 top-0 h-6 w-6 -translate-x-1/2 rounded-full bg-ink/20 opacity-0 blur-[3px]" />
              <span className="cw-light absolute left-1/2 top-1 -ml-2.5">
                <span className="cw-blow block origin-bottom">
                  <span
                    className="animate-flicker block h-8 w-5 bg-gradient-to-t from-[#ff9a3c] via-[#ffd25e] to-[#fff6c8] shadow-[0_0_18px_6px_rgba(255,200,90,0.55)]"
                    style={{ borderRadius: "50% 50% 50% 50% / 62% 62% 38% 38%" }}
                  />
                </span>
              </span>
              <span className="h-2 w-0.5 bg-ink/60" />
              <span
                className="block h-14 w-3.5 rounded-sm shadow-sm"
                style={{ background: "repeating-linear-gradient(-45deg, #ff8fb6 0 5px, #fff 5px 10px)" }}
              />
            </button>
          ))}
        </div>

        <div className="cw-tier relative h-16 w-[56%] overflow-hidden rounded-t-2xl bg-[#bfeedb] shadow-inner">
          <Drip />
          <Sprinkles count={6} seed={1} />
        </div>
        <div className="cw-tier relative h-20 w-[78%] overflow-hidden rounded-t-2xl bg-[#d9ccff] shadow-inner">
          <Drip color="#ffd6e0" />
          <Sprinkles count={9} seed={2} />
        </div>
        <div className="cw-tier relative h-24 w-full overflow-hidden rounded-t-2xl bg-[#ffb3c8] shadow-inner">
          <Drip />
          <Sprinkles count={12} seed={3} />
        </div>
        <div className="cw-plate h-5 w-[118%] rounded-full bg-white shadow-[0_14px_30px_-8px_rgba(91,58,85,0.35)]" />
      </div>

      <div className="cw-prompt mt-6 min-h-[96px] max-w-md text-center">
        <AnimatePresence mode="wait">
          {granted ? (
            <motion.div
              key="granted"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 14 }}
            >
              <p className="font-hand text-4xl text-rose md:text-5xl">{birthday.cake.granted}</p>
              <button
                type="button"
                onClick={relight}
                className="mt-3 font-display text-sm text-ink/60 underline decoration-rose/50 underline-offset-4 hover:text-ink"
              >
                light them again
              </button>
            </motion.div>
          ) : (
            <motion.p
              key="prompt"
              exit={{ opacity: 0, y: -10 }}
              className="font-display text-lg text-ink/75 md:text-xl"
            >
              {birthday.cake.prompt}
              <span className="mt-1 block font-hand text-2xl text-rose">
                {out.filter(Boolean).length}/{total} out
              </span>
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
