"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { HOSPITAL_INFO, NAV_ITEMS, HOSPITAL_HOURS } from "@/data/hospitalData";
import { Phone, MapPin, Menu, X, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      const sections = NAV_ITEMS.map((item) => item.href.replace("#", ""));
      const scrollPosition = window.scrollY + 200;
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Strip */}
      <div className="bg-hospital-950 text-ivory-100 text-[11px] py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-emerald-300 font-semibold">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400"></span>
              </span>
              <span>{HOSPITAL_HOURS.emergencyDisplay}</span>
            </span>
            <span className="hidden md:inline text-hospital-700">|</span>
            <span className="hidden md:flex items-center gap-1 text-ivory-400 font-medium">
              <MapPin className="w-3 h-3 text-ivory-500" />
              Opp. R.A.F. Camp, Vastral, Ahmedabad
            </span>
          </div>
          <a
            href={`tel:${HOSPITAL_INFO.phoneRaw}`}
            className="font-semibold text-gold-300 hover:text-gold-200 transition-colors flex items-center gap-1.5"
          >
            <Phone className="w-3 h-3" />
            <span className="hidden sm:inline">Reception:</span>
            <span>{HOSPITAL_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Main Nav */}
      <div
        className={cn(
          "w-full transition-all duration-300 px-4 sm:px-6 lg:px-8",
          isScrolled
            ? "bg-white/90 backdrop-blur-xl shadow-md border-b border-ivory-300/50 py-2.5"
            : "bg-white border-b border-ivory-300/60 py-3"
        )}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-hospital-900 flex items-center justify-center shadow-md">
              <span className="font-serif font-bold text-lg text-gold-400">LK</span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-hospital-900 leading-none">
                {HOSPITAL_INFO.name}
              </span>
              <span className="text-[9px] font-semibold tracking-[0.15em] uppercase text-muted-foreground mt-0.5">
                Multi-Specialty Hospital
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href.replace("#", "");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "px-3 py-2 rounded-lg text-[13px] font-medium transition-all",
                    isActive
                      ? "text-hospital-900 bg-hospital-900/8 font-semibold"
                      : "text-charcoal-800/60 hover:text-hospital-900 hover:bg-ivory-200/60"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <a
              href={`tel:${HOSPITAL_INFO.phoneRaw}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-hospital-900 text-ivory-100 hover:bg-hospital-800 text-sm font-semibold shadow-sm transition-all active:scale-[0.97]"
            >
              <Phone className="w-3.5 h-3.5 text-gold-400" />
              <span>Call Hospital</span>
            </a>
          </div>

          {/* Mobile buttons */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={`tel:${HOSPITAL_INFO.phoneRaw}`}
              aria-label="Call Hospital"
              className="p-2 rounded-lg bg-hospital-900 text-gold-400 shadow-sm"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-hospital-900 hover:bg-ivory-200 transition-colors"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/30 z-40 lg:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full left-0 right-0 z-50 lg:hidden mx-3 mt-1 rounded-xl bg-white border border-ivory-300 shadow-xl overflow-hidden"
            >
              <div className="p-4 flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between py-2.5 px-3 rounded-lg text-sm font-medium text-charcoal-900 hover:bg-ivory-200/60 transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-muted-foreground" />
                  </Link>
                ))}
                <div className="pt-3 mt-2 border-t border-ivory-300 space-y-2">
                  <a
                    href={`tel:${HOSPITAL_INFO.phoneRaw}`}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-hospital-900 text-ivory-100 font-semibold text-sm shadow-sm"
                  >
                    <Phone className="w-4 h-4 text-gold-400" />
                    <span>Call: {HOSPITAL_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={HOSPITAL_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-ivory-200 text-hospital-900 font-medium text-sm"
                  >
                    <MapPin className="w-4 h-4" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};
