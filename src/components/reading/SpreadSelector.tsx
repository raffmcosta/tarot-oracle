import Link from "next/link";
import { SPREADS } from "@/lib/tarot/spreads";
import type { SpreadType } from "@/lib/tarot/types";

const spreadOrder: SpreadType[] = ["single", "three-card", "celtic-cross"];

const spreadIcons: Record<SpreadType, string> = {
  single: "\u2605",
  "three-card": "\u2605 \u2605 \u2605",
  "celtic-cross": "\u271A",
};

export function SpreadSelector() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
      {spreadOrder.map((type) => {
        const spread = SPREADS[type];
        return (
          <Link
            key={type}
            href={`/reading/${type}`}
            className="group flex flex-col items-center gap-4 p-8 bg-mystic-800/30 border border-gold/15 rounded-xl hover:border-gold/40 hover:bg-mystic-800/50 hover:shadow-[0_0_30px_rgba(212,168,83,0.1)] transition-all"
          >
            <div className="text-2xl text-gold/50 group-hover:text-gold transition-colors tracking-[0.3em]">
              {spreadIcons[type]}
            </div>
            <h3 className="font-heading text-lg tracking-widest text-gold">
              {spread.name.toUpperCase()}
            </h3>
            <p className="text-sm text-gold-light/50 text-center leading-relaxed">
              {spread.description}
            </p>
            <div className="text-xs text-gold-dark/40 font-heading tracking-wider">
              {spread.cardCount} {spread.cardCount === 1 ? "CARD" : "CARDS"}
            </div>
          </Link>
        );
      })}
    </div>
  );
}
