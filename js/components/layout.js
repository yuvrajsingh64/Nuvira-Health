/* =====================================================================
   js/components/layout.js
   ---------------------------------------------------------------------
   Renders the shared Emergency Bar, Sticky Header, Mobile Drawer,
   and Footer on every page using data from js/config/hospital.js.
   ===================================================================== */

window.MedLayout = {
  init(activePageId) {
    const cfg = window.HOSPITAL_CONFIG;
    const { escapeHtml, icon, telHref } = window.MedUtils;

    const topRoot = document.getElementById("site-top");
    if (topRoot) {
      const navLinksHtml = cfg.navItems
        .map(
          (item) =>
            `<a href="${escapeHtml(item.href)}" class="nav-link${
              item.id === activePageId ? " active" : ""
            }"${item.id === activePageId ? ' aria-current="page"' : ""}>${escapeHtml(
              item.label
            )}</a>`
        )
        .join("");

      topRoot.innerHTML = `
        <a href="#main-content" class="skip-link">Skip to main content</a>
        <div class="emergency-bar">
          <div class="container emergency-bar-inner">
            <div class="emergency-bar-group">
              <span class="emergency-bar-item">
                <span class="pulse-dot" aria-hidden="true"></span>
                <span>24×7 Emergency:</span>
                <a href="${telHref(cfg.phoneEmergency)}" class="tabular">${escapeHtml(
        cfg.phoneEmergency
      )}</a>
              </span>
              <span class="emergency-bar-item hide-mobile">
                ${icon("phone")}
                <span>Ambulance:</span>
                <a href="${telHref(cfg.phoneAmbulance)}" class="tabular">${escapeHtml(
        cfg.phoneAmbulance
      )}</a>
              </span>
            </div>
            <div class="emergency-bar-group hide-mobile">
              <span class="emergency-bar-item">
                ${icon("clock")}
                <span>OPD: ${escapeHtml(cfg.opdHours)}</span>
              </span>
            </div>
          </div>
        </div>

        <header class="site-header">
          <div class="container header-inner">
            <a href="index.html" class="brand" aria-label="${escapeHtml(cfg.name)} Home">
              <span class="brand-mark brand-mark-creative">
                <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
                  <circle cx="18" cy="18" r="13.5" stroke="rgba(255,255,255,0.34)" stroke-width="1.6"/>
                  <path d="M15.5 8.5h5v7h7v5h-7v7h-5v-7h-7v-5h7z" fill="#ffffff"/>
                  <circle cx="18" cy="18" r="2.2" fill="#0f766e"/>
                </svg>
              </span>
              <span class="brand-text">
                <span class="brand-name">${escapeHtml(cfg.shortName)}</span>
                <span class="brand-sub">Health Institute</span>
              </span>
            </a>

            <nav class="main-nav" aria-label="Primary Navigation">
              ${navLinksHtml}
            </nav>

            <div class="header-actions">
              <button type="button" class="header-icon-btn" id="cmdOpenBtn" aria-label="Search doctors, rates, and pages">
                ${icon("search")}
                <span class="hide-label-sm">Search</span>
                <span class="kbd-hint">Ctrl K</span>
              </button>
              <button type="button" class="header-icon-btn" data-theme-toggle aria-label="Toggle color theme"></button>
              <a href="contact.html#appointment" class="btn btn-primary btn-sm btn-book-desktop btn-sheen">
                ${icon("calendar")}
                <span>OPD Slot</span>
              </a>
              <button type="button" class="mobile-toggle" id="mobileMenuBtn" aria-expanded="false" aria-controls="mobileDrawer" aria-label="Toggle navigation menu">
                ${icon("menu")}
              </button>
            </div>
          </div>

          <div class="mobile-drawer" id="mobileDrawer">
            <nav class="mobile-nav-list" aria-label="Mobile Navigation">
              ${navLinksHtml}
            </nav>
            <div class="mobile-drawer-actions">
              <a href="${telHref(cfg.phoneEmergency)}" class="btn btn-emergency btn-sm">
                ${icon("phone")} Emergency
              </a>
              <a href="contact.html#appointment" class="btn btn-primary btn-sm">
                ${icon("calendar")} OPD Request
              </a>
            </div>
          </div>
        </header>
      `;

      const toggleBtn = document.getElementById("mobileMenuBtn");
      const drawer = document.getElementById("mobileDrawer");
      if (toggleBtn && drawer) {
        toggleBtn.addEventListener("click", () => {
          const isOpen = drawer.classList.toggle("open");
          toggleBtn.setAttribute("aria-expanded", String(isOpen));
          toggleBtn.innerHTML = icon(isOpen ? "close" : "menu");
        });
      }

      const cmdBtn = document.getElementById("cmdOpenBtn");
      if (cmdBtn) {
        cmdBtn.addEventListener("click", () => {
          if (window.MedCommand) window.MedCommand.open();
        });
      }
    }

    const footerRoot = document.getElementById("site-footer");
    if (footerRoot) {
      footerRoot.innerHTML = `
        <footer class="site-footer">
          <div class="container">
            <div class="footer-main">
              <div>
                <a href="index.html" class="brand footer-brand">
                  <span class="brand-mark">${icon("cross")}</span>
                  <span class="brand-text">
                    <span class="brand-name">${escapeHtml(cfg.name)}</span>
                    <span class="brand-sub">${escapeHtml(cfg.tagline)}</span>
                  </span>
                </a>
                <p class="footer-desc">
                  ${escapeHtml(cfg.addressLine1)}, ${escapeHtml(cfg.addressLine2)}.
                  Reg. No.: ${escapeHtml(cfg.registrationNumber)}
                </p>
                <div class="footer-notice">
                  <strong>Public Information Notice:</strong> ${escapeHtml(cfg.disclaimer)}
                </div>
              </div>

              <div>
                <div class="footer-title">Patient Directory</div>
                <ul class="footer-links">
                  <li><a href="doctors.html">Doctors & Qualifications</a></li>
                  <li><a href="rates.html">Published Rate Card</a></li>
                  <li><a href="facilities.html">Departments & Facilities</a></li>
                  <li><a href="facilities.html#tpa">Insurance & TPA Desk</a></li>
                </ul>
              </div>

              <div>
                <div class="footer-title">Compliance & Help</div>
                <ul class="footer-links">
                  <li><a href="compliance.html">Statutory Disclosures</a></li>
                  <li><a href="compliance.html#rights">Patient Rights Charter</a></li>
                  <li><a href="compliance.html#billing">Itemised Billing Guide</a></li>
                  <li><a href="compliance.html#grievance">Grievance Officer</a></li>
                </ul>
              </div>

              <div>
                <div class="footer-title">24×7 Contacts</div>
                <div class="footer-contact-line">
                  ${icon("alert")}
                  <span>Emergency: <a href="${telHref(cfg.phoneEmergency)}" class="tabular">${escapeHtml(
        cfg.phoneEmergency
      )}</a></span>
                </div>
                <div class="footer-contact-line">
                  ${icon("phone")}
                  <span>Reception: <a href="${telHref(cfg.phoneReception)}" class="tabular">${escapeHtml(
        cfg.phoneReception
      )}</a></span>
                </div>
                <div class="footer-contact-line">
                  ${icon("mail")}
                  <span><a href="mailto:${escapeHtml(cfg.emailGeneral)}">${escapeHtml(
        cfg.emailGeneral
      )}</a></span>
                </div>
                <div class="footer-contact-line">
                  ${icon("clock")}
                  <span>${escapeHtml(cfg.emergencyHours)}</span>
                </div>
              </div>
            </div>

            <div class="footer-bottom">
              <span>© ${new Date().getFullYear()} ${escapeHtml(cfg.name)}. Factual hospital information portal.</span>
              <span>Tariff Effective: ${escapeHtml(cfg.rateCardEffectiveDate)} · Last Updated: ${escapeHtml(
        cfg.lastUpdated
      )}</span>
            </div>
          </div>
        </footer>
      `;
    }

    if (window.MedCommand) {
      window.MedCommand.init();
    }
    if (window.MedMotion) {
      window.MedMotion.init();
    }
    if (window.MedCreative) {
      window.MedCreative.init();
    }
  }
};
