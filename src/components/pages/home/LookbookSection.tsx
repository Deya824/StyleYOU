import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function LookbookSection() {
  return (
    <section className="relative min-h-[50vh] flex items-center bg-stone-100">
      <div 
        className="absolute inset-0 md:w-1/2 bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1000&auto=format&fit=crop')" }}
      />
      <div className="absolute inset-0 bg-white/90 md:bg-transparent md:relative md:w-1/2 md:ml-auto flex flex-col justify-center p-8 md:p-16 space-y-6">
        <span className="text-xs uppercase tracking-widest text-rose-600 font-semibold">Creative Direction</span>
        <h2 className="font-serif text-4xl lg:text-5xl text-stone-900 leading-tight">
          Curated Simplicity For Everyday Luxury
        </h2>
        <p className="text-stone-600 max-w-md">
          Explore our signature collections built around ease, premium movement, and effortless coordination.
        </p>
        <Link href="/products" className="inline-flex items-center text-stone-900 font-medium hover:text-rose-600 group">
          View Summer Lookbook 
          <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
