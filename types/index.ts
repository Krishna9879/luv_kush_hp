export interface NavItem {
  label: string;
  href: string;
}

export interface Department {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  features: string[];
  isPlaceholder?: boolean;
}

export interface DoctorPlaceholder {
  id: string;
  specialty: string;
  department: string;
  qualificationPlaceholder: string;
  availability: string;
  experiencePlaceholder: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: "General" | "Emergency" | "Visiting" | "Insurance";
}

export interface WhyChooseUsItem {
  title: string;
  description: string;
  iconName: string;
  highlight?: string;
}

export interface HospitalInfo {
  name: string;
  alternateName: string;
  tagline: string;
  shortDescription: string;
  longDescription: string;
  fullAddress: string;
  landmark: string;
  locality: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  // Phone & WhatsApp placeholders
  phoneDisplay: string;
  phoneRaw: string;
  emergencyPhoneDisplay: string;
  emergencyPhoneRaw: string;
  whatsappDisplay: string;
  whatsappRaw: string;
  email: string;
  
  // Working Hours (Handled with single constant and explicit comment)
  hoursDisplay: string;
  hoursNote: string;
  emergencyHours: string;
  opdHours: string;
  
  // Formspree / Web3Forms static endpoint
  formEndpoint: string;
}
