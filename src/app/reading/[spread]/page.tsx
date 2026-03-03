"use client";

import { useParams } from "next/navigation";
import { useCompletion } from "@ai-sdk/react";
import { useReading } from "@/hooks/useReading";
import { SPREADS } from "@/lib/tarot/spreads";
import type { SpreadType } from "@/lib/tarot/types";
import { QuestionInput } from "@/components/reading/QuestionInput";
import { InterpretationDisplay } from "@/components/reading/InterpretationDisplay";
import { SingleCardSpread } from "@/components/spreads/SingleCardSpread";
import { ThreeCardSpread } from "@/components/spreads/ThreeCardSpread";
import { CelticCrossSpread } from "@/components/spreads/CelticCrossSpread";
import { useEffect, useRef } from "react";
import Link from "next/link";

const spreadComponents = {
  single: SingleCardSpread,
  "three-card": ThreeCardSpread,
  "celtic-cross": CelticCrossSpread,
};

export default function ReadingSessionPage() {
  const params = useParams();
  const spreadType = params.spread as SpreadType;
  const spread = SPREADS[spreadType];

  const {
    state,
    submitQuestion,
    skipQuestion,
    setQuestion,
    revealCard,
    revealAll,
    markComplete,
    startNewReading,
  } = useReading(spreadType);

  const { completion, isLoading, complete } = useCompletion({
    api: "/api/interpret",
  });

  const hasRequestedInterpretation = useRef(false);

  useEffect(() => {
    if (state.phase === "interpreting" && !hasRequestedInterpretation.current) {
      hasRequestedInterpretation.current = true;
      complete("", {
        body: {
          drawnCards: state.drawnCards,
          spreadType: state.spreadType,
          question: state.question,
        },
      });
    }
  }, [state.phase, state.drawnCards, state.spreadType, state.question, complete]);

  useEffect(() => {
    if (!isLoading && completion && state.phase === "interpreting") {
      markComplete();
    }
  }, [isLoading, completion, state.phase, markComplete]);

  if (!spread) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-6">
        <p className="text-gold/60 font-heading tracking-wider">SPREAD NOT FOUND</p>
        <Link href="/reading" className="mt-4 text-sm text-gold-dark hover:text-gold transition-colors">
          Choose a spread
        </Link>
      </div>
    );
  }

  const SpreadLayout = spreadComponents[spreadType];

  return (
    <div className="px-6 py-10 max-w-5xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="font-heading text-2xl tracking-widest text-gold">
          {spread.name.toUpperCase()}
        </h1>
        <p className="text-sm text-gold-light/40 mt-1">{spread.description}</p>
      </div>

      {/* Question Phase */}
      {state.phase === "question" && (
        <QuestionInput
          onSubmit={(q) => {
            setQuestion(q);
            submitQuestion();
          }}
          onSkip={skipQuestion}
        />
      )}

      {/* Card Reveal Phase */}
      {(state.phase === "revealing" ||
        state.phase === "interpreting" ||
        state.phase === "complete") && (
        <>
          <SpreadLayout
            drawnCards={state.drawnCards}
            revealedCount={state.revealedCount}
            onRevealCard={revealCard}
          />

          {/* Reveal all button */}
          {state.phase === "revealing" && state.revealedCount < spread.cardCount && (
            <div className="text-center mt-4">
              <button
                onClick={revealAll}
                className="text-xs text-gold-dark/40 hover:text-gold/60 font-heading tracking-wider transition-colors"
              >
                REVEAL ALL
              </button>
            </div>
          )}

          {/* Interpretation */}
          {(state.phase === "interpreting" || state.phase === "complete") && (
            <InterpretationDisplay
              text={completion}
              isLoading={isLoading}
            />
          )}

          {/* New Reading button */}
          {state.phase === "complete" && (
            <div className="text-center mt-8">
              <button
                onClick={() => {
                  hasRequestedInterpretation.current = false;
                  startNewReading();
                }}
                className="px-8 py-3 bg-gold/10 border border-gold/30 rounded-lg font-heading text-xs tracking-widest text-gold hover:bg-gold/20 transition-all"
              >
                NEW READING
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
