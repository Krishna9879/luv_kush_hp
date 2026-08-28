# Luvkush Hospital — Official Flagship Web Application

A flagship, production-ready website for **Luvkush Hospital** (Luv Kush General Hospital) located in Vastral, Ahmedabad, Gujarat.

Built with **Next.js 16 (App Router, TypeScript)** and **Tailwind CSS**.

---

## 🏥 Hospital Details & Source Data

- **Official Name:** Luvkush Hospital (Indexed as *Luv Kush General Hospital*)
- **Address:** FF-8, Shantiniketan-3, Sardar Patel Ring Road, opp. R.A.F. Camp, Vastral, Ahmedabad, Gujarat 382418
- **Google Maps Listing:** [View on Google Maps](https://www.google.com/maps/place/Luvkush+Hospital/@22.9932199,72.6634734,17.5z/data=!4m6!3m5!1s0x395e87442762f0ff:0xb70d20b4cc1a1d58!8m2!3d22.9930044!4d72.6641522)
- **Positioning:** Full-service community multi-specialty hospital (emergency casualty, inpatient care, surgery, diagnostics, pharmacy, ambulance transport).

---

## ⚠️ Important Client Verification & TODO Flags

1. **Operating Hours:**
   - Public directories show conflicting records (*24 Hours Daily* vs. *limited daily OPD hours*).
   - Configured as a single named constant in `data/hospitalData.ts` with the flag `// TODO: CONFLICTING SOURCE DATA, CONFIRM ACTUAL HOURS WITH HOSPITAL BEFORE LAUNCH`.
   - Modifying this single constant updates all on-page badges, contact cards, and Schema.org JSON-LD structured data.

2. **Doctor Team Roster:**
   - Built with a modular, responsive placeholder grid (`components/sections/DoctorsSection.tsx`).
   - In compliance with client instructions, **no fictional doctor names or fabricated headshots were invented**.

3. **Patient Reviews:**
   - Links directly out to the authentic Google Business listing. No unverified review counts or fabricated star ratings are hardcoded.

4. **Contact Numbers:**
   - Structured phone & WhatsApp constants in `data/hospitalData.ts` ready for a one-line swap when official SIM/landlines are provided.

---

## 🚀 Architecture: Phase 1 & Multi-Route Graduation Guide

This project is currently structured as a **single long-form landing page** (`app/page.tsx`) with sticky anchor navigation for client presentation and directional approval.

Every major section is built as an independent, self-contained component in `components/sections/`:

| Section Component | Single-Page Anchor | Future Route Page |
|---|---|---|
| `components/sections/HeroSection.tsx` | `#` (Top) | `app/page.tsx` (Hero) |
| `components/sections/AboutSection.tsx` | `#about` | `app/about/page.tsx` |
| `components/sections/DepartmentsSection.tsx` | `#departments` | `app/departments/page.tsx` |
| `components/sections/WhyChooseUsSection.tsx` | `#why-choose-us` | Included across service pages |
| `components/sections/DoctorsSection.tsx` | `#doctors` | `app/doctors/page.tsx` |
| `components/sections/ReviewsSection.tsx` | `#reviews` | `app/reviews/page.tsx` |
| `components/sections/ContactLocationSection.tsx` | `#contact` | `app/contact/page.tsx` |
| `components/sections/FaqSection.tsx` | `#faq` | `app/faq/page.tsx` |
| `components/sections/EmergencyBanner.tsx` | Bottom CTA | Global footer CTA |

### How to Graduate into Multi-Route Pages (Phase 2):
To create a dedicated route (e.g., `/departments`):
1. Create `app/departments/page.tsx`.
2. Import `<DepartmentsSection />` and wrap with page metadata.
3. Update `NAV_ITEMS` in `data/hospitalData.ts` from anchor `#departments` to path `/departments`.
4. Done with zero rework of internal markup or styles.

---

## 🎨 Design System & Aesthetics

- **Primary Color:** Deep Forest / Emerald Slate (`#0E3B32`, `#06241F`)
- **Background:** Warm Ivory & Alabaster (`#FAFAF7`, `#F7F5EE`)
- **Accent Color:** Muted Luxury Gold / Amber (`#C89B3C`, `#DFBD5E`)
- **Typography:** `Playfair Display` (Serif Display Headlines) + `Plus Jakarta Sans` (Clean Modern Body)
- **Features:** Glassmorphism header, sticky mobile dock (Call, Directions, WhatsApp), WCAG AA contrast, animated FAQ accordion, interactive department detail modal, structured JSON-LD.

---

## 🛠️ Development & Building

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Build production bundle
npm run build

# Start production server
npm start
```
