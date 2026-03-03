"use client";

import { useState, useCallback } from "react";
import type { DrawnCard, ReadingPhase, SpreadType } from "@/lib/tarot/types";
import { SPREADS } from "@/lib/tarot/spreads";
import { drawCards } from "@/lib/tarot/draw";

interface ReadingState {
  phase: ReadingPhase;
  spreadType: SpreadType;
  question: string;
  drawnCards: DrawnCard[];
  revealedCount: number;
}

export function useReading(spreadType: SpreadType) {
  const spread = SPREADS[spreadType];

  const [state, setState] = useState<ReadingState>({
    phase: "question",
    spreadType,
    question: "",
    drawnCards: [],
    revealedCount: 0,
  });

  const setQuestion = useCallback((question: string) => {
    setState((prev) => ({ ...prev, question }));
  }, []);

  const startDrawing = useCallback(() => {
    const cards = drawCards(spread);
    setState((prev) => ({
      ...prev,
      phase: "revealing",
      drawnCards: cards,
    }));
  }, [spread]);

  const skipQuestion = useCallback(() => {
    const cards = drawCards(spread);
    setState((prev) => ({
      ...prev,
      phase: "revealing",
      question: "",
      drawnCards: cards,
    }));
  }, [spread]);

  const submitQuestion = useCallback(() => {
    const cards = drawCards(spread);
    setState((prev) => ({
      ...prev,
      phase: "revealing",
      drawnCards: cards,
    }));
  }, [spread]);

  const revealCard = useCallback(
    (index: number) => {
      setState((prev) => {
        const newCount = Math.max(prev.revealedCount, index + 1);
        const allRevealed = newCount >= spread.cardCount;
        return {
          ...prev,
          revealedCount: newCount,
          phase: allRevealed ? "interpreting" : "revealing",
        };
      });
    },
    [spread.cardCount]
  );

  const revealAll = useCallback(() => {
    setState((prev) => ({
      ...prev,
      revealedCount: spread.cardCount,
      phase: "interpreting",
    }));
  }, [spread.cardCount]);

  const markComplete = useCallback(() => {
    setState((prev) => ({ ...prev, phase: "complete" }));
  }, []);

  const startNewReading = useCallback(() => {
    setState({
      phase: "question",
      spreadType,
      question: "",
      drawnCards: [],
      revealedCount: 0,
    });
  }, [spreadType]);

  return {
    state,
    setQuestion,
    startDrawing,
    skipQuestion,
    submitQuestion,
    revealCard,
    revealAll,
    markComplete,
    startNewReading,
  };
}
