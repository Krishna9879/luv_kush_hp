import type { Metadata, Viewport } from "next";
import "./globals.css";
import { HOSPITAL_INFO, HOSPITAL_HOURS, DEPARTMENTS, FAQ_ITEMS } from "@/data/hospitalData";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileActionBar } from "@/components/layout/MobileActionBar";

export const viewport: Viewport = {
  themeColor: "#0e3b32",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://luvkushhospital.com"),
  title: {
    default: "Luvkush Hospital | Best Multi-Specialty Hospital in Vastral, Ahmedabad",
    template: "%s | Luvkush Hospital Vastral",
  },
  description:
    "Luvkush Hospital (Luv Kush General Hospital) is the top multi-specialty hospital on Sardar Patel Ring Road, opp. R.A.F. Camp, Vastral, Ahmedabad. 24/7 Emergency, General Medicine, Surgery, ICU, Pathology Lab, and Pharmacy. Call +91 79 2970 8090.",
  keywords: [
    "Luv Kush",
    "Luv Kush Hospital",
    "Luvkush Hospital",
    "Luv Kush General Hospital",
    "Luv Kush Hospital Vastral",
    "Luvkush Hospital Ahmedabad",
    "hospital in Vastral Ahmedabad",
    "best hospital in Vastral",
    "multi specialty hospital Vastral",
    "hospital near RAF Camp Vastral",
    "24 hour emergency hospital Vastral",
    "hospital SP Ring Road Ahmedabad",
    "trauma center Vastral",
    "general physician Vastral",
    "surgeon in Vastral",
    "pathology lab Vastral",
    "Luv Kush dawakhana Vastral",
    "Luv Kush clinic Ahmedabad",
  ],
  authors: [{ name: "Luvkush Hospital Medical Board", url: "https://luvkushhospital.com" }],
  creator: "Luvkush Hospital",
  publisher: "Luvkush Hospital",
  applicationName: "Luvkush Hospital",
  category: "Medical & Health",
  classification: "Multi-Specialty Hospital & 24/7 Emergency Care",
  alternates: {
    canonical: "https://luvkushhospital.com",
  },
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
  openGraph: {
    title: "Luvkush Hospital | Multi-Specialty Hospital in Vastral, Ahmedabad",
    description:
      "Luvkush Hospital (Luv Kush General Hospital) provides 24/7 Emergency Casualty, General Medicine, Surgery, ICU, Diagnostics, and Pharmacy in Vastral, Ahmedabad.",
    url: "https://luvkushhospital.com",
    siteName: "Luvkush Hospital",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/hospital-exterior.jpg",
        width: 1200,
        height: 630,
        alt: "Luvkush Hospital Building Exterior — Vastral, Ahmedabad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Luvkush Hospital | Multi-Specialty Care in Vastral, Ahmedabad",
    description:
      "24/7 Emergency Care, General Medicine, Surgery, Diagnostics on Sardar Patel Ring Road, Vastral, Ahmedabad.",
    images: ["/images/hospital-exterior.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  other: {
    "geo.region": "IN-GJ",
    "geo.placename": "Vastral, Ahmedabad",
    "geo.position": "22.9930044;72.6641522",
    "ICBM": "22.9930044, 72.6641522",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Schema.org JSON-LD Hospital representation
  const hospitalSchema = {
    "@context": "https://schema.org",
    "@type": ["Hospital", "MedicalOrganization", "EmergencyService"],
    "@id": "https://luvkushhospital.com/#hospital",
    "name": "Luvkush Hospital",
    "alternateName": [
      "Luv Kush Hospital",
      "Luv Kush General Hospital",
      "Luvkush General Hospital",
      "Luv Kush Hospital Vastral",
      "Luvkush Hospital Ahmedabad"
    ],
    "description": HOSPITAL_INFO.shortDescription,
    "url": "https://luvkushhospital.com",
    "telephone": "+91-79-2970-8090",
    "priceRange": "$$",
    "image": "https://luvkushhospital.com/images/hospital-exterior.jpg",
    "logo": "https://luvkushhospital.com/images/hospital-exterior.jpg",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "FF-8, Shantiniketan-3, Sardar Patel Ring Road, opp. R.A.F. Camp",
      "addressLocality": "Vastral",
      "addressRegion": "Gujarat",
      "postalCode": "382418",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 22.9930044,
      "longitude": 72.6641522
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "00:00",
        "closes": "23:59"
      }
    ],
    "medicalSpecialty": DEPARTMENTS.map((d) => d.title),
    "availableService": DEPARTMENTS.map((d) => ({
      "@type": "MedicalProcedure",
      "name": d.title,
      "description": d.shortDescription,
    })),
    "hasMap": HOSPITAL_INFO.googleMapsUrl,
    "isAccessibleForFree": false,
    "currenciesAccepted": "INR",
    "paymentAccepted": "Cash, Credit Card, Debit Card, UPI, Net Banking",
    "areaServed": [
      { "@type": "AdministrativeArea", "name": "Vastral" },
      { "@type": "City", "name": "Ahmedabad" },
      { "@type": "State", "name": "Gujarat" }
    ]
  };

  // FAQ Schema for Rich Search Snippets
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="preload"
          as="style"
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Lora:ital,wght@0,500;0,600;0,700;1,400&display=swap"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Lora:ital,wght@0,500;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(hospitalSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </head>
      <body className="font-sans antialiased bg-ivory-100 text-foreground selection:bg-hospital-900 selection:text-ivory-100 min-h-screen flex flex-col text-rendering-optimize">
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
