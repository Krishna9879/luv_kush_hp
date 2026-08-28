"use client";

import React from "react";
import { HOSPITAL_INFO, HOSPITAL_HOURS } from "@/data/hospitalData";
import { Phone, MapPin, ShieldAlert, ArrowRight } from "lucide-react";

export const EmergencyBanner: React.FC = () => {
  return (
    <section className="relative overflow-hidden">
      {/* Aurora background */}
      <div className="absolute inset-0 bg-aurora" />
      
      {/* Animated orbs */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-gold-500/8 blur-[120px] animate-float-slow pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-emerald-500/6 blur-[100px] animate-float-delayed pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
          
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-500/15 text-red-300 border border-red-500/25 text-xs font-bold uppercase tracking-widest">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-400"></span>
              </span>
              <span>{HOSPITAL_HOURS.emergencyDisplay}</span>
            </div>

            <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-ivory-50 tracking-tight leading-tight">
              Need Immediate{" "}
              <span className="text-gradient-gold">Emergency</span>{" "}
              Assistance?
            </h3>

            <p className="text-base sm:text-lg text-ivory-300/80 leading-relaxed">
              Our emergency medical officers and trauma care team in Vastral are on standby 24 hours a day on Sardar Patel Ring Road opposite RAF Camp.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0 w-full sm:w-auto">
            <a
              href={`tel:${HOSPITAL_INFO.phoneRaw}`}
              className="group w-full sm:w-auto relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-gold-500 to-gold-600 text-hospital-950 hover:from-gold-400 hover:to-gold-500 font-bold text-base shadow-xl shadow-gold-500/25 transition-all active:scale-95 overflow-hidden"
            >
              <div className="absolute inset-0 animate-shimmer pointer-events-none" />
              <Phone className="w-5 h-5 group-hover:rotate-12 transition-transform relative z-10" />
              <span className="relative z-10">Call Emergency</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform relative z-10" />
            </a>

            <a
              href={HOSPITAL_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl glass-hero-card text-ivory-100 hover:bg-white/20 font-semibold text-base transition-all active:scale-95"
            >
              <MapPin className="w-5 h-5 text-gold-400" />
              <span>Locate Hospital</span>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};
