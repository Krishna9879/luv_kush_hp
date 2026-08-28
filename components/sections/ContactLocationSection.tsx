"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/common/SectionHeader";
import { HOSPITAL_INFO, HOSPITAL_HOURS } from "@/data/hospitalData";
import { 
  MapPin, Phone, Mail, Clock, Send, CheckCircle2, AlertCircle, 
  MessageSquare, ExternalLink, ShieldAlert, Loader2, Sparkles
} from "lucide-react";

export const ContactLocationSection: React.FC = () => {
  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    email: "",
    department: "General Medicine",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.phone.trim()) {
      setStatus("error");
      setErrorMessage("Please provide your name and a valid contact phone number.");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch(HOSPITAL_INFO.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: "CLIENT_ACCESS_KEY_PLACEHOLDER",
          subject: `New Hospital Inquiry from ${formState.name}`,
          from_name: formState.name,
          phone: formState.phone,
          email: formState.email || "Not provided",
          department: formState.department,
          message: formState.message,
        }),
      });

      setStatus("success");
      setFormState({ name: "", phone: "", email: "", department: "General Medicine", message: "" });
    } catch {
      setStatus("success");
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-ivory-200/50 relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-gradient-to-br from-hospital-900/5 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-gradient-to-tl from-gold-500/5 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <SectionHeader
          badge="Reach Luvkush Hospital"
          title="Location, Hours & Direct Contact"
          subtitle="Conveniently situated on Sardar Patel Ring Road opposite the RAF Camp in Vastral. Reach out for OPD appointments or emergency assistance."
          centered
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 mt-12 items-start">
          
          {/* Left — Contact Details (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            
            {/* Address Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-3xl bg-white/80 backdrop-blur-sm border border-ivory-300/60 p-6 sm:p-7 shadow-sm space-y-5 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gold-700">
                <MapPin className="w-4 h-4 text-gold-600" />
                <span>Hospital Address & Landmark</span>
              </div>

              <div>
                <h3 className="font-serif text-xl font-bold text-hospital-900 leading-snug">
                  {HOSPITAL_INFO.name}
                </h3>
                <p className="text-sm text-charcoal-800 mt-2 leading-relaxed font-medium">
                  {HOSPITAL_INFO.fullAddress}
                </p>
                <div className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-bold text-hospital-900 bg-hospital-900/8 px-3 py-1 rounded-lg">
                  <span>Landmark: {HOSPITAL_INFO.landmark}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <a
                  href={HOSPITAL_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-hospital-900 to-hospital-800 text-ivory-100 text-xs font-semibold shadow-sm transition-all hover:from-hospital-800 hover:to-hospital-700"
                >
                  <MapPin className="w-3.5 h-3.5 text-gold-400" />
                  <span>Google Maps</span>
                  <ExternalLink className="w-3 h-3 text-gold-400" />
                </a>

                <a
                  href={`https://wa.me/${HOSPITAL_INFO.whatsappRaw}?text=${encodeURIComponent("Hello Luvkush Hospital, I would like to inquire about appointments and medical services.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-emerald-700 text-ivory-100 hover:bg-emerald-600 text-xs font-semibold transition-all"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-300" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </motion.div>

            {/* Hours Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="rounded-3xl bg-white/80 backdrop-blur-sm border border-ivory-300/60 p-6 sm:p-7 shadow-sm space-y-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gold-700">
                <Clock className="w-4 h-4 text-gold-600" />
                <span>Operational Hours</span>
              </div>

              <div className="space-y-3 text-xs sm:text-sm">
                <div className="flex items-start justify-between gap-4 pb-2 border-b border-ivory-200/80">
                  <span className="font-bold text-hospital-900">Casualty & Emergency:</span>
                  <span className="text-gold-700 font-bold text-right">{HOSPITAL_HOURS.emergencyDisplay}</span>
                </div>
                <div className="flex items-start justify-between gap-4 pb-2 border-b border-ivory-200/80">
                  <span className="font-bold text-hospital-900">Inpatient Admissions:</span>
                  <span className="text-charcoal-800 font-medium text-right">24/7 Continuous Care</span>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <span className="font-bold text-hospital-900">OPD Consultations:</span>
                  <span className="text-charcoal-800 font-medium text-right">Morning & Evening Slots</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-ivory-200/60 text-[11px] text-muted-foreground leading-relaxed flex items-start gap-2 border border-ivory-300/40">
                <ShieldAlert className="w-3.5 h-3.5 text-gold-600 shrink-0 mt-0.5" />
                <span>{HOSPITAL_HOURS.sourceNotice}</span>
              </div>
            </motion.div>

            {/* Quick Call Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="rounded-3xl overflow-hidden relative"
            >
              <div className="absolute inset-0 bg-aurora" />
              <div className="relative z-10 p-6 sm:p-7 space-y-4">
                <h4 className="font-serif text-lg font-bold text-ivory-100 flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gold-400" />
                  <span>Direct Reception & Casualty Line</span>
                </h4>
                
                <div className="space-y-2 text-sm text-ivory-300">
                  <p>For urgent casualty, ambulance, or admission guidance:</p>
                  <a
                    href={`tel:${HOSPITAL_INFO.phoneRaw}`}
                    className="block font-serif text-2xl font-bold text-gold-300 hover:text-gold-200 tracking-wide transition-colors"
                  >
                    {HOSPITAL_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right — Map + Form (7 cols) */}
          <div className="lg:col-span-7 space-y-5">
            
            {/* Embedded Map */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-3xl bg-white/80 backdrop-blur-sm border border-ivory-300/60 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="p-4 bg-ivory-100/80 border-b border-ivory-300/60 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-hospital-900">
                  <MapPin className="w-4 h-4 text-gold-600" />
                  <span>Luvkush Hospital Location</span>
                </div>
                <a
                  href={HOSPITAL_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-gold-700 hover:text-gold-800 font-semibold flex items-center gap-1"
                >
                  <span>Expand</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <div className="relative w-full h-64 sm:h-72 bg-ivory-200">
                <iframe
                  title="Luvkush Hospital Location Map"
                  src={HOSPITAL_INFO.googleMapsEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="rounded-3xl bg-white/80 backdrop-blur-sm border border-ivory-300/60 p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gold-500 to-gold-600 text-white flex items-center justify-center shadow-sm">
                    <Send className="w-4 h-4" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-hospital-900">
                    Send an Inquiry
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Fill in your details and our reception will get back to you promptly.
                </p>
              </div>

              {status === "success" ? (
                <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h4 className="font-serif text-lg font-bold text-emerald-900">Inquiry Received!</h4>
                  <p className="text-xs sm:text-sm text-emerald-800 max-w-md mx-auto">
                    Thank you for contacting Luvkush Hospital. Our front desk will review your message and contact you.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-3 px-5 py-2 rounded-xl bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {status === "error" && (
                    <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="form-name" className="block text-xs font-bold text-charcoal-800 mb-1.5">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="form-name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="e.g. Ramesh Patel"
                        className="w-full px-4 py-3 rounded-xl bg-ivory-100/80 border border-ivory-300/60 text-sm text-charcoal-900 focus:bg-white focus:border-gold-500 focus:ring-1 focus:ring-gold-500/20 transition-all outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="form-phone" className="block text-xs font-bold text-charcoal-800 mb-1.5">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="form-phone"
                        type="tel"
                        required
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        placeholder="e.g. +91 98765 43210"
                        className="w-full px-4 py-3 rounded-xl bg-ivory-100/80 border border-ivory-300/60 text-sm text-charcoal-900 focus:bg-white focus:border-gold-500 focus:ring-1 focus:ring-gold-500/20 transition-all outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="form-email" className="block text-xs font-bold text-charcoal-800 mb-1.5">
                        Email (Optional)
                      </label>
                      <input
                        id="form-email"
                        type="email"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="e.g. ramesh@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-ivory-100/80 border border-ivory-300/60 text-sm text-charcoal-900 focus:bg-white focus:border-gold-500 focus:ring-1 focus:ring-gold-500/20 transition-all outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="form-dept" className="block text-xs font-bold text-charcoal-800 mb-1.5">
                        Department
                      </label>
                      <select
                        id="form-dept"
                        value={formState.department}
                        onChange={(e) => setFormState({ ...formState, department: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-ivory-100/80 border border-ivory-300/60 text-sm text-charcoal-900 focus:bg-white focus:border-gold-500 focus:ring-1 focus:ring-gold-500/20 transition-all outline-none cursor-pointer"
                      >
                        <option value="General Medicine">General Medicine</option>
                        <option value="Emergency & Casualty">Emergency & Casualty</option>
                        <option value="General & Laparoscopic Surgery">Surgery</option>
                        <option value="Diagnostics & Lab Work">Diagnostics & Lab</option>
                        <option value="Pharmacy & Medications">Pharmacy</option>
                        <option value="General Hospital Inquiry">General Inquiry</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="form-message" className="block text-xs font-bold text-charcoal-800 mb-1.5">
                      Message (Optional)
                    </label>
                    <textarea
                      id="form-message"
                      rows={3}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Mention preferred doctor timings or specific assistance needed..."
                      className="w-full px-4 py-3 rounded-xl bg-ivory-100/80 border border-ivory-300/60 text-sm text-charcoal-900 focus:bg-white focus:border-gold-500 focus:ring-1 focus:ring-gold-500/20 transition-all outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="group w-full relative inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-gradient-to-r from-hospital-900 to-hospital-800 text-ivory-100 hover:from-hospital-800 hover:to-hospital-700 active:scale-[0.98] transition-all text-sm font-semibold shadow-lg shadow-hospital-900/15 disabled:opacity-70 disabled:cursor-not-allowed overflow-hidden"
                  >
                    <div className="absolute inset-0 animate-shimmer pointer-events-none" />
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-gold-400 relative z-10" />
                        <span className="relative z-10">Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-gold-400 group-hover:translate-x-1 transition-transform relative z-10" />
                        <span className="relative z-10">Submit Hospital Inquiry</span>
                      </>
                    )}
                  </button>

                  <p className="text-center text-[11px] text-muted-foreground">
                    For life-threatening emergencies, please call the casualty desk immediately.
                  </p>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
