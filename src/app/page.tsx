import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-8rem)] px-6 text-center">
      <div className="animate-float">
        <div className="text-6xl mb-6">&#9789;</div>
      </div>

      <h1 className="font-heading text-4xl md:text-6xl tracking-widest text-gold mb-4">
        THE ORACLE AWAITS
      </h1>

      <p className="max-w-md text-lg text-gold-light/70 mb-10 leading-relaxed">
        Draw the cards. Unveil the hidden threads of your journey.
        Let the ancient wisdom of the tarot illuminate your path.
      </p>

      <div className="flex flex-col sm:flex-row gap-4">
        <Link
          href="/reading"
          className="px-8 py-3 bg-gold/20 border border-gold/40 rounded-lg font-heading text-sm tracking-widest text-gold hover:bg-gold/30 hover:shadow-[0_0_20px_rgba(212,168,83,0.3)] transition-all"
        >
          BEGIN YOUR READING
        </Link>
        <Link
          href="/gallery"
          className="px-8 py-3 border border-gold/20 rounded-lg font-heading text-sm tracking-widest text-gold-dark hover:text-gold hover:border-gold/40 transition-all"
        >
          EXPLORE THE DECK
        </Link>
      </div>
    </div>
  );
}
