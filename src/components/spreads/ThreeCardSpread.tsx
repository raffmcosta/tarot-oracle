"use client";

import type { DrawnCard } from "@/lib/tarot/types";
import { SpreadPosition } from "./SpreadPosition";

interface ThreeCardSpreadProps {
  drawnCards: DrawnCard[];
  revealedCount: number;
  onRevealCard: (index: number) => void;
}

export function ThreeCardSpread({
  drawnCards,
  revealedCount,
  onRevealCard,
}: ThreeCardSpreadProps) {
  return (
    <div className="flex justify-center items-end gap-6 md:gap-10 py-8 flex-wrap">
      {drawnCards.map((drawnCard, i) => (
        <SpreadPosition
          key={i}
          drawnCard={drawnCard}
          isRevealed={i < revealedCount}
          isNext={i === revealedCount}
          onReveal={() => onRevealCard(i)}
          size="md"
          dealDelay={i * 0.15}
        />
      ))}
    </div>
  );
}
