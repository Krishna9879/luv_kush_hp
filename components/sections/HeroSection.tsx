"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { HOSPITAL_INFO, HOSPITAL_HOURS } from "@/data/hospitalData";
import { 
  Phone, Navigation, Clock, MapPin, HeartPulse, Shield, 
  Stethoscope, Activity, Sparkles, ArrowRight, Users, Cross
} from "lucide-react";

/* ─── Specialty Marquee ─── */
const specialties = [
  "Emergency & Trauma Care", "General Medicine", "General Surgery",
  "Diagnostics & Pathology", "In-House Pharmacy", "Ambulance Service",
  "Critical Care Unit", "24/7 Casualty", "Lab Services", "Inpatient Care",
];

const SpecialtyMarquee = () => (
  <div className="w-full overflow-hidden py-3 relative bg-hospital-950/50 border-t border-b border-white/5">
    <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-hospital-900 to-transparent z-10" />
    <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-hospital-900 to-transparent z-10" />
    <div className="flex animate-marquee whitespace-nowrap">
      {[...specialties, ...specialties].map((item, i) => (
        <div key={i} className="inline-flex items-center gap-2 mx-5">
          <Cross className="w-3 h-3 text-emerald-400/60" />
          <span className="text-xs font-semibold text-ivory-300/60 tracking-wider uppercase">{item}</span>
        </div>
      ))}
    </div>
  </div>
);

export const HeroSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden">
      {/* ─── SPLIT LAYOUT: White left / Dark right ─── */}
      <div className="relative min-h-[90vh] lg:min-h-[85vh]">

        {/* Background: light on left, dark on right for desktop */}
        <div className="absolute inset-0 bg-ivory-100 lg:bg-gradient-to-r lg:from-ivory-100 lg:from-55% lg:to-hospital-900 lg:to-55%" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-0 items-center min-h-[90vh] lg:min-h-[85vh] py-12 lg:py-0">

            {/* ═══ LEFT — Medical-Focused Text ═══ */}
            <div className="text-center lg:text-left lg:pr-12 xl:pr-16">
              {/* Medical badge */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-hospital-900/8 border border-hospital-900/15 text-hospital-900 text-xs font-bold uppercase tracking-widest mb-5"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>24/7 Emergency Services Available</span>
              </motion.div>

              {/* Headline — clean, medical, professional */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-6xl font-bold tracking-tight leading-[1.1] text-hospital-900"
              >
                Your Health Is Our{" "}
                <span className="relative">
                  <span className="text-emerald-700">Priority</span>
                  <svg className="absolute -bottom-1 left-0 w-full h-2 text-gold-500/40" viewBox="0 0 200 6" preserveAspectRatio="none">
                    <path d="M0 5 Q50 0 100 4 Q150 1 200 5" fill="none" stroke="currentColor" strokeWidth="2.5" />
                  </svg>
                </span>
              </motion.h1>

              {/* Subtitle — trustworthy, informative */}
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-5 text-base sm:text-lg text-charcoal-800/70 leading-relaxed max-w-lg mx-auto lg:mx-0"
              >
                Trusted multi-specialty hospital in Vastral, Ahmedabad — delivering round-the-clock emergency care, consultations, diagnostics, and surgical excellence under one roof.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mt-7 flex flex-col sm:flex-row items-center gap-3 justify-center lg:justify-start"
              >
                <a
                  href={`tel:${HOSPITAL_INFO.phoneRaw}`}
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-hospital-900 text-ivory-100 hover:bg-hospital-800 text-sm font-bold shadow-lg shadow-hospital-900/20 active:scale-[0.97] transition-all"
                >
                  <Phone className="w-4 h-4 text-gold-400 group-hover:rotate-12 transition-transform" />
                  <span>Call Hospital Now</span>
                  <ArrowRight className="w-3.5 h-3.5 text-gold-400/70 group-hover:translate-x-0.5 transition-transform" />
                </a>
                <a
                  href={HOSPITAL_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-ivory-200/80 text-hospital-900 hover:bg-ivory-300 text-sm font-semibold border border-ivory-300 active:scale-[0.97] transition-all"
                >
                  <Navigation className="w-4 h-4 text-hospital-700" />
                  <span>Get Directions</span>
                </a>
              </motion.div>

              {/* Trust Indicators Row */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.45 }}
                className="mt-8 grid grid-cols-3 gap-3 max-w-md mx-auto lg:mx-0"
              >
                {[
                  { icon: <Shield className="w-4 h-4 text-hospital-900" />, label: "Full-Service\nHospital" },
                  { icon: <Clock className="w-4 h-4 text-emerald-700" />, label: "24/7 Emergency\n& Casualty" },
                  { icon: <Users className="w-4 h-4 text-hospital-900" />, label: "Gujarati · Hindi\n· English" },
                ].map((item, i) => (
                  <div key={i} className="flex flex-col items-center lg:items-start gap-1.5 text-center lg:text-left">
                    <div className="w-8 h-8 rounded-lg bg-hospital-900/8 flex items-center justify-center">
                      {item.icon}
                    </div>
                    <span className="text-[11px] font-semibold text-charcoal-800/70 leading-tight whitespace-pre-line">
                      {item.label}
                    </span>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* ═══ RIGHT — Hospital Image + Info Cards ═══ */}
            <div className="relative lg:pl-8 xl:pl-12">
              {/* Dark background panel (visible only on large screens) */}
              <div className="hidden lg:block absolute -top-[100vh] -bottom-[100vh] -right-[100vw] left-0 bg-hospital-900 -z-10" />

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative"
              >
                {/* Hospital Image */}
                <div className="rounded-2xl overflow-hidden border-2 border-white/15 shadow-2xl relative">
                  <Image
                    src="/images/hospital-exterior.jpg"
                    alt="Luvkush Hospital — Multi-Specialty Hospital in Vastral, Ahmedabad, Gujarat"
                    width={640}
                    height={420}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 640px"
                    className="w-full h-auto object-cover aspect-[3/2]"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-hospital-950/40 via-transparent to-transparent" />
                </div>

                {/* Floating info cards on the image */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="absolute bottom-4 left-4 right-4 bg-white/15 backdrop-blur-lg rounded-xl border border-white/20 p-3.5 flex items-center gap-3"
                >
                  <div className="w-9 h-9 rounded-lg bg-emerald-500/20 flex items-center justify-center shrink-0">
                    <MapPin className="w-4.5 h-4.5 text-emerald-300" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-ivory-50 truncate">Opp. R.A.F. Camp, SP Ring Road</p>
                    <p className="text-[10px] text-ivory-300/70 truncate">Vastral, Ahmedabad 382418</p>
                  </div>
                  <a
                    href={HOSPITAL_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 text-[10px] font-bold text-gold-300 hover:text-gold-200 uppercase tracking-wider"
                  >
                    Map →
                  </a>
                </motion.div>

                {/* Floating stat card — top left */}
                <motion.div
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="absolute -top-3 -left-3 lg:-left-6 bg-white rounded-xl shadow-xl border border-ivory-300/60 p-3 flex items-center gap-2.5 z-20"
                >
                  <div className="w-9 h-9 rounded-lg bg-red-50 flex items-center justify-center">
                    <Activity className="w-4.5 h-4.5 text-red-500" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-hospital-900">24/7</p>
                    <p className="text-[10px] text-muted-foreground font-medium">Emergency Care</p>
                  </div>
                </motion.div>

                {/* Floating stat card — top right */}
                <motion.div
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                  className="absolute -top-3 -right-3 lg:-right-4 bg-white rounded-xl shadow-xl border border-ivory-300/60 p-3 flex items-center gap-2.5 z-20"
                >
                  <div className="w-9 h-9 rounded-lg bg-emerald-50 flex items-center justify-center">
                    <Stethoscope className="w-4.5 h-4.5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-hospital-900">Multi</p>
                    <p className="text-[10px] text-muted-foreground font-medium">Specialty Care</p>
                  </div>
                </motion.div>
              </motion.div>

              {/* Mobile-only: Hospital quick info (hidden on lg) */}
              <div className="mt-6 lg:hidden grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-hospital-900 text-ivory-100 p-4 text-center">
                  <Activity className="w-5 h-5 text-gold-400 mx-auto mb-1" />
                  <p className="text-xs font-bold">24/7 Emergency</p>
                </div>
                <div className="rounded-xl bg-hospital-900 text-ivory-100 p-4 text-center">
                  <Stethoscope className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
                  <p className="text-xs font-bold">Multi-Specialty</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ─── Specialty Marquee Strip ─── */}
      <div className="bg-hospital-900">
        <SpecialtyMarquee />
      </div>
    </section>
  );
};
