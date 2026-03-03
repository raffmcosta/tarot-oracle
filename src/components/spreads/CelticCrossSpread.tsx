"use client";

import type { DrawnCard } from "@/lib/tarot/types";
import { SpreadPosition } from "./SpreadPosition";

interface CelticCrossSpreadProps {
  drawnCards: DrawnCard[];
  revealedCount: number;
  onRevealCard: (index: number) => void;
}

export function CelticCrossSpread({
  drawnCards,
  revealedCount,
  onRevealCard,
}: CelticCrossSpreadProps) {
  const renderPos = (index: number, extraClass = "") => (
    <div className={extraClass}>
      <SpreadPosition
        drawnCard={drawnCards[index]}
        isRevealed={index < revealedCount}
        isNext={index === revealedCount}
        onReveal={() => onRevealCard(index)}
        size="sm"
        dealDelay={index * 0.12}
      />
    </div>
  );

  return (
    <div className="py-8 flex flex-col items-center gap-4">
      {/* Mobile: vertical list layout */}
      <div className="flex flex-col items-center gap-4 md:hidden">
        {drawnCards.map((_, i) => (
          <div key={i}>
            {renderPos(i)}
          </div>
        ))}
      </div>

      {/* Desktop: spatial Celtic Cross layout */}
      <div className="hidden md:grid gap-4" style={{
        gridTemplateColumns: "repeat(5, 7rem)",
        gridTemplateRows: "repeat(4, auto)",
      }}>
        {/* Row 1: Crown (position 4) */}
        <div className="col-start-2 row-start-1 flex justify-center">
          {renderPos(4)}
        </div>

        {/* Row 2: Past (3), Present+Challenge (0+1), Future (5) */}
        <div className="col-start-1 row-start-2 flex justify-center">
          {renderPos(3)}
        </div>
        <div className="col-start-2 row-start-2 relative flex justify-center">
          {/* Present card */}
          {renderPos(0)}
          {/* Challenge card - crossing */}
          <div className="absolute inset-0 flex items-center justify-center rotate-90 opacity-80">
            {renderPos(1)}
          </div>
        </div>
        <div className="col-start-3 row-start-2 flex justify-center">
          {renderPos(5)}
        </div>

        {/* Row 3: Foundation (position 2) */}
        <div className="col-start-2 row-start-3 flex justify-center">
          {renderPos(2)}
        </div>

        {/* Staff column (positions 6-9, right side) */}
        <div className="col-start-5 row-start-1 flex justify-center">
          {renderPos(9)}
        </div>
        <div className="col-start-5 row-start-2 flex justify-center">
          {renderPos(8)}
        </div>
        <div className="col-start-5 row-start-3 flex justify-center">
          {renderPos(7)}
        </div>
        <div className="col-start-5 row-start-4 flex justify-center">
          {renderPos(6)}
        </div>
      </div>
    </div>
  );
}
