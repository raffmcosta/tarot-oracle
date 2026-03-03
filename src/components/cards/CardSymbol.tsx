import type { Suit } from "@/lib/tarot/types";

interface CardSymbolProps {
  type: Suit | "major";
  className?: string;
}

export function CardSymbol({ type, className = "" }: CardSymbolProps) {
  const size = "w-full h-full";

  return (
    <svg
      viewBox="0 0 100 100"
      className={`${size} ${className}`}
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      {type === "wands" && <WandSymbol />}
      {type === "cups" && <CupSymbol />}
      {type === "swords" && <SwordSymbol />}
      {type === "pentacles" && <PentacleSymbol />}
      {type === "major" && <MajorSymbol />}
    </svg>
  );
}

function WandSymbol() {
  return (
    <g>
      {/* Staff */}
      <rect x="47" y="15" width="6" height="60" rx="3" />
      {/* Leaves */}
      <ellipse cx="40" cy="25" rx="8" ry="4" transform="rotate(-30 40 25)" />
      <ellipse cx="60" cy="30" rx="8" ry="4" transform="rotate(30 60 30)" />
      <ellipse cx="38" cy="40" rx="7" ry="3.5" transform="rotate(-25 38 40)" />
      <ellipse cx="62" cy="45" rx="7" ry="3.5" transform="rotate(25 62 45)" />
      {/* Top flame */}
      <path d="M50 5 Q55 12 50 20 Q45 12 50 5Z" />
    </g>
  );
}

function CupSymbol() {
  return (
    <g>
      {/* Cup bowl */}
      <path d="M30 25 L30 55 Q30 70 50 70 Q70 70 70 55 L70 25Z" fill="none" stroke="currentColor" strokeWidth="3" />
      {/* Cup rim */}
      <ellipse cx="50" cy="25" rx="20" ry="5" fill="none" stroke="currentColor" strokeWidth="3" />
      {/* Stem */}
      <rect x="47" y="70" width="6" height="12" />
      {/* Base */}
      <ellipse cx="50" cy="85" rx="15" ry="4" fill="none" stroke="currentColor" strokeWidth="3" />
      {/* Water wave inside */}
      <path d="M35 45 Q42 40 50 45 Q58 50 65 45" fill="none" stroke="currentColor" strokeWidth="2" />
    </g>
  );
}

function SwordSymbol() {
  return (
    <g>
      {/* Blade */}
      <path d="M50 8 L54 60 L50 65 L46 60Z" />
      {/* Crossguard */}
      <rect x="32" y="58" width="36" height="5" rx="2" />
      {/* Handle */}
      <rect x="47" y="63" width="6" height="18" rx="1" />
      {/* Pommel */}
      <circle cx="50" cy="85" r="5" />
      {/* Blade center line */}
      <line x1="50" y1="15" x2="50" y2="55" stroke="currentColor" strokeWidth="1" opacity="0.3" />
    </g>
  );
}

function PentacleSymbol() {
  return (
    <g>
      {/* Outer circle */}
      <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="3" />
      {/* Five-pointed star */}
      <path
        d="M50 18 L57 40 L80 40 L62 53 L69 75 L50 62 L31 75 L38 53 L20 40 L43 40Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      {/* Inner circle */}
      <circle cx="50" cy="50" r="12" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
    </g>
  );
}

function MajorSymbol() {
  return (
    <g>
      {/* All-seeing eye */}
      <path
        d="M15 50 Q50 20 85 50 Q50 80 15 50Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      {/* Iris */}
      <circle cx="50" cy="50" r="12" fill="none" stroke="currentColor" strokeWidth="2" />
      {/* Pupil */}
      <circle cx="50" cy="50" r="5" />
      {/* Rays */}
      <line x1="50" y1="25" x2="50" y2="15" stroke="currentColor" strokeWidth="1.5" />
      <line x1="65" y1="30" x2="72" y2="22" stroke="currentColor" strokeWidth="1.5" />
      <line x1="35" y1="30" x2="28" y2="22" stroke="currentColor" strokeWidth="1.5" />
      <line x1="50" y1="75" x2="50" y2="85" stroke="currentColor" strokeWidth="1.5" />
      <line x1="65" y1="70" x2="72" y2="78" stroke="currentColor" strokeWidth="1.5" />
      <line x1="35" y1="70" x2="28" y2="78" stroke="currentColor" strokeWidth="1.5" />
    </g>
  );
}
