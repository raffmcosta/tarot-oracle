export type Suit = "wands" | "cups" | "swords" | "pentacles";

export type MinorArcanaRank =
  | "ace" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "10"
  | "page" | "knight" | "queen" | "king";

export type SpreadType = "single" | "three-card" | "celtic-cross";

export type ReadingPhase = "question" | "drawing" | "revealing" | "interpreting" | "complete";

interface TarotCardBase {
  id: string;
  name: string;
  keywords: {
    upright: string[];
    reversed: string[];
  };
  meaning: {
    upright: string;
    reversed: string;
  };
  description: string;
}

export interface MajorArcanaCard extends TarotCardBase {
  arcana: "major";
  number: number;
  numeral: string;
}

export interface MinorArcanaCard extends TarotCardBase {
  arcana: "minor";
  suit: Suit;
  rank: MinorArcanaRank;
  element: "fire" | "water" | "air" | "earth";
}

export type TarotCard = MajorArcanaCard | MinorArcanaCard;

export interface SpreadPosition {
  index: number;
  name: string;
  description: string;
}

export interface SpreadDefinition {
  type: SpreadType;
  name: string;
  description: string;
  cardCount: number;
  positions: SpreadPosition[];
}

export interface DrawnCard {
  card: TarotCard;
  isReversed: boolean;
  position: SpreadPosition;
}

export interface ReadingSession {
  spreadType: SpreadType;
  question?: string;
  drawnCards: DrawnCard[];
  interpretation?: string;
}
