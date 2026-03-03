"use client";

import type { DrawnCard } from "@/lib/tarot/types";
import { TarotCard } from "@/components/cards/TarotCard";

interface SpreadPositionProps {
  drawnCard?: DrawnCard;
  isRevealed: boolean;
  isNext: boolean;
  onReveal: () => void;
  size?: "sm" | "md" | "lg";
  dealDelay?: number;
}

export function SpreadPosition({
  drawnCard,
  isRevealed,
  isNext,
  onReveal,
  size = "md",
  dealDelay = 0,
}: SpreadPositionProps) {
  if (!drawnCard) {
    return (
      <div className="flex flex-col items-center gap-2">
        <div className="w-40 h-[276px] border-2 border-dashed border-gold/20 rounded-lg flex items-center justify-center">
          <span className="text-gold/30 text-xs font-heading tracking-wider">?</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <TarotCard
        card={drawnCard.card}
        isReversed={drawnCard.isReversed}
        isRevealed={isRevealed}
        onReveal={onReveal}
        size={size}
        interactive={isNext || !isRevealed}
        dealDelay={dealDelay}
      />
      <div className="text-center">
        <div className="text-xs font-heading tracking-wider text-gold/70">
          {drawnCard.position.name}
        </div>
        {isRevealed && (
          <div className="text-[10px] text-gold-dark/50 mt-0.5">
            {drawnCard.isReversed ? "Reversed" : "Upright"}
          </div>
        )}
      </div>
    </div>
  );
}
