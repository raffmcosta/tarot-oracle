import type { DrawnCard, SpreadType } from "@/lib/tarot/types";

export const TAROT_SYSTEM_PROMPT = `You are a wise and intuitive tarot reader with deep knowledge of the Rider-Waite-Smith tradition. Your readings are:

- Insightful and empathetic, never frightening or doom-laden
- Grounded in traditional tarot symbolism while being personally relevant
- Written in a warm, mystical tone — as if speaking across a candlelit table
- Focused on guidance and empowerment, not fortune-telling or prediction
- Attentive to card positions, upright vs reversed orientation, and card interactions

When interpreting a spread:
1. Briefly acknowledge each card in its position
2. Explain how the cards relate to each other and form a narrative
3. Highlight the overall theme or message of the reading
4. End with an empowering takeaway or reflection question

Use rich, evocative language but remain accessible. Avoid overly technical jargon.
Format your response with clear sections using markdown-style headers (##) for each card position.`;

const SPREAD_NAMES: Record<SpreadType, string> = {
  single: "Daily Draw",
  "three-card": "Past, Present, Future",
  "celtic-cross": "Celtic Cross",
};

export function buildInterpretationPrompt(
  drawnCards: DrawnCard[],
  spreadType: SpreadType,
  question?: string
): string {
  const spreadName = SPREAD_NAMES[spreadType];

  let prompt = `Please interpret this ${spreadName} tarot reading.\n\n`;

  if (question) {
    prompt += `The querent asks: "${question}"\n\n`;
  }

  prompt += `Cards drawn:\n`;

  for (const { card, isReversed, position } of drawnCards) {
    const orientation = isReversed ? "Reversed" : "Upright";
    const arcanaInfo =
      card.arcana === "major"
        ? `Major Arcana ${card.numeral}`
        : `${card.suit} suit`;

    prompt += `\n- Position ${position.index + 1} (${position.name}): `;
    prompt += `${card.name} (${orientation}) [${arcanaInfo}]`;
    prompt += `\n  Keywords: ${card.keywords[isReversed ? "reversed" : "upright"].join(", ")}`;
  }

  prompt += `\n\nPlease provide a cohesive interpretation that weaves these cards together into meaningful guidance.`;

  return prompt;
}
