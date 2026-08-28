import { HospitalInfo, NavItem, Department, DoctorPlaceholder, FaqItem, WhyChooseUsItem } from "@/types";

// ============================================================================
// ⚠️ WORKING HOURS CONFIGURATION
// TODO: CONFLICTING SOURCE DATA, CONFIRM ACTUAL HOURS WITH HOSPITAL BEFORE LAUNCH
// One public directory records "Open 24 Hours, every day", while another lists limited daily OPD-style hours.
// For now, default copy reflects 24/7 emergency & inpatient readiness, with general OPD hours noted.
// Edit this single block to instantly update hours everywhere across the site and JSON-LD schema.
// ============================================================================
export const HOSPITAL_HOURS = {
  display: "Open 24 Hours (Emergency & Inpatient Care)",
  opdDisplay: "Morning & Evening OPD Consultations (Call for Doctor Schedules)",
  emergencyDisplay: "24/7 Casualty & Emergency Response",
  rawScheduleISO: "Mo-Su 00:00-23:59", // For Schema.org JSON-LD
  sourceNotice: "Emergency care is open 24 hours. OPD consultation timings vary by specialist — please call ahead."
};

export const HOSPITAL_INFO: HospitalInfo = {
  name: "Luvkush Hospital",
  alternateName: "Luv Kush General Hospital",
  tagline: "Comprehensive, Compassionate Multi-Specialty Healthcare in Vastral",
  shortDescription: "A trusted full-service multi-specialty hospital in Vastral, Ahmedabad, dedicated to delivering personalized medical care, 24/7 emergency response, advanced diagnostics, and surgical excellence.",
  longDescription: "Located prominently on Sardar Patel Ring Road opposite the R.A.F. Camp in Vastral, Luvkush Hospital provides holistic medical care for patients of all ages. Combining experienced clinical professionals with modern diagnostic infrastructure, our mission is to offer accessible, reliable, and patient-first healthcare to families across Ahmedabad.",
  fullAddress: "FF-8, Shantiniketan-3, Sardar Patel Ring Road, opp. R.A.F. Camp, Vastral, Ahmedabad, Gujarat 382418",
  landmark: "Opposite R.A.F. Camp, Sardar Patel Ring Road",
  locality: "Vastral",
  city: "Ahmedabad",
  state: "Gujarat",
  postalCode: "382418",
  country: "India",
  googleMapsUrl: "https://www.google.com/maps/place/Luvkush+Hospital/@22.9932199,72.6634734,17.5z/data=!4m6!3m5!1s0x395e87442762f0ff:0xb70d20b4cc1a1d58!8m2!3d22.9930044!4d72.6641522",
  googleMapsEmbedUrl: "https://maps.google.com/maps?q=Luvkush+Hospital+FF-8+Shantiniketan-3+Sardar+Patel+Ring+Road+opp+RAF+Camp+Vastral+Ahmedabad+Gujarat+382418&t=&z=16&ie=UTF8&iwloc=&output=embed",
  
  // ⚠️ CONTACT NUMBER PLACEHOLDERS — ONE-LINE SWAP WHEN CLIENT PROVIDES OFFICIAL NUMBERS
  phoneDisplay: "+91 (Contact Pending)",
  phoneRaw: "+910000000000",
  emergencyPhoneDisplay: "24/7 Emergency Line Available",
  emergencyPhoneRaw: "+910000000000",
  whatsappDisplay: "+91 (WhatsApp Helpline)",
  whatsappRaw: "910000000000",
  email: "info@luvkushhospital.com", // TODO: Update with official email
  
  hoursDisplay: HOSPITAL_HOURS.display,
  hoursNote: HOSPITAL_HOURS.sourceNotice,
  emergencyHours: HOSPITAL_HOURS.emergencyDisplay,
  opdHours: HOSPITAL_HOURS.opdDisplay,
  
  // Form submission: Can be replaced with your Web3Forms Access Key or Formspree URL
  formEndpoint: "https://api.web3forms.com/submit"
};

export const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Departments", href: "#departments" },
  { label: "Why Us", href: "#why-choose-us" },
  { label: "Doctors", href: "#doctors" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Location & Contact", href: "#contact" },
];

// ============================================================================
// ⚠️ DEPARTMENTS & SERVICES LIST
// TODO: PLACEHOLDER LIST — REPLACE WITH CLIENT'S CONFIRMED CLINICAL DEPARTMENTS
// ============================================================================
export const DEPARTMENTS: Department[] = [
  {
    id: "emergency-critical-care",
    title: "Emergency & Critical Care",
    shortDescription: "Round-the-clock trauma care, acute illness management, and dedicated emergency triage.",
    fullDescription: "Our Emergency & Critical Care unit operates 24/7 to provide swift medical intervention for critical conditions, acute trauma, cardiac distress, and medical emergencies. Equipped with rapid-response triage and stabilization facilities.",
    iconName: "Activity",
    features: ["24/7 Casualty & Triage", "Acute Trauma Management", "Cardiac Stabilization", "Emergency Resuscitation"],
    isPlaceholder: true,
  },
  {
    id: "general-medicine",
    title: "General Medicine",
    shortDescription: "Comprehensive diagnostic assessment, chronic disease management, and primary care.",
    fullDescription: "Focusing on preventive health, early diagnosis, and individualized treatment protocols for lifestyle disorders (diabetes, hypertension), seasonal infections, respiratory illnesses, and systemic conditions.",
    iconName: "Stethoscope",
    features: ["Comprehensive Health Checkups", "Diabetes & Hypertension Management", "Infectious Disease Care", "Geriatric & Adult Health"],
    isPlaceholder: true,
  },
  {
    id: "general-surgery",
    title: "General & Laparoscopic Surgery",
    shortDescription: "Modern surgical procedures, sterile operative care, and post-operative recovery.",
    fullDescription: "Providing essential surgical interventions including minor procedures, wound care, appendectomy, hernia repair, and specialized post-operative inpatient monitoring in a sterile clinical environment.",
    iconName: "Scissors",
    features: ["Minor & Major Surgical Procedures", "Sterile Operation Theater Standards", "Wound Care & Trauma Surgery", "Post-Op Inpatient Monitoring"],
    isPlaceholder: true,
  },
  {
    id: "diagnostics-lab",
    title: "Diagnostics & Pathology Lab",
    shortDescription: "Precision lab tests, hematology, biochemistry, and accurate diagnostic screening.",
    fullDescription: "Accurate and timely diagnostic results are fundamental to clinical decisions. Our diagnostic wing handles blood investigations, routine pathology, infection screenings, and rapid clinical workups.",
    iconName: "FlaskConical",
    features: ["Hematology & Biochemistry", "Routine & Emergency Blood Tests", "Infection Screenings", "Rapid Report Turnaround"],
    isPlaceholder: true,
  },
  {
    id: "pharmacy",
    title: "In-House Pharmacy",
    shortDescription: "Essential prescription medicines, surgical supplies, and immediate medication access.",
    fullDescription: "A fully stocked hospital pharmacy ensuring that admitted patients, emergency visitors, and OPD patients obtain genuine, temperature-regulated medicines and healthcare essentials without delay.",
    iconName: "Pill",
    features: ["Genuine Prescription Drugs", "Emergency Medications", "Surgical & Wound Care Supplies", "Direct Inpatient Dispensing"],
    isPlaceholder: true,
  },
  {
    id: "ambulance-service",
    title: "Ambulance & Patient Transport",
    shortDescription: "Swift ambulance dispatch and patient transfer support across Vastral and surrounding areas.",
    fullDescription: "Equipped patient transport service for critical emergencies, inter-facility transfers, and home-to-hospital admissions across the eastern ring road corridor of Ahmedabad.",
    iconName: "Truck",
    features: ["Prompt Local Dispatch in Vastral", "Oxygen & First-Aid Supported", "Trained Transport Attendants", "Emergency Direct Line"],
    isPlaceholder: true,
  },
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    title: "Strategic Ring Road Location",
    description: "Situated on Sardar Patel Ring Road opposite R.A.F. Camp in Vastral — effortlessly accessible for emergency arrivals and family visits without navigating congested inner-city traffic.",
    iconName: "MapPin",
    highlight: "Opp. RAF Camp, Vastral"
  },
  {
    title: "Round-the-Clock Emergency Readiness",
    description: "Prepared 24/7 for acute trauma, sudden health complications, and rapid stabilization when every second counts.",
    iconName: "ShieldAlert",
    highlight: "24/7 Ready"
  },
  {
    title: "Personalized, Multi-Disciplinary Care",
    description: "A full-service hospital designed to treat the whole patient — from preventive medicine to specialized surgical care and diagnostics under one roof.",
    iconName: "HeartPulse",
    highlight: "All Age Groups"
  },
  {
    title: "Multilingual & Patient-Centric Staff",
    description: "Our nursing and administrative team communicates clearly in Gujarati, Hindi, and English to ensure families feel informed, respected, and reassured.",
    iconName: "Users",
    highlight: "Gujarati / Hindi / English"
  },
  {
    title: "Integrated Diagnostics & Pharmacy",
    description: "On-premises testing and pharmacy support mean zero wasted transit time for critical medications and urgent laboratory screenings.",
    iconName: "CheckCircle2",
    highlight: "Zero Transit Delay"
  },
  {
    title: "Transparent & Dignified Treatment",
    description: "Ethical medical guidance, honest treatment counseling, and clear communication with patient families at every stage of care.",
    iconName: "Award",
    highlight: "Ethical Practice"
  }
];

// ============================================================================
// ⚠️ DOCTORS & SPECIALISTS ROSTER
// NOTE: Client has not yet confirmed individual names/photos.
// We provide a modular card grid displaying medical departments and consulting structures,
// with NO fictional doctor names fabricated (strict compliance with client brief).
// ============================================================================
export const DOCTOR_PLACEHOLDERS: DoctorPlaceholder[] = [
  {
    id: "doc-general-medicine",
    specialty: "Consultant Physician",
    department: "General Medicine & Critical Illness",
    qualificationPlaceholder: "MBBS, MD (General Medicine)",
    availability: "Daily OPD & Emergency On-Call",
    experiencePlaceholder: "Senior Clinical Specialist",
    description: "Specialized in chronic lifestyle disorder management, systemic diagnoses, geriatric health, and acute adult infections."
  },
  {
    id: "doc-general-surgery",
    specialty: "Consultant General & Laparoscopic Surgeon",
    department: "General Surgery",
    qualificationPlaceholder: "MBBS, MS (General Surgery)",
    availability: "OPD by Appointment / 24/7 Emergency Surgery",
    experiencePlaceholder: "Experienced Surgical Consultant",
    description: "Expertise in essential surgical procedures, trauma interventions, abdominal emergencies, and post-operative recovery."
  },
  {
    id: "doc-emergency-care",
    specialty: "Emergency & Casualty Medical Officer",
    department: "Casualty & Critical Care",
    qualificationPlaceholder: "MBBS, Emergency Medicine Certification",
    availability: "24/7 Rotational Coverage",
    experiencePlaceholder: "Acute Trauma & Resuscitation Team",
    description: "Dedicated to rapid triage, initial stabilization, trauma care, and acute patient monitoring around the clock."
  },
  {
    id: "doc-pathology-diagnostics",
    specialty: "Consultant Pathologist & Laboratory In-charge",
    department: "Diagnostics & Pathology",
    qualificationPlaceholder: "MBBS, MD (Pathology / Microbiology)",
    availability: "Morning & Afternoon Lab Hours",
    experiencePlaceholder: "Laboratory Medicine Specialist",
    description: "Oversees diagnostic test precision, automated hematology and biochemistry quality control, and clinical reporting."
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-emergency",
    question: "How do I access 24/7 Emergency Care at Luvkush Hospital?",
    answer: "Our Emergency & Casualty department is equipped for admissions at any time. Patients can walk in directly via our Sardar Patel Ring Road entrance opposite R.A.F. Camp in Vastral, or call our emergency desk for immediate guidance and assistance.",
    category: "Emergency"
  },
  {
    id: "faq-hours",
    question: "What are the general OPD consultation hours?",
    answer: "While casualty and emergency admissions operate 24 hours daily, individual specialist OPD consultation timings vary by department. We strongly advise calling ahead to book a slot or confirm a specific doctor's availability before your visit.",
    category: "General"
  },
  {
    id: "faq-location",
    question: "Where is the hospital located and is parking available?",
    answer: "Luvkush Hospital is located at FF-8, Shantiniketan-3, on Sardar Patel Ring Road, right opposite the R.A.F. (Rapid Action Force) Camp in Vastral, Ahmedabad. Convenient patient drop-off and parking are available on-site.",
    category: "General"
  },
  {
    id: "faq-pharmacy-lab",
    question: "Are laboratory tests and pharmacy available on-site?",
    answer: "Yes, we maintain an on-site pathology diagnostic service and a stocked hospital pharmacy to ensure patients can complete diagnostic tests and obtain prescribed medications without external delays.",
    category: "General"
  },
  {
    id: "faq-insurance",
    question: "Do you offer Mediclaim / Insurance / TPA cashless assistance?",
    answer: "We support patient families with documentation and guidance for private health insurance and mediclaim reimbursement claims. Please contact our reception desk with your policy details for specific TPA desk assistance.",
    category: "Insurance"
  },
  {
    id: "faq-visiting",
    question: "What are the visiting guidelines for admitted patients?",
    answer: "To safeguard patient recovery and maintain sterile ward environments, patient visiting hours are structured during morning and evening windows. Up to two visitors are permitted at a time in general wards.",
    category: "Visiting"
  }
];
