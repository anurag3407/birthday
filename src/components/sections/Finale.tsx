"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import { birthday } from "@/content/birthday";
import { fireworks, burst } from "@/lib/confetti";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { Heart } from "@/components/ui/Heart";

/** The last page: big birthday wish, fireworks and a replay button */
export function Finale() {
  const root = useRef<HTMLElement>(null);
  const { scrollToTop } = useSmoothScroll();

  useGSAP(
    () => {
      // fireworks every time the finale comes into view
      let stop: (() => void) | undefined;
      const st = ScrollTrigger.create({
        trigger: root.current,
        start: "top 40%",
        onEnter: async () => {
          stop?.();
          stop = await fireworks(4000);
        },
        onEnterBack: async () => {
          stop?.();
          stop = await fireworks(2500);
        },
      });

      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top 55%", toggleActions: "play none none reverse" },
        });
        tl.from(".fn-line", { y: 40, opacity: 0, duration: 0.7, ease: "power3.out" })
          .from(".fn-big", { scale: 0.2, rotate: -10, opacity: 0, duration: 1.4, ease: "elastic.out(1, 0.45)" }, "-=0.3")
          .from(".fn-cake", { y: -80, rotate: 30, opacity: 0, duration: 0.9, ease: "bounce.out" }, "-=1")
          .from(".fn-rest > *", { y: 30, opacity: 0, stagger: 0.12, duration: 0.7, ease: "power3.out" }, "-=0.6");

        gsap.to(".fn-heart", {
          y: (i) => -60 - i * 30,
          rotate: (i) => (i % 2 ? 20 : -20),
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom bottom", scrub: true },
        });
      });

      return () => {
        stop?.();
        st.kill();
        mm.revert();
      };
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="relative grid min-h-[100svh] place-items-center overflow-hidden bg-gradient-to-b from-lavender via-blush to-[#ffc2d3] px-6 py-28 text-center"
    >
      {["left-[8%] top-[20%] h-10 w-10", "right-[10%] top-[28%] h-14 w-14", "left-[14%] bottom-[18%] h-12 w-12", "right-[16%] bottom-[14%] h-8 w-8"].map(
        (c, i) => (
          <Heart key={c} className={`fn-heart absolute ${c} opacity-50`} fill={i % 2 ? "#c9b6ff" : "#ff6fa3"} />
        ),
      )}

      <div className="relative z-10">
        <p className="fn-line font-display text-3xl text-ink/80 md:text-5xl">{birthday.finale.title}</p>
        <h2 className="fn-big text-outline mt-2 font-hand text-[clamp(4.5rem,18vw,13rem)] leading-[0.9] text-rose">
          {birthday.nickname}!
        </h2>
        <div className="fn-cake mt-2 text-7xl md:text-8xl">🎂</div>

        <div className="fn-rest mx-auto mt-6 flex max-w-lg flex-col items-center">
          <p className="font-display text-lg text-ink/75 md:text-xl">{birthday.finale.sub}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <motion.button
              type="button"
              whileHover={{ scale: 1.06, rotate: -2 }}
              whileTap={{ scale: 0.94 }}
              onClick={scrollToTop}
              className="rounded-full bg-rose px-7 py-3 font-display text-lg font-medium text-white shadow-lg shadow-rose/40"
            >
              Read it again ↺
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.06, rotate: 2 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => burst({ x: 0.5, y: 0.7 })}
              className="rounded-full bg-white px-7 py-3 font-display text-lg font-medium text-rose shadow-lg ring-2 ring-rose/30"
            >
              More confetti 🎉
            </motion.button>
          </div>
          <p className="mt-14 font-hand text-2xl text-ink/60">
            made with <span className="text-rose">♥</span> by {birthday.yourName}
          </p>
        </div>
      </div>
    </section>
  );
}
