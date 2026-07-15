"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Sparkles } from "lucide-react";
import Link from "next/link";

const footerSections = [
  {
    title: "Boutique",
    links: [
      { title: "Products", href: "/products" },
      { title: "About Us", href: "/about" },
      { title: "Lookbook", href: "/lookbook" },
    ],
  },
  {
    title: "Customer Care",
    links: [
      { title: "Support", href: "/support" },
      { title: "Shipping Policy", href: "/shipping" },
      { title: "Return Window", href: "/returns" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-[#F7E7CE] text-stone-900">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 font-bold text-2xl font-serif italic text-stone-900">
              <Sparkles className="h-6 w-6 text-rose-500" />
              StyleYOU
            </Link>
            <p className="text-sm text-stone-700 leading-relaxed max-w-xs">
              Timeless elegance for the modern woman. Curated silhouettes 
              designed to make you rule your world.
            </p>
          </div>

          {/* Links Columns */}
          {footerSections.map(({ title, links }) => (
            <div key={title}>
              <h6 className="font-serif font-bold text-lg mb-6">{title}</h6>
              <ul className="space-y-4">
                {links.map(({ title, href }) => (
                  <li key={title}>
                    <Link href={href} className="text-sm text-stone-700 hover:text-rose-600 transition-colors">
                      {title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter Column */}
          <div>
            <h6 className="font-serif font-bold text-lg mb-6">Stay Connected</h6>
            <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
              <Input
                type="email"
                placeholder="Your email address"
                className="rounded-full border-stone-300 bg-white placeholder:text-stone-400"
              />
              <Button className="rounded-full bg-rose-500 hover:bg-rose-600 text-white">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <Separator className="bg-stone-300" />

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <span className="text-sm text-stone-600">
            &copy; {new Date().getFullYear()} StyleYOU Boutique. All rights reserved.
          </span>

          {/* Pure SVG Social Icons - Zero Dependency Errors */}
          <div className="flex items-center gap-6 text-stone-700">
            {/* Facebook SVG */}
            <Link href="https://facebook.com" target="_blank" className="hover:text-rose-600 transition-colors" aria-label="Facebook">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </Link>
            
            {/* Instagram SVG */}
            <Link href="https://instagram.com" target="_blank" className="hover:text-rose-600 transition-colors" aria-label="Instagram">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </Link>
            
            {/* Twitter SVG */}
            <Link href="https://twitter.com" target="_blank" className="hover:text-rose-600 transition-colors" aria-label="Twitter">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
