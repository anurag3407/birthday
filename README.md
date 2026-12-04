# 🎂 Chapters of You — a birthday storybook

A scroll-animated birthday website built with Next.js, GSAP (ScrollTrigger, SplitText, DrawSVG), Lenis, Motion and canvas-confetti.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Make it yours (5 minutes)

1. **Edit `src/content/birthday.ts`**: name, birth date, the day you met, memories, reasons, stats, the letter and the secret notes. Everything personal lives in this one file.
2. **Photos**: put images in `public/memories/` and point each `src` at them (e.g. `/memories/beach.jpg`). Square-ish photos look best. The `then` / `now` images are set in `thenNow`.
3. **Music** (optional): add a song at `public/music/song.mp3`. The spinning-vinyl music button only appears when the file exists. It starts playing when the envelope is opened.

## The story

| Section | Animation |
|---|---|
| Envelope gate | seal pops, flap flips open, letter slides out |
| Happy Birthday | letters bounce in one by one, balloons drift up as you scroll |
| Ch. 1 The day you arrived | sky warms up, sun rises with scroll, numbers count up |
| Ch. 2 Then → Now | section stays pinned while a clip-path wipe goes from the old card to the new one |
| Ch. 3 Memory lane | section stays pinned, polaroids scroll sideways, paper-plane progress bar |
| Ch. 4 Things I adore | section stays pinned, cards fly off the deck one by one |
| Ch. 5 Friendship stats | tiles pop in, numbers count up, tiles wiggle on hover |
| Ch. 6 Make a wish | cake builds itself as you scroll; tap candles to blow them out, then confetti |
| Ch. 7 The letter | words fill in with ink as you scroll, signature draws itself |
| Finale | fireworks, "read it again" button |

There are 5 secret hearts hidden around the page. Finding them all unlocks a bonus message.

## Deploy

Push to GitHub and import the repo on Vercel. Or run `npm run build && npm start` on any Node host.
