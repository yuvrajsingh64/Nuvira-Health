/* =====================================================================
   js/data/compliance.js
   ---------------------------------------------------------------------
   TRANSPARENCY, PATIENT RIGHTS, STATUTORY DISCLOSURES & BILLING GUIDE
   Aligned with factual disclosure principles of the Maharashtra Clinical
   Establishments Bill, 2026 & NMC Guidelines (October 2026).

   Edit all registration numbers and policy dates before going live.
   ===================================================================== */

window.COMPLIANCE_DATA = {
  statutoryLicenses: [
    {
      category: "Clinical Establishment Registration",
      authority: "District / Municipal Health Authority (Sample)",
      referenceNo: "CE/DEMO/2026/0000 [EDIT]",
      validity: "Valid up to 31 Dec 2028 [EDIT]",
      status: "Active"
    },
    {
      category: "Bio-Medical Waste Authorisation",
      authority: "State Pollution Control Board (Sample)",
      referenceNo: "BMW/DEMO/0000 [EDIT]",
      validity: "Valid up to 31 Mar 2029 [EDIT]",
      status: "Active"
    },
    {
      category: "Fire Safety NOC",
      authority: "Municipal Fire & Emergency Services (Sample)",
      referenceNo: "FIRE/DEMO/2026/000 [EDIT]",
      validity: "Valid up to 30 Jun 2027 [EDIT]",
      status: "Active"
    },
    {
      category: "AERB Diagnostic X-Ray / CT Registration",
      authority: "Atomic Energy Regulatory Board (AERB)",
      referenceNo: "AERB/DEMO/DX/0000 [EDIT]",
      validity: "Valid up to 31 Dec 2029 [EDIT]",
      status: "Active"
    },
    {
      category: "PCPNDT Registration (Ultrasound)",
      authority: "Appropriate Authority, Civic Body (Sample)",
      referenceNo: "PCPNDT/DEMO/0000 [EDIT]",
      validity: "Valid up to 31 Dec 2028 [EDIT]",
      status: "Active"
    },
    {
      category: "Hospital Pharmacy Retail Drug Licence",
      authority: "Food & Drug Administration (Sample)",
      referenceNo: "FDA/DEMO/20B/0000 [EDIT]",
      validity: "Valid up to 31 Dec 2030 [EDIT]",
      status: "Active"
    }
  ],

  patientRights: [
    {
      title: "Right to Clear Information",
      text: "Patients and families have the right to know the diagnosis, proposed treatment plan, alternatives, risks, and expected hospital charges in understandable language."
    },
    {
      title: "Right to Published Tariffs & Itemised Bills",
      text: "All standard service rates are displayed at reception and on this website. Every discharged patient receives a detailed itemised bill listing room rent, doctor fees, investigations, medicines, and consumables separately."
    },
    {
      title: "Right to Informed Consent",
      text: "Prior written informed consent is taken before surgeries, invasive procedures, anaesthesia, or high-risk interventions, except in life-saving emergencies."
    },
    {
      title: "Right to Confidentiality & Privacy",
      text: "Patient identity, clinical history, and medical records are kept confidential and shared only with authorised caregivers or where required by law."
    },
    {
      title: "Right to Access Medical Records",
      text: "Patients can request copies of discharge summaries, investigation reports, and clinical records as per applicable statutory timelines."
    },
    {
      title: "Right to Emergency Care & Respectful Treatment",
      text: "Emergency patients receive immediate triage and stabilisation without discrimination based on gender, caste, religion, age, or socio-economic background."
    },
    {
      title: "Right to Seek Second Opinion",
      text: "Patients may request their records and obtain an independent second medical opinion at any stage of care."
    },
    {
      title: "Right to Raise Grievances",
      text: "Patients may submit feedback or complaints to the Hospital Grievance Officer and receive a formal acknowledgement and resolution response."
    }
  ],

  sampleItemisedBill: [
    { head: "Room & Boarding", item: "Twin-Sharing Room (2 days × ₹3,500)", qty: "2 days", amount: 7000 },
    { head: "Doctor Consultation", item: "Admitting Specialist Daily Rounds", qty: "2 visits", amount: 1400 },
    { head: "Nursing & Monitoring", item: "Standard Nursing Care", qty: "Included", amount: 0 },
    { head: "Laboratory Investigations", item: "CBC (₹350) + KFT (₹650) + Urine Routine (₹180)", qty: "3 tests", amount: 1180 },
    { head: "Radiology / Imaging", item: "Digital Chest X-Ray (Single View)", qty: "1 view", amount: 400 },
    { head: "Pharmacy & Consumables", item: "Prescribed IV Fluids & Oral Medicines (batch/MRP listed)", qty: "As per actual", amount: 1620 }
  ],

  faqs: [
    {
      q: "Are the service rates on this website the final payable amount?",
      a: "Published rates reflect the standard hospital tariff effective from the date shown on the Rates page. Total hospitalisation cost can vary if additional investigations, specialised implants, blood products, ICU care, or extended stay are clinically required. An updated estimate is shared with the family during admission."
    },
    {
      q: "Can I get an itemised bill after my OPD visit or inpatient discharge?",
      a: "Yes. Every invoice breaks down charges by category (room rent, doctor fees, diagnostics, imaging, procedures, medicines, and consumables) along with batch/MRP details for pharmacy items."
    },
    {
      q: "Does this hospital advertise guaranteed cures or fixed results?",
      a: "No. In alignment with ethical public communication guidelines issued by the National Medical Commission (NMC), all information published on this website is strictly factual and educational. Medical outcomes depend on individual clinical conditions."
    },
    {
      q: "How do I update my own hospital's data in this website?",
      a: "All editable content is separated inside js/config/hospital.js (name, address, phone, registration no.) and js/data/*.js (doctors, rates, facilities, compliance). Open any file in a plain text editor like Notepad or VS Code, edit the text, and save — no coding tools required."
    }
  ]
};
