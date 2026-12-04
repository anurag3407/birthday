"use client";

import { useRef } from "react";
import { birthday } from "@/content/birthday";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { useReveal } from "@/lib/useReveal";
import { ChapterHeading } from "@/components/ui/Heart";
import { Polaroid } from "@/components/ui/Polaroid";
import { SecretNote } from "@/components/ui/SecretNote";

const TILTS = [-6, 4, -3, 6, -5, 3, -4];

/** Chapter 3: pinned horizontal scroll through polaroid memories */
export function MemoryLane() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  useReveal(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth;

        const slide = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              gsap.set(".ml-fill", { scaleX: self.progress });
              gsap.set(".ml-plane", { left: `${self.progress * 100}%` });
            },
          },
        });

        // each polaroid drops in with a little tilt as it slides into view
        gsap.utils.toArray<HTMLElement>(".ml-card").forEach((card, i) => {
          gsap.from(card, {
            y: -140,
            rotate: i % 2 ? 18 : -18,
            opacity: 0,
            ease: "back.out(1.4)",
            scrollTrigger: {
              trigger: card,
              containerAnimation: slide,
              start: "left 95%",
              end: "left 60%",
              scrub: true,
            },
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
      className="relative flex flex-col overflow-hidden bg-gradient-to-b from-lavender to-mint py-24 motion-safe:h-[100svh] motion-safe:justify-center motion-safe:py-0"
    >
      <ChapterHeading chapter="Chapter three" title="Memory lane" className="relative px-6" />
      <p data-reveal className="mt-2 text-center font-hand text-2xl text-ink/60">
        a few of my favourite frames (keep scrolling →)
      </p>

      <div className="mt-10 motion-reduce:overflow-x-auto motion-reduce:pb-6">
        <div ref={track} className="flex w-max items-center gap-10 px-[8vw] py-6 md:gap-16 md:px-[12vw]">
          {birthday.memories.map((m, i) => (
            <div key={m.src + i} className="ml-card relative" style={{ marginTop: i % 2 ? 40 : 0 }}>
              <Polaroid src={m.src} caption={m.caption} date={m.date} rotate={TILTS[i % TILTS.length]} index={i} />
              {i === 2 && <SecretNote id="memories" className="-bottom-6 -right-4" />}
            </div>
          ))}
          <div className="ml-card grid w-[min(70vw,300px,34svh)] min-w-[200px] shrink-0 place-items-center rounded-3xl border-4 border-dashed border-rose/40 p-8 text-center">
            <p className="font-hand text-4xl leading-tight text-rose">…and a million more to make 💛</p>
          </div>
        </div>
      </div>

      {/* progress path with a tiny paper plane */}
      <div aria-hidden="true" className="relative mx-auto mt-8 hidden h-6 w-[min(80vw,640px)] motion-safe:block">
        <div className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-ink/25" />
        <div className="ml-fill absolute inset-x-0 top-1/2 h-0.5 origin-left scale-x-0 bg-rose" />
        <span className="ml-plane absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 text-2xl">✈️</span>
      </div>
    </section>
  );
}
