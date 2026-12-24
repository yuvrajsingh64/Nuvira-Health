/* =====================================================================
   js/pages/pharmacy.js
   ---------------------------------------------------------------------
   Shared renderer for:
   - license.html     (Drug License Numbers, License Name & Address)
   - pharmacist.html  (Pharmacist Profiles, Reg. No. & Duties)
   - stock.html       (Live Searchable Medicine Stock Update Table)
   - qr.html          (Scannable Website QR, Copy Link, Print & Preview)
   ===================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const pageId = document.body.dataset.page || "home";
  window.MedLayout.init(pageId);

  const data = window.PHARMACY_DATA;
  const { escapeHtml, formatINR, icon } = window.MedUtils;

  /* ---------- 1. LICENSE PAGE ---------- */
  if (pageId === "license") {
    const lic = data.license;
    const drugBody = document.getElementById("drugLicenseTableBody");
    if (drugBody) {
      drugBody.innerHTML = lic.drugLicenseNumbers
        .map(
          (row) => `
          <tr>
            <td><strong>${escapeHtml(row.form)}</strong></td>
            <td class="tabular"><strong>${escapeHtml(row.number)}</strong></td>
            <td class="small">${escapeHtml(row.validUpto)}</td>
            <td class="col-right"><span class="badge badge-success">${escapeHtml(row.status)}</span></td>
          </tr>`
        )
        .join("");
    }

    const nameEl = document.getElementById("licenseNameValue");
    const typeEl = document.getElementById("licenseTypeValue");
    const authEl = document.getElementById("licenseAuthorityValue");
    const gstEl = document.getElementById("licenseGstValue");
    const addrEl = document.getElementById("licenseAddressValue");
    const hrsEl = document.getElementById("licenseHoursValue");

    if (nameEl) nameEl.textContent = lic.licenseName;
    if (typeEl) typeEl.textContent = lic.firmType;
    if (authEl) authEl.textContent = lic.issuingAuthority;
    if (gstEl) gstEl.textContent = lic.gstNumber;
    if (addrEl) addrEl.textContent = `${lic.addressLine1}, ${lic.addressLine2}`;
    if (hrsEl) hrsEl.textContent = lic.displayHours;
  }

  /* ---------- 2. PHARMACIST PAGE ---------- */
  if (pageId === "pharmacist") {
    const grid = document.getElementById("pharmacistGrid");
    if (grid) {
      grid.innerHTML = data.pharmacists
        .map(
          (p) => `
          <article class="card card-hover spotlight-card doctor-card">
            <div class="doctor-top">
              <div class="doctor-avatar" aria-hidden="true">${escapeHtml(p.initials)}</div>
              <div>
                <h3 class="doctor-name">${escapeHtml(p.name)}</h3>
                <div class="doctor-spec">${escapeHtml(p.role)}</div>
              </div>
            </div>
            <p class="small muted">${escapeHtml(p.qualification)}</p>
            <p class="small" style="margin-top:0.55rem;">${escapeHtml(p.description)}</p>
            <div class="doctor-meta">
              <div class="meta-row">
                <span class="meta-label">Registration No.</span>
                <span class="meta-value tabular">${escapeHtml(p.regNumber)}</span>
              </div>
              <div class="meta-row">
                <span class="meta-label">Experience</span>
                <span class="meta-value">${p.experienceYears} years</span>
              </div>
              <div class="meta-row">
                <span class="meta-label">Duty Shift</span>
                <span class="meta-value">${escapeHtml(p.shift)}</span>
              </div>
              <div class="meta-row">
                <span class="meta-label">Languages</span>
                <span class="meta-value">${escapeHtml(p.languages.join(", "))}</span>
              </div>
            </div>
          </article>`
        )
        .join("");
    }

    const dutiesList = document.getElementById("pharmacistDutiesList");
    if (dutiesList) {
      dutiesList.innerHTML = data.pharmacistDuties
        .map((d) => `<li>${icon("check")}<span>${escapeHtml(d)}</span></li>`)
        .join("");
    }
  }

  /* ---------- 3. STOCK UPDATE PAGE ---------- */
  if (pageId === "stock") {
    const items = data.stockItems;
    const updatedEl = document.getElementById("stockUpdatedLabel");
    if (updatedEl) updatedEl.textContent = "Last Stock Update: " + data.lastStockUpdated;

    const total = items.length;
    const inStock = items.filter((i) => i.status === "in-stock").length;
    const lowStock = items.filter((i) => i.status === "low-stock").length;
    const outStock = items.filter((i) => i.status === "out-of-stock").length;

    const kpiRoot = document.getElementById("stockKpiGrid");
    if (kpiRoot) {
      kpiRoot.innerHTML = `
        <div class="stat-card"><div class="stat-value tabular">${total}</div><div class="stat-label">Tracked Items</div></div>
        <div class="stat-card"><div class="stat-value tabular" style="color:var(--color-success);">${inStock}</div><div class="stat-label">In Stock</div></div>
        <div class="stat-card"><div class="stat-value tabular" style="color:var(--color-warning);">${lowStock}</div><div class="stat-label">Low Stock Alert</div></div>
        <div class="stat-card"><div class="stat-value tabular" style="color:var(--color-emergency);">${outStock}</div><div class="stat-label">Out of Stock</div></div>
      `;
    }

    const tabsEl = document.getElementById("stockStatusTabs");
    const catSelect = document.getElementById("stockCategoryFilter");
    const searchInput = document.getElementById("stockSearch");
    const tbody = document.getElementById("stockTableBody");
    const countEl = document.getElementById("stockCountLabel");

    const cats = Array.from(new Set(items.map((i) => i.category))).sort();
    cats.forEach((c) => {
      const opt = document.createElement("option");
      opt.value = c;
      opt.textContent = c;
      catSelect.appendChild(opt);
    });

    let activeStatus = "all";
    const statusMap = {
      "in-stock": { label: "In Stock", cls: "badge-success" },
      "low-stock": { label: "Low Stock", cls: "badge-warning" },
      "out-of-stock": { label: "Out of Stock", cls: "badge-out" }
    };

    const renderTabs = () => {
      const tabDefs = [
        { id: "all", label: "All Items" },
        { id: "in-stock", label: "In Stock" },
        { id: "low-stock", label: "Low Stock" },
        { id: "out-of-stock", label: "Out of Stock" }
      ];
      tabsEl.innerHTML = tabDefs
        .map(
          (t) =>
            `<button type="button" class="tab-btn${t.id === activeStatus ? " active" : ""}" data-status="${t.id}">${escapeHtml(t.label)}</button>`
        )
        .join("");
      tabsEl.querySelectorAll("[data-status]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeStatus = btn.dataset.status;
          renderTabs();
          renderTable();
        });
      });
    };

    const renderTable = () => {
      const q = searchInput.value.trim().toLowerCase();
      const cat = catSelect.value;
      const rows = items.filter((item) => {
        const stOk = activeStatus === "all" || item.status === activeStatus;
        const catOk = !cat || item.category === cat;
        const textOk = !q || [item.sku, item.name, item.category, item.batch].join(" ").toLowerCase().includes(q);
        return stOk && catOk && textOk;
      });

      countEl.textContent = `Showing ${rows.length} of ${items.length} inventory items`;
      if (!rows.length) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:2rem;color:var(--color-text-muted);">No matching stock items found.</td></tr>`;
        return;
      }

      tbody.innerHTML = rows
        .map((r) => {
          const st = statusMap[r.status] || statusMap["in-stock"];
          return `
            <tr class="animate-item">
              <td class="tabular xs muted"><strong>${escapeHtml(r.sku)}</strong></td>
              <td><strong>${escapeHtml(r.name)}</strong><span class="rate-sub">Pack: ${escapeHtml(r.pack)}</span></td>
              <td class="small">${escapeHtml(r.category)}</td>
              <td class="tabular small">${escapeHtml(r.batch)}</td>
              <td class="tabular small">${escapeHtml(r.expiry)}</td>
              <td class="col-right tabular"><strong>${formatINR(r.mrp)}</strong></td>
              <td class="col-right">
                <span class="badge ${st.cls}">${st.label}</span>
                <span class="rate-sub tabular">${r.qty} packs</span>
              </td>
            </tr>`;
        })
        .join("");
    };

    searchInput.addEventListener("input", renderTable);
    catSelect.addEventListener("change", renderTable);
    renderTabs();
    renderTable();
  }

  /* ---------- 4. WEBSITE QR PAGE ---------- */
  if (pageId === "qr") {
    const qr = data.qr;
    const urlText = document.getElementById("qrWebsiteUrl");
    const copyBtn = document.getElementById("qrCopyBtn");
    const customInput = document.getElementById("qrCustomUrl");
    const genBtn = document.getElementById("qrGenerateBtn");
    const imgEl = document.getElementById("qrCodeImg");
    const dlLink = document.getElementById("qrDownloadLink");

    if (urlText) urlText.textContent = qr.websiteUrl;
    if (customInput) customInput.value = qr.websiteUrl;

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const value = (urlText && urlText.textContent) || qr.websiteUrl;
        try {
          await navigator.clipboard.writeText(value);
          copyBtn.textContent = "Copied Link!";
          setTimeout(() => (copyBtn.textContent = "Copy Website URL"), 2000);
        } catch (_) {
          copyBtn.textContent = value;
        }
      });
    }

    if (genBtn && customInput && imgEl) {
      genBtn.addEventListener("click", () => {
        const val = customInput.value.trim();
        if (!/^https?:\/\//i.test(val)) return;
        const apiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=512x512&margin=16&color=074452&bgcolor=ffffff&data=${encodeURIComponent(val)}`;
        imgEl.src = apiUrl;
        if (urlText) urlText.textContent = val;
        if (dlLink) dlLink.href = apiUrl;
      });
    }
  }
});
