"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeader } from "@/components/common/SectionHeader";
import { DEPARTMENTS, HOSPITAL_INFO } from "@/data/hospitalData";
import { Department } from "@/types";
import { 
  Activity, Stethoscope, Scissors, FlaskConical, Pill, Truck,
  Check, ArrowRight, X, Phone, Sparkles
} from "lucide-react";

const getDepartmentIcon = (iconName: string, size = "w-6 h-6") => {
  const map: Record<string, React.ReactNode> = {
    Activity: <Activity className={size} />,
    Stethoscope: <Stethoscope className={size} />,
    Scissors: <Scissors className={size} />,
    FlaskConical: <FlaskConical className={size} />,
    Pill: <Pill className={size} />,
    Truck: <Truck className={size} />,
  };
  return map[iconName] || <Activity className={size} />;
};

// Gradient accents for visual variety
const cardAccents = [
  "from-emerald-500/20 to-emerald-500/5",
  "from-gold-500/20 to-gold-500/5",
  "from-hospital-900/15 to-hospital-900/5",
  "from-blue-500/15 to-blue-500/5",
  "from-gold-500/20 to-gold-500/5",
  "from-emerald-500/15 to-emerald-500/5",
];

export const DepartmentsSection: React.FC = () => {
  const [selectedDept, setSelectedDept] = useState<Department | null>(null);

  return (
    <section id="departments" className="py-20 lg:py-28 bg-ivory-200/50 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-gradient-to-br from-hospital-900/5 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gradient-to-tl from-gold-500/5 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <SectionHeader
          badge="Clinical Offerings"
          title="Departments & Clinical Services"
          subtitle="Comprehensive, integrated medical specialties structured to handle emergency trauma, diagnostic workups, inpatient therapy, and outpatient consultations."
          centered
        />

        {/* Departments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 mt-12">
          {DEPARTMENTS.map((dept, index) => (
            <motion.div
              key={dept.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              onClick={() => setSelectedDept(dept)}
              className="group relative rounded-3xl bg-white/80 backdrop-blur-sm border border-ivory-300/60 p-6 sm:p-7 flex flex-col justify-between cursor-pointer transition-all duration-400 hover:-translate-y-2 hover:shadow-xl hover:shadow-hospital-900/8 hover:border-gold-500/30 overflow-hidden"
            >
              {/* Top gradient accent strip */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${cardAccents[index % cardAccents.length]}`} />

              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-hospital-900/10 to-hospital-900/5 border border-hospital-900/10 flex items-center justify-center text-hospital-900 group-hover:from-gold-500/20 group-hover:to-gold-500/5 group-hover:border-gold-500/30 group-hover:text-gold-700 transition-all duration-300 group-hover:scale-110">
                    {getDepartmentIcon(dept.iconName)}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/70 bg-ivory-200/80 px-2.5 py-1 rounded-lg">
                    Specialty
                  </span>
                </div>

                <h3 className="font-serif text-xl font-bold text-hospital-900 group-hover:text-gold-700 transition-colors leading-snug mb-2.5">
                  {dept.title}
                </h3>
                
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                  {dept.shortDescription}
                </p>

                <ul className="space-y-2 border-t border-ivory-200/80 pt-4">
                  {dept.features.slice(0, 3).map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs text-charcoal-800 font-medium">
                      <div className="w-4 h-4 rounded-full bg-gold-500/15 text-gold-600 flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5" />
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 mt-4 flex items-center justify-between text-xs font-semibold text-hospital-900 group-hover:text-gold-700 transition-colors">
                <span>View Details</span>
                <div className="w-8 h-8 rounded-xl bg-ivory-200 group-hover:bg-gradient-to-r group-hover:from-hospital-900 group-hover:to-hospital-800 group-hover:text-ivory-100 flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center text-xs text-muted-foreground">
          <p>
            Looking for a specific procedure? Call{" "}
            <a href={`tel:${HOSPITAL_INFO.phoneRaw}`} className="font-semibold text-hospital-900 underline underline-offset-2">
              {HOSPITAL_INFO.phoneDisplay}
            </a>{" "}
            for direct clinical assistance.
          </p>
        </div>
      </div>

      {/* Department Detail Modal */}
      <AnimatePresence>
        {selectedDept && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-hospital-950/60 backdrop-blur-md"
              onClick={() => setSelectedDept(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.25, type: "spring", bounce: 0.2 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl border border-ivory-300 p-6 sm:p-8 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedDept(null)}
                className="absolute top-5 right-5 p-2 rounded-xl bg-ivory-200 hover:bg-ivory-300 text-charcoal-900 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                aria-label="Close details"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-hospital-900/10 to-hospital-900/5 flex items-center justify-center text-hospital-900">
                  {getDepartmentIcon(selectedDept.iconName, "w-7 h-7")}
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gold-700">
                    Clinical Department
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-hospital-900">
                    {selectedDept.title}
                  </h3>
                </div>
              </div>

              <p className="text-sm sm:text-base text-charcoal-800 leading-relaxed mb-6">
                {selectedDept.fullDescription}
              </p>

              <div className="bg-ivory-200/50 rounded-2xl p-5 mb-6 border border-ivory-300/60">
                <h4 className="font-serif font-bold text-xs text-hospital-900 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-gold-500" />
                  Key Capabilities
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedDept.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs font-medium text-charcoal-800">
                      <div className="w-5 h-5 rounded-full bg-gold-500/15 text-gold-700 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3" />
                      </div>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3">
                <a
                  href={`tel:${HOSPITAL_INFO.phoneRaw}`}
                  className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-hospital-900 to-hospital-800 text-ivory-100 text-sm font-semibold shadow-md transition-all hover:from-hospital-800 hover:to-hospital-700"
                >
                  <Phone className="w-4 h-4 text-gold-400" />
                  <span>Book Appointment</span>
                </a>
                <button
                  onClick={() => setSelectedDept(null)}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-ivory-200 hover:bg-ivory-300 text-charcoal-800 text-sm font-semibold transition-all"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
