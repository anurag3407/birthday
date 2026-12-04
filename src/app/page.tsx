import { EnvelopeGate } from "@/components/sections/EnvelopeGate";
import { Hero } from "@/components/sections/Hero";
import { ArrivalDay } from "@/components/sections/ArrivalDay";
import { ThenAndNow } from "@/components/sections/ThenAndNow";
import { MemoryLane } from "@/components/sections/MemoryLane";
import { ReasonsDeck } from "@/components/sections/ReasonsDeck";
import { FriendshipStats } from "@/components/sections/FriendshipStats";
import { CakeWish } from "@/components/sections/CakeWish";
import { Letter } from "@/components/sections/Letter";
import { Finale } from "@/components/sections/Finale";

export default function Home() {
  return (
    <>
      <EnvelopeGate />
      <main className="relative">
        <Hero />
        <ArrivalDay />
        <ThenAndNow />
        <MemoryLane />
        <ReasonsDeck />
        <FriendshipStats />
        <CakeWish />
        <Letter />
        <Finale />
      </main>
    </>
  );
}
