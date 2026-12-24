/* =====================================================================
   js/pages/home.js
   ---------------------------------------------------------------------
   Renders dynamic content on index.html from config & data files.
   ===================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  window.MedLayout.init("home");

  const cfg = window.HOSPITAL_CONFIG;
  const { escapeHtml, formatINR, icon, telHref } = window.MedUtils;

  /* Hero copy & hospital metadata */
  const heroDesc = document.getElementById("heroDesc");
  const heroReg = document.getElementById("heroReg");
  const heroBeds = document.getElementById("heroBeds");
  const heroIcu = document.getElementById("heroIcu");
  const heroDocs = document.getElementById("heroDocs");
  const heroRateBadge = document.getElementById("heroRateBadge");
  const heroEmergencyLink = document.getElementById("heroEmergencyLink");
  const bentoLastUpdated = document.getElementById("bentoLastUpdated");
  const bentoEmergencyCall = document.getElementById("bentoEmergencyCall");

  if (heroDesc) heroDesc.textContent = cfg.heroDescription;
  if (heroReg) heroReg.textContent = "Reg. No.: " + cfg.registrationNumber;
  if (heroRateBadge) heroRateBadge.textContent = "Effective " + cfg.rateCardEffectiveDate;
  if (bentoLastUpdated) bentoLastUpdated.textContent = "Updated " + cfg.lastUpdated;
  if (heroBeds) {
    heroBeds.dataset.countTo = String(cfg.bedCount);
    heroBeds.dataset.countSuffix = "+";
    heroBeds.textContent = cfg.bedCount + "+";
  }
  if (heroIcu) {
    heroIcu.dataset.countTo = String(cfg.icuBedCount);
    heroIcu.textContent = String(cfg.icuBedCount);
  }
  if (heroDocs) {
    heroDocs.dataset.countTo = String(window.DOCTORS_DATA.length);
    heroDocs.textContent = String(window.DOCTORS_DATA.length);
  }
  if (heroEmergencyLink) {
    heroEmergencyLink.href = telHref(cfg.phoneEmergency);
    heroEmergencyLink.querySelector("span").textContent = "Emergency: " + cfg.phoneEmergency;
  }
  if (bentoEmergencyCall) {
    bentoEmergencyCall.href = telHref(cfg.phoneEmergency);
    bentoEmergencyCall.textContent = "Call " + cfg.phoneEmergency;
  }

  /* Featured Doctors Preview (first 3 doctors) */
  const doctorsPreview = document.getElementById("homeDoctorsPreview");
  if (doctorsPreview) {
    doctorsPreview.innerHTML = window.DOCTORS_DATA.slice(0, 3)
      .map(
        (doc) => `
        <article class="card card-hover spotlight-card doctor-card">
          <div class="doctor-top">
            <div class="doctor-avatar" aria-hidden="true">${escapeHtml(doc.initials)}</div>
            <div>
              <h3 class="doctor-name">${escapeHtml(doc.name)}</h3>
              <div class="doctor-spec">${escapeHtml(doc.speciality)}</div>
            </div>
          </div>
          <p class="small muted">${escapeHtml(doc.qualification)}</p>
          <div class="doctor-meta">
            <div class="meta-row">
              <span class="meta-label">Registration</span>
              <span class="meta-value tabular">${escapeHtml(doc.regNumber)}</span>
            </div>
            <div class="meta-row">
              <span class="meta-label">OPD Schedule</span>
              <span class="meta-value">${escapeHtml(doc.opdDays)}</span>
            </div>
            <div class="meta-row">
              <span class="meta-label">Timings</span>
              <span class="meta-value">${escapeHtml(doc.opdTimings)}</span>
            </div>
          </div>
          <div class="doctor-footer">
            <div>
              <span class="xs muted">Consultation</span>
              <div class="fee-amount tabular">${formatINR(doc.consultationFee)}</div>
            </div>
            <a href="doctors.html?doctor=${encodeURIComponent(doc.id)}" class="btn btn-soft btn-sm">
              View Profile
            </a>
          </div>
        </article>
      `
      )
      .join("");
  }

  /* Key Published Rates Snapshot */
  const ratesPreview = document.getElementById("homeRatesPreview");
  const ratesMeta = document.getElementById("homeRatesEffective");
  if (ratesMeta) {
    ratesMeta.textContent = `Effective ${cfg.rateCardEffectiveDate} · ${cfg.rateCardRevision}`;
  }
  if (ratesPreview) {
    const pickCodes = ["OPD-001", "OPD-002", "LAB-101", "IMG-201", "IMG-203", "IPD-301", "IPD-303", "IPD-304", "EMG-501"];
    const sampleRates = window.RATES_DATA.filter((r) => pickCodes.includes(r.code));
    ratesPreview.innerHTML = sampleRates
      .map(
        (r) => `
        <tr>
          <td>
            <strong>${escapeHtml(r.service)}</strong>
            <span class="rate-sub">${escapeHtml(r.notes)}</span>
          </td>
          <td><span class="badge badge-neutral">${escapeHtml(r.categoryLabel)}</span></td>
          <td class="col-right">
            <span class="rate-price">${formatINR(r.price)}</span>
            <span class="rate-sub">${escapeHtml(r.unit)}</span>
          </td>
        </tr>
      `
      )
      .join("");
  }

  /* Core Facilities Preview (6 cards) */
  const facilitiesPreview = document.getElementById("homeFacilitiesPreview");
  if (facilitiesPreview) {
    facilitiesPreview.innerHTML = window.FACILITIES_DATA.coreFacilities.slice(0, 6)
      .map(
        (f) => `
        <div class="card card-hover spotlight-card">
          <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:0.55rem;">
            <span class="icon-box icon-box-teal">${icon("check")}</span>
            <h3 style="font-size:1rem;margin:0;">${escapeHtml(f.title)}</h3>
          </div>
          <p class="small">${escapeHtml(f.details)}</p>
        </div>
      `
      )
      .join("");
  }

  if (window.MedMotion) {
    window.MedMotion.bindSpotlights();
    window.MedMotion.observeCounters();
  }
});
