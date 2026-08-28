import React from "react";
import Link from "next/link";
import { HOSPITAL_INFO, NAV_ITEMS, HOSPITAL_HOURS } from "@/data/hospitalData";
import { MapPin, Phone, Mail, Clock, ExternalLink, ShieldCheck, Heart, Sparkles } from "lucide-react";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden">
      {/* Aurora background */}
      <div className="absolute inset-0 bg-aurora" />
      
      {/* Subtle orbs */}
      <div className="absolute top-0 left-[20%] w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-[10%] w-[300px] h-[300px] bg-gold-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 pt-16 pb-24 lg:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
            
            {/* Brand (5 cols) */}
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-hospital-800 to-hospital-900 flex items-center justify-center shadow-lg border border-gold-500/30">
                  <span className="font-serif font-bold text-xl text-gold-400">LK</span>
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-bold tracking-tight text-ivory-50">
                    {HOSPITAL_INFO.name}
                  </h3>
                  <p className="text-[10px] text-gold-400/80 font-semibold tracking-widest uppercase">
                    {HOSPITAL_INFO.alternateName}
                  </p>
                </div>
              </div>

              <p className="text-sm text-ivory-300/60 leading-relaxed max-w-md">
                A comprehensive multi-specialty healthcare institution in Vastral, Ahmedabad.
                Dedicated to serving families across Gujarat with 24/7 casualty readiness, general medicine, surgical care, and diagnostic support.
              </p>

              <div className="glass-card-dark rounded-2xl p-4 text-xs text-ivory-300/70 space-y-1.5">
                <div className="flex items-center gap-2 font-semibold text-gold-400/90">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Clinical & Registration Transparency</span>
                </div>
                <p className="text-[11px]">
                  Clinical Establishment Registration details available at the hospital administrative desk.
                </p>
              </div>
            </div>

            {/* Quick Links (3 cols) */}
            <div className="lg:col-span-3 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-ivory-300/50">
                Quick Navigation
              </h4>
              <ul className="space-y-2.5 text-sm">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-ivory-300/60 hover:text-gold-400 transition-colors inline-flex items-center gap-1.5"
                    >
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
                <li>
                  <a
                    href={HOSPITAL_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gold-400/80 hover:text-gold-300 transition-colors inline-flex items-center gap-1 text-sm font-medium"
                  >
                    <span>Google Business Profile</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Info (4 cols) */}
            <div className="lg:col-span-4 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-ivory-300/50">
                Hospital Location & Hours
              </h4>

              <div className="space-y-3 text-sm text-ivory-300/60">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-gold-400/80 shrink-0 mt-0.5" />
                  <span>{HOSPITAL_INFO.fullAddress}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-gold-400/80 shrink-0" />
                  <a href={`tel:${HOSPITAL_INFO.phoneRaw}`} className="hover:text-gold-300 transition-colors">
                    {HOSPITAL_INFO.phoneDisplay} (Reception)
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-gold-400/80 shrink-0" />
                  <a href={`mailto:${HOSPITAL_INFO.email}`} className="hover:text-gold-300 transition-colors">
                    {HOSPITAL_INFO.email}
                  </a>
                </div>
                <div className="flex items-start gap-3 pt-2 border-t border-white/8">
                  <Clock className="w-4 h-4 text-gold-400/80 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-ivory-200 block">{HOSPITAL_HOURS.display}</span>
                    <span className="text-xs text-ivory-400/50 block mt-0.5">{HOSPITAL_HOURS.sourceNotice}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory-300/40">
            <p>© {currentYear} {HOSPITAL_INFO.name}. All rights reserved.</p>
            <div className="flex items-center gap-1.5 text-ivory-300/50">
              <span>Designed with</span>
              <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400 inline" />
              <span>for excellence in healthcare</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
