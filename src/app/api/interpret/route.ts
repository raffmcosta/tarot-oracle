import { anthropic } from "@ai-sdk/anthropic";
import { streamText, createTextStreamResponse } from "ai";
import {
  TAROT_SYSTEM_PROMPT,
  buildInterpretationPrompt,
} from "@/lib/ai/prompts";

export async function POST(request: Request) {
  const { drawnCards, spreadType, question } = await request.json();

  const prompt = buildInterpretationPrompt(drawnCards, spreadType, question);

  const result = streamText({
    model: anthropic("claude-sonnet-4-5-20250514"),
    system: TAROT_SYSTEM_PROMPT,
    prompt,
    maxOutputTokens: 2000,
    temperature: 0.8,
  });

  return createTextStreamResponse({
    textStream: result.textStream,
  });
}
