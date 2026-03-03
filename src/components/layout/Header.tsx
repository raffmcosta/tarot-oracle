import Link from "next/link";

export function Header() {
  return (
    <header className="relative z-20 flex items-center justify-between px-6 py-4 border-b border-gold/10">
      <Link href="/" className="font-heading text-xl tracking-widest text-gold">
        THE ORACLE
      </Link>
      <nav className="flex gap-6 text-sm tracking-wide">
        <Link
          href="/reading"
          className="text-gold-light/70 hover:text-gold transition-colors"
        >
          Reading
        </Link>
        <Link
          href="/gallery"
          className="text-gold-light/70 hover:text-gold transition-colors"
        >
          Gallery
        </Link>
      </nav>
    </header>
  );
}
