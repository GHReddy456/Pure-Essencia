"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Coffee, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { name: "The Problem", href: "#problem" },
  { name: "Innovation", href: "#innovation" },
  { name: "Social Mission", href: "#mission" },
  { name: "Admin", href: "/admin" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-4",
      scrolled ? "bg-[#0B0A09]/90 backdrop-blur-xl border-b border-white/5 py-4" : "bg-transparent py-8"
    )}>
      <div className="container mx-auto grid grid-cols-3 items-center">
        <div className="flex justify-start">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-[#C5A059] rounded-xl flex items-center justify-center transition-transform group-hover:rotate-12">
              <Coffee className="text-black w-6 h-6" />
            </div>
            <span className="text-lg font-display font-black tracking-tight uppercase italic text-[#F5F2ED]">
              Pure Essencia
            </span>
          </Link>
        </div>

        {/* Desktop Nav - Centered */}
        <div className="hidden md:flex items-center justify-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="font-display text-[10px] uppercase tracking-[0.4em] text-[#F5F2ED]/60 hover:text-[#C5A059] transition-colors"
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className="flex justify-end items-center gap-4">
          <Link
            href="#apply"
            className="hidden md:block px-8 py-3 bg-[#C5A059] text-black font-display font-bold text-xs uppercase tracking-widest rounded-full hover:bg-[#D4B475] transition-all"
          >
            Apply Now
          </Link>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-[#F5F2ED]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-[#0B0A09] border-b border-white/5 p-8 flex flex-col gap-6 md:hidden"
          >
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-display text-lg uppercase tracking-widest text-[#F5F2ED]"
              >
                {item.name}
              </Link>
            ))}
            <Link
              href="#apply"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-4 bg-[#C5A059] text-black text-center font-display font-bold rounded-xl"
            >
              Apply Now
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
