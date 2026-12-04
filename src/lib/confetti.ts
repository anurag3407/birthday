"use client";

const COLORS = ["#ff6fa3", "#ffd6e0", "#e4d9ff", "#d7f5e9", "#fff3c4", "#ffb38a"];

async function load() {
  return (await import("canvas-confetti")).default;
}

export async function burst(origin = { x: 0.5, y: 0.6 }) {
  const confetti = await load();
  const base = { origin, colors: COLORS, disableForReducedMotion: true, zIndex: 120 };
  confetti({ ...base, particleCount: 90, spread: 70, startVelocity: 45, scalar: 1.1 });
  confetti({ ...base, particleCount: 40, spread: 120, startVelocity: 30, shapes: ["circle"] });
}

/** a few seconds of fireworks bursting at random spots */
export async function fireworks(duration = 3500) {
  const confetti = await load();
  const end = Date.now() + duration;
  const id = window.setInterval(() => {
    if (Date.now() > end) return window.clearInterval(id);
    confetti({
      particleCount: 45,
      startVelocity: 28,
      spread: 360,
      ticks: 70,
      gravity: 0.9,
      colors: COLORS,
      zIndex: 120,
      disableForReducedMotion: true,
      origin: { x: 0.15 + Math.random() * 0.7, y: 0.15 + Math.random() * 0.35 },
    });
  }, 320);
  return () => window.clearInterval(id);
}
