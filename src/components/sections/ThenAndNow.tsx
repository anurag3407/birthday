"use client";

import { useRef } from "react";
import { birthday } from "@/content/birthday";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { useReveal } from "@/lib/useReveal";
import { ChapterHeading } from "@/components/ui/Heart";

type Card = (typeof birthday.thenNow)["then"];

function StoryCard({ card, variant }: { card: Card; variant: "then" | "now" }) {
  const isThen = variant === "then";
  return (
    <article
      className={`tn-${variant} w-[min(90vw,880px)] rounded-[28px] p-4 shadow-[0_30px_60px_-25px_rgba(91,58,85,0.45)] ring-4 ring-white md:flex md:items-center md:gap-8 md:p-5 motion-safe:col-start-1 motion-safe:row-start-1 ${
        isThen ? "bg-[#fbf3ea]" : "bg-white"
      }`}
    >
      <img
        src={card.image}
        alt={card.label}
        className={`aspect-[4/3] w-full rounded-2xl object-cover md:w-1/2 ${isThen ? "sepia-[.35] saturate-75" : ""}`}
      />
      <div className={`tn-${variant}-copy mt-4 px-2 pb-2 md:mt-0 md:px-0`}>
        <p className="font-hand text-3xl text-rose">{card.label}</p>
        <p className="font-display text-5xl font-bold text-ink/90 md:text-6xl">{card.year}</p>
        <p className="mt-3 font-display text-base leading-relaxed text-ink/75 md:text-lg">{card.text}</p>
      </div>
    </article>
  );
}

/** Chapter 2: pinned "how it started → how it's going" wipe */
export function ThenAndNow() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root.current, start: "top top", end: "+=160%", pin: true, scrub: 1 },
        });
        tl.fromTo(
          ".tn-now",
          { clipPath: "inset(100% 0% 0% 0% round 28px)" },
          { clipPath: "inset(0% 0% 0% 0% round 28px)", duration: 1 },
        )
          .to(".tn-then", { scale: 0.88, rotate: -5, filter: "blur(3px)", duration: 1 }, 0)
          .to(".tn-word-then", { yPercent: -60, opacity: 0, duration: 0.6 }, 0)
          .fromTo(".tn-word-now", { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6 }, 0.4)
          .from(".tn-now-copy > *", { y: 40, opacity: 0, stagger: 0.1, duration: 0.4 }, 0.55)
          .to({}, { duration: 0.3 }); // small hold at the end
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="relative flex flex-col items-center overflow-hidden bg-lavender px-4 py-24 motion-safe:h-[100svh] motion-safe:justify-center motion-safe:py-0"
    >
      {/* giant background words */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden place-items-center motion-safe:grid">
        <span className="tn-word-then col-start-1 row-start-1 font-display text-[28vw] font-bold leading-none text-white/50">
          then
        </span>
        <span className="tn-word-now col-start-1 row-start-1 font-display text-[28vw] font-bold leading-none text-white/50 opacity-0">
          now
        </span>
      </div>

      <ChapterHeading chapter="Chapter two" title="How it started → how it's going" className="relative mb-8 md:mb-10" />

      <div className="relative grid place-items-center gap-10">
        <StoryCard card={birthday.thenNow.then} variant="then" />
        <StoryCard card={birthday.thenNow.now} variant="now" />
      </div>
    </section>
  );
}
