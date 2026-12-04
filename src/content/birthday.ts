/**
 * ⭐ Everything personal lives here. Edit this file and the whole site updates.
 *
 * Photos: drop your images in /public/memories and point `src` at them
 * (e.g. "/memories/beach.jpg"). Square-ish photos look best in the polaroids.
 * Music: put a song at /public/music/song.mp3 (the music button only appears if the file exists).
 */

export const birthday = {
  friendName: "Bestie", // their name
  nickname: "bestie", // what you call them
  yourName: "Your Name", // you!
  birthDate: "2002-12-04", // YYYY-MM-DD
  friendsSince: "2014-09-01", // YYYY-MM-DD, the day you met (roughly is fine)
  musicSrc: "/music/song.mp3",

  gate: {
    line: "A little something for",
    hint: "tap the seal to open",
    letterPeek: "open me first!",
  },

  hero: {
    kicker: "today is all about you ✨",
    title: "Happy Birthday",
    sub: "Grab a snack, get comfy, and scroll slowly. I made you a little storybook.",
  },

  arrival: {
    title: "The day you arrived",
    text: "On this day, the universe quietly dropped off its best work. Nobody knew it yet, but my future group chats were about to get way funnier.",
  },

  thenNow: {
    then: {
      label: "How it started",
      year: "2014",
      image: "/memories/then.svg",
      text: "Two awkward kids, one shared bench, and a very bad joke that somehow worked. I had no idea I'd just met my person.",
    },
    now: {
      label: "How it's going",
      year: "2026",
      image: "/memories/now.svg",
      text: "Still laughing at the same bad joke. Still each other's first call. Still the best decision I never planned.",
    },
  },

  memories: [
    { src: "/memories/memory-1.svg", caption: "that first sleepover", date: "summer '15" },
    { src: "/memories/memory-2.svg", caption: "road trip chaos", date: "july '17" },
    { src: "/memories/memory-3.svg", caption: "3am pancake era", date: "jan '19" },
    { src: "/memories/memory-4.svg", caption: "concert screams", date: "oct '21" },
    { src: "/memories/memory-5.svg", caption: "beach day, zero sunscreen", date: "aug '23" },
    { src: "/memories/memory-6.svg", caption: "your last birthday!", date: "dec '25" },
  ],

  reasons: [
    { emoji: "😂", text: "You laugh at my jokes even when they're objectively terrible." },
    { emoji: "🫶", text: "You remember the tiny things I mention once and forget." },
    { emoji: "🍕", text: "You always save me the last slice. Always." },
    { emoji: "🌧️", text: "You show up on the bad days without being asked." },
    { emoji: "🎤", text: "Your car karaoke is a public service." },
    { emoji: "🧠", text: "We share one brain cell and you let me use it on weekends." },
    { emoji: "✨", text: "You make ordinary days feel like main-character moments." },
    { emoji: "💛", text: "You're simply, completely, wonderfully you." },
  ],

  stats: [
    { value: 4382, suffix: "+", label: "memes sent at 2am", color: "bg-blush", span: "md:col-span-2" },
    { display: "∞", label: "inside jokes", color: "bg-lavender", span: "" },
    { value: 1, label: "shared brain cell", color: "bg-mint", span: "" },
    { value: 217, label: "voice notes over 5 minutes", color: "bg-butter", span: "" },
    { value: 63, label: "times we said “last episode, I promise”", color: "bg-peach", span: "md:col-span-2" },
    { display: "100%", label: "would choose you again", color: "bg-blush", span: "" },
  ],

  cake: {
    candles: 5,
    prompt: "Close your eyes, make a wish… then tap every candle to blow it out 🕯️",
    granted: "Wish granted ✨ (I can't tell you how I know.)",
  },

  letter: {
    greeting: "Dear {name},",
    paragraphs: [
      "I've tried to write this a hundred times, and every version ended up sounding too small for what you mean to me.",
      "You've been my safe place, my hype-person, my partner in crime and my favourite person to do absolutely nothing with. You've seen me at my weirdest and somehow stayed.",
      "So on your birthday, I hope you feel even half as loved as you make everyone around you feel. I hope this year is soft, loud, silly and full of things that make you glow.",
      "Thank you for being born. Seriously. My life is so much better with you in it.",
    ],
    signoff: "Forever your partner in crime,",
  },

  secretNotes: [
    { id: "hero", text: "You found one! Fun fact: you're my favourite notification." },
    { id: "sun", text: "If you were a vegetable, you'd be a cute-cumber. I'm not sorry." },
    { id: "memories", text: "My camera roll is 40% you, 30% memes, and 30% memes of you." },
    { id: "stats", text: "Officially certified: best friend of the year (every year)." },
    { id: "letter", text: "Last one! Check your phone later… I might have planned something 👀" },
  ],
  bonusMessage:
    "You found every secret note! That's exactly how well you know me. Your real present: one free 'I'll drive, you pick the snacks' day, redeemable anytime 🚗🍟",

  finale: {
    title: "Happy Birthday,",
    sub: "Here's to another year of being ridiculous together. I love you endlessly.",
  },
};

export type Birthday = typeof birthday;

/** "2002-12-04" → local Date (avoids timezone off-by-one) */
export function parseDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function withName(text: string) {
  return text.replaceAll("{name}", birthday.friendName);
}
