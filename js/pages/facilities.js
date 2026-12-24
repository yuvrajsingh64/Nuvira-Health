/* =====================================================================
   js/pages/facilities.js
   ---------------------------------------------------------------------
   Renders capacity summary, departments, bed breakdown, core
   facilities, and TPA / Insurance partner list.
   ===================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  window.MedLayout.init("facilities");

  const data = window.FACILITIES_DATA;
  const { escapeHtml, icon } = window.MedUtils;

  const capEl = document.getElementById("capacitySummary");
  if (capEl) {
    capEl.innerHTML = data.capacitySummary
      .map(
        (s) => `
        <div class="stat-card">
          <div class="stat-value tabular">${escapeHtml(s.value)}</div>
          <div class="stat-label">${escapeHtml(s.label)}</div>
        </div>
      `
      )
      .join("");
  }

  const deptEl = document.getElementById("departmentsGrid");
  if (deptEl) {
    deptEl.innerHTML = data.departments
      .map(
        (d) => `
        <article class="card card-hover spotlight-card">
          <div class="card-header">
            <span class="icon-box${d.icon === "alert" ? " icon-box-emergency" : ""}">${icon(d.icon)}</span>
            <span class="badge ${d.icon === "alert" ? "badge-emergency" : "badge-teal"}">${escapeHtml(
          d.availability
        )}</span>
          </div>
          <h3>${escapeHtml(d.name)}</h3>
          <p class="small">${escapeHtml(d.description)}</p>
        </article>
      `
      )
      .join("");
  }

  const bedBody = document.getElementById("bedBreakdownBody");
  if (bedBody) {
    bedBody.innerHTML = data.bedBreakdown
      .map(
        (b) => `
        <tr>
          <td><strong>${escapeHtml(b.type)}</strong></td>
          <td class="col-right tabular"><strong>${escapeHtml(b.count)} beds</strong></td>
          <td class="small">${escapeHtml(b.facilities)}</td>
        </tr>
      `
      )
      .join("");
  }

  const coreEl = document.getElementById("coreFacilitiesGrid");
  if (coreEl) {
    coreEl.innerHTML = data.coreFacilities
      .map(
        (f) => `
        <div class="card card-hover spotlight-card">
          <div style="display:flex;align-items:center;gap:0.7rem;margin-bottom:0.5rem;">
            <span class="icon-box icon-box-teal">${icon("check")}</span>
            <h4 style="margin:0;font-size:1rem;">${escapeHtml(f.title)}</h4>
          </div>
          <p class="small">${escapeHtml(f.details)}</p>
        </div>
      `
      )
      .join("");
  }

  const tpaList = document.getElementById("tpaChips");
  if (tpaList) {
    tpaList.innerHTML = data.tpaPartners
      .map((name) => `<span class="chip">${escapeHtml(name)}</span>`)
      .join("");
  }

  const tpaNote = document.getElementById("tpaNote");
  if (tpaNote) {
    tpaNote.textContent = data.tpaNote;
  }

  if (window.MedMotion) {
    window.MedMotion.bindSpotlights();
  }
});
