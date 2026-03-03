"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { TAROT_DECK } from "@/lib/tarot/deck";
import { CardFace } from "@/components/cards/CardFace";

export default function CardDetailPage() {
  const params = useParams();
  const cardId = params.cardId as string;
  const card = TAROT_DECK.find((c) => c.id === cardId);

  if (!card) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-6">
        <p className="text-gold/60 font-heading tracking-wider">CARD NOT FOUND</p>
        <Link href="/gallery" className="mt-4 text-sm text-gold-dark hover:text-gold transition-colors">
          Back to Gallery
        </Link>
      </div>
    );
  }

  const arcanaLabel =
    card.arcana === "major"
      ? `Major Arcana ${card.numeral}`
      : `${card.suit.charAt(0).toUpperCase() + card.suit.slice(1)} \u2022 ${card.rank === "ace" ? "Ace" : card.rank.charAt(0).toUpperCase() + card.rank.slice(1)}`;

  return (
    <div className="px-6 py-12 max-w-3xl mx-auto">
      <Link
        href="/gallery"
        className="text-xs text-gold-dark/50 hover:text-gold transition-colors font-heading tracking-wider"
      >
        &larr; BACK TO GALLERY
      </Link>

      <div className="flex flex-col md:flex-row gap-10 mt-8">
        {/* Card visual */}
        <div className="w-56 h-[386px] shrink-0 mx-auto md:mx-0">
          <CardFace card={card} />
        </div>

        {/* Card info */}
        <div className="flex-1">
          <p className="text-xs text-gold-dark/50 font-heading tracking-widest mb-1">
            {arcanaLabel.toUpperCase()}
          </p>
          <h1 className="font-heading text-3xl tracking-widest text-gold mb-4">
            {card.name.toUpperCase()}
          </h1>

          <p className="text-gold-light/60 text-sm leading-relaxed mb-8">
            {card.description}
          </p>

          {/* Upright */}
          <div className="mb-6">
            <h2 className="font-heading text-sm tracking-widest text-gold/80 mb-2">
              UPRIGHT
            </h2>
            <div className="flex flex-wrap gap-2 mb-2">
              {card.keywords.upright.map((kw) => (
                <span
                  key={kw}
                  className="px-3 py-1 text-xs bg-gold/10 border border-gold/20 rounded-full text-gold-light/70"
                >
                  {kw}
                </span>
              ))}
            </div>
            <p className="text-sm text-gold-light/60 leading-relaxed">
              {card.meaning.upright}
            </p>
          </div>

          {/* Reversed */}
          <div>
            <h2 className="font-heading text-sm tracking-widest text-gold/80 mb-2">
              REVERSED
            </h2>
            <div className="flex flex-wrap gap-2 mb-2">
              {card.keywords.reversed.map((kw) => (
                <span
                  key={kw}
                  className="px-3 py-1 text-xs bg-mystic-700/30 border border-gold/10 rounded-full text-gold-light/50"
                >
                  {kw}
                </span>
              ))}
            </div>
            <p className="text-sm text-gold-light/60 leading-relaxed">
              {card.meaning.reversed}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
