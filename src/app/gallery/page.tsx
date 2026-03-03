"use client";

import { useState } from "react";
import Link from "next/link";
import { TAROT_DECK } from "@/lib/tarot/deck";
import type { TarotCard } from "@/lib/tarot/types";
import { CardFace } from "@/components/cards/CardFace";

type Filter = "all" | "major" | "wands" | "cups" | "swords" | "pentacles";

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "ALL" },
  { value: "major", label: "MAJOR ARCANA" },
  { value: "wands", label: "WANDS" },
  { value: "cups", label: "CUPS" },
  { value: "swords", label: "SWORDS" },
  { value: "pentacles", label: "PENTACLES" },
];

function matchesFilter(card: TarotCard, filter: Filter): boolean {
  if (filter === "all") return true;
  if (filter === "major") return card.arcana === "major";
  return card.arcana === "minor" && card.suit === filter;
}

export default function GalleryPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const filtered = TAROT_DECK.filter((card) => matchesFilter(card, filter));

  return (
    <div className="px-6 py-12 max-w-6xl mx-auto">
      <h1 className="font-heading text-3xl tracking-widest text-gold text-center mb-3">
        THE DECK
      </h1>
      <p className="text-gold-light/50 text-center mb-10 text-sm">
        Explore the 78 cards of the tarot. Click any card to learn more.
      </p>

      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`px-4 py-2 rounded-lg font-heading text-xs tracking-widest transition-all ${
              filter === f.value
                ? "bg-gold/20 border border-gold/40 text-gold"
                : "border border-gold/10 text-gold-dark/50 hover:text-gold hover:border-gold/25"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Card Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {filtered.map((card) => (
          <Link
            key={card.id}
            href={`/gallery/${card.id}`}
            className="group"
          >
            <div className="w-full aspect-[1/1.73] hover:shadow-[0_0_20px_rgba(212,168,83,0.2)] transition-shadow rounded-lg">
              <CardFace card={card} />
            </div>
            <p className="mt-2 text-center text-xs text-gold-dark/60 group-hover:text-gold transition-colors truncate font-heading tracking-wider">
              {card.name}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
