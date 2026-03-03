"use client";

import { motion } from "framer-motion";
import type { TarotCard as TarotCardType } from "@/lib/tarot/types";
import { CardBack } from "./CardBack";
import { CardFace } from "./CardFace";
import clsx from "clsx";

interface TarotCardProps {
  card: TarotCardType;
  isReversed: boolean;
  isRevealed: boolean;
  onReveal?: () => void;
  size?: "sm" | "md" | "lg";
  interactive?: boolean;
  dealDelay?: number;
}

const sizeClasses = {
  sm: "w-28 h-48",
  md: "w-40 h-[276px]",
  lg: "w-56 h-[386px]",
};

export function TarotCard({
  card,
  isReversed,
  isRevealed,
  onReveal,
  size = "md",
  interactive = true,
  dealDelay = 0,
}: TarotCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5, y: 50 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, delay: dealDelay, ease: "easeOut" }}
      className={clsx(sizeClasses[size], "cursor-pointer")}
      style={{ perspective: "1000px" }}
      onClick={() => interactive && !isRevealed && onReveal?.()}
    >
      <motion.div
        animate={{
          rotateY: isRevealed ? 180 : 0,
        }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
        className="relative w-full h-full"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Card Back */}
        <div
          className="absolute inset-0"
          style={{ backfaceVisibility: "hidden" }}
        >
          <CardBack
            className={clsx(
              interactive && !isRevealed && "hover:shadow-[0_0_20px_rgba(212,168,83,0.3)]",
              interactive && !isRevealed && "animate-glow-pulse",
              "transition-shadow"
            )}
          />
        </div>

        {/* Card Face */}
        <div
          className={clsx("absolute inset-0", isReversed && "rotate-180")}
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <CardFace card={card} />
        </div>
      </motion.div>
    </motion.div>
  );
}
