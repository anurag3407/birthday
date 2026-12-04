"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import { birthday } from "@/content/birthday";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useReveal } from "@/lib/useReveal";
import { ChapterHeading } from "@/components/ui/Heart";
import { SecretNote } from "@/components/ui/SecretNote";

type Stat = {
  value?: number;
  display?: string;
  suffix?: string;
  label: string;
  color: string;
  span: string;
};

/** Chapter 5: playful bento grid of very official friendship statistics */
export function FriendshipStats() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tiles = gsap.utils.toArray<HTMLElement>(".fs-tile");
        gsap.set(tiles, { opacity: 0, y: 70, scale: 0.85, rotate: () => gsap.utils.random(-8, 8) });
        ScrollTrigger.batch(tiles, {
          start: "top 88%",
          onEnter: (batch) =>
            gsap.to(batch, { opacity: 1, y: 0, scale: 1, rotate: 0, stagger: 0.12, duration: 0.9, ease: "back.out(1.8)" }),
        });

        gsap.utils.toArray<HTMLElement>(".fs-num").forEach((el) => {
          const target = Number(el.dataset.value);
          const suffix = el.dataset.suffix ?? "";
          const obj = { v: 0 };
          el.textContent = `0${suffix}`;
          gsap.to(obj, {
            v: target,
            duration: 2,
            ease: "power2.out",
            onUpdate: () => {
              el.textContent = `${Math.round(obj.v).toLocaleString("en-US")}${suffix}`;
            },
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const stats = birthday.stats as Stat[];

  return (
    <section ref={root} className="relative bg-gradient-to-b from-mint via-cream to-butter px-6 py-28">
      <ChapterHeading chapter="Chapter five" title="Very official friendship stats" />
      <p data-reveal className="mt-2 text-center font-hand text-2xl text-ink/60">
        (verified by absolutely no one)
      </p>

      <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.label} className={`fs-tile ${s.span}`}>
            <motion.div
              whileHover={{ rotate: [0, -3, 3, -2, 0], scale: 1.04 }}
              transition={{ duration: 0.5 }}
              className={`relative h-full rounded-[28px] ${s.color} p-7 shadow-lg ring-4 ring-white/80`}
            >
              {s.value !== undefined ? (
                <p
                  className="fs-num font-display text-5xl font-bold text-ink md:text-6xl"
                  data-value={s.value}
                  data-suffix={s.suffix ?? ""}
                >
                  {s.value.toLocaleString("en-US")}
                  {s.suffix}
                </p>
              ) : (
                <p className="font-display text-5xl font-bold text-ink md:text-6xl">{s.display}</p>
              )}
              <p className="mt-3 font-display text-base text-ink/70">{s.label}</p>
              {i === stats.length - 1 && <SecretNote id="stats" className="-right-3 -top-3" />}
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}
