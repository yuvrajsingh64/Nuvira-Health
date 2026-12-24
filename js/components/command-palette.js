/* =====================================================================
   js/components/command-palette.js
   ---------------------------------------------------------------------
   Universal Full-Site Keyword Search Palette (Ctrl+K / Cmd+K / "/")
   Indexes every dataset across the website:
   - Pages & key sections (License, Pharmacist, Stock, QR, Contact, etc.)
   - Drug Licenses, License Name, Authority, GSTIN & Address
   - Registered Pharmacists & Safety Duties
   - Pharmacy Stock Inventory (SKU, name, batch, category, status, MRP)
   - Doctors Directory (name, qualification, speciality, reg. no., bio)
   - Published Service & Procedure Rates
   - Campus Wings / Floor Explorer
   - Departments, Bed Categories, Facilities & Insurance/TPA
   - Statutory Licences, Patient Rights Charter & FAQs
   - Hospital Contacts, Timings & Grievance Officer
   - Plus live visible text scan on the current page (with jump highlight)
   ===================================================================== */

window.MedCommand = {
  mounted: false,
  shortcutBound: false,
  activeIndex: -1,
  currentItems: [],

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
        const isTyping =
          tag === "INPUT" ||
          tag === "TEXTAREA" ||
          tag === "SELECT" ||
          (e.target && e.target.isContentEditable);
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
        } else if (this.backdrop && this.backdrop.classList.contains("open")) {
          if (key === "escape") {
            this.close();
          } else if (key === "arrowdown") {
            e.preventDefault();
            this.moveSelection(1);
          } else if (key === "arrowup") {
            e.preventDefault();
            this.moveSelection(-1);
          } else if (key === "enter" && this.activeIndex >= 0 && this.currentItems[this.activeIndex]) {
            e.preventDefault();
            this.activateItem(this.currentItems[this.activeIndex]);
          }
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
    el.setAttribute("aria-label", "Full-site keyword search");
    el.innerHTML = `
      <div class="cmd-dialog">
        <div class="cmd-input-row">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
          <input type="search" id="cmdSearchInput" class="cmd-input" placeholder="Search any keyword (doctor, medicine, license, QR, ICU, timing, phone…)" autocomplete="off" />
          <button type="button" class="modal-close" id="cmdCloseBtn" aria-label="Close search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="M6 6l12 12M18 6L6 18"/></svg>
          </button>
        </div>
        <div class="cmd-meta-bar">
          <span id="cmdResultMeta">Type any keyword to search the entire website</span>
          <span class="cmd-shortcuts">↑↓ Navigate · Enter Open · Esc Close</span>
        </div>
        <div class="cmd-results" id="cmdResults"></div>
      </div>
    `;
    document.body.appendChild(el);

    this.backdrop = el;
    this.input = document.getElementById("cmdSearchInput");
    this.results = document.getElementById("cmdResults");
    this.meta = document.getElementById("cmdResultMeta");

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

  moveSelection(delta) {
    const links = this.results.querySelectorAll(".cmd-item");
    if (!links.length) return;
    this.activeIndex = (this.activeIndex + delta + links.length) % links.length;
    links.forEach((el, idx) => {
      el.classList.toggle("selected", idx === this.activeIndex);
      if (idx === this.activeIndex) el.scrollIntoView({ block: "nearest" });
    });
  },

  activateItem(item) {
    if (item.targetEl) {
      this.close();
      item.targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
      item.targetEl.classList.add("search-jump-highlight");
      setTimeout(() => item.targetEl.classList.remove("search-jump-highlight"), 2200);
      return;
    }
    window.location.href = item.href;
  },

  buildIndex() {
    const { formatINR } = window.MedUtils;
    const entries = [];
    const cfg = window.HOSPITAL_CONFIG || {};
    const pharm = window.PHARMACY_DATA || {};

    /* 1. Core Pages & Direct Section Shortcuts */
    const staticPages = [
      { title: "Home", subtitle: "Overview, hero, campus explorer & cost estimator", href: "index.html", badge: "Page", group: "Pages & Sections", keywords: "home main overview hero landing" },
      { title: "Doctors Directory", subtitle: "Qualifications, registration numbers, timings & fees", href: "doctors.html", badge: "Page", group: "Pages & Sections", keywords: "doctors specialist physician opd appointment consultation fee" },
      { title: "Drug License Number", subtitle: "Form 20, Form 21 & Form 20B active drug licenses", href: "license.html#drug-license", badge: "License", group: "Pages & Sections", keywords: "drug license number fda retail wholesale form 20 21 20b" },
      { title: "License Name", subtitle: "Registered pharmacy name, authority & GSTIN", href: "license.html#license-name", badge: "License", group: "Pages & Sections", keywords: "license name firm pharmacy store gstin authority" },
      { title: "Registered License Address", subtitle: "Licensed premises location & hours", href: "license.html#address", badge: "License", group: "Pages & Sections", keywords: "license address location premises wing floor" },
      { title: "Pharmacist Description", subtitle: "Registered pharmacists, PCI reg. no., shifts & duties", href: "pharmacist.html", badge: "Page", group: "Pages & Sections", keywords: "pharmacist pharmacy pci bpharm dpharm mpharm cold chain shift duty" },
      { title: "Medicine Stock Update", subtitle: "Live availability: In Stock, Low Stock & Out of Stock", href: "stock.html", badge: "Page", group: "Pages & Sections", keywords: "stock update inventory medicine availability batch expiry mrp qty" },
      { title: "Website QR Code", subtitle: "Scannable QR standee, PNG download & custom URL", href: "qr.html", badge: "Page", group: "Pages & Sections", keywords: "qr code scan download print poster standee mobile" },
      { title: "Contact & OPD Request", subtitle: "Emergency helpline, address, visiting hours & form", href: "contact.html", badge: "Page", group: "Pages & Sections", keywords: "contact phone email call appointment opd emergency ambulance map directions" },
      { title: "Instant Cost Estimator", subtitle: "Estimate inpatient stay & common test costs", href: "index.html#estimator", badge: "Tool", group: "Pages & Sections", keywords: "estimator calculator cost budget stay room bill" },
      { title: "Campus Floor Explorer", subtitle: "Interactive Level G to Level 3 hospital tour", href: "index.html#wings", badge: "Explore", group: "Pages & Sections", keywords: "campus floor level wing tour architecture" },
      { title: "Published Rates & Tariffs", subtitle: "Full hospital rate card (direct URL)", href: "rates.html", badge: "Tariff", group: "Pages & Sections", keywords: "rates tariff price list charges card csv print" },
      { title: "Facilities & Bed Capacity", subtitle: "Departments, wards, ICU beds & TPA list", href: "facilities.html", badge: "Page", group: "Pages & Sections", keywords: "facilities beds wards icu ot department tpa insurance" },
      { title: "Compliance & Patient Rights", subtitle: "Licences, patient rights charter, itemised bill & FAQs", href: "compliance.html", badge: "Page", group: "Pages & Sections", keywords: "compliance rights billing sample invoice grievance faq" }
    ];
    entries.push(...staticPages);

    /* 2. Pharmacy License Details */
    if (pharm.license) {
      const lic = pharm.license;
      (lic.drugLicenseNumbers || []).forEach((l) => {
        entries.push({
          title: `${l.form}`,
          subtitle: `${l.number} · Valid upto ${l.validUpto}`,
          href: "license.html#drug-license",
          badge: l.status,
          badgeClass: "badge-success",
          group: "Drug License & Pharmacy",
          keywords: `${l.form} ${l.number} ${l.validUpto} drug license fda`
        });
      });
      entries.push({
        title: lic.licenseName,
        subtitle: `${lic.firmType} · GSTIN: ${lic.gstNumber}`,
        href: "license.html#license-name",
        badge: "License Name",
        badgeClass: "badge-teal",
        group: "Drug License & Pharmacy",
        keywords: `${lic.licenseName} ${lic.firmType} ${lic.issuingAuthority} ${lic.gstNumber} ${lic.addressLine1} ${lic.addressLine2}`
      });
    }

    /* 3. Pharmacists & Duties */
    (pharm.pharmacists || []).forEach((p) => {
      entries.push({
        title: p.name,
        subtitle: `${p.role} · ${p.qualification} · ${p.shift}`,
        href: "pharmacist.html",
        badge: "Pharmacist",
        badgeClass: "badge-teal",
        group: "Pharmacists",
        keywords: `${p.name} ${p.role} ${p.qualification} ${p.regNumber} ${p.shift} ${p.description} ${(p.languages || []).join(" ")}`
      });
    });
    (pharm.pharmacistDuties || []).forEach((duty) => {
      entries.push({
        title: duty,
        subtitle: "Pharmacist Responsibility & Safety Check",
        href: "pharmacist.html",
        badge: "Duty",
        badgeClass: "badge-neutral",
        group: "Pharmacists",
        keywords: duty
      });
    });

    /* 4. Stock Inventory Items */
    const statusBadge = {
      "in-stock": { label: "In Stock", cls: "badge-success" },
      "low-stock": { label: "Low Stock", cls: "badge-warning" },
      "out-of-stock": { label: "Out of Stock", cls: "badge-out" }
    };
    (pharm.stockItems || []).forEach((item) => {
      const st = statusBadge[item.status] || statusBadge["in-stock"];
      entries.push({
        title: `${item.name} (${item.pack})`,
        subtitle: `${item.sku} · ${item.category} · Batch ${item.batch} · Exp ${item.expiry} · ${item.qty} packs · MRP ${formatINR(item.mrp)}`,
        href: "stock.html",
        badge: st.label,
        badgeClass: st.cls,
        group: "Medicine Stock",
        keywords: `${item.sku} ${item.name} ${item.category} ${item.batch} ${item.expiry} ${item.status} ${st.label} medicine stock`
      });
    });

    /* 5. Doctors */
    (window.DOCTORS_DATA || []).forEach((d) => {
      entries.push({
        title: d.name,
        subtitle: `${d.speciality} · ${d.qualification} · ${d.opdDays} (${d.opdTimings})`,
        href: `doctors.html?doctor=${encodeURIComponent(d.id)}`,
        badge: formatINR(d.consultationFee),
        badgeClass: "badge-teal",
        group: "Doctors",
        keywords: `${d.name} ${d.speciality} ${d.qualification} ${d.department} ${d.regNumber} ${d.roomNumber} ${d.bio} ${(d.languages || []).join(" ")} doctor`
      });
    });

    /* 6. Service & Procedure Rates */
    (window.RATES_DATA || []).forEach((r) => {
      entries.push({
        title: r.service,
        subtitle: `${r.code} · ${r.categoryLabel} · ${r.notes}`,
        href: "rates.html",
        badge: formatINR(r.price),
        badgeClass: "badge-info",
        group: "Rates & Tariffs",
        keywords: `${r.code} ${r.service} ${r.categoryLabel} ${r.department} ${r.unit} ${r.notes} ${r.price}`
      });
    });

    /* 7. Hospital Contacts & Timings */
    if (cfg.phoneEmergency) {
      entries.push(
        { title: `Emergency Helpline: ${cfg.phoneEmergency}`, subtitle: cfg.emergencyHours, href: "contact.html", badge: "24×7", badgeClass: "badge-emergency", group: "Contacts & Info", keywords: `emergency helpline casualty ambulance trauma ${cfg.phoneEmergency} ${cfg.phoneAmbulance}` },
        { title: `Reception / OPD: ${cfg.phoneReception}`, subtitle: cfg.opdHours, href: "contact.html", badge: "OPD", badgeClass: "badge-neutral", group: "Contacts & Info", keywords: `reception opd timing hours appointment phone ${cfg.phoneReception} ${cfg.phoneAppointment} ${cfg.opdHours}` },
        { title: cfg.emailGeneral, subtitle: `Billing: ${cfg.emailBilling}`, href: "contact.html", badge: "Email", badgeClass: "badge-neutral", group: "Contacts & Info", keywords: `email mail contact billing ${cfg.emailGeneral} ${cfg.emailBilling} ${cfg.addressLine1} ${cfg.addressLine2}` }
      );
      if (cfg.grievanceOfficer) {
        entries.push({
          title: `Grievance Officer: ${cfg.grievanceOfficer.name}`,
          subtitle: `${cfg.grievanceOfficer.phone} · ${cfg.grievanceOfficer.officeHours}`,
          href: "compliance.html#grievance",
          badge: "Helpdesk",
          badgeClass: "badge-info",
          group: "Contacts & Info",
          keywords: `grievance complaint feedback officer ${cfg.grievanceOfficer.name} ${cfg.grievanceOfficer.phone} ${cfg.grievanceOfficer.email}`
        });
      }
    }

    /* 8. Campus Wings */
    (window.WINGS_DATA || []).forEach((w) => {
      entries.push({
        title: `${w.level}: ${w.shortTitle}`,
        subtitle: w.title,
        href: "index.html#wings",
        badge: w.badge,
        badgeClass: "badge-neutral",
        group: "Campus Wings",
        keywords: `${w.level} ${w.shortTitle} ${w.title} ${w.description} ${(w.highlights || []).join(" ")}`
      });
    });

    /* 9. Facilities, Departments, Beds & TPAs */
    const fac = window.FACILITIES_DATA || {};
    (fac.departments || []).forEach((dep) => {
      entries.push({
        title: dep.name,
        subtitle: `${dep.availability} · ${dep.description}`,
        href: "facilities.html",
        badge: "Department",
        badgeClass: "badge-neutral",
        group: "Facilities & Services",
        keywords: `${dep.name} ${dep.availability} ${dep.description} department`
      });
    });
    (fac.bedBreakdown || []).forEach((b) => {
      entries.push({
        title: `${b.type} (${b.count} beds)`,
        subtitle: b.facilities,
        href: "facilities.html",
        badge: "Beds",
        badgeClass: "badge-neutral",
        group: "Facilities & Services",
        keywords: `${b.type} ${b.facilities} beds room ward`
      });
    });
    (fac.coreFacilities || []).forEach((f) => {
      entries.push({
        title: f.title,
        subtitle: f.details,
        href: "facilities.html",
        badge: "Facility",
        badgeClass: "badge-neutral",
        group: "Facilities & Services",
        keywords: `${f.title} ${f.details}`
      });
    });
    (fac.tpaPartners || []).forEach((tpa) => {
      entries.push({
        title: tpa,
        subtitle: "Cashless Insurance / TPA Desk",
        href: "facilities.html#tpa",
        badge: "TPA",
        badgeClass: "badge-info",
        group: "Facilities & Services",
        keywords: `${tpa} insurance cashless tpa`
      });
    });

    /* 10. Compliance, Patient Rights & FAQs */
    const comp = window.COMPLIANCE_DATA || {};
    (comp.statutoryLicenses || []).forEach((l) => {
      entries.push({
        title: l.category,
        subtitle: `${l.authority} · ${l.referenceNo}`,
        href: "compliance.html",
        badge: l.status,
        badgeClass: "badge-success",
        group: "Compliance & Rights",
        keywords: `${l.category} ${l.authority} ${l.referenceNo} ${l.validity}`
      });
    });
    (comp.patientRights || []).forEach((r) => {
      entries.push({
        title: r.title,
        subtitle: r.text,
        href: "compliance.html#rights",
        badge: "Right",
        badgeClass: "badge-teal",
        group: "Compliance & Rights",
        keywords: `${r.title} ${r.text} patient right`
      });
    });
    (comp.faqs || []).forEach((faq) => {
      entries.push({
        title: faq.q,
        subtitle: faq.a,
        href: "compliance.html",
        badge: "FAQ",
        badgeClass: "badge-neutral",
        group: "Compliance & Rights",
        keywords: `${faq.q} ${faq.a} faq question`
      });
    });

    return entries;
  },

  findOnCurrentPage(tokens) {
    const main = document.getElementById("main-content");
    if (!main || !tokens.length) return [];
    const results = [];
    const seen = new Set();
    const candidates = main.querySelectorAll("h1, h2, h3, h4, p, td, li");
    for (const el of candidates) {
      const text = (el.textContent || "").replace(/\s+/g, " ").trim();
      if (text.length < 4 || text.length > 220) continue;
      const lower = text.toLowerCase();
      if (!tokens.every((t) => lower.includes(t))) continue;
      const sig = lower.slice(0, 80);
      if (seen.has(sig)) continue;
      seen.add(sig);
      results.push({
        title: text.length > 76 ? text.slice(0, 76) + "…" : text,
        subtitle: "Jump to this text on current page",
        href: "#",
        targetEl: el,
        badge: "On Page",
        badgeClass: "badge-teal",
        group: "Matches on This Page"
      });
      if (results.length >= 5) break;
    }
    return results;
  },

  highlight(text, tokens) {
    const { escapeHtml } = window.MedUtils;
    let out = escapeHtml(text);
    if (!tokens.length) return out;
    tokens.forEach((tok) => {
      if (tok.length < 2) return;
      const safe = tok.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      out = out.replace(new RegExp(`(${safe})`, "gi"), `<mark class="cmd-hl">$1</mark>`);
    });
    return out;
  },

  render(raw) {
    const q = String(raw || "").trim().toLowerCase();
    const tokens = q.split(/\s+/).filter(Boolean);
    const { escapeHtml } = window.MedUtils;
    const all = this.buildIndex();

    let matches;
    if (!tokens.length) {
      matches = all.filter((item) =>
        ["Pages & Sections", "Drug License & Pharmacy", "Doctors"].includes(item.group)
      ).slice(0, 10);
      this.meta.textContent = `Indexed ${all.length} searchable records across the site`;
    } else {
      matches = all
        .map((item) => {
          const titleLower = item.title.toLowerCase();
          const subLower = (item.subtitle || "").toLowerCase();
          const kwLower = (item.keywords || "").toLowerCase();
          const blob = `${titleLower} ${subLower} ${kwLower}`;
          if (!tokens.every((t) => blob.includes(t))) return null;
          let score = 0;
          tokens.forEach((t) => {
            if (titleLower.startsWith(t)) score += 10;
            if (titleLower.includes(t)) score += 6;
            if (subLower.includes(t)) score += 3;
            if (kwLower.includes(t)) score += 1;
          });
          return { item, score };
        })
        .filter(Boolean)
        .sort((a, b) => b.score - a.score)
        .map((x) => x.item)
        .slice(0, 24);

      const pageMatches = this.findOnCurrentPage(tokens);
      if (pageMatches.length) {
        matches = [...matches, ...pageMatches];
      }

      this.meta.textContent = `${matches.length} result${matches.length === 1 ? "" : "s"} for "${raw.trim()}"`;
    }

    this.currentItems = matches;
    this.activeIndex = matches.length ? 0 : -1;

    if (!matches.length) {
      this.results.innerHTML = `<div style="padding:2rem;text-align:center;color:var(--color-text-muted);font-size:0.9rem;">No results found for "<strong>${escapeHtml(raw)}</strong>". Try keywords like <em>Paracetamol</em>, <em>License</em>, <em>Pharmacist</em>, <em>Cardiology</em>, <em>QR</em>, or <em>ICU</em>.</div>`;
      return;
    }

    const grouped = new Map();
    matches.forEach((item, idx) => {
      const g = item.group || "Results";
      if (!grouped.has(g)) grouped.set(g, []);
      grouped.get(g).push({ item, idx });
    });

    let html = "";
    grouped.forEach((list, groupName) => {
      html += `<div class="cmd-group-label">${escapeHtml(groupName)}</div>`;
      html += list
        .map(
          ({ item, idx }) => `
          <a href="${escapeHtml(item.href)}" class="cmd-item${idx === 0 ? " selected" : ""}" data-cmd-idx="${idx}">
            <div style="min-width:0;">
              <strong>${this.highlight(item.title, tokens)}</strong>
              <span style="display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden;">${this.highlight(item.subtitle || "", tokens)}</span>
            </div>
            <span class="badge ${escapeHtml(item.badgeClass || "badge-neutral")} tabular" style="flex-shrink:0;">${escapeHtml(item.badge || "")}</span>
          </a>`
        )
        .join("");
    });

    this.results.innerHTML = html;
    this.results.querySelectorAll("[data-cmd-idx]").forEach((el) => {
      el.addEventListener("click", (e) => {
        const idx = Number(el.dataset.cmdIdx);
        const item = this.currentItems[idx];
        if (item && item.targetEl) {
          e.preventDefault();
          this.activateItem(item);
        }
      });
      el.addEventListener("mouseenter", () => {
        this.activeIndex = Number(el.dataset.cmdIdx);
        this.results.querySelectorAll(".cmd-item").forEach((x, i) => x.classList.toggle("selected", i === this.activeIndex));
      });
    });
  }
};

/* Bind global Ctrl+K / Cmd+K / "/" shortcut immediately on page load */
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => window.MedCommand.init());
} else {
  window.MedCommand.init();
}
