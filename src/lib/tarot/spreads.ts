import type { SpreadDefinition, SpreadType } from "./types";

export const SPREADS: Record<SpreadType, SpreadDefinition> = {
  single: {
    type: "single",
    name: "Daily Draw",
    description:
      "A single card to guide your day. Simple, focused, and illuminating.",
    cardCount: 1,
    positions: [
      { index: 0, name: "The Card", description: "Your message for today" },
    ],
  },
  "three-card": {
    type: "three-card",
    name: "Past, Present, Future",
    description:
      "Three cards revealing the flow of time and the forces shaping your journey.",
    cardCount: 3,
    positions: [
      {
        index: 0,
        name: "The Past",
        description: "What has led to this moment",
      },
      {
        index: 1,
        name: "The Present",
        description: "The current situation and energies at play",
      },
      {
        index: 2,
        name: "The Future",
        description: "The direction things are heading",
      },
    ],
  },
  "celtic-cross": {
    type: "celtic-cross",
    name: "Celtic Cross",
    description:
      "The classic ten-card spread for deep, comprehensive insight into any situation.",
    cardCount: 10,
    positions: [
      {
        index: 0,
        name: "The Present",
        description: "Your current situation",
      },
      {
        index: 1,
        name: "The Challenge",
        description: "The obstacle crossing your path",
      },
      {
        index: 2,
        name: "The Foundation",
        description: "The root cause or basis of the situation",
      },
      {
        index: 3,
        name: "The Recent Past",
        description: "Events that are just passing",
      },
      {
        index: 4,
        name: "The Crown",
        description: "Your conscious goal or best possible outcome",
      },
      {
        index: 5,
        name: "The Near Future",
        description: "What is approaching",
      },
      {
        index: 6,
        name: "Your Attitude",
        description: "How you see yourself in this situation",
      },
      {
        index: 7,
        name: "External Influences",
        description: "How others and the environment affect you",
      },
      {
        index: 8,
        name: "Hopes and Fears",
        description: "Your innermost hopes or anxieties",
      },
      {
        index: 9,
        name: "The Outcome",
        description: "The likely resolution given all factors",
      },
    ],
  },
};
