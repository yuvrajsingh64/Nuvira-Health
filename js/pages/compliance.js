/* =====================================================================
   js/pages/compliance.js
   ---------------------------------------------------------------------
   Renders statutory registrations, Patient Rights Charter, sample
   itemised bill breakdown, Grievance Officer, and FAQ accordion.
   ===================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  window.MedLayout.init("compliance");

  const cfg = window.HOSPITAL_CONFIG;
  const data = window.COMPLIANCE_DATA;
  const { escapeHtml, formatINR, icon, telHref } = window.MedUtils;

  const licensesBody = document.getElementById("licensesTableBody");
  if (licensesBody) {
    licensesBody.innerHTML = data.statutoryLicenses
      .map(
        (l) => `
        <tr>
          <td><strong>${escapeHtml(l.category)}</strong></td>
          <td class="small">${escapeHtml(l.authority)}</td>
          <td class="tabular small">${escapeHtml(l.referenceNo)}</td>
          <td class="small">${escapeHtml(l.validity)}</td>
          <td class="col-right"><span class="badge badge-success">${escapeHtml(l.status)}</span></td>
        </tr>
      `
      )
      .join("");
  }

  const rightsGrid = document.getElementById("patientRightsGrid");
  if (rightsGrid) {
    rightsGrid.innerHTML = data.patientRights
      .map(
        (r, i) => `
        <div class="card card-hover spotlight-card">
          <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:0.55rem;">
            <span class="badge badge-info tabular">0${i + 1}</span>
            <h3 style="margin:0;font-size:1rem;">${escapeHtml(r.title)}</h3>
          </div>
          <p class="small">${escapeHtml(r.text)}</p>
        </div>
      `
      )
      .join("");
  }

  const billBody = document.getElementById("sampleBillBody");
  const billTotal = document.getElementById("sampleBillTotal");
  if (billBody) {
    let total = 0;
    billBody.innerHTML = data.sampleItemisedBill
      .map((item) => {
        total += Number(item.amount) || 0;
        return `
          <tr>
            <td><strong>${escapeHtml(item.head)}</strong></td>
            <td class="small">${escapeHtml(item.item)}</td>
            <td class="small">${escapeHtml(item.qty)}</td>
            <td class="col-right tabular">${formatINR(item.amount)}</td>
          </tr>
        `;
      })
      .join("");
    if (billTotal) billTotal.textContent = formatINR(total);
  }

  const gCard = document.getElementById("grievanceCard");
  if (gCard) {
    const g = cfg.grievanceOfficer;
    gCard.innerHTML = `
      <div class="meta-row" style="margin-bottom:0.65rem;">
        <span class="meta-label">Officer Name</span>
        <span class="meta-value">${escapeHtml(g.name)}</span>
      </div>
      <div class="meta-row" style="margin-bottom:0.65rem;">
        <span class="meta-label">Designation</span>
        <span class="meta-value">${escapeHtml(g.designation)}</span>
      </div>
      <div class="meta-row" style="margin-bottom:0.65rem;">
        <span class="meta-label">Phone</span>
        <span class="meta-value tabular"><a href="${telHref(g.phone)}">${escapeHtml(g.phone)}</a></span>
      </div>
      <div class="meta-row" style="margin-bottom:0.65rem;">
        <span class="meta-label">Email</span>
        <span class="meta-value"><a href="mailto:${escapeHtml(g.email)}">${escapeHtml(g.email)}</a></span>
      </div>
      <div class="meta-row" style="margin-bottom:0.65rem;">
        <span class="meta-label">Office Hours</span>
        <span class="meta-value">${escapeHtml(g.officeHours)}</span>
      </div>
      <hr class="divider" style="margin:0.9rem 0;" />
      <p class="xs muted">${escapeHtml(g.responseTimeline)}</p>
    `;
  }

  const faqEl = document.getElementById("complianceFaq");
  if (faqEl) {
    faqEl.innerHTML = data.faqs
      .map(
        (faq, idx) => `
        <div class="accordion-item${idx === 0 ? " open" : ""}">
          <button type="button" class="accordion-trigger" aria-expanded="${idx === 0}">
            <span>${escapeHtml(faq.q)}</span>
            ${icon("chevronDown")}
          </button>
          <div class="accordion-panel-wrap">
            <div class="accordion-panel-inner">
              <div class="accordion-panel">${escapeHtml(faq.a)}</div>
            </div>
          </div>
        </div>
      `
      )
      .join("");

    faqEl.querySelectorAll(".accordion-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".accordion-item");
        const isOpen = item.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(isOpen));
      });
    });
  }

  if (window.MedMotion) {
    window.MedMotion.bindSpotlights();
  }
});
