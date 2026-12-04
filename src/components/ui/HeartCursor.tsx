"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

const GLYPHS = ["♥", "♡", "✦"];
const COLORS = ["#ff6fa3", "#ffb3c7", "#c9b6ff", "#ffcf9e"];

/** Little hearts that trail behind the mouse (desktop, full-motion only) */
export function HeartCursor() {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce || !layer.current) return;

    let last = 0;
    let n = 0;
    const onMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - last < 70) return;
      last = now;
      n++;
      const el = document.createElement("span");
      el.textContent = GLYPHS[n % GLYPHS.length];
      el.style.cssText = `position:absolute;left:${e.clientX}px;top:${e.clientY}px;color:${
        COLORS[n % COLORS.length]
      };font-size:${10 + (n % 3) * 4}px;pointer-events:none;`;
      layer.current?.appendChild(el);
      gsap.fromTo(
        el,
        { xPercent: -50, yPercent: -50, scale: 0.4, opacity: 0.9 },
        {
          y: -40 - Math.random() * 30,
          x: (Math.random() - 0.5) * 40,
          rotate: (Math.random() - 0.5) * 60,
          scale: 1,
          opacity: 0,
          duration: 1.1,
          ease: "power2.out",
          onComplete: () => el.remove(),
        },
      );
    };

    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return <div ref={layer} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] overflow-hidden" />;
}
