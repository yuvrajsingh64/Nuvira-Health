/* =====================================================================
   js/data/facilities.js
   ---------------------------------------------------------------------
   SPECIALITIES, FACILITIES, BED CAPACITY & INSURANCE / TPA LIST
   Edit this file to reflect your actual departments and equipment.
   ===================================================================== */

window.FACILITIES_DATA = {
  capacitySummary: [
    { label: "Total Licensed Beds", value: "120" },
    { label: "ICU / Critical Care Beds", value: "24" },
    { label: "Modular Operation Theatres", value: "5" },
    { label: "Emergency & Trauma Bays", value: "10" }
  ],

  bedBreakdown: [
    { type: "General Ward (Male & Female)", count: 46, facilities: "Oxygen port, nurse call bell, shared washroom" },
    { type: "Twin-Sharing (Semi-Private)", count: 28, facilities: "Air-conditioned, attached washroom, privacy partition" },
    { type: "Single Private Rooms", count: 16, facilities: "Private AC room, attendant couch, wardrobe" },
    { type: "Intensive Care Unit (ICU / HDU)", count: 24, facilities: "Multipara monitors, ventilator readiness, 24×7 intensivist" },
    { type: "Day Care & Observation", count: 6, facilities: "Short-stay infusion & minor procedure recovery" }
  ],

  departments: [
    {
      name: "Internal Medicine",
      icon: "stethoscope",
      availability: "OPD & IPD",
      description: "Adult primary consultation, fever evaluation, chronic disease follow-up (diabetes, hypertension, thyroid), and inpatient medical care."
    },
    {
      name: "General & Laparoscopic Surgery",
      icon: "activity",
      availability: "OPD, IPD & 24×7 On-Call",
      description: "Planned and emergency abdominal, soft-tissue, hernia, gallbladder, and minimally invasive surgical procedures."
    },
    {
      name: "Paediatrics & Neonatology",
      icon: "heart",
      availability: "OPD & IPD",
      description: "Newborn monitoring, vaccination clinic, childhood illnesses, and paediatric inpatient observation."
    },
    {
      name: "Orthopaedics & Trauma",
      icon: "shield",
      availability: "OPD, IPD & 24×7 Trauma",
      description: "Fracture management, casting, joint injury care, orthopaedic surgery, and physiotherapy referral."
    },
    {
      name: "Obstetrics & Gynaecology",
      icon: "users",
      availability: "OPD, IPD & 24×7 Labour",
      description: "Antenatal clinic, labour and delivery suite, postnatal care, and routine gynaecological care."
    },
    {
      name: "Cardiology (Non-Invasive)",
      icon: "pulse",
      availability: "Scheduled OPD & Emergency Consult",
      description: "ECG, 2D Echo with Doppler, blood pressure evaluation, cardiac risk assessment, and ongoing management."
    },
    {
      name: "ENT (Ear, Nose & Throat)",
      icon: "clipboard",
      availability: "OPD & Day Care",
      description: "Diagnostic nasal/ear evaluation, hearing assessments, and routine minor ENT procedures."
    },
    {
      name: "Emergency & Critical Care",
      icon: "alert",
      availability: "24×7 Open",
      description: "Immediate triage, emergency stabilisation, resuscitation bays, and round-the-clock ICU care."
    }
  ],

  coreFacilities: [
    {
      title: "24×7 Emergency & Ambulance",
      details: "10-bed triage bay with BLS and ACLS ambulances available round the clock."
    },
    {
      title: "In-House Pharmacy (24×7)",
      details: "Licensed retail pharmacy dispensing prescribed medicines with printed GST invoices."
    },
    {
      title: "Diagnostic Pathology Lab",
      details: "Automated haematology, biochemistry, microbiology, and routine urine testing."
    },
    {
      title: "Radiology & Imaging Wing",
      details: "Digital X-ray, ultrasound, colour Doppler, ECG, and CT scanning unit."
    },
    {
      title: "Blood Storage Centre",
      details: "Temperature-monitored licensed blood storage facility for inpatient emergency needs."
    },
    {
      title: "Accessibility & Patient Safety",
      details: "Wheelchair ramps, patient elevators, accessible washrooms, fire detection & backup power."
    }
  ],

  tpaPartners: [
    "Star Health & Allied Insurance (Sample)",
    "HDFC ERGO Health (Sample)",
    "ICICI Lombard (Sample)",
    "New India Assurance / GIPSA (Sample)",
    "Medi Assist TPA (Sample)",
    "FHPL TPA (Sample)",
    "Paramount Health TPA (Sample)"
  ],

  tpaNote:
    "Cashless approval depends on individual policy terms, room-rent sub-limits, waiting periods, and TPA pre-authorisation. Bring a valid photo ID and active insurance e-card to the TPA Desk (Ground Floor, 9:00 AM – 6:00 PM)."
};
