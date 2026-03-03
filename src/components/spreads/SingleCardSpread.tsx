"use client";

import type { DrawnCard } from "@/lib/tarot/types";
import { SpreadPosition } from "./SpreadPosition";

interface SingleCardSpreadProps {
  drawnCards: DrawnCard[];
  revealedCount: number;
  onRevealCard: (index: number) => void;
}

export function SingleCardSpread({
  drawnCards,
  revealedCount,
  onRevealCard,
}: SingleCardSpreadProps) {
  return (
    <div className="flex justify-center py-8">
      <SpreadPosition
        drawnCard={drawnCards[0]}
        isRevealed={revealedCount > 0}
        isNext={revealedCount === 0}
        onReveal={() => onRevealCard(0)}
        size="lg"
      />
    </div>
  );
}
