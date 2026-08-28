"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/common/SectionHeader";
import { HOSPITAL_INFO } from "@/data/hospitalData";
import { HeartHandshake, Building2, ShieldCheck, UserCheck, Sparkles, ArrowRight, CheckCircle2 } from "lucide-react";

const pillars = [
  {
    icon: <HeartHandshake className="w-5 h-5" />,
    title: "Patient-First Ethics",
    desc: "Clear guidance and respectful counsel for every family.",
    color: "from-hospital-900/10 to-hospital-900/5",
  },
  {
    icon: <Building2 className="w-5 h-5" />,
    title: "Integrated Facility",
    desc: "OPD, in-house lab, surgical unit, and pharmacy under one roof.",
    color: "from-gold-500/15 to-gold-500/5",
  },
  {
    icon: <ShieldCheck className="w-5 h-5" />,
    title: "Rigorous Hygiene",
    desc: "Sanitised clinical zones and sterile OT protocols.",
    color: "from-emerald-500/10 to-emerald-500/5",
  },
  {
    icon: <UserCheck className="w-5 h-5" />,
    title: "Dedicated Nursing",
    desc: "Empathetic round-the-clock bedside patient monitoring.",
    color: "from-hospital-900/10 to-hospital-900/5",
  },
];

const highlights = [
  "Conveniently located on SP Ring Road, opposite RAF Camp",
  "Coordinated multi-disciplinary clinical pathways",
  "Regular, clear physician updates for families",
  "Emergency-to-inpatient care continuity",
];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 lg:py-28 bg-ivory-100 relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-gold-500/5 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-hospital-900/5 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <SectionHeader
          badge="Institutional Profile"
          title="Rooted in Care. Committed to Clinical Integrity."
          subtitle="A community-anchored multi-specialty hospital dedicated to delivering dependable, dignified, and patient-first healthcare in Vastral."
          centered
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center mt-12 lg:mt-16">
          
          {/* ═══ LEFT — IMAGE STACK (5 cols) ═══ */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative">
              {/* Main Image */}
              <div className="rounded-3xl overflow-hidden border-2 border-ivory-300/60 shadow-elevated relative">
                <Image
                  src="/images/hospital-interior.jpg"
                  alt="Modern hospital interior at Luvkush Hospital, Vastral"
                  width={600}
                  height={450}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                  className="w-full h-auto object-cover aspect-[4/3]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-hospital-900/20 via-transparent to-transparent" />
              </div>

              {/* Overlapping Team Photo Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="absolute -bottom-8 -right-4 lg:-right-8 w-[55%] rounded-2xl overflow-hidden border-4 border-ivory-100 shadow-2xl"
              >
                <Image
                  src="/images/medical-team.jpg"
                  alt="Medical team at Luvkush Hospital"
                  width={300}
                  height={200}
                  sizes="(max-width: 768px) 50vw, 300px"
                  className="w-full h-auto object-cover aspect-[3/2]"
                  loading="lazy"
                />
              </motion.div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="absolute -top-4 -left-4 lg:-left-6 glass-card rounded-2xl p-4 shadow-xl animate-float"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-500 to-gold-600 flex items-center justify-center text-white shadow-md">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-hospital-900">Trusted Care</p>
                    <p className="text-[10px] text-muted-foreground">Multi-Specialty Hospital</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Extra bottom margin for overlapping card */}
            <div className="h-12 lg:h-8" />
          </motion.div>

          {/* ═══ RIGHT — NARRATIVE + PILLARS (7 cols) ═══ */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="space-y-4">
              <p className="font-serif text-2xl sm:text-3xl font-semibold text-hospital-900 leading-snug">
                {HOSPITAL_INFO.name} was established with a singular conviction —
                <span className="text-gold-600 italic"> every patient deserves immediate, respectful, and clinically thorough healthcare.</span>
              </p>
              
              <p className="text-base text-muted-foreground leading-relaxed">
                Located conveniently on Sardar Patel Ring Road in Vastral, Ahmedabad, our facility bridges emergency casualty services, specialized inpatient management, and daily outpatient consultations. Unlike single-practitioner clinics, we maintain a coordinated multi-disciplinary setup designed to evaluate and treat patients across all stages of life.
              </p>
            </div>

            {/* Highlight checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 py-4">
              {highlights.map((item, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-gold-500 shrink-0 mt-0.5" />
                  <span className="text-sm text-charcoal-800 font-medium">{item}</span>
                </div>
              ))}
            </div>

            {/* Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {pillars.map((pillar, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className={`p-4 rounded-2xl bg-gradient-to-br ${pillar.color} border border-ivory-300/60 flex items-start gap-3 group hover:shadow-md transition-all duration-300`}
                >
                  <div className="w-9 h-9 rounded-xl bg-white/80 shadow-sm flex items-center justify-center text-hospital-900 shrink-0 group-hover:scale-110 transition-transform">
                    {pillar.icon}
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-sm text-hospital-900">{pillar.title}</h4>
                    <p className="text-xs text-muted-foreground mt-0.5">{pillar.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA Link */}
            <div className="pt-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-hospital-900 hover:text-gold-700 transition-colors group"
              >
                <span>Visit Hospital or Schedule OPD Consultation</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
