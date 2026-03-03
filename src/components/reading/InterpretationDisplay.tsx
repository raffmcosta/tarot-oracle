"use client";

interface InterpretationDisplayProps {
  text: string;
  isLoading: boolean;
}

export function InterpretationDisplay({
  text,
  isLoading,
}: InterpretationDisplayProps) {
  return (
    <div className="max-w-2xl mx-auto mt-10 animate-fade-in">
      <div className="border border-gold/20 rounded-xl p-6 md:p-8 bg-mystic-800/20">
        <h3 className="font-heading text-lg tracking-widest text-gold text-center mb-6">
          THE ORACLE SPEAKS
        </h3>

        <div className="text-gold-light/80 leading-relaxed text-sm whitespace-pre-wrap font-body">
          {text}
          {isLoading && (
            <span className="inline-block w-2 h-4 bg-gold/60 animate-pulse ml-1 align-middle" />
          )}
        </div>

        {!isLoading && text && (
          <div className="mt-8 pt-4 border-t border-gold/10 text-center">
            <p className="text-xs text-gold-dark/40 font-heading tracking-wider">
              REFLECT ON THIS WISDOM
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
