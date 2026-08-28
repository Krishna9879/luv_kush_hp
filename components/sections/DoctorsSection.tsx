"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/common/SectionHeader";
import { DOCTOR_PLACEHOLDERS, HOSPITAL_INFO } from "@/data/hospitalData";
import { User, Calendar, Award, Clock, Phone, Stethoscope, Shield, ArrowRight, Sparkles } from "lucide-react";

const cardGradients = [
  "from-emerald-500/10 via-transparent to-transparent",
  "from-gold-500/10 via-transparent to-transparent",
  "from-blue-500/8 via-transparent to-transparent",
  "from-hospital-900/8 via-transparent to-transparent",
];

export const DoctorsSection: React.FC = () => {
  return (
    <section id="doctors" className="py-20 lg:py-28 bg-ivory-100 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-gold-500/5 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-hospital-900/5 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <SectionHeader
          badge="Medical Team"
          title="Specialist Doctors & Medical Officers"
          subtitle="A multi-disciplinary clinical team spanning internal medicine, surgical specialties, emergency triage, and laboratory pathology."
          centered
        />

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
          {DOCTOR_PLACEHOLDERS.map((doc, index) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative rounded-3xl bg-white/80 backdrop-blur-sm border border-ivory-300/60 overflow-hidden flex flex-col justify-between transition-all duration-400 hover:-translate-y-2 hover:shadow-xl hover:shadow-hospital-900/8 hover:border-gold-500/30"
            >
              {/* Top gradient accent */}
              <div className={`absolute top-0 left-0 right-0 h-28 bg-gradient-to-b ${cardGradients[index % cardGradients.length]} pointer-events-none`} />

              {/* Avatar & Title */}
              <div className="relative p-6 pb-3 text-center">
                <div className="relative w-20 h-20 mx-auto mb-4">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-hospital-900/10 to-hospital-900/5 border-2 border-ivory-300/60 flex flex-col items-center justify-center text-hospital-900 group-hover:border-gold-500/40 transition-colors">
                    <User className="w-10 h-10 text-hospital-900/50" />
                  </div>
                  {/* Specialty badge */}
                  <div className="absolute -bottom-1.5 -right-1.5 w-8 h-8 rounded-xl bg-gradient-to-br from-gold-500 to-gold-600 text-white flex items-center justify-center shadow-lg shadow-gold-500/30">
                    <Stethoscope className="w-4 h-4" />
                  </div>
                </div>

                <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-gold-700 bg-gold-500/10 border border-gold-500/20 px-2.5 py-0.5 rounded-lg mb-2">
                  {doc.department}
                </span>
                <h3 className="font-serif text-lg font-bold text-hospital-900 leading-snug">
                  {doc.specialty}
                </h3>
                <p className="text-xs text-muted-foreground font-medium mt-1">
                  {doc.qualificationPlaceholder}
                </p>
              </div>

              {/* Body */}
              <div className="px-6 pb-6 flex-1 flex flex-col justify-between space-y-4">
                <p className="text-xs text-charcoal-800/80 leading-relaxed">
                  {doc.description}
                </p>

                <div className="space-y-2 pt-3 border-t border-ivory-200/80 text-xs">
                  <div className="flex items-center gap-2 text-charcoal-800">
                    <Clock className="w-3.5 h-3.5 text-gold-600 shrink-0" />
                    <span className="font-medium">{doc.availability}</span>
                  </div>
                  <div className="flex items-center gap-2 text-charcoal-800">
                    <Award className="w-3.5 h-3.5 text-gold-600 shrink-0" />
                    <span className="font-medium">{doc.experiencePlaceholder}</span>
                  </div>
                </div>

                <a
                  href={`tel:${HOSPITAL_INFO.phoneRaw}`}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-ivory-200/80 hover:bg-gradient-to-r hover:from-hospital-900 hover:to-hospital-800 hover:text-ivory-100 text-hospital-900 font-semibold text-xs transition-all duration-300 border border-ivory-300/60 group/btn"
                >
                  <Calendar className="w-3.5 h-3.5 text-gold-600 group-hover/btn:text-gold-400" />
                  <span>Book OPD Appointment</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Notice */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 max-w-3xl mx-auto p-4 rounded-2xl glass-card text-center text-xs text-muted-foreground flex items-center justify-center gap-2"
        >
          <Shield className="w-4 h-4 text-gold-600 shrink-0" />
          <span>
            Consulting specialist roster and visiting doctor schedules are available at our Vastral reception desk.
          </span>
        </motion.div>
      </div>
    </section>
  );
};
