"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeader } from "@/components/common/SectionHeader";
import { FAQ_ITEMS, HOSPITAL_INFO } from "@/data/hospitalData";
import { ChevronDown, HelpCircle, Phone, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>("faq-emergency");
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "General", "Emergency", "Visiting", "Insurance"];

  const filteredFaqs = activeCategory === "All"
    ? FAQ_ITEMS
    : FAQ_ITEMS.filter((item) => item.category === activeCategory);

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-20 lg:py-28 bg-ivory-100 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gradient-to-tl from-gold-500/5 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <SectionHeader
          badge="Frequently Asked Questions"
          title="Patient & Family Information Guide"
          subtitle="Answers to common questions regarding emergency admissions, OPD timings, visiting hours, and on-site facilities at our Vastral hospital."
          centered
        />

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-5 py-2.5 rounded-xl text-xs font-bold tracking-wide transition-all duration-300",
                activeCategory === cat
                  ? "bg-gradient-to-r from-hospital-900 to-hospital-800 text-ivory-100 shadow-md shadow-hospital-900/15"
                  : "bg-white/80 backdrop-blur-sm text-charcoal-800 hover:bg-ivory-200 border border-ivory-300/60"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <motion.div
                key={faq.id}
                layout
                className={cn(
                  "rounded-2xl border transition-all duration-300 overflow-hidden",
                  isOpen
                    ? "bg-white border-gold-500/30 shadow-lg shadow-gold-500/5"
                    : "bg-white/70 backdrop-blur-sm border-ivory-300/60 hover:border-ivory-400/80 hover:shadow-sm"
                )}
              >
                <button
                  onClick={() => toggleAccordion(faq.id)}
                  aria-expanded={isOpen}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded-2xl"
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300",
                      isOpen
                        ? "bg-gradient-to-br from-gold-500 to-gold-600 text-white shadow-md shadow-gold-500/25"
                        : "bg-ivory-200 text-charcoal-800"
                    )}>
                      <HelpCircle className="w-4 h-4" />
                    </div>
                    <span className={cn(
                      "font-serif text-base sm:text-lg font-bold transition-colors",
                      isOpen ? "text-hospital-900" : "text-charcoal-800"
                    )}>
                      {faq.question}
                    </span>
                  </div>

                  <div className={cn(
                    "w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300",
                    isOpen
                      ? "rotate-180 bg-hospital-900 text-ivory-100"
                      : "bg-ivory-200 text-charcoal-800"
                  )}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-5 sm:px-6 pb-6 pt-0 text-sm text-muted-foreground leading-relaxed border-t border-ivory-200/60 mx-5 sm:mx-6 mt-0 pt-4">
                        <p>{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 p-6 rounded-2xl glass-card flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-500 to-gold-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-gold-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-serif font-bold text-sm text-hospital-900">
                Have a specific clinical inquiry?
              </h4>
              <p className="text-xs text-muted-foreground">
                Our front office staff is on hand to answer your queries.
              </p>
            </div>
          </div>

          <a
            href={`tel:${HOSPITAL_INFO.phoneRaw}`}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-hospital-900 to-hospital-800 text-ivory-100 text-xs font-semibold hover:from-hospital-800 hover:to-hospital-700 transition-all shadow-md active:scale-95 shrink-0"
          >
            <Phone className="w-3.5 h-3.5 text-gold-400" />
            <span>Call Reception</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};
