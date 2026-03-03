import { SpreadSelector } from "@/components/reading/SpreadSelector";

export default function ReadingPage() {
  return (
    <div className="flex flex-col items-center px-6 py-16">
      <h1 className="font-heading text-3xl md:text-4xl tracking-widest text-gold mb-3 text-center">
        CHOOSE YOUR SPREAD
      </h1>
      <p className="text-gold-light/50 mb-12 text-center max-w-md">
        Select a spread that matches the depth of insight you seek.
      </p>
      <SpreadSelector />
    </div>
  );
}
