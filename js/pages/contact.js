/* =====================================================================
   js/pages/contact.js
   ---------------------------------------------------------------------
   Contact details + Appointment Request Form (client-side validation
   with instant reference confirmation summary).
   ===================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  window.MedLayout.init("contact");

  const cfg = window.HOSPITAL_CONFIG;
  const { escapeHtml, icon, telHref } = window.MedUtils;

  const infoBox = document.getElementById("contactDetailsCard");
  if (infoBox) {
    infoBox.innerHTML = `
      <div class="check-list">
        <li>
          ${icon("mapPin")}
          <div><strong>Address</strong><br /><span class="small muted">${escapeHtml(cfg.addressLine1)}, ${escapeHtml(cfg.addressLine2)}</span></div>
        </li>
        <li>
          ${icon("alert")}
          <div><strong>24×7 Emergency Line</strong><br /><a href="${telHref(cfg.phoneEmergency)}" class="tabular">${escapeHtml(cfg.phoneEmergency)}</a></div>
        </li>
        <li>
          ${icon("phone")}
          <div><strong>Ambulance Dispatch</strong><br /><a href="${telHref(cfg.phoneAmbulance)}" class="tabular">${escapeHtml(cfg.phoneAmbulance)}</a></div>
        </li>
        <li>
          ${icon("phone")}
          <div><strong>Reception / OPD Desk</strong><br /><a href="${telHref(cfg.phoneReception)}" class="tabular">${escapeHtml(cfg.phoneReception)}</a></div>
        </li>
        <li>
          ${icon("mail")}
          <div><strong>General & Billing Email</strong><br /><a href="mailto:${escapeHtml(cfg.emailGeneral)}">${escapeHtml(cfg.emailGeneral)}</a><br /><a href="mailto:${escapeHtml(cfg.emailBilling)}" class="small">${escapeHtml(cfg.emailBilling)}</a></div>
        </li>
        <li>
          ${icon("clock")}
          <div><strong>OPD Timings</strong><br /><span class="small muted">${escapeHtml(cfg.opdHours)}</span></div>
        </li>
        <li>
          ${icon("clock")}
          <div><strong>Ward & ICU Visiting Hours</strong><br /><span class="small muted">${escapeHtml(cfg.visitingHours)}<br />ICU: ${escapeHtml(cfg.icuVisitingHours)}</span></div>
        </li>
      </div>
      <div style="margin-top:1.15rem;">
        <a href="${escapeHtml(cfg.googleMapsUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
          ${icon("mapPin")} Open Directions on Maps
        </a>
      </div>
    `;
  }

  /* Populate department & doctor dropdowns from data files */
  const deptSelect = document.getElementById("apptDepartment");
  const doctorSelect = document.getElementById("apptDoctor");
  const dateInput = document.getElementById("apptDate");

  if (dateInput) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.min = today;
  }

  const depts = Array.from(new Set(window.DOCTORS_DATA.map((d) => d.department))).sort();
  depts.forEach((dept) => {
    const opt = document.createElement("option");
    opt.value = dept;
    opt.textContent = dept;
    deptSelect.appendChild(opt);
  });

  function populateDoctors(deptFilter) {
    const prev = doctorSelect.value;
    doctorSelect.innerHTML = `<option value="">Any available doctor in department</option>`;
    window.DOCTORS_DATA.filter((d) => !deptFilter || d.department === deptFilter).forEach((d) => {
      const opt = document.createElement("option");
      opt.value = d.name;
      opt.textContent = `${d.name} (${d.speciality})`;
      doctorSelect.appendChild(opt);
    });
    if (prev) doctorSelect.value = prev;
  }

  populateDoctors("");
  deptSelect.addEventListener("change", () => populateDoctors(deptSelect.value));

  /* Pre-fill from query params (when clicking from Doctors page) */
  const params = new URLSearchParams(window.location.search);
  const preDept = params.get("department");
  const preDoc = params.get("doctor");
  if (preDept) {
    deptSelect.value = preDept;
    populateDoctors(preDept);
  }
  if (preDoc) {
    doctorSelect.value = preDoc;
  }

  /* Form Validation & Instant Reference Summary */
  const form = document.getElementById("appointmentForm");
  const successBox = document.getElementById("appointmentSuccess");

  function setError(id, message) {
    const el = document.getElementById(id);
    if (el) el.textContent = message;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("patientName").value.trim();
    const phone = document.getElementById("patientPhone").value.trim();
    const department = deptSelect.value;
    const doctor = doctorSelect.value || "Any available doctor";
    const date = dateInput.value;
    const slot = document.getElementById("apptSlot").value;
    const notes = document.getElementById("patientNotes").value.trim();

    let valid = true;
    setError("errName", "");
    setError("errPhone", "");
    setError("errDept", "");
    setError("errDate", "");

    if (name.length < 2) {
      setError("errName", "Please enter the patient's full name.");
      valid = false;
    }
    if (!/^[+\d\s-]{8,15}$/.test(phone)) {
      setError("errPhone", "Please enter a valid contact number.");
      valid = false;
    }
    if (!department) {
      setError("errDept", "Please select a department.");
      valid = false;
    }
    if (!date) {
      setError("errDate", "Please select a preferred date.");
      valid = false;
    }

    if (!valid) return;

    const refId = "OPD-" + String(Date.now()).slice(-6);
    successBox.hidden = false;
    successBox.innerHTML = `
      <div class="notice notice-success">
        ${icon("check")}
        <div>
          <strong>Request Summary Generated (Demo Mode — Ref: ${escapeHtml(refId)})</strong>
          <p class="small" style="margin:0.25rem 0 0;">
            <strong>Patient:</strong> ${escapeHtml(name)} (${escapeHtml(phone)})<br />
            <strong>Department:</strong> ${escapeHtml(department)} · <strong>Doctor:</strong> ${escapeHtml(doctor)}<br />
            <strong>Preferred Slot:</strong> ${escapeHtml(date)} (${escapeHtml(slot)})
            ${notes ? `<br /><strong>Notes:</strong> ${escapeHtml(notes)}` : ""}
          </p>
          <p class="xs muted" style="margin-top:0.5rem;">
            This static template validates and previews requests locally without sending data to a server. Connect your backend API or form service (e.g., Formspree / Netlify Forms) when deploying live, or call ${escapeHtml(cfg.phoneAppointment)}.
          </p>
        </div>
      </div>
    `;
    form.reset();
    populateDoctors("");
    successBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
});
