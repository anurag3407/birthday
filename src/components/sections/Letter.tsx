"use client";

import { useRef } from "react";
import { birthday, withName } from "@/content/birthday";
import { gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";
import { useReveal } from "@/lib/useReveal";
import { ChapterHeading } from "@/components/ui/Heart";
import { SecretNote } from "@/components/ui/SecretNote";

/** Chapter 7: a handwritten letter that "inks in" word by word as you scroll */
export function Letter() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(".lt-paper", {
          y: 120,
          rotate: 6,
          opacity: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: { trigger: ".lt-paper", start: "top 90%" },
        });

        const split = SplitText.create(".lt-ink", { type: "words" });
        gsap.fromTo(
          split.words,
          { opacity: 0.12 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.1,
            scrollTrigger: { trigger: ".lt-body", start: "top 75%", end: "bottom 55%", scrub: true },
          },
        );

        gsap.fromTo(
          ".lt-sign path",
          { drawSVG: "0%" },
          {
            drawSVG: "100%",
            ease: "none",
            stagger: 0.4,
            scrollTrigger: { trigger: ".lt-sign", start: "top 85%", end: "top 55%", scrub: true },
          },
        );

        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-gradient-to-b from-blush to-lavender px-4 py-28">
      <ChapterHeading chapter="Chapter seven" title="A letter for you" />

      <div className="lt-paper paper-lines relative mx-auto mt-14 max-w-2xl -rotate-1 rounded-md px-8 pb-14 pt-12 shadow-[0_30px_60px_-20px_rgba(91,58,85,0.4)] md:pl-20 md:pr-14">
        <span className="absolute -top-4 left-1/2 h-8 w-32 -translate-x-1/2 rotate-2 bg-rose/30" />

        <div className="lt-body font-hand text-[1.7rem] leading-[40px] text-ink md:text-[1.9rem]">
          <p className="lt-ink mb-[40px] text-rose">{withName(birthday.letter.greeting)}</p>
          {birthday.letter.paragraphs.map((p) => (
            <p key={p} className="lt-ink mb-[40px]">
              {withName(p)}
            </p>
          ))}
          <p className="lt-ink">{birthday.letter.signoff}</p>
        </div>

        <div className="lt-sign mt-2 flex items-end gap-3">
          <svg viewBox="0 0 260 80" className="h-16 w-52 md:h-20 md:w-64" aria-hidden="true">
            <path
              d="M8 52 C 20 18, 42 14, 46 40 S 62 72, 80 44 S 104 10, 116 38 S 138 66, 156 36 S 182 18, 196 42 C 204 56, 222 54, 236 38"
              fill="none"
              stroke="#5b3a55"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path d="M24 66 C 90 60, 170 62, 246 58" fill="none" stroke="#ff6fa3" strokeWidth="2.5" strokeLinecap="round" />
            <path
              d="M244 22 c -4 -8 -14 -6 -12 2 c 1 5 12 12 12 12 s 11 -7 12 -12 c 2 -8 -8 -10 -12 -2 z"
              fill="none"
              stroke="#ff6fa3"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          </svg>
          <span className="mb-2 font-hand text-3xl text-rose">{birthday.yourName}</span>
        </div>

        <SecretNote id="letter" className="bottom-4 right-4" />
      </div>
    </section>
  );
}
