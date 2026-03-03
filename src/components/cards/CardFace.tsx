import Image from "next/image";
import type { TarotCard } from "@/lib/tarot/types";

interface CardFaceProps {
  card: TarotCard;
  className?: string;
}

export function CardFace({ card, className = "" }: CardFaceProps) {
  return (
    <div
      className={`relative w-full h-full rounded-lg border-2 border-gold/40 overflow-hidden bg-mystic-900 ${className}`}
    >
      <Image
        src={`/cards/${card.id}.png`}
        alt={card.name}
        fill
        className="object-cover"
        sizes="(max-width: 640px) 112px, (max-width: 768px) 160px, 224px"
      />
    </div>
  );
}
