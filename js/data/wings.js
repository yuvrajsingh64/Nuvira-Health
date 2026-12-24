/* =====================================================================
   js/data/wings.js
   ---------------------------------------------------------------------
   INTERACTIVE CAMPUS WING / FLOOR EXPLORER DATA
   Powers the interactive architectural level switcher on index.html.
   Replace images, floor names, capacity, and highlights anytime.
   ===================================================================== */

window.WINGS_DATA = [
  {
    id: "level-g",
    level: "Level G",
    shortTitle: "Arrival & Emergency",
    title: "24×7 Trauma, Emergency Triage & OPD Welcome",
    image: "assets/hero-hospital.jpg",
    imageAlt: "Modern accessible hospital main entrance with glass canopy and ramp",
    badge: "Open 24×7",
    description:
      "Direct ambulance access bay, step-free wheelchair entrance, 10-bed emergency triage suite, reception registration, 24×7 retail pharmacy, and outpatient consultation rooms.",
    metrics: [
      { label: "Emergency Bays", value: "10", percent: 85 },
      { label: "Ambulance Readiness", value: "BLS + ACLS", percent: 100 },
      { label: "Pharmacy Access", value: "24×7", percent: 100 }
    ],
    highlights: [
      "Step-free accessible ramp & triage desk",
      "Digital rate display board & UHID registration",
      "Cashless Insurance / TPA facilitation counter",
      "In-house GST-invoiced pharmacy open round the clock"
    ]
  },
  {
    id: "level-1",
    level: "Level 1",
    shortTitle: "Diagnostics & Imaging",
    title: "Precision Pathology, Digital X-Ray & Imaging Wing",
    image: "assets/diagnostics-lab.jpg",
    imageAlt: "Modern bright hospital diagnostic imaging corridor with glass doors and soft teal lighting",
    badge: "Same-Day Reports",
    description:
      "Integrated diagnostic floor combining automated haematology and biochemistry labs with digital radiography, ultrasound/colour Doppler, ECG, 2D Echo, and CT imaging.",
    metrics: [
      { label: "Lab Panels Listed", value: "8+", percent: 78 },
      { label: "Routine Turnaround", value: "4–24 hrs", percent: 90 },
      { label: "Imaging Modalities", value: "5", percent: 82 }
    ],
    highlights: [
      "AERB-compliant digital X-Ray & plain CT suite",
      "Ultrasound & colour Doppler (PCPNDT compliant)",
      "2D Echocardiography & resting 12-lead ECG",
      "Barcoded sample tracking for patient safety"
    ]
  },
  {
    id: "level-2",
    level: "Level 2",
    shortTitle: "Surgical & Critical Care",
    title: "Modular Operation Theatres & Intensive Care Suites",
    image: "assets/hero-hospital.jpg",
    imageAlt: "Contemporary surgical and clinical hospital building facade",
    badge: "24-Bed ICU",
    description:
      "Five laminar-airflow modular operation theatres supported by 24 intensive care beds, central monitoring stations, licensed blood storage, and round-the-clock critical care coverage.",
    metrics: [
      { label: "Modular OTs", value: "5 Suites", percent: 92 },
      { label: "ICU / HDU Beds", value: "24 Beds", percent: 88 },
      { label: "Backup Power", value: "100%", percent: 100 }
    ],
    highlights: [
      "24×7 intensivist & anaesthesiology roster",
      "Dedicated post-anaesthesia recovery zone",
      "Temperature-monitored blood storage unit",
      "Published package tariffs for routine surgeries"
    ]
  },
  {
    id: "level-3",
    level: "Level 3",
    shortTitle: "Healing & Recovery",
    title: "Inpatient Wards, Private Suites & Botanical Atrium",
    image: "assets/wellness-lounge.jpg",
    imageAlt: "Sunlit modern hospital atrium and calm recovery lounge with indoor greenery",
    badge: "90 Ward Beds",
    description:
      "Daylit inpatient floors designed around quiet acoustics, accessible washrooms, natural greenery views, and clear room-category choices from General Ward to Single Private suites.",
    metrics: [
      { label: "General Ward", value: "46 Beds", percent: 80 },
      { label: "Twin-Sharing", value: "28 Beds", percent: 70 },
      { label: "Private Suites", value: "16 Beds", percent: 64 }
    ],
    highlights: [
      "Published per-day room tariffs with clear inclusions",
      "Quiet sunlit recovery lounge for visiting families",
      "Nurse call bell & oxygen outlet at every bed",
      "Separate attendant seating & dietary support"
    ]
  }
];
