import { TAROT_DECK } from "./deck";
import type { DrawnCard, SpreadDefinition, TarotCard } from "./types";

const REVERSED_PROBABILITY = 0.3;

function shuffle<T>(array: T[]): T[] {
  const shuffled = [...array];
  const randomValues = new Uint32Array(shuffled.length);
  crypto.getRandomValues(randomValues);

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = randomValues[i] % (i + 1);
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function shouldReverse(): boolean {
  const randomValue = new Uint32Array(1);
  crypto.getRandomValues(randomValue);
  return randomValue[0] / 0xffffffff < REVERSED_PROBABILITY;
}

export function drawCards(spread: SpreadDefinition): DrawnCard[] {
  const shuffledDeck = shuffle(TAROT_DECK);

  return spread.positions.map((position, index) => ({
    card: shuffledDeck[index],
    isReversed: shouldReverse(),
    position,
  }));
}
