/* =====================================================================
   js/data/pharmacy.js
   ---------------------------------------------------------------------
   MASTER LICENSE, PHARMACIST, STOCK UPDATE & QR CODE DATA
   Edit any Drug License Number, License Name, Address, Pharmacist
   profile, medicine stock status, or QR URL right in this single file!
   NOTE: Replace placeholder [EDIT] values with your actual records.
   ===================================================================== */

window.PHARMACY_DATA = {
  lastStockUpdated: "24 December 2026, 11:20 AM IST",

  /* ---------- License Details (used in Navbar Dropdown & license.html) ---------- */
  license: {
    licenseName: "Nuvira Health Care Pharmacy & Medical Store [EDIT]",
    firmType: "In-House Retail & Wholesale Hospital Pharmacy (Sample)",
    drugLicenseNumbers: [
      {
        form: "Form 20 (Retail Drug License)",
        number: "DL/DEMO/20/2026/00412 [EDIT]",
        validUpto: "31 December 2030",
        status: "Active"
      },
      {
        form: "Form 21 (Schedule C & C1 Retail)",
        number: "DL/DEMO/21/2026/00413 [EDIT]",
        validUpto: "31 December 2030",
        status: "Active"
      },
      {
        form: "Form 20B (Wholesale — Inpatient Supply)",
        number: "DL/DEMO/20B/2026/00890 [EDIT]",
        validUpto: "31 December 2030",
        status: "Active"
      }
    ],
    issuingAuthority: "Food & Drug Administration (FDA) — Licensing Authority [EDIT]",
    addressLine1: "Ground Floor, Wing A, 24 Civic Green Boulevard, Sector 12",
    addressLine2: "Harborview Park, Westbridge District, Metro City – 410001 (Demo Address)",
    gstNumber: "00DEMON0000A1Z5 [EDIT]",
    displayHours: "Open 24 Hours × 7 Days"
  },

  /* ---------- Registered Pharmacists (pharmacist.html) ---------- */
  pharmacists: [
    {
      name: "Mr. Rohan Deshpande [EDIT]",
      initials: "RD",
      role: "Chief Registered Pharmacist",
      qualification: "B.Pharm, M.Pharm (Pharmaceutics)",
      regNumber: "PCI/DEMO/2018/10452 [EDIT]",
      experienceYears: 9,
      shift: "Morning & General Shift (8:00 AM – 4:00 PM)",
      languages: ["English", "Hindi"],
      description:
        "Supervises prescription verification, Schedule H/H1 record compliance, cold-chain storage monitoring (2°C–8°C), and patient medication counselling regarding dosage and safe storage."
    },
    {
      name: "Ms. Neha Sharma [EDIT]",
      initials: "NS",
      role: "Senior Clinical Pharmacist",
      qualification: "B.Pharm (Registered Pharmacist)",
      regNumber: "PCI/DEMO/2020/20891 [EDIT]",
      experienceYears: 6,
      shift: "Evening Shift (2:00 PM – 10:00 PM)",
      languages: ["English", "Hindi"],
      description:
        "Handles outpatient dispensing, generic equivalent guidance as advised by doctors, daily stock reconciliation, near-expiry medicine alerts (FEFO), and GST-itemised billing."
    },
    {
      name: "Mr. Aditya Verma [EDIT]",
      initials: "AV",
      role: "Night Duty Pharmacist",
      qualification: "D.Pharm (Registered Pharmacist)",
      regNumber: "PCI/DEMO/2021/33104 [EDIT]",
      experienceYears: 5,
      shift: "Night Shift (10:00 PM – 8:00 AM)",
      languages: ["English", "Hindi"],
      description:
        "Maintains 24×7 emergency casualty medication dispensing, ICU lifesaving stock readiness, narcotic register checks, and urgent ward replenishment."
    }
  ],

  pharmacistDuties: [
    "Dispenses medicines strictly against valid prescriptions for scheduled drugs.",
    "Verifies drug name, strength, dosage instructions, batch number, and expiry date before handover.",
    "Maintains temperature-controlled cold-chain log for vaccines, insulin, and biologics.",
    "Provides clear factual information on timing (before/after meals) and storage safety.",
    "Issues itemised GST invoices listing batch number and MRP for every transaction.",
    "Tracks stock levels daily and updates near-expiry / out-of-stock notifications."
  ],

  /* ---------- Medicine / Pharmacy Stock Update (stock.html) ---------- */
  stockItems: [
    { sku: "MED-101", name: "Paracetamol 500 mg Tablet", category: "General / Fever", pack: "15 Tabs", mrp: 24, qty: 420, batch: "PCM-26A", expiry: "08/2028", status: "in-stock" },
    { sku: "MED-102", name: "Amoxicillin + Clavulanate 625 mg", category: "Antibiotics (Rx)", pack: "10 Tabs", mrp: 205, qty: 95, batch: "AMC-41B", expiry: "11/2027", status: "in-stock" },
    { sku: "MED-103", name: "Pantoprazole 40 mg Tablet", category: "Gastrointestinal", pack: "15 Tabs", mrp: 155, qty: 260, batch: "PNT-19C", expiry: "03/2028", status: "in-stock" },
    { sku: "MED-104", name: "Oral Rehydration Salts (ORS) WHO Sachet", category: "Fluids & Electrolytes", pack: "21.8 g", mrp: 22, qty: 18, batch: "ORS-09D", expiry: "06/2028", status: "low-stock" },
    { sku: "MED-105", name: "Insulin Glargine 100 IU/mL Cartridge", category: "Cold Chain (Rx)", pack: "3 mL", mrp: 685, qty: 14, batch: "INS-55E", expiry: "09/2027", status: "low-stock" },
    { sku: "MED-106", name: "Metformin 500 mg SR Tablet", category: "Diabetes Care", pack: "15 Tabs", mrp: 42, qty: 310, batch: "MET-88F", expiry: "01/2029", status: "in-stock" },
    { sku: "MED-107", name: "Amlodipine 5 mg Tablet", category: "Cardiac / BP", pack: "15 Tabs", mrp: 58, qty: 215, batch: "AML-30G", expiry: "12/2028", status: "in-stock" },
    { sku: "MED-108", name: "Cetirizine 10 mg Tablet", category: "Allergy", pack: "10 Tabs", mrp: 19, qty: 180, batch: "CET-11H", expiry: "07/2028", status: "in-stock" },
    { sku: "MED-109", name: "Azithromycin 500 mg Tablet", category: "Antibiotics (Rx)", pack: "5 Tabs", mrp: 120, qty: 0, batch: "AZT-02J", expiry: "—", status: "out-of-stock" },
    { sku: "MED-110", name: "Normal Saline (NS 0.9%) IV Bottle", category: "Fluids & Electrolytes", pack: "500 mL", mrp: 38, qty: 140, batch: "NSL-74K", expiry: "10/2028", status: "in-stock" },
    { sku: "MED-111", name: "Salbutamol Inhaler 100 mcg", category: "Respiratory (Rx)", pack: "200 MD", mrp: 162, qty: 9, batch: "SLB-63M", expiry: "05/2028", status: "low-stock" },
    { sku: "MED-112", name: "Digital Thermometer (Flexible Tip)", category: "Medical Devices", pack: "1 Unit", mrp: 185, qty: 32, batch: "THM-99P", expiry: "N/A", status: "in-stock" }
  ],

  /* ---------- Website QR Info (qr.html) ---------- */
  qr: {
    websiteUrl: "https://nuvira-health-institute.vercel.app/",
    imagePath: "assets/website-qr.png",
    posterTitle: "Scan for License, Pharmacist, Stock & Contact",
    posterSubtitle: "Nuvira Health Institute · Open Transparency Portal"
  }
};
