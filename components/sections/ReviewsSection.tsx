"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/common/SectionHeader";
import { HOSPITAL_INFO } from "@/data/hospitalData";
import { ExternalLink, Star, MessageSquareQuote, ShieldCheck, HeartHandshake, MapPin, ArrowRight, Sparkles } from "lucide-react";

export const ReviewsSection: React.FC = () => {
  return (
    <section id="reviews" className="py-20 lg:py-28 bg-ivory-200/50 relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 left-[10%] w-[400px] h-[400px] bg-gradient-to-br from-gold-500/5 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <SectionHeader
          badge="Patient Voices & Community Trust"
          title="Authentic Patient Experiences on Google"
          subtitle="We believe in full transparency. Read firsthand patient feedback and clinical ratings directly on our official Google Business profile."
          centered
        />

        {/* Main Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto mt-12 relative"
        >
          {/* Glow behind card */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-gold-500/10 via-transparent to-hospital-900/5 blur-2xl -z-10 scale-105" />

          <div className="rounded-3xl bg-white/80 backdrop-blur-sm border border-ivory-300/60 p-8 sm:p-12 shadow-xl relative overflow-hidden">
            {/* Decorative corner accent */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-gold-500/8 via-transparent to-transparent pointer-events-none" />

            <div className="flex flex-col md:flex-row items-center gap-8 justify-between relative z-10">
              
              {/* Left */}
              <div className="space-y-5 text-center md:text-left flex-1">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-700 text-xs font-bold uppercase tracking-widest">
                  <Star className="w-3.5 h-3.5 fill-gold-500 text-gold-500" />
                  <span>Verified Google Reviews</span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-hospital-900 leading-tight">
                  Read Verified Feedback on{" "}
                  <span className="text-gold-600">Google Maps</span>
                </h3>

                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  As a patient-first multi-specialty hospital in Vastral, Ahmedabad, our highest priority is clinical outcome and compassionate care. Check our live public reviews on Google.
                </p>

                <div className="flex items-center gap-4 pt-1 text-xs text-charcoal-800 font-medium justify-center md:justify-start flex-wrap">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-gold-600" />
                    <span>100% Unaltered Reviews</span>
                  </span>
                  <span className="text-ivory-400">•</span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-gold-600" />
                    <span>Vastral, Ahmedabad</span>
                  </span>
                </div>
              </div>

              {/* Right CTAs */}
              <div className="flex flex-col items-center sm:items-stretch gap-3 shrink-0 w-full md:w-auto">
                <a
                  href={HOSPITAL_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-gradient-to-r from-hospital-900 to-hospital-800 text-ivory-100 hover:from-hospital-800 hover:to-hospital-700 text-sm font-semibold shadow-lg shadow-hospital-900/15 active:scale-95 transition-all overflow-hidden relative"
                >
                  <div className="absolute inset-0 animate-shimmer pointer-events-none" />
                  <span className="relative z-10">Read Reviews on Google</span>
                  <ExternalLink className="w-4 h-4 text-gold-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform relative z-10" />
                </a>

                <a
                  href={HOSPITAL_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-ivory-200/80 hover:bg-ivory-300 text-hospital-900 text-xs font-semibold transition-all border border-ivory-300/60"
                >
                  <MessageSquareQuote className="w-4 h-4 text-gold-600" />
                  <span>Leave a Review</span>
                </a>
              </div>
            </div>

            {/* Ethics note */}
            <div className="mt-8 pt-6 border-t border-ivory-200/80 flex items-center justify-center text-center text-xs text-muted-foreground gap-2">
              <HeartHandshake className="w-4 h-4 text-gold-600 shrink-0" />
              <span>
                We do not publish fabricated quotes or unverified statistics. All feedback is live on Google Business.
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
