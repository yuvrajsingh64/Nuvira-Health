# Nuvira Health Institute — Creative Modular Hospital Portal

Ek ultra-modern, animated, responsive aur **zero-build** imaginary hospital website (**Nuvira Health Institute** — 100% fictional brand) jisme **saari files alag-alag** rakhi gayi hain taaki koi bhi detail aap **Notepad / VS Code** se manually easily edit kar sakein.

## Creative Highlights
- **Cinematic Obsidian-Teal Hero** with live HTML5 ambient Bio-Pulse wave canvas & floating glass HUD badges
- **Interactive Campus Wing / Floor Explorer** (`Level G` → `Level 3`) with bespoke architectural photography & readiness bars (`js/data/wings.js`)
- **Interactive Inpatient & Lab Cost Estimator** with room-category pills, stay-duration slider, test add-ons & live breakdown
- **Global `Ctrl+K` Command Palette Search** across doctors, rates, and pages from anywhere on the site
- **Midnight Clinical Dark Mode / Light Mode Toggle** (saved in `localStorage`)
- **Live 60fps ECG Heartbeat Monitor Canvas**, **Animated SVG Disclosure Gauges**, **3D Perspective Tilt Cards**, cursor spotlight glow, marquee strip, aur smooth accordion/modal transitions

Ye structure **factual transparency & ethical communication** principles (Maharashtra Clinical Establishments Bill, 2026 aur NMC public communication guidelines ke aligned disclosures) ko dhyan mein rakh kar banaya gaya hai:
- Koi misleading claim ya guaranteed-cure promotional language nahi
- Published **Service & Procedure Rate Card** (search, filter, sort, CSV download & print ready)
- **Doctors Directory** with qualifications, medical council registration number, OPD schedule & consultation fees
- **Facilities & Bed Strength** breakdown + Insurance/TPA desk info
- **Statutory Disclosures, Patient Rights Charter, Itemised Bill Format & Grievance Officer**
- **24×7 Emergency & Ambulance strip** + mobile-friendly **OPD Appointment Request** form

> **Important:** Is template mein sample naam, numbers, registration codes (`[EDIT]`), aur sample rates diye gaye hain. Live publish karne se pehle unhe apni actual verified details se replace zaroor karein.

---

## Kaunse change ke liye kaunsi file edit karni hai?

| Aap kya change karna chahte hain? | File open karein |
| --- | --- |
| Hospital name, address, phone, emergency, timings, registration no., grievance officer | `js/config/hospital.js` |
| Doctors add/edit/remove, qualification, Reg. No., OPD timings, consultation fees | `js/data/doctors.js` |
| Service rates, lab tests, imaging, room tariffs, surgery packages, ambulance rates | `js/data/rates.js` |
| Departments, total beds, ICU beds, facilities, Insurance / TPA list | `js/data/facilities.js` |
| Statutory licences, Patient Rights Charter, sample itemised bill, FAQs | `js/data/compliance.js` |
| Campus floors / wings explorer data & images | `js/data/wings.js` |
| Dark Mode, cinematic hero, estimator, command palette & 3D tilt | `css/creative.css`, `js/components/creative.js`, `js/components/command-palette.js` |
| Section background photos & overlay opacity | `css/section-bgs.css` (`assets/bg-*.jpg`) |
| Brand colors, fonts, spacing, border radius | `css/variables.css` |
| Scroll reveals, marquee, floating badges, hover glow & motion toggle | `css/animations.css` & `js/utils/animations.js` |
| Hospital entrance photo | `assets/hero-hospital.jpg` (same filename se replace karein) |
| Website tab icon | `assets/favicon.svg` |
| Header, logo, menu links, emergency strip & buttons (plain HTML) | `components/header.html` |
| Footer links, address, contacts, disclaimer & copyright (plain HTML) | `components/footer.html` |
| Drug License numbers, License Name, Address, Pharmacist, Stock & QR URL | `js/data/pharmacy.js` |
| Dropdown styling & QR poster card | `css/dropdown.css` |
| Header / Footer auto-loader script | `js/components/layout.js` |

---

## Folder Structure

```text
Med Website/
├── index.html                  # Home page
├── doctors.html                # Full Doctors Directory (Search + Filter + Modal)
├── rates.html                  # Published Rate Card (Search + Tabs + Sort + Print + CSV)
├── facilities.html             # Departments, Bed Breakdown & TPA Desk
├── compliance.html             # Licences, Patient Rights, Sample Itemised Bill & FAQs
├── contact.html                # Emergency Contacts & OPD Appointment Request Form
├── README.md                   # Ye guide
├── assets/
│   ├── favicon.svg
│   └── hero-hospital.jpg
├── css/
│   ├── variables.css           # Colors, fonts, sizes (theme yahin se badlein)
│   ├── base.css                # Reset, typography, buttons, badges
│   ├── layout.css              # Emergency bar, navbar, mobile drawer, grids, footer
│   ├── components.css          # Cards, doctor cards, tables, tabs, forms, modals
│   └── print.css               # Printable rate-card & compliance view
└── js/
    ├── config/hospital.js      # Master hospital settings
    ├── data/
    │   ├── doctors.js
    │   ├── rates.js
    │   ├── facilities.js
    │   └── compliance.js
    ├── utils/helpers.js        # Safe HTML escaping, INR formatter, inline SVG icons
    ├── components/
    │   ├── layout.js           # Shared header & footer
    │   └── modal.js            # Doctor profile popup modal
    └── pages/
        ├── home.js
        ├── doctors.js
        ├── rates.js
        ├── facilities.js
        ├── compliance.js
        └── contact.js
```

---

## Kaise chalayein?

1. **Direct open:** `index.html` par double-click karein — ye bina internet/server/Node.js ke bhi poori tarah chalta hai (kyunki local `<script>` data files use ki gayi hain, CORS issue nahi aata).
2. **Deploy online:** Ye pure static website hai — aap poora folder directly **Netlify, Vercel, GitHub Pages, Cloudflare Pages, ya cPanel / shared hosting** par upload kar sakte hain.
3. **Appointment form note:** Abhi form local validation + reference summary preview dikhata hai (demo mode). Live bookings receive karne ke liye `js/pages/contact.js` mein apne backend API, Netlify Forms, ya Formspree endpoint ko connect karein.

---

## Optimization Highlights

- Zero build step, zero heavy JavaScript framework — fast load time
- Inline SVG icons (koi extra icon library download nahi hoti)
- Mobile-first responsive layout (360px se 1440px+ tak)
- Clean print stylesheet (`Print Rate Card` / `Print Disclosures` ready)
- Keyboard-accessible modal, skip link, proper `aria-*` labels, aur safe HTML escaping (`escapeHtml`)
