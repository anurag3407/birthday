import type { CSSProperties } from "react";

// deterministic "random" so server and client render the same thing
const rand = (i: number, salt: number) => {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return Math.round((x - Math.floor(x)) * 1000) / 1000; // rounded so every JS engine agrees
};

const SHAPES = ["♥", "✦", "♡", "✧", "♥"];
const COLORS = ["#ff6fa3", "#ffb3c7", "#c9b6ff", "#ffcf9e", "#9fe3c7"];

const ITEMS = Array.from({ length: 16 }, (_, i) => ({
  shape: SHAPES[i % SHAPES.length],
  color: COLORS[i % COLORS.length],
  left: `${Math.round(rand(i, 1) * 100)}%`,
  size: 10 + Math.round(rand(i, 2) * 18),
  duration: 14 + rand(i, 3) * 16,
  delay: -rand(i, 4) * 30,
  opacity: 0.25 + rand(i, 5) * 0.35,
  rotate: Math.round(rand(i, 6) * 80 - 40),
}));

/** Soft hearts and sparkles drifting up behind everything */
export function FloatingHearts() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[5] overflow-hidden motion-reduce:hidden">
      {ITEMS.map((h, i) => (
        <span
          key={i}
          className="absolute -bottom-10"
          style={
            {
              left: h.left,
              color: h.color,
              fontSize: h.size,
              animation: `float-up ${h.duration}s linear ${h.delay}s infinite`,
              "--o": h.opacity,
              "--r": `${h.rotate}deg`,
            } as CSSProperties
          }
        >
          {h.shape}
        </span>
      ))}
    </div>
  );
}
