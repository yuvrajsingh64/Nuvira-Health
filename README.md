# Nuvira Health Institute — Modular Healthcare Transparency Portal

A modern, responsive, animated, **zero-build** static website for a fictional healthcare & pharmacy institute (**Nuvira Health Institute**). All HTML, CSS, JavaScript, and data files are cleanly separated so you can edit content, branding, navigation, licenses, doctors, pharmacists, or medicine stock in any text editor without build tools or frameworks.

- **Live Website:** https://nuvira-health-institute.vercel.app/
- **GitHub Repository:** https://github.com/yuvrajsingh64/Nuvira-Health

> **Note:** *Nuvira Health Institute* is an imaginary demonstration brand. All names, contact numbers, license references, stock counts, and tariffs are placeholder values. Replace them with verified institutional records before publishing for a real hospital or pharmacy.

---

## Key Features

- **Cinematic Hero & Motion System:** Ambient Bio-Pulse wave canvas, floating disclosure badges, staggered scroll reveals, animated counters, cursor spotlight glow, subtle 3D tilt cards, smooth modals/accordions, and full `prefers-reduced-motion` accessibility support.
- **Balanced 3-Zone Header with `License` Dropdown:** Brand on the left, bold centered navigation (`Home | Doctors | License | Pharmacist | Stock Update | Website QR | Contact`), and global search (`Ctrl + K` / `/`), Light/Dark theme toggle, and social media buttons on the right. Clicking **License** opens `license.html` directly; hovering reveals **Drug License Number**, **License Name**, and **Address**.
- **Separate Editable Header & Footer:** Plain HTML partials (`components/header.html` and `components/footer.html`) loaded across every page automatically (with an inline fallback if opened directly via `file://`).
- **Pharmacy & Regulatory Pages:**
  - **License (`license.html`):** Form 20, Form 21, and Form 20B Drug License records, registered License Name, issuing authority, GSTIN, and premises address.
  - **Pharmacist (`pharmacist.html`):** Registered pharmacist profiles, qualifications, registration numbers, duty shifts, and medication safety responsibilities.
  - **Stock Update (`stock.html`):** Searchable medicine inventory with live status KPI cards (`In Stock`, `Low Stock`, `Out of Stock`), status tabs, category filter, batch, expiry, and MRP.
  - **Website QR (`qr.html`):** Scannable counter QR poster (`assets/website-qr.png`) with PNG download, print standee styling, URL copy, and custom URL preview generator.
- **Doctors & Interactive Tools:** Searchable Doctors Directory (`doctors.html`) with profile modal, OPD Appointment Request form (`contact.html`), Interactive Campus Wing Explorer, Stay & Lab Cost Estimator, and Midnight Clinical **Dark Mode** persisted in `localStorage`.
- **Factual Transparency Layout:** Structured around ethical public communication principles (no exaggerated or guaranteed-cure claims).

---

## Where to Edit Content

| What You Want to Change | File to Edit |
| --- | --- |
| Header, logo, navigation menu, emergency strip & social links | `components/header.html` |
| Footer columns, address, timings, contacts & mini QR card | `components/footer.html` |
| Drug License numbers, License Name, address, pharmacists, stock & QR URL | `js/data/pharmacy.js` |
| Hospital profile, contact numbers, timings, grievance officer & fallback nav | `js/config/hospital.js` |
| Doctors directory, qualifications, registration numbers & fees | `js/data/doctors.js` |
| Published service & procedure tariffs | `js/data/rates.js` |
| Campus floors / wing explorer data | `js/data/wings.js` |
| Departments, bed capacity, core facilities & TPA partners | `js/data/facilities.js` |
| Statutory licences, Patient Rights Charter, sample bill & FAQs | `js/data/compliance.js` |
| Global colors, fonts, spacing & border radii | `css/variables.css` |
| Header layout, dropdown, social buttons & QR poster styling | `css/dropdown.css` |
| Dark Mode, cinematic hero, wing explorer, estimator & command palette | `css/creative.css` |
| Scroll reveals, marquee, floating badges & motion transitions | `css/animations.css` |
| Inner page hero background images & overlay tints | `css/section-bgs.css` |
| Images & QR PNG | `assets/` (replace using the same filename) |

---

## Project Structure

```text
Nuvira-Health/
├── index.html                  # Home page (hero, disclosures, campus explorer, estimator, rates, doctors, facilities)
├── doctors.html                # Searchable Doctors Directory with profile modal
├── license.html                # Drug License numbers, License Name & registered address
├── pharmacist.html             # Registered pharmacist profiles & safety duties
├── stock.html                  # Live searchable pharmacy stock status table
├── qr.html                     # Scannable Website QR code & printable counter poster
├── contact.html                # Emergency contacts, visiting hours & OPD request form
├── rates.html                  # Published tariff schedule (accessible directly via URL)
├── facilities.html             # Departments, bed distribution & TPA list
├── compliance.html             # Statutory disclosures, Patient Rights & sample itemised bill
├── vercel.json                 # Clean URLs & cache-control configuration
├── README.md                   # Project documentation
├── components/
│   ├── header.html             # Shared editable header HTML
│   └── footer.html             # Shared editable footer HTML
├── assets/
│   ├── favicon.svg
│   ├── website-qr.png
│   ├── hero-hospital.jpg
│   ├── diagnostics-lab.jpg
│   ├── wellness-lounge.jpg
│   ├── bg-compliance.jpg
│   ├── bg-doctors.jpg
│   ├── bg-emergency.jpg
│   └── bg-rates.jpg
├── css/
│   ├── variables.css           # Design tokens (colors, fonts, radii, shadows)
│   ├── base.css                # Reset, typography, buttons & badges
│   ├── layout.css              # Emergency bar, header, grids, hero & footer
│   ├── components.css          # Cards, tables, filters, forms, accordions & modal
│   ├── animations.css          # Scroll progress, marquee, reveals & reduced-motion rules
│   ├── creative.css            # Dark Mode, cinematic hero, estimator & Ctrl+K palette
│   ├── dropdown.css            # 3-zone header, License dropdown, socials & QR card
│   ├── section-bgs.css         # Inner page hero background imagery & overlays
│   └── print.css               # Clean print stylesheet for sheets & posters
└── js/
    ├── config/
    │   └── hospital.js         # Master hospital profile & settings
    ├── data/
    │   ├── pharmacy.js         # Drug licenses, pharmacists, stock & QR data
    │   ├── doctors.js          # Doctors directory dataset
    │   ├── rates.js            # Published tariff schedule dataset
    │   ├── wings.js            # Interactive campus floor explorer dataset
    │   ├── facilities.js       # Departments, beds & TPA list
    │   └── compliance.js       # Statutory records, rights & sample bill
    ├── utils/
    │   ├── helpers.js          # Safe HTML escaping, INR formatting & inline SVG icons
    │   └── animations.js       # Scroll reveals, counters, spotlights & live status
    ├── components/
    │   ├── layout.js           # Loads header.html / footer.html with file:// fallback
    │   ├── command-palette.js  # Global Ctrl+K / "/" quick search palette
    │   ├── creative.js         # Theme toggle, canvases, wing explorer, estimator & tilt
    │   └── modal.js            # Accessible modal dialog component
    └── pages/
        ├── home.js
        ├── doctors.js
        ├── pharmacy.js         # Powers license, pharmacist, stock & qr pages
        ├── rates.js
        ├── facilities.js
        ├── compliance.js
        └── contact.js
```

---

## Running Locally

Because `components/header.html` and `components/footer.html` are loaded via `fetch()`, running a local HTTP server ensures your edits appear immediately without browser `file://` CORS restrictions:

```bash
python -m http.server 8000
```

Then open **http://localhost:8000/** in your browser.

---

## Deployment

This is a pure static site with **zero build step**. You can deploy it directly to **Vercel**, **Netlify**, **GitHub Pages**, **Cloudflare Pages**, or any standard static host.

- **`vercel.json`** enables `cleanUrls` (`/doctors`, `/license`, `/pharmacist`, `/stock`, `/qr`, `/contact`) and sets `Cache-Control: public, max-age=0, must-revalidate` for CSS, JS, and HTML component partials so updates reflect immediately on reload.
- **Appointment Form Note:** The OPD Appointment Request form validates inputs and displays a local confirmation reference. Connect a backend API or form service (such as Netlify Forms or Formspree) in `js/pages/contact.js` to store submissions.
