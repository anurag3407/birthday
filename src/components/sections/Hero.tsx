"use client";

import { useEffect, useRef } from "react";
import { birthday } from "@/content/birthday";
import { useExperience } from "@/context/ExperienceContext";
import { gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap";
import { SecretNote } from "@/components/ui/SecretNote";

const BALLOONS = [
  { color: "#ff8fb6", pos: "left-[6%] top-[58%]", size: 90, speed: 1.1 },
  { color: "#c9b6ff", pos: "left-[16%] top-[18%]", size: 70, speed: 0.7 },
  { color: "#ffcf9e", pos: "right-[8%] top-[52%]", size: 100, speed: 1.3 },
  { color: "#9fe3c7", pos: "right-[18%] top-[14%]", size: 64, speed: 0.6 },
  { color: "#ffb3c7", pos: "left-[34%] bottom-[4%]", size: 56, speed: 1.6 },
  { color: "#fff0a8", pos: "right-[34%] bottom-[8%]", size: 60, speed: 1.4 },
];

function Balloon({ color, size }: { color: string; size: number }) {
  return (
    <svg width={size} height={size * 1.9} viewBox="0 0 60 114" aria-hidden="true">
      <path d="M30 70 C 26 80, 36 88, 30 98 S 26 108, 30 114" stroke="#5b3a55" strokeOpacity=".35" fill="none" strokeWidth="1.2" />
      <ellipse cx="30" cy="34" rx="27" ry="33" fill={color} />
      <path d="M26 66 L34 66 L30 72 Z" fill={color} />
      <ellipse cx="20" cy="22" rx="6" ry="10" fill="white" opacity=".45" transform="rotate(-20 20 22)" />
    </svg>
  );
}

function Cloud({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 90" className={className} aria-hidden="true">
      <path
        fill="white"
        d="M40 80 C 10 80, 5 50, 30 45 C 30 20, 70 15, 80 35 C 90 10, 140 10, 145 40 C 175 35, 195 60, 175 80 Z"
      />
    </svg>
  );
}

/** Chapter "cover": Happy Birthday + parallax balloons */
export function Hero() {
  const { opened } = useExperience();
  const root = useRef<HTMLElement>(null);
  const intro = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const split = SplitText.create(".hero-title", { type: "chars" });

        // intro plays once the envelope has been opened
        const tl = gsap.timeline({ paused: true, defaults: { ease: "back.out(2)" } });
        tl.from(".hero-kicker", { y: 30, opacity: 0, duration: 0.7 })
          .from(
            split.chars,
            {
              yPercent: 130,
              rotate: () => gsap.utils.random(-35, 35),
              opacity: 0,
              duration: 0.9,
              stagger: 0.045,
            },
            "-=0.3",
          )
          .from(".hero-name", { scale: 0.3, rotate: -12, opacity: 0, duration: 1, ease: "elastic.out(1, 0.5)" }, "-=0.5")
          .from(".hero-sub, .hero-cue", { y: 20, opacity: 0, stagger: 0.15, duration: 0.7, ease: "power3.out" }, "-=0.6")
          .from(".hero-balloon-in", { y: "60vh", opacity: 0, stagger: 0.08, duration: 1.6, ease: "power3.out" }, 0);
        intro.current = tl;

        // scroll: balloons drift up at different speeds, title floats away
        gsap.utils.toArray<HTMLElement>(".hero-balloon").forEach((el) => {
          gsap.to(el, {
            y: () => -window.innerHeight * Number(el.dataset.speed),
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
          });
        });
        gsap.to(".hero-cloud", {
          xPercent: (i) => (i % 2 ? 30 : -30),
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to(".hero-copy", {
          yPercent: -35,
          scale: 0.9,
          opacity: 0,
          filter: "blur(10px)",
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom 20%", scrub: true },
        });

        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  useEffect(() => {
    if (opened) intro.current?.play();
  }, [opened]);

  return (
    <section
      ref={root}
      className="relative grid h-[100svh] min-h-[600px] place-items-center overflow-hidden bg-gradient-to-b from-blush via-peach to-lavender"
    >
      <Cloud className="hero-cloud animate-drift absolute left-[-4%] top-[8%] w-56 opacity-80 md:w-80" />
      <Cloud className="hero-cloud absolute right-[-6%] top-[34%] w-48 opacity-70 md:w-72" />
      <Cloud className="hero-cloud animate-drift absolute bottom-[10%] left-[22%] w-40 opacity-60" />

      {BALLOONS.map((b, i) => (
        <div
          key={i}
          data-speed={b.speed}
          className={`hero-balloon absolute ${b.pos} ${i > 3 ? "hidden md:block" : ""}`}
        >
          <div className="hero-balloon-in">
            <div className="animate-bob" style={{ animationDelay: `${-i * 0.8}s` }}>
              <Balloon color={b.color} size={b.size} />
            </div>
          </div>
        </div>
      ))}

      <div className="hero-copy relative z-10 px-6 text-center">
        <p className="hero-kicker font-hand text-2xl text-ink/70 md:text-3xl">{birthday.hero.kicker}</p>
        <h1 className="hero-title text-outline mt-2 font-display text-[clamp(3.2rem,12vw,9.5rem)] font-bold leading-[0.95] text-rose">
          {birthday.hero.title}
        </h1>
        <p className="hero-name mt-2 inline-block font-hand text-[clamp(3rem,9vw,6.5rem)] leading-none text-ink">
          {birthday.friendName}!
        </p>
        <p className="hero-sub mx-auto mt-6 max-w-md font-display text-base text-ink/70 md:text-lg">{birthday.hero.sub}</p>
      </div>

      <div className="hero-cue absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-center">
        <p className="font-hand text-xl text-ink/60">scroll for your story</p>
        <p className="animate-nudge text-2xl text-rose">↓</p>
      </div>

      <SecretNote id="hero" className="right-[22%] top-[38%] md:right-[26%]" />
    </section>
  );
}
