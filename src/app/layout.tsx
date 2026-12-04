import type { Metadata, Viewport } from "next";
import { Caveat, Fredoka, Nunito } from "next/font/google";
import { birthday } from "@/content/birthday";
import { ExperienceProvider } from "@/context/ExperienceContext";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { FloatingHearts } from "@/components/ui/FloatingHearts";
import { HeartCursor } from "@/components/ui/HeartCursor";
import { MusicToggle } from "@/components/ui/MusicToggle";
import { NotesCounter } from "@/components/ui/NotesCounter";
import "./globals.css";

const fredoka = Fredoka({ subsets: ["latin"], variable: "--font-fredoka", weight: ["400", "500", "600", "700"] });
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat", weight: ["500", "700"] });
const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito" });

export const metadata: Metadata = {
  title: `Happy Birthday, ${birthday.friendName}! 🎂`,
  description: "A little storybook made just for you.",
};

export const viewport: Viewport = {
  themeColor: "#ffd6e0",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fredoka.variable} ${caveat.variable} ${nunito.variable}`}>
      <body>
        <ExperienceProvider>
          <SmoothScroll>
            <FloatingHearts />
            {children}
            <HeartCursor />
            <NotesCounter />
            <MusicToggle />
          </SmoothScroll>
        </ExperienceProvider>
      </body>
    </html>
  );
}
