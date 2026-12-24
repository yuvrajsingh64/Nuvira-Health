/* =====================================================================
   js/config/hospital.js
   ---------------------------------------------------------------------
   MASTER HOSPITAL PROFILE & SETTINGS (100% FICTIONAL / IMAGINARY DEMO)
   Edit this single file to update your hospital's name, address,
   contact numbers, emergency helpline, timings, registration numbers,
   and grievance officer across ALL pages automatically.

   NOTE: "Nuvira Health Institute" is a completely imaginary template
   brand. Replace all sample values marked [EDIT] with your real
   verified hospital details before publishing live.
   ===================================================================== */

window.HOSPITAL_CONFIG = {
  name: "Nuvira Health Institute",
  shortName: "Nuvira Health",
  tagline: "Precision Care · Open Clinical Transparency",
  establishedYear: "2020",
  type: "Imaginary Multispeciality Hospital (Demo Template)",
  bedCount: 120,
  icuBedCount: 24,
  otCount: 5,

  /* Address & Location (Fictional Placeholder) */
  addressLine1: "24 Civic Green Boulevard, Sector 12, Harborview Park",
  addressLine2: "Westbridge District, Metro City – 410001 (Demo Address)",
  city: "Westbridge (Demo)",
  state: "Sample State",
  pincode: "410001",
  googleMapsUrl: "https://maps.google.com/",

  /* Contact Numbers (Fictional Placeholder) */
  phoneReception: "+91 00 4500 0100",
  phoneEmergency: "+91 00 4500 0911",
  phoneAmbulance: "+91 00 4500 0912",
  phoneAppointment: "+91 00 4500 0101",
  emailGeneral: "care@nuvira-health.example",
  emailBilling: "billing@nuvira-health.example",
  emailGrievance: "grievance@nuvira-health.example",
  websiteUrl: "https://www.nuvira-health.example",

  /* Timings */
  emergencyHours: "Open 24 Hours × 7 Days",
  opdHours: "Mon – Sat: 9:00 AM – 8:00 PM | Sun: 10:00 AM – 2:00 PM",
  visitingHours: "Morning: 11:00 AM – 12:30 PM | Evening: 5:00 PM – 7:00 PM",
  icuVisitingHours: "11:00 AM – 11:30 AM & 5:00 PM – 5:30 PM (1 attendant at a time)",

  /* Compliance & Registration Meta (Imaginary Placeholder) */
  registrationNumber: "CE/DEMO/2026/0000 [EDIT]",
  rateCardEffectiveDate: "01 January 2027",
  rateCardRevision: "Rev. 2027.1 (Sample Rates)",
  lastUpdated: "23 December 2026",

  /* Grievance Redressal Officer (editable fictional placeholder) */
  grievanceOfficer: {
    name: "Mr. Devendra Rao [EDIT]",
    designation: "Hospital Administrator & Grievance Officer",
    phone: "+91 00 4500 0199",
    email: "grievance@nuvira-health.example",
    officeHours: "Mon – Sat: 10:00 AM – 5:00 PM",
    responseTimeline: "Acknowledgement within 48 hours; resolution within 7 working days."
  },

  /* Hero Copy (strictly factual, no promotional guarantees) */
  heroHeadline: "Open clinical transparency, live tariffs, and 24×7 emergency readiness.",
  heroDescription:
    "Explore verified-format clinician profiles, published service and procedure rates, interactive stay estimation, campus wing architecture, itemised billing samples, and statutory disclosures — all in one modern portal.",

  /* Navigation Links (fallback & global Ctrl+K quick search) */
  navItems: [
    { label: "Home", href: "index.html", id: "home" },
    { label: "Doctors", href: "doctors.html", id: "doctors" },
    { label: "License", href: "license.html", id: "license" },
    { label: "Pharmacist", href: "pharmacist.html", id: "pharmacist" },
    { label: "Stock Update", href: "stock.html", id: "stock" },
    { label: "Website QR", href: "qr.html", id: "qr" },
    { label: "Contact", href: "contact.html", id: "contact" }
  ],

  /* Ethical Communication Notice */
  disclaimer:
    "Nuvira Health Institute is an imaginary demonstration template publishing factual-format information only (qualifications, schedules, facilities, and tariffs). It makes no guaranteed-cure claims. Replace all placeholder entries in js/config/hospital.js and js/data/*.js."
};
