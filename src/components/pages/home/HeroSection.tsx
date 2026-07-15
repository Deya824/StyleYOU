"use client";

import Link from "next/link";
import { ArrowUpRight, ShoppingBag } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    // Increased height to 80vh for more presence
    <section className="relative flex h-[80vh] items-center justify-center px-6 overflow-hidden">
      {/* Background Image Layer */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop')",
        }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 z-0 bg-[#FDF6F0]/80" />

      {/* Increased max-w-4xl for more width */}
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <Badge
          variant="secondary"
          className="rounded-full border border-rose-200 bg-rose-50 py-1.5 px-4 text-rose-600 shadow-sm"
        >
          <Link href="/products" className="flex items-center gap-2">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" fill="#333" stroke="none" />
              <circle cx="8" cy="10" r="2" fill="white" />
              <circle cx="16" cy="10" r="2" fill="white" />
              <path d="M9 16c1 1 3 1 6 0" stroke="white" fill="none" />
            </svg>
            Spring Summer Collection 2026
          </Link>
        </Badge>

        {/* Updated Title */}
        <h1 className="mt-8 text-6xl font-serif font-medium tracking-tight text-stone-900 sm:text-7xl lg:text-8xl">
          Dress Like You <span className="italic text-rose-500">Rule</span>
        </h1>

        <p className="mt-6 text-xl text-stone-700 max-w-2xl mx-auto font-medium">
          Elevate your wardrobe with timeless elegance. Discover curated fashion 
          pieces designed for the modern woman.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button size="lg" className="rounded-full bg-rose-500 hover:bg-rose-600 text-white px-8 shadow-lg shadow-rose-200">
            <Link href="/products" className="flex items-center gap-2">
              Shop the Edit <ArrowUpRight className="size-5" />
            </Link>
          </Button>

          <Button
            variant="outline"
            size="lg"
            className="rounded-full border-stone-400 bg-transparent text-stone-800 hover:bg-white/50 px-8"
          >
            <Link href="/products" className="flex items-center gap-2">
              <ShoppingBag className="size-5" /> Browse All
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}