export function CardBack({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative w-full h-full bg-gradient-to-br from-mystic-800 via-mystic-900 to-mystic-800 rounded-lg border-2 border-gold/40 overflow-hidden ${className}`}
    >
      {/* Inner border */}
      <div className="absolute inset-2 border border-gold/20 rounded-md" />

      {/* Central mandala pattern */}
      <div className="absolute inset-0 flex items-center justify-center">
        <svg
          viewBox="0 0 200 200"
          className="w-3/4 h-3/4 text-gold/20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        >
          {/* Outer circle */}
          <circle cx="100" cy="100" r="90" />
          {/* Inner circles */}
          <circle cx="100" cy="100" r="70" />
          <circle cx="100" cy="100" r="50" />
          <circle cx="100" cy="100" r="30" />
          {/* Star pattern */}
          {[0, 30, 60, 90, 120, 150].map((angle) => (
            <line
              key={angle}
              x1={100 + 90 * Math.cos((angle * Math.PI) / 180)}
              y1={100 + 90 * Math.sin((angle * Math.PI) / 180)}
              x2={100 + 90 * Math.cos(((angle + 180) * Math.PI) / 180)}
              y2={100 + 90 * Math.sin(((angle + 180) * Math.PI) / 180)}
            />
          ))}
          {/* Center symbol - crescent moon */}
          <path
            d="M100 75 A25 25 0 1 0 100 125 A18 18 0 1 1 100 75"
            fill="currentColor"
            stroke="none"
            opacity="0.4"
          />
        </svg>
      </div>

      {/* Corner stars */}
      {[
        "top-3 left-3",
        "top-3 right-3",
        "bottom-3 left-3",
        "bottom-3 right-3",
      ].map((pos) => (
        <div key={pos} className={`absolute ${pos} text-gold/30 text-xs`}>
          &#10022;
        </div>
      ))}

      {/* Subtle radial glow */}
      <div className="absolute inset-0 bg-radial-[at_center] from-gold/5 to-transparent" />
    </div>
  );
}
