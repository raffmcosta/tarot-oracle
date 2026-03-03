"use client";

import { useState } from "react";

interface QuestionInputProps {
  onSubmit: (question: string) => void;
  onSkip: () => void;
}

export function QuestionInput({ onSubmit, onSkip }: QuestionInputProps) {
  const [question, setQuestion] = useState("");

  return (
    <div className="flex flex-col items-center gap-6 max-w-md mx-auto animate-fade-in">
      <div className="text-center">
        <h2 className="font-heading text-2xl tracking-widest text-gold mb-2">
          WHAT GUIDANCE DO YOU SEEK?
        </h2>
        <p className="text-sm text-gold-light/50">
          Focus your intention. A question helps the cards speak to your
          situation.
        </p>
      </div>

      <textarea
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="e.g., What do I need to know about my career path?"
        className="w-full h-28 px-4 py-3 bg-mystic-800/50 border border-gold/20 rounded-lg text-gold-light/80 placeholder:text-gold-dark/30 focus:outline-none focus:border-gold/40 focus:shadow-[0_0_10px_rgba(212,168,83,0.1)] resize-none font-body text-sm"
      />

      <div className="flex gap-4">
        <button
          onClick={() => onSubmit(question)}
          disabled={!question.trim()}
          className="px-8 py-3 bg-gold/20 border border-gold/40 rounded-lg font-heading text-xs tracking-widest text-gold hover:bg-gold/30 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
        >
          DRAW THE CARDS
        </button>
        <button
          onClick={onSkip}
          className="px-6 py-3 border border-gold/15 rounded-lg font-heading text-xs tracking-widest text-gold-dark/60 hover:text-gold hover:border-gold/30 transition-all"
        >
          SKIP
        </button>
      </div>
    </div>
  );
}
