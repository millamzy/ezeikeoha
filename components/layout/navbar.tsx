"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Menu, X, Lock, ShieldCheck, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Family Tree", href: "/family-branches" },
  { name: "Excos", href: "/excos" },
  { name: "Family Events", href: "/events" },
  { name: "Gallery", href: "/gallery" },
  { name: "Family History", href: "/history" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const pathname = usePathname();

  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile drawer when route changes
  React.useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-forest-dark/95 backdrop-blur-md shadow-heritage py-3 border-b border-gold/25"
          : "bg-forest-dark py-4 border-b border-forest-light/30"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2">
          {/* Family Brand Logo */}
          <Link
            href="/"
            className="group flex items-center space-x-3 flex-shrink-0 focus:outline-none"
            aria-label="Ezeikeoha Ndefo Family Home"
          >
            <div className="relative w-10 h-10 xl:w-11 xl:h-11 rounded-full overflow-hidden border-2 border-gold/80 bg-black shadow-sm flex-shrink-0 transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/images/family-logo.jpg"
                alt="Ezeikeoha Ndefo Family Crest"
                width={44}
                height={44}
                className="w-full h-full object-cover scale-[1.18]"
                priority
              />
            </div>
            <div className="flex flex-col whitespace-nowrap">
              <span className="font-serif text-base xl:text-lg font-bold tracking-tight text-white group-hover:text-gold-soft transition-colors whitespace-nowrap">
                Ezeikeoha Ndefo
              </span>
              <span className="text-[9px] xl:text-[10px] font-semibold tracking-widest uppercase text-gold whitespace-nowrap">
                Family Management System
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main Navigation"
            className="hidden lg:flex flex-nowrap items-center space-x-0.5 xl:space-x-1"
          >
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "px-2 xl:px-3 py-2 text-xs xl:text-sm font-medium rounded-md transition-colors relative whitespace-nowrap",
                    isActive
                      ? "text-gold font-semibold"
                      : "text-sand/90 hover:text-white hover:bg-white/5"
                  )}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-2 xl:left-3 right-2 xl:right-3 h-[2px] bg-gold rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Admin Login Button (Desktop) */}
          <div className="hidden lg:flex items-center flex-shrink-0">
            <Link
              href="/login"
              className="inline-flex items-center space-x-1.5 px-3 xl:px-4 py-2 rounded-md bg-forest border border-gold/40 text-gold-soft hover:bg-gold hover:text-forest-dark hover:border-gold transition-all duration-200 text-xs xl:text-sm font-medium shadow-sm whitespace-nowrap"
              aria-label="Administrator Login"
            >
              <Lock className="w-3.5 h-3.5 flex-shrink-0" />
              <span>Administrator Login</span>
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex lg:hidden items-center space-x-2">
            <Link
              href="/login"
              className="p-2 rounded-md text-gold hover:text-white hover:bg-forest"
              aria-label="Admin Login Mobile"
              title="Administrator Login"
            >
              <Lock className="w-5 h-5" />
            </Link>

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-lg text-sand hover:text-white hover:bg-forest focus:outline-none focus:ring-2 focus:ring-gold/60"
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              aria-label={isOpen ? "Close main menu" : "Open main menu"}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden border-t border-forest-light/40 bg-forest-dark/98 backdrop-blur-xl px-4 pt-3 pb-6 space-y-2 animate-in slide-in-from-top-4 duration-200"
        >
          <div className="px-3 py-2 text-xs font-semibold text-gold uppercase tracking-wider border-b border-forest-light/30">
            Family Navigation
          </div>
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "flex items-center justify-between px-3.5 py-2.5 rounded-lg text-base font-medium transition-colors",
                  isActive
                    ? "bg-forest text-gold border-l-4 border-gold pl-3"
                    : "text-sand hover:text-white hover:bg-forest/50"
                )}
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 opacity-60" />
              </Link>
            );
          })}

          <div className="pt-4 mt-2 border-t border-forest-light/30">
            <Link
              href="/login"
              className="flex items-center justify-center space-x-2 w-full py-3 rounded-lg bg-gold text-forest-dark font-semibold text-sm hover:bg-gold-soft transition-colors shadow-md"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Administrator Portal Login</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
