"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/common/SectionHeader";
import { WHY_CHOOSE_US, HOSPITAL_INFO } from "@/data/hospitalData";
import { 
  MapPin, ShieldAlert, HeartPulse, Users, CheckCircle2, Award,
  Sparkles, Phone, Navigation, ArrowRight
} from "lucide-react";

const getWhyIcon = (iconName: string) => {
  const map: Record<string, React.ReactNode> = {
    MapPin: <MapPin className="w-6 h-6 text-gold-400" />,
    ShieldAlert: <ShieldAlert className="w-6 h-6 text-gold-400" />,
    HeartPulse: <HeartPulse className="w-6 h-6 text-gold-400" />,
    Users: <Users className="w-6 h-6 text-gold-400" />,
    CheckCircle2: <CheckCircle2 className="w-6 h-6 text-gold-400" />,
    Award: <Award className="w-6 h-6 text-gold-400" />,
  };
  return map[iconName] || <CheckCircle2 className="w-6 h-6 text-gold-400" />;
};

export const WhyChooseUsSection: React.FC = () => {
  return (
    <section id="why-choose-us" className="py-20 lg:py-28 relative overflow-hidden">
      {/* Dark aurora background */}
      <div className="absolute inset-0 bg-aurora" />

      {/* Animated orbs */}
      <div className="absolute top-[10%] right-[10%] w-[500px] h-[500px] rounded-full bg-emerald-500/6 blur-[120px] animate-float-slow pointer-events-none" />
      <div className="absolute bottom-[10%] left-[5%] w-[400px] h-[400px] rounded-full bg-gold-500/6 blur-[100px] animate-float-delayed pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <SectionHeader
          badge="Why Luvkush Hospital"
          badgeVariant="gold"
          title="Engineered for Swift Action. Dedicated to Human Warmth."
          subtitle="Discover the foundational pillars that make our Vastral facility a dependable medical refuge for families across Ahmedabad."
          centered
          dark
        />

        {/* Bento-Style Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5 mt-12">
          {WHY_CHOOSE_US.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className={`glass-card-dark rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-400 hover:-translate-y-1 group cursor-default ${
                index === 0 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-white/8 border border-white/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-gold-500/15 group-hover:border-gold-500/30 transition-all duration-300">
                    {getWhyIcon(item.iconName)}
                  </div>
                  {item.highlight && (
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gold-300/80 bg-white/5 px-2.5 py-1 rounded-lg border border-white/10">
                      {item.highlight}
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-xl font-bold text-ivory-50 group-hover:text-gold-300 transition-colors leading-snug mb-3">
                  {item.title}
                </h3>

                <p className="text-sm text-ivory-300/70 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-5 mt-5 border-t border-white/8 flex items-center gap-2 text-xs font-semibold text-gold-400/80 group-hover:text-gold-300 transition-colors">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Patient-First Quality Standard</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA Band */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-14 glass-card-dark rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-serif text-xl sm:text-2xl font-bold text-ivory-50">
              Immediate Medical Inquiry?
            </h4>
            <p className="text-sm text-ivory-300/70">
              Our clinical casualty desk and reception team are accessible 24/7 on Sardar Patel Ring Road.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 flex-wrap justify-center">
            <a
              href={`tel:${HOSPITAL_INFO.phoneRaw}`}
              className="relative inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 text-hospital-950 hover:from-gold-400 hover:to-gold-500 font-bold text-sm transition-all shadow-lg shadow-gold-500/20 active:scale-95 overflow-hidden"
            >
              <div className="absolute inset-0 animate-shimmer pointer-events-none" />
              <Phone className="w-4 h-4 relative z-10" />
              <span className="relative z-10">Call Reception</span>
            </a>
            <a
              href={HOSPITAL_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl glass-hero-card text-ivory-100 hover:bg-white/15 font-semibold text-sm transition-all active:scale-95"
            >
              <Navigation className="w-4 h-4 text-gold-400" />
              <span>Find on Maps</span>
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
