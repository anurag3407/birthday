"use client";

import { useMemo, useRef } from "react";
import { birthday, parseDate } from "@/content/birthday";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { useReveal } from "@/lib/useReveal";
import { ChapterHeading } from "@/components/ui/Heart";
import { SecretNote } from "@/components/ui/SecretNote";

const DAY = 86_400_000;

/** Chapter 1: their birth date, a rising sun and count-up numbers */
export function ArrivalDay() {
  const root = useRef<HTMLElement>(null);
  useReveal(root);

  const { dateLabel, counters } = useMemo(() => {
    const born = parseDate(birthday.birthDate);
    const met = parseDate(birthday.friendsSince);
    const now = new Date();
    const daysOnEarth = Math.floor((now.getTime() - born.getTime()) / DAY);
    const daysFriends = Math.floor((now.getTime() - met.getTime()) / DAY);
    return {
      dateLabel: born.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
      counters: [
        { value: daysOnEarth, label: "days you've made this planet better", color: "bg-blush" },
        { value: daysFriends, label: "days of being my best friend", color: "bg-lavender" },
        { value: Math.floor(daysFriends / 365.25), label: "birthdays we've celebrated together", color: "bg-mint" },
      ],
    };
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // sky warms up and the sun rises as you scroll in
        gsap.fromTo(
          root.current,
          { backgroundColor: "#e4d9ff" },
          {
            backgroundColor: "#ffe5d0",
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "center center", scrub: true },
          },
        );
        gsap.fromTo(
          ".arrival-sun",
          { yPercent: 90, scale: 0.8 },
          {
            yPercent: -10,
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top 80%", end: "bottom bottom", scrub: 1 },
          },
        );
        gsap.to(".arrival-rays", { rotate: 360, duration: 40, repeat: -1, ease: "none" });

        // numbers count up once
        gsap.utils.toArray<HTMLElement>(".arrival-num").forEach((el) => {
          const target = Number(el.dataset.value);
          const obj = { v: 0 };
          el.textContent = "0";
          gsap.to(obj, {
            v: target,
            duration: 2.2,
            ease: "power2.out",
            onUpdate: () => {
              el.textContent = Math.round(obj.v).toLocaleString("en-US");
            },
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          });
        });

        gsap.from(".arrival-card", {
          y: 60,
          rotate: (i) => (i - 1) * 6,
          opacity: 0,
          stagger: 0.15,
          duration: 1,
          ease: "back.out(1.6)",
          scrollTrigger: { trigger: ".arrival-cards", start: "top 85%" },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-peach px-6 pb-72 pt-28 md:pb-80">
      <ChapterHeading chapter="Chapter one" title={birthday.arrival.title} />

      <p data-reveal className="mt-6 text-center font-hand text-4xl text-rose md:text-5xl">
        {dateLabel}
      </p>
      <p data-reveal className="mx-auto mt-4 max-w-xl text-center font-display text-lg text-ink/75 md:text-xl">
        {birthday.arrival.text}
      </p>

      <div className="arrival-cards relative z-10 mx-auto mt-14 grid max-w-4xl gap-5 sm:grid-cols-3">
        {counters.map((c) => (
          <div key={c.label} className={`arrival-card rounded-3xl ${c.color} p-6 text-center shadow-lg ring-4 ring-white/70`}>
            <p
              className="arrival-num font-display text-4xl font-bold text-ink md:text-5xl"
              data-value={c.value}
              suppressHydrationWarning
            >
              {c.value.toLocaleString("en-US")}
            </p>
            <p className="mt-2 font-display text-sm text-ink/70">{c.label}</p>
          </div>
        ))}
      </div>

      {/* sunrise scene */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-72 md:h-80">
        <div className="arrival-sun absolute bottom-6 left-1/2 -ml-28 h-56 w-56">
          <div
            className="arrival-rays absolute -inset-16 rounded-full opacity-60"
            style={{
              background:
                "repeating-conic-gradient(from 0deg, rgba(255,207,120,0.45) 0deg 8deg, transparent 8deg 22deg)",
              maskImage: "radial-gradient(circle, black 40%, transparent 70%)",
              WebkitMaskImage: "radial-gradient(circle, black 40%, transparent 70%)",
            }}
          />
          <div className="absolute inset-0 rounded-full bg-gradient-to-b from-[#fff3a8] to-[#ffb36b] shadow-[0_0_80px_30px_rgba(255,200,120,0.6)]" />
          <div className="absolute left-[30%] top-[42%] h-3 w-3 rounded-full bg-ink/70" />
          <div className="absolute right-[30%] top-[42%] h-3 w-3 rounded-full bg-ink/70" />
          <div className="absolute left-1/2 top-[55%] h-4 w-8 -translate-x-1/2 rounded-b-full border-b-4 border-ink/70" />
          <div className="absolute left-[20%] top-[54%] h-3 w-5 rounded-full bg-rose/50" />
          <div className="absolute right-[20%] top-[54%] h-3 w-5 rounded-full bg-rose/50" />
        </div>
        <svg viewBox="0 0 1440 220" preserveAspectRatio="none" className="absolute bottom-0 h-40 w-full md:h-48">
          <path fill="#ffc2d3" d="M0 120 C 240 40, 480 60, 720 120 S 1200 40, 1440 100 V220 H0 Z" />
          <path fill="#bfeedb" d="M0 160 C 300 100, 560 120, 820 170 S 1260 110, 1440 150 V220 H0 Z" />
        </svg>
      </div>

      <SecretNote id="sun" className="bottom-24 left-[calc(50%+120px)] md:bottom-32" />
    </section>
  );
}
