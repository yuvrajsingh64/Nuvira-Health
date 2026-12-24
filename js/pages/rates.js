/* =====================================================================
   js/pages/rates.js
   ---------------------------------------------------------------------
   Published Service & Procedure Rate Card with category tabs, live
   search, price sorting, printable view, and CSV download.
   ===================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  window.MedLayout.init("rates");

  const cfg = window.HOSPITAL_CONFIG;
  const { escapeHtml, formatINR } = window.MedUtils;
  const categories = window.RATE_CATEGORIES;
  const rates = window.RATES_DATA;

  const tabsEl = document.getElementById("rateCategoryTabs");
  const tableBody = document.getElementById("ratesTableBody");
  const searchInput = document.getElementById("rateSearch");
  const sortSelect = document.getElementById("rateSort");
  const countEl = document.getElementById("rateCount");
  const printBtn = document.getElementById("printRatesBtn");
  const exportBtn = document.getElementById("exportRatesBtn");
  const metaEffective = document.getElementById("ratesEffectiveMeta");
  const printHeader = document.getElementById("printHospitalHeader");

  if (metaEffective) {
    metaEffective.textContent = `Effective: ${cfg.rateCardEffectiveDate} · ${cfg.rateCardRevision} · Reg. No.: ${cfg.registrationNumber}`;
  }
  if (printHeader) {
    printHeader.innerHTML = `
      <h2 style="margin:0 0 0.2rem;">${escapeHtml(cfg.name)}</h2>
      <p style="margin:0;font-size:10pt;">${escapeHtml(cfg.addressLine1)}, ${escapeHtml(cfg.addressLine2)}</p>
      <p style="margin:0.2rem 0 0;font-size:9.5pt;">Reg. No.: ${escapeHtml(cfg.registrationNumber)} | Effective: ${escapeHtml(cfg.rateCardEffectiveDate)} | Emergency: ${escapeHtml(cfg.phoneEmergency)}</p>
    `;
  }

  let activeCategory = "all";

  function renderTabs() {
    tabsEl.innerHTML = categories
      .map(
        (cat) => `
        <button type="button" class="tab-btn${cat.id === activeCategory ? " active" : ""}" data-cat="${escapeHtml(
          cat.id
        )}" aria-pressed="${cat.id === activeCategory}">
          ${escapeHtml(cat.label)}
        </button>
      `
      )
      .join("");

    tabsEl.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.cat;
        renderTabs();
        renderTable();
      });
    });
  }

  function getFilteredRows() {
    const query = searchInput.value.trim().toLowerCase();
    const filtered = rates.filter((row) => {
      const catMatch = activeCategory === "all" || row.category === activeCategory;
      const haystack = [row.code, row.service, row.department, row.categoryLabel, row.notes]
        .join(" ")
        .toLowerCase();
      return catMatch && (!query || haystack.includes(query));
    });

    const sort = sortSelect.value;
    if (sort === "price-asc") filtered.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") filtered.sort((a, b) => b.price - a.price);
    if (sort === "name-asc") filtered.sort((a, b) => a.service.localeCompare(b.service));
    return filtered;
  }

  function renderTable() {
    const rows = getFilteredRows();
    countEl.textContent = `Showing ${rows.length} of ${rates.length} published tariff items`;

    if (rows.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="5" style="text-align:center;padding:2.2rem;color:var(--color-text-muted);">
            No services match your search. Try another keyword or click "All Services".
          </td>
        </tr>
      `;
      return;
    }

    tableBody.innerHTML = rows
      .map(
        (r, idx) => `
        <tr class="animate-item" style="animation-delay:${Math.min(idx * 18, 280)}ms">
          <td class="tabular xs muted"><strong>${escapeHtml(r.code)}</strong></td>
          <td>
            <strong>${escapeHtml(r.service)}</strong>
            <span class="rate-sub">${escapeHtml(r.notes)}</span>
          </td>
          <td><span class="badge badge-neutral">${escapeHtml(r.categoryLabel)}</span></td>
          <td class="small">${escapeHtml(r.department)}</td>
          <td class="col-right">
            <span class="rate-price">${formatINR(r.price)}</span>
            <span class="rate-sub">${escapeHtml(r.unit)}</span>
          </td>
        </tr>
      `
      )
      .join("");
  }

  function downloadCsv() {
    const rows = getFilteredRows();
    const header = ["Code", "Service / Procedure", "Category", "Department", "Price (INR)", "Unit", "Notes"];
    const escapeCsv = (val) => `"${String(val ?? "").replace(/"/g, '""')}"`;
    const csvLines = [
      header.map(escapeCsv).join(","),
      ...rows.map((r) =>
        [r.code, r.service, r.categoryLabel, r.department, r.price, r.unit, r.notes]
          .map(escapeCsv)
          .join(",")
      )
    ];
    const blob = new Blob([csvLines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "hospital-rate-card.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  searchInput.addEventListener("input", renderTable);
  sortSelect.addEventListener("change", renderTable);
  printBtn.addEventListener("click", () => window.print());
  exportBtn.addEventListener("click", downloadCsv);

  renderTabs();
  renderTable();
});
