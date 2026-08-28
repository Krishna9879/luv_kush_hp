"use client";

import React from "react";
import { Phone, Navigation, MessageSquare } from "lucide-react";
import { HOSPITAL_INFO } from "@/data/hospitalData";

export const MobileActionBar: React.FC = () => {
  return (
    <div
      role="region"
      aria-label="Quick Action Toolbar"
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden safe-area-bottom"
    >
      {/* Glassmorphism background */}
      <div className="mx-2 mb-2 rounded-2xl overflow-hidden">
        <div className="absolute inset-0 bg-hospital-950/90 backdrop-blur-xl" />
        <div className="relative z-10 p-2 border border-gold-500/20 rounded-2xl shadow-2xl">
          <div className="grid grid-cols-3 gap-1.5">
            {/* Call */}
            <a
              href={`tel:${HOSPITAL_INFO.phoneRaw}`}
              className="flex flex-col items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-white/8 text-ivory-100 active:scale-95 transition-all text-center group hover:bg-white/15"
              aria-label="Call Luvkush Hospital"
            >
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-gold-500 to-gold-600 flex items-center justify-center text-hospital-950 shadow-md shadow-gold-500/30 group-hover:scale-110 transition-transform">
                <Phone className="w-4 h-4" />
              </div>
              <span className="text-[11px] font-bold tracking-tight text-ivory-200">Call</span>
            </a>

            {/* Directions */}
            <a
              href={HOSPITAL_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-white/8 text-ivory-100 active:scale-95 transition-all text-center group hover:bg-white/15"
              aria-label="Get Directions to Luvkush Hospital"
            >
              <div className="w-8 h-8 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-gold-400 group-hover:scale-110 transition-transform">
                <Navigation className="w-4 h-4" />
              </div>
              <span className="text-[11px] font-bold tracking-tight text-ivory-200">Directions</span>
            </a>

            {/* WhatsApp */}
            <a
              href={`https://wa.me/${HOSPITAL_INFO.whatsappRaw}?text=${encodeURIComponent("Hello Luvkush Hospital, I would like to inquire about medical consultations and hospital services.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-white/8 text-ivory-100 active:scale-95 transition-all text-center group hover:bg-white/15"
              aria-label="Chat with Luvkush Hospital on WhatsApp"
            >
              <div className="w-8 h-8 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-500/30 group-hover:scale-110 transition-transform">
                <MessageSquare className="w-4 h-4" />
              </div>
              <span className="text-[11px] font-bold tracking-tight text-ivory-200">WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
