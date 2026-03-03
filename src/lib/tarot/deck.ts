import type { TarotCard } from "./types";
import { MAJOR_ARCANA } from "./major-arcana";
import { MINOR_ARCANA } from "./minor-arcana";

export const TAROT_DECK: TarotCard[] = [...MAJOR_ARCANA, ...MINOR_ARCANA];
