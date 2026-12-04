"use client";

import { useRef } from "react";
import { birthday } from "@/content/birthday";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { useReveal } from "@/lib/useReveal";
import { ChapterHeading } from "@/components/ui/Heart";

const CARD_COLORS = ["bg-blush", "bg-mint", "bg-lavender", "bg-butter", "bg-peach"];
const pad = (n: number) => String(n).padStart(2, "0");

/** Chapter 4: a pinned deck of "things I adore about you" that flies apart card by card */
export function ReasonsDeck() {
  const root = useRef<HTMLElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const reasons = birthday.reasons;
  useReveal(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const cards = gsap.utils.toArray<HTMLElement>(".rd-card");
        const n = cards.length;

        // fan the deck slightly so it looks like a real stack
        cards.forEach((card, i) => {
          gsap.set(card, { zIndex: n - i, rotate: i === 0 ? -2 : gsap.utils.random(-7, 7), scale: 1 - Math.min(i, 3) * 0.04, y: Math.min(i, 3) * 14 });
        });

        const tl = gsap.timeline({
          defaults: { ease: "power1.in" },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${n * 55}%`,
            pin: true,
            scrub: 1,
            onUpdate: (self) => {
              const idx = Math.min(n - 1, Math.round(self.progress * (n - 1)));
              if (counter.current) counter.current.textContent = pad(idx + 1);
            },
          },
        });

        cards.forEach((card, i) => {
          if (i === n - 1) return;
          const dir = i % 2 ? 1 : -1;
          tl.to(card, { x: dir * window.innerWidth * 0.9, y: -120, rotate: dir * 35, opacity: 0, duration: 1 }, i);
          // the cards underneath shuffle up one step
          cards.slice(i + 1, i + 4).forEach((next, k) => {
            const vars: gsap.TweenVars = { scale: 1 - k * 0.04, y: k * 14, duration: 1, ease: "power1.out" };
            if (k === 0) vars.rotate = 0; // the new top card straightens up
            tl.to(next, vars, i);
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="relative flex flex-col items-center overflow-hidden bg-mint px-6 py-24 motion-safe:h-[100svh] motion-safe:justify-center motion-safe:py-0"
    >
      <ChapterHeading chapter="Chapter four" title="Things I adore about you" />
      <p data-reveal className="mt-2 hidden font-display text-ink/60 motion-safe:block">
        reason <span ref={counter}>01</span> / {pad(reasons.length)}
      </p>

      <div className="relative mt-10 grid w-full max-w-4xl place-items-center gap-5 motion-reduce:sm:grid-cols-2">
        {reasons.map((r, i) => (
          <div
            key={r.text}
            className={`rd-card flex aspect-[4/5] w-[min(78vw,340px)] flex-col justify-between rounded-[32px] ${
              CARD_COLORS[i % CARD_COLORS.length]
            } p-7 shadow-[0_24px_50px_-20px_rgba(91,58,85,0.45)] ring-[6px] ring-white motion-safe:col-start-1 motion-safe:row-start-1 motion-reduce:aspect-auto`}
          >
            <div className="flex items-start justify-between">
              <span className="font-display text-lg font-semibold text-ink/40">#{pad(i + 1)}</span>
              <span className="font-hand text-2xl text-rose">♥</span>
            </div>
            <span className="my-4 text-7xl">{r.emoji}</span>
            <p className="font-display text-2xl font-medium leading-snug text-ink">{r.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
