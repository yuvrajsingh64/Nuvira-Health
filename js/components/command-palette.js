/* =====================================================================
   js/components/command-palette.js
   ---------------------------------------------------------------------
   Universal Ctrl+K Search Palette:
   Search any Doctor, Published Service Rate, Department, or Page
   from anywhere on the website instantly.
   ===================================================================== */

window.MedCommand = {
  mounted: false,
  shortcutBound: false,

  init() {
    this.ensureMounted();
    this.bindShortcut();
  },

  bindShortcut() {
    if (this.shortcutBound) return;
    this.shortcutBound = true;

    window.addEventListener(
      "keydown",
      (e) => {
        const key = String(e.key || "").toLowerCase();
        const isCmdK = (e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && key === "k";
        const tag = (e.target && e.target.tagName) || "";
        const isTyping = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (e.target && e.target.isContentEditable);
        const isSlash = !e.ctrlKey && !e.metaKey && !e.altKey && key === "/" && !isTyping;

        if (isCmdK || isSlash) {
          e.preventDefault();
          e.stopPropagation();
          this.ensureMounted();
          if (this.backdrop.classList.contains("open")) {
            if (isCmdK) this.close();
          } else {
            this.open();
          }
        } else if (key === "escape" && this.backdrop && this.backdrop.classList.contains("open")) {
          this.close();
        }
      },
      true
    );
  },

  ensureMounted() {
    if (this.mounted) return;
    this.mounted = true;

    const el = document.createElement("div");
    el.className = "cmd-backdrop";
    el.id = "cmdPalette";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-label", "Quick search portal");
    el.innerHTML = `
      <div class="cmd-dialog">
        <div class="cmd-input-row">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
          <input type="search" id="cmdSearchInput" class="cmd-input" placeholder="Search doctors, rates (CBC, ICU, X-Ray), or pages…" autocomplete="off" />
          <button type="button" class="modal-close" id="cmdCloseBtn" aria-label="Close search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="M6 6l12 12M18 6L6 18"/></svg>
          </button>
        </div>
        <div class="cmd-results" id="cmdResults"></div>
      </div>
    `;
    document.body.appendChild(el);

    this.backdrop = el;
    this.input = document.getElementById("cmdSearchInput");
    this.results = document.getElementById("cmdResults");

    el.addEventListener("click", (e) => {
      if (e.target === el) this.close();
    });
    document.getElementById("cmdCloseBtn").addEventListener("click", () => this.close());
    this.input.addEventListener("input", () => this.render(this.input.value));
    this.bindShortcut();
  },

  open() {
    this.ensureMounted();
    this.backdrop.classList.add("open");
    this.input.value = "";
    this.render("");
    setTimeout(() => this.input.focus(), 40);
  },

  close() {
    if (!this.backdrop) return;
    this.backdrop.classList.remove("open");
  },

  render(raw) {
    const q = String(raw || "").trim().toLowerCase();
    const { escapeHtml, formatINR } = window.MedUtils;
    const pages = window.HOSPITAL_CONFIG.navItems || [];
    const docs = window.DOCTORS_DATA || [];
    const rates = window.RATES_DATA || [];

    const matchedPages = pages.filter((p) => !q || p.label.toLowerCase().includes(q)).slice(0, 4);
    const matchedDocs = docs
      .filter((d) => !q || [d.name, d.speciality, d.qualification].join(" ").toLowerCase().includes(q))
      .slice(0, q ? 5 : 3);
    const matchedRates = rates
      .filter((r) => !q || [r.code, r.service, r.categoryLabel, r.department].join(" ").toLowerCase().includes(q))
      .slice(0, q ? 6 : 4);

    let html = "";
    if (matchedPages.length) {
      html += `<div class="cmd-group-label">Pages</div>`;
      html += matchedPages
        .map(
          (p) => `
          <a href="${escapeHtml(p.href)}" class="cmd-item">
            <div><strong>${escapeHtml(p.label)}</strong><span>Jump to page</span></div>
            <span class="badge badge-neutral">Page</span>
          </a>`
        )
        .join("");
    }
    if (matchedDocs.length) {
      html += `<div class="cmd-group-label">Doctors</div>`;
      html += matchedDocs
        .map(
          (d) => `
          <a href="doctors.html?doctor=${encodeURIComponent(d.id)}" class="cmd-item">
            <div><strong>${escapeHtml(d.name)}</strong><span>${escapeHtml(d.speciality)} · ${escapeHtml(d.opdDays)}</span></div>
            <span class="badge badge-teal tabular">${formatINR(d.consultationFee)}</span>
          </a>`
        )
        .join("");
    }
    if (matchedRates.length) {
      html += `<div class="cmd-group-label">Published Rates</div>`;
      html += matchedRates
        .map(
          (r) => `
          <a href="rates.html" class="cmd-item">
            <div><strong>${escapeHtml(r.service)}</strong><span>${escapeHtml(r.code)} · ${escapeHtml(r.categoryLabel)}</span></div>
            <span class="badge badge-info tabular">${formatINR(r.price)}</span>
          </a>`
        )
        .join("");
    }

    if (!html) {
      html = `<div style="padding:2rem;text-align:center;color:var(--color-text-muted);font-size:0.9rem;">No matching doctors, rates, or pages for "${escapeHtml(raw)}".</div>`;
    }
    this.results.innerHTML = html;
  }
};

/* Bind global Ctrl+K / Cmd+K / "/" shortcut immediately on page load */
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => window.MedCommand.init());
} else {
  window.MedCommand.init();
}
