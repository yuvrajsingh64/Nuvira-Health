/* =====================================================================
   js/data/rates.js
   ---------------------------------------------------------------------
   PUBLISHED SERVICE & PROCEDURE RATE CARD (TARIFF SCHEDULE)
   Edit rates, categories, inclusions, or notes directly in this file.
   Every price is shown in Indian Rupees (INR).

   NOTE: All prices below are realistic sample rates for demonstration.
   Replace them with your approved hospital tariff schedule.
   ===================================================================== */

window.RATE_CATEGORIES = [
  { id: "all", label: "All Services" },
  { id: "opd", label: "OPD Consultation" },
  { id: "diagnostics", label: "Pathology & Lab" },
  { id: "imaging", label: "Radiology & Imaging" },
  { id: "rooms", label: "IPD Room Tariff" },
  { id: "procedures", label: "Procedures & Packages" },
  { id: "emergency", label: "Emergency & Ambulance" }
];

window.RATES_DATA = [
  /* OPD Consultation */
  {
    code: "OPD-001",
    category: "opd",
    categoryLabel: "OPD Consultation",
    service: "General Physician / Internal Medicine (New Visit)",
    department: "Medicine",
    price: 600,
    unit: "Per visit",
    notes: "Follow-up ₹400 within 7 days"
  },
  {
    code: "OPD-002",
    category: "opd",
    categoryLabel: "OPD Consultation",
    service: "Specialist Consultation (Surgery / Ortho / Gynae / Paediatrics)",
    department: "OPD",
    price: 700,
    unit: "Per visit",
    notes: "Exact doctor-wise fee listed on Doctors page"
  },
  {
    code: "OPD-003",
    category: "opd",
    categoryLabel: "OPD Consultation",
    service: "Super-Specialist Consultation (Cardiology)",
    department: "Cardiology",
    price: 1000,
    unit: "Per visit",
    notes: "Follow-up ₹600 within 10 days"
  },
  {
    code: "OPD-004",
    category: "opd",
    categoryLabel: "OPD Consultation",
    service: "Outpatient Registration / Medical File Charge",
    department: "Registration",
    price: 100,
    unit: "One-time / annual",
    notes: "Includes unique patient ID (UHID) card"
  },

  /* Pathology & Lab */
  {
    code: "LAB-101",
    category: "diagnostics",
    categoryLabel: "Pathology & Lab",
    service: "Complete Blood Count (CBC)",
    department: "Pathology",
    price: 350,
    unit: "Per test",
    notes: "Report available within 4 hours"
  },
  {
    code: "LAB-102",
    category: "diagnostics",
    categoryLabel: "Pathology & Lab",
    service: "Blood Sugar (Fasting / Post-Prandial)",
    department: "Biochemistry",
    price: 120,
    unit: "Per sample",
    notes: "₹200 combined for FBS + PPBS"
  },
  {
    code: "LAB-103",
    category: "diagnostics",
    categoryLabel: "Pathology & Lab",
    service: "HbA1c (Glycated Haemoglobin)",
    department: "Biochemistry",
    price: 550,
    unit: "Per test",
    notes: "Standard HPLC method"
  },
  {
    code: "LAB-104",
    category: "diagnostics",
    categoryLabel: "Pathology & Lab",
    service: "Lipid Profile",
    department: "Biochemistry",
    price: 650,
    unit: "Per panel",
    notes: "10–12 hours fasting recommended"
  },
  {
    code: "LAB-105",
    category: "diagnostics",
    categoryLabel: "Pathology & Lab",
    service: "Liver Function Test (LFT)",
    department: "Biochemistry",
    price: 700,
    unit: "Per panel",
    notes: "Same-day reporting"
  },
  {
    code: "LAB-106",
    category: "diagnostics",
    categoryLabel: "Pathology & Lab",
    service: "Kidney Function Test (KFT / RFT)",
    department: "Biochemistry",
    price: 650,
    unit: "Per panel",
    notes: "Includes creatinine, urea, uric acid & electrolytes"
  },
  {
    code: "LAB-107",
    category: "diagnostics",
    categoryLabel: "Pathology & Lab",
    service: "Thyroid Profile (T3, T4, TSH)",
    department: "Immunoassay",
    price: 600,
    unit: "Per panel",
    notes: "Report within 24 hours"
  },
  {
    code: "LAB-108",
    category: "diagnostics",
    categoryLabel: "Pathology & Lab",
    service: "Routine Urine Examination",
    department: "Pathology",
    price: 180,
    unit: "Per test",
    notes: "Includes microscopy"
  },

  /* Radiology & Imaging */
  {
    code: "IMG-201",
    category: "imaging",
    categoryLabel: "Radiology & Imaging",
    service: "Digital X-Ray (Single View, e.g. Chest PA)",
    department: "Radiology",
    price: 400,
    unit: "Per view",
    notes: "Film / digital copy included"
  },
  {
    code: "IMG-202",
    category: "imaging",
    categoryLabel: "Radiology & Imaging",
    service: "12-Lead ECG (Resting)",
    department: "Cardiology",
    price: 300,
    unit: "Per test",
    notes: "Immediate tracing strip"
  },
  {
    code: "IMG-203",
    category: "imaging",
    categoryLabel: "Radiology & Imaging",
    service: "Ultrasound (USG) Whole Abdomen & Pelvis",
    department: "Radiology",
    price: 1200,
    unit: "Per scan",
    notes: "Prior appointment advised"
  },
  {
    code: "IMG-204",
    category: "imaging",
    categoryLabel: "Radiology & Imaging",
    service: "2D Echocardiography with Colour Doppler",
    department: "Cardiology",
    price: 2200,
    unit: "Per study",
    notes: "Performed by cardiologist"
  },
  {
    code: "IMG-205",
    category: "imaging",
    categoryLabel: "Radiology & Imaging",
    service: "CT Scan Brain (Plain)",
    department: "Radiology",
    price: 2800,
    unit: "Per scan",
    notes: "Contrast charge billed separately if advised"
  },

  /* IPD Room Tariff */
  {
    code: "IPD-301",
    category: "rooms",
    categoryLabel: "IPD Room Tariff",
    service: "General Ward Bed",
    department: "Inpatient",
    price: 1800,
    unit: "Per day",
    notes: "Includes basic nursing & standard diet; doctor visit separate"
  },
  {
    code: "IPD-302",
    category: "rooms",
    categoryLabel: "IPD Room Tariff",
    service: "Twin-Sharing (Semi-Private) Room",
    department: "Inpatient",
    price: 3500,
    unit: "Per day",
    notes: "AC room, attached washroom, 1 attendant chair"
  },
  {
    code: "IPD-303",
    category: "rooms",
    categoryLabel: "IPD Room Tariff",
    service: "Single Private Room",
    department: "Inpatient",
    price: 5500,
    unit: "Per day",
    notes: "Private AC room, attendant couch & patient meals"
  },
  {
    code: "IPD-304",
    category: "rooms",
    categoryLabel: "IPD Room Tariff",
    service: "ICU / Critical Care Bed",
    department: "Critical Care",
    price: 8500,
    unit: "Per day",
    notes: "Monitoring & nursing included; ventilator/consumables extra"
  },
  {
    code: "IPD-305",
    category: "rooms",
    categoryLabel: "IPD Room Tariff",
    service: "Day Care Observation Bed (up to 6 hours)",
    department: "Day Care",
    price: 1200,
    unit: "Up to 6 hrs",
    notes: "For short infusions or minor observation"
  },

  /* Procedures & Packages */
  {
    code: "PRC-401",
    category: "procedures",
    categoryLabel: "Procedures & Packages",
    service: "Minor Wound Dressing / Suturing (Simple)",
    department: "Emergency / OPD",
    price: 800,
    unit: "Starting rate",
    notes: "Consumables & medicines billed as per actual usage"
  },
  {
    code: "PRC-402",
    category: "procedures",
    categoryLabel: "Procedures & Packages",
    service: "Laparoscopic Appendectomy Package (General Ward)",
    department: "General Surgery",
    price: 42000,
    unit: "Package",
    notes: "Includes 2-day stay, OT & surgeon fee; excludes implants/complications"
  },
  {
    code: "PRC-403",
    category: "procedures",
    categoryLabel: "Procedures & Packages",
    service: "Laparoscopic Cholecystectomy Package (General Ward)",
    department: "General Surgery",
    price: 48000,
    unit: "Package",
    notes: "Includes 2-day stay, OT, anaesthesia & standard medicines"
  },
  {
    code: "PRC-404",
    category: "procedures",
    categoryLabel: "Procedures & Packages",
    service: "Normal Vaginal Delivery Package (Twin Sharing)",
    department: "Obstetrics",
    price: 38000,
    unit: "Package",
    notes: "Includes 2-day maternal stay & routine newborn check"
  },
  {
    code: "PRC-405",
    category: "procedures",
    categoryLabel: "Procedures & Packages",
    service: "Lower Segment Caesarean Section (LSCS) Package",
    department: "Obstetrics",
    price: 62000,
    unit: "Package",
    notes: "Twin sharing, 3-day stay; NICU billed separately if needed"
  },
  {
    code: "PRC-406",
    category: "procedures",
    categoryLabel: "Procedures & Packages",
    service: "Basic Preventive Health Check Panel",
    department: "Preventive Care",
    price: 1850,
    unit: "Package",
    notes: "CBC, Sugar, Lipid, LFT, KFT, Urine, ECG & physician review"
  },

  /* Emergency & Ambulance */
  {
    code: "EMG-501",
    category: "emergency",
    categoryLabel: "Emergency & Ambulance",
    service: "Casualty / Emergency Triage & Initial Consultation",
    department: "Emergency",
    price: 800,
    unit: "Per visit",
    notes: "Available 24×7; stabilisation before transfer if required"
  },
  {
    code: "EMG-502",
    category: "emergency",
    categoryLabel: "Emergency & Ambulance",
    service: "Basic Life Support (BLS) Ambulance (within 10 km)",
    department: "Ambulance",
    price: 1500,
    unit: "Per trip",
    notes: "₹35 per additional km beyond 10 km"
  },
  {
    code: "EMG-503",
    category: "emergency",
    categoryLabel: "Emergency & Ambulance",
    service: "Advanced Cardiac Life Support (ACLS) Ambulance (within 10 km)",
    department: "Ambulance",
    price: 3000,
    unit: "Per trip",
    notes: "Includes cardiac monitor, oxygen & trained paramedic"
  }
];
