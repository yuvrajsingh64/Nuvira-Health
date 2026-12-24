/* =====================================================================
   js/pages/doctors.js
   ---------------------------------------------------------------------
   Doctors Directory with search, speciality filter, and profile modal.
   ===================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  window.MedLayout.init("doctors");

  const { escapeHtml, formatINR, icon } = window.MedUtils;
  const doctors = window.DOCTORS_DATA;
  const grid = document.getElementById("doctorsGrid");
  const searchInput = document.getElementById("doctorSearch");
  const specSelect = document.getElementById("specialityFilter");
  const countLabel = document.getElementById("doctorCount");
  const resetBtn = document.getElementById("doctorResetBtn");

  const specialities = Array.from(new Set(doctors.map((d) => d.speciality))).sort();
  specialities.forEach((spec) => {
    const opt = document.createElement("option");
    opt.value = spec;
    opt.textContent = spec;
    specSelect.appendChild(opt);
  });

  function openDoctorProfile(doc) {
    const body = `
      <div class="doctor-top" style="margin-bottom:1.1rem;">
        <div class="doctor-avatar" style="width:66px;height:66px;font-size:1.3rem;">${escapeHtml(doc.initials)}</div>
        <div>
          <h4 style="margin-bottom:0.18rem;">${escapeHtml(doc.name)}</h4>
          <div class="doctor-spec">${escapeHtml(doc.speciality)}</div>
          <div class="small muted">${escapeHtml(doc.qualification)}</div>
        </div>
      </div>

      <p class="small" style="margin-bottom:1rem;">${escapeHtml(doc.bio)}</p>

      <div class="table-wrap" style="margin-bottom:1.1rem;">
        <table class="data-table" style="min-width:0;">
          <tbody>
            <tr><th style="text-align:left;width:42%;padding:0.65rem 0.9rem;background:var(--color-surface-muted);">Medical Reg. No.</th><td style="padding:0.65rem 0.9rem;" class="tabular">${escapeHtml(doc.regNumber)}</td></tr>
            <tr><th style="text-align:left;padding:0.65rem 0.9rem;background:var(--color-surface-muted);">Department</th><td style="padding:0.65rem 0.9rem;">${escapeHtml(doc.department)}</td></tr>
            <tr><th style="text-align:left;padding:0.65rem 0.9rem;background:var(--color-surface-muted);">Clinical Experience</th><td style="padding:0.65rem 0.9rem;">${doc.experienceYears} years (factual record)</td></tr>
            <tr><th style="text-align:left;padding:0.65rem 0.9rem;background:var(--color-surface-muted);">OPD Schedule</th><td style="padding:0.65rem 0.9rem;">${escapeHtml(doc.opdDays)} · ${escapeHtml(doc.opdTimings)}</td></tr>
            <tr><th style="text-align:left;padding:0.65rem 0.9rem;background:var(--color-surface-muted);">Location</th><td style="padding:0.65rem 0.9rem;">${escapeHtml(doc.roomNumber)}</td></tr>
            <tr><th style="text-align:left;padding:0.65rem 0.9rem;background:var(--color-surface-muted);">Languages</th><td style="padding:0.65rem 0.9rem;">${escapeHtml(doc.languages.join(", "))}</td></tr>
            <tr><th style="text-align:left;padding:0.65rem 0.9rem;background:var(--color-surface-muted);">New Consultation Fee</th><td style="padding:0.65rem 0.9rem;" class="rate-price">${formatINR(doc.consultationFee)}</td></tr>
            <tr><th style="text-align:left;padding:0.65rem 0.9rem;background:var(--color-surface-muted);">Follow-Up Fee</th><td style="padding:0.65rem 0.9rem;" class="tabular"><strong>${formatINR(doc.followUpFee)}</strong> <span class="xs muted">(${escapeHtml(doc.followUpValidity)})</span></td></tr>
          </tbody>
        </table>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:0.65rem;justify-content:flex-end;">
        <a href="contact.html?department=${encodeURIComponent(doc.department)}&doctor=${encodeURIComponent(doc.name)}#appointment" class="btn btn-primary">
          ${icon("calendar")} Request OPD Slot
        </a>
      </div>
    `;
    window.MedModal.open("Doctor Profile & Fee Details", body);
  }

  function render() {
    const query = searchInput.value.trim().toLowerCase();
    const spec = specSelect.value;

    const filtered = doctors.filter((doc) => {
      const matchesSpec = !spec || doc.speciality === spec;
      const haystack = [
        doc.name,
        doc.qualification,
        doc.speciality,
        doc.department,
        doc.regNumber,
        doc.languages.join(" ")
      ]
        .join(" ")
        .toLowerCase();
      return matchesSpec && (!query || haystack.includes(query));
    });

    countLabel.textContent = `Showing ${filtered.length} of ${doctors.length} doctors`;

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1 / -1;">
          <h3>No matching doctors found</h3>
          <p class="small">Try clearing your search term or selecting "All Specialities".</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered
      .map(
        (doc, idx) => `
        <article class="card card-hover spotlight-card doctor-card animate-item" style="animation-delay:${Math.min(idx * 45, 360)}ms">
          <div class="doctor-top">
            <div class="doctor-avatar" aria-hidden="true">${escapeHtml(doc.initials)}</div>
            <div style="min-width:0;">
              <h3 class="doctor-name">${escapeHtml(doc.name)}</h3>
              <div class="doctor-spec">${escapeHtml(doc.speciality)}</div>
              ${
                doc.availableEmergency
                  ? '<span class="badge badge-emergency" style="margin-top:0.3rem;">Emergency On-Call</span>'
                  : ""
              }
            </div>
          </div>

          <p class="small muted">${escapeHtml(doc.qualification)}</p>

          <div class="doctor-meta">
            <div class="meta-row">
              <span class="meta-label">Reg. No.</span>
              <span class="meta-value tabular">${escapeHtml(doc.regNumber)}</span>
            </div>
            <div class="meta-row">
              <span class="meta-label">OPD Days</span>
              <span class="meta-value">${escapeHtml(doc.opdDays)}</span>
            </div>
            <div class="meta-row">
              <span class="meta-label">Timings</span>
              <span class="meta-value">${escapeHtml(doc.opdTimings)}</span>
            </div>
            <div class="meta-row">
              <span class="meta-label">Follow-up</span>
              <span class="meta-value tabular">${formatINR(doc.followUpFee)}</span>
            </div>
          </div>

          <div class="doctor-footer">
            <div>
              <span class="xs muted">New Consultation</span>
              <div class="fee-amount tabular">${formatINR(doc.consultationFee)}</div>
            </div>
            <button type="button" class="btn btn-soft btn-sm" data-doc-id="${escapeHtml(doc.id)}">
              Full Details
            </button>
          </div>
        </article>
      `
      )
      .join("");

    grid.querySelectorAll("[data-doc-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = doctors.find((d) => d.id === btn.dataset.docId);
        if (found) openDoctorProfile(found);
      });
    });

    if (window.MedMotion) {
      window.MedMotion.bindSpotlights(grid);
    }
  }

  searchInput.addEventListener("input", render);
  specSelect.addEventListener("change", render);
  resetBtn.addEventListener("click", () => {
    searchInput.value = "";
    specSelect.value = "";
    render();
  });

  render();

  /* Deep-link support from Home page */
  const params = new URLSearchParams(window.location.search);
  const docParam = params.get("doctor");
  if (docParam) {
    const found = doctors.find((d) => d.id === docParam);
    if (found) openDoctorProfile(found);
  }
});
