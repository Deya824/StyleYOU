"use client";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useAuth } from "@/hooks/useAuth";
import { Menu, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Header() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const menuItems = [
    { title: "Home", url: "/" },
    { title: "Products", url: "/products" },
    { title: "About", url: "/about" },
    ...(user ? [{ title: "Manage Product", url: "/products/manage" }] : []),
    ...(user ? [{ title: "Create Product", url: "/products/create" }] : []),
  ];

  return (
    // StyleYOU Theme: Champagne background with increased vertical/horizontal padding
    <header className="sticky top-0 z-50 w-full border-b border-stone-300 bg-[#F7E7CE] text-stone-800 shadow-sm">
      <div className="container flex h-20 items-center justify-between px-8 mx-auto">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-2xl tracking-tight hover:opacity-80 transition-opacity">
          <Sparkles className="h-6 w-6 text-rose-500" />
          <span className="font-serif italic text-stone-900">StyleYOU</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {menuItems.map((item) => (
            <Link href={item.url} key={item.url} className="text-sm font-medium hover:text-rose-600 transition-colors">
              {item.title}
            </Link>
          ))}
        </nav>

        {/* Desktop Auth */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <Button onClick={logout} variant="outline" size="sm" className="border-stone-400 hover:bg-stone-200">Logout</Button>
          ) : (
            <>
              <Button variant="ghost" onClick={() => router.push("/login")} size="sm" className="hover:text-rose-600">Login</Button>
              <Button onClick={() => router.push("/signup")} size="sm" className="bg-rose-500 hover:bg-rose-600 text-white rounded-full px-6">Sign Up</Button>
            </>
          )}
        </div>

        {/* Mobile Menu - Hydration fixed with asChild */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <button className="md:hidden p-2 text-stone-800 hover:text-rose-600 transition-colors">
              <Menu className="h-6 w-6" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-[#F7E7CE] border-stone-300">
            <SheetHeader>
              <SheetTitle className="text-stone-900 font-serif">StyleYOU Menu</SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-6 mt-8">
              {menuItems.map((item) => (
                <Link href={item.url} key={item.url} onClick={() => setMobileOpen(false)} className="text-lg font-medium hover:text-rose-600">
                  {item.title}
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}