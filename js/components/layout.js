/* =====================================================================
   js/components/layout.js
   ---------------------------------------------------------------------
   Loads the separate editable HTML files:
   - components/header.html  (edit Header, Navbar, Logo, Emergency bar)
   - components/footer.html  (edit Footer links, Contacts, Copyright)

   If opened directly via file:// (where browsers block fetch()), a
   lightweight built-in fallback renders so the page still works cleanly.
   ===================================================================== */

window.MedLayout = {
  async init(activePageId) {
    const topRoot = document.getElementById("site-top");
    const footerRoot = document.getElementById("site-footer");

    const loadHtml = async (path) => {
      const res = await fetch(`${path}?v=20261224d`, { cache: "no-store" });
      if (!res.ok) throw new Error(`Failed to load ${path}`);
      return await res.text();
    };

    try {
      const [headerHtml, footerHtml] = await Promise.all([
        topRoot ? loadHtml("components/header.html") : Promise.resolve(""),
        footerRoot ? loadHtml("components/footer.html") : Promise.resolve("")
      ]);

      if (topRoot && headerHtml) topRoot.innerHTML = headerHtml;
      if (footerRoot && footerHtml) footerRoot.innerHTML = footerHtml;
    } catch (err) {
      console.warn(
        "Could not fetch components/header.html or footer.html (likely opened via file://). Rendering fallback from js/config/hospital.js.",
        err
      );
      this.renderFallback(topRoot, footerRoot, activePageId);
    }

    this.highlightActiveNav(activePageId);
    this.bindHeaderControls();

    if (window.MedCommand) window.MedCommand.init();
    if (window.MedMotion) window.MedMotion.init();
    if (window.MedCreative) window.MedCreative.init();
  },

  highlightActiveNav(activePageId) {
    if (!activePageId) return;
    document.querySelectorAll(".nav-link[data-page]").forEach((link) => {
      const isMatch = link.dataset.page === activePageId;
      link.classList.toggle("active", isMatch);
      if (isMatch) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  },

  bindHeaderControls() {
    const { icon } = window.MedUtils;
    const toggleBtn = document.getElementById("mobileMenuBtn");
    const drawer = document.getElementById("mobileDrawer");
    if (toggleBtn && drawer && !toggleBtn.dataset.bound) {
      toggleBtn.dataset.bound = "1";
      toggleBtn.addEventListener("click", () => {
        const isOpen = drawer.classList.toggle("open");
        toggleBtn.setAttribute("aria-expanded", String(isOpen));
        toggleBtn.innerHTML = icon(isOpen ? "close" : "menu");
      });
    }

    const cmdBtn = document.getElementById("cmdOpenBtn");
    if (cmdBtn && !cmdBtn.dataset.bound) {
      cmdBtn.dataset.bound = "1";
      cmdBtn.addEventListener("click", () => {
        if (window.MedCommand) window.MedCommand.open();
      });
    }

    /* Desktop License dropdown opens on hover/focus; clicking "License" navigates directly to license.html */
    const licenseDd = document.getElementById("licenseDropdown");
    const licenseBtn = document.getElementById("licenseDropdownBtn");
    if (licenseDd && licenseBtn && !licenseBtn.dataset.bound) {
      licenseBtn.dataset.bound = "1";
      licenseDd.addEventListener("mouseenter", () => licenseBtn.setAttribute("aria-expanded", "true"));
      licenseDd.addEventListener("mouseleave", () => licenseBtn.setAttribute("aria-expanded", "false"));
    }

    /* Mobile License collapsible submenu */
    const mobileGroup = document.getElementById("mobileLicenseGroup");
    const mobileToggle = document.getElementById("mobileLicenseToggle");
    if (mobileGroup && mobileToggle && !mobileToggle.dataset.bound) {
      mobileToggle.dataset.bound = "1";
      mobileToggle.addEventListener("click", () => {
        const isOpen = mobileGroup.classList.toggle("open");
        mobileToggle.setAttribute("aria-expanded", String(isOpen));
      });
    }
  },

  renderFallback(topRoot, footerRoot) {
    if (topRoot && !topRoot.innerHTML.trim()) {
      topRoot.innerHTML = `
        <a href="#main-content" class="skip-link">Skip to main content</a>
        <div class="emergency-bar">
          <div class="container emergency-bar-inner">
            <div class="emergency-bar-group">
              <span class="emergency-bar-item"><span class="pulse-dot" aria-hidden="true"></span><span>24×7 Emergency:</span><a href="tel:+910045000911" class="tabular">+91 00 4500 0911</a></span>
              <span class="emergency-bar-item hide-mobile"><span>Ambulance:</span><a href="tel:+910045000912" class="tabular">+91 00 4500 0912</a></span>
            </div>
            <div class="emergency-bar-group hide-mobile">
              <span class="emergency-bar-item"><span>OPD: Mon – Sat: 9:00 AM – 8:00 PM | Sun: 10:00 AM – 2:00 PM</span></span>
            </div>
          </div>
        </div>
        <header class="site-header">
          <div class="container header-inner">
            <a href="index.html" class="brand" aria-label="Nuvira Health Institute Home">
              <span class="brand-mark brand-mark-creative">
                <svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><circle cx="18" cy="18" r="13.5" stroke="rgba(255,255,255,0.34)" stroke-width="1.6"/><path d="M15.5 8.5h5v7h7v5h-7v7h-5v-7h-7v-5h7z" fill="#ffffff"/><circle cx="18" cy="18" r="2.2" fill="#0f766e"/></svg>
              </span>
              <span class="brand-text"><span class="brand-name">Nuvira Health</span><span class="brand-sub">Health Institute</span></span>
            </a>
            <nav class="main-nav" aria-label="Primary Navigation">
              <a href="index.html" class="nav-link" data-page="home">Home</a>
              <a href="doctors.html" class="nav-link" data-page="doctors">Doctors</a>
              <div class="nav-dropdown" id="licenseDropdown">
                <a href="license.html" class="nav-link nav-dropdown-trigger" data-page="license" id="licenseDropdownBtn" aria-haspopup="true">
                  <span>License</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
                </a>
                <div class="nav-dropdown-menu" role="menu">
                  <a href="license.html#drug-license" class="dropdown-item" role="menuitem"><strong>Drug License Number</strong><span class="tabular">DL/DEMO/20/2026/00412 · Form 20/21/20B</span></a>
                  <a href="license.html#license-name" class="dropdown-item" role="menuitem"><strong>License Name</strong><span>Nuvira Health Care Pharmacy &amp; Medical Store</span></a>
                  <a href="license.html#address" class="dropdown-item" role="menuitem"><strong>Address</strong><span>Ground Floor, Wing A, 24 Civic Green Blvd</span></a>
                </div>
              </div>
              <a href="pharmacist.html" class="nav-link" data-page="pharmacist">Pharmacist</a>
              <a href="stock.html" class="nav-link" data-page="stock">Stock Update</a>
              <a href="qr.html" class="nav-link" data-page="qr">Website QR</a>
              <a href="contact.html" class="nav-link" data-page="contact">Contact</a>
            </nav>
            <div class="header-actions">
              <button type="button" class="header-icon-btn" data-theme-toggle aria-label="Toggle color theme"></button>
              <button type="button" class="header-icon-btn" id="cmdOpenBtn" aria-label="Search doctors, rates, and pages">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
                <span class="hide-label-sm">Search</span><span class="kbd-hint">Ctrl K</span>
              </button>
              <span class="header-divider" aria-hidden="true"></span>
              <div class="header-social" aria-label="Social media links">
                <a href="https://wa.me/910045000911" target="_blank" rel="noopener noreferrer" class="social-brand-btn social-wa" aria-label="WhatsApp" title="WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#25D366"/><path fill="#fff" d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.05 5.4c-3.64 0-6.6 2.96-6.6 6.6 0 1.16.3 2.3.88 3.3L5.4 18.7l3.48-.91a6.57 6.57 0 0 0 3.17.81h.01c3.64 0 6.6-2.96 6.6-6.6 0-1.76-.69-3.42-1.93-4.67a6.56 6.56 0 0 0-4.68-1.93zm0 11.88a5.28 5.28 0 0 1-2.7-.74l-.19-.11-2.06.54.55-2.01-.12-.2a5.28 5.28 0 1 1 4.52 2.52z"/></svg></a>
                <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer" class="social-brand-btn social-ig" aria-label="Instagram" title="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><defs><radialGradient id="igGradF" cx="30%" cy="107%" r="150%"><stop offset="0%" stop-color="#fdf497"/><stop offset="5%" stop-color="#fdf497"/><stop offset="45%" stop-color="#fd5949"/><stop offset="60%" stop-color="#d6249f"/><stop offset="90%" stop-color="#285AEB"/></radialGradient></defs><rect width="24" height="24" rx="7" fill="url(#igGradF)"/><rect x="5" y="5" width="14" height="14" rx="4" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="12" cy="12" r="3.4" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="16.1" cy="7.9" r="1" fill="#fff"/></svg></a>
                <a href="https://facebook.com/" target="_blank" rel="noopener noreferrer" class="social-brand-btn social-fb" aria-label="Facebook" title="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#1877F2"/><path fill="#fff" d="M13.5 19v-6.3h2.1l.32-2.46H13.5V8.67c0-.71.2-1.2 1.22-1.2H16V5.26c-.22-.03-.99-.1-1.88-.1-1.86 0-3.13 1.13-3.13 3.22v1.86H8.88v2.46h2.11V19h2.51z"/></svg></a>
                <a href="https://youtube.com/" target="_blank" rel="noopener noreferrer" class="social-brand-btn social-yt" aria-label="YouTube" title="YouTube"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="4" width="22" height="16" rx="5" fill="#FF0000"/><path fill="#fff" d="M10 8.8 15.8 12 10 15.2V8.8z"/></svg></a>
              </div>
              <button type="button" class="mobile-toggle" id="mobileMenuBtn" aria-expanded="false" aria-controls="mobileDrawer" aria-label="Toggle navigation menu">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
              </button>
            </div>
          </div>
          <div class="mobile-drawer" id="mobileDrawer">
            <nav class="mobile-nav-list" aria-label="Mobile Navigation">
              <a href="index.html" class="nav-link" data-page="home">Home</a>
              <a href="doctors.html" class="nav-link" data-page="doctors">Doctors</a>
              <div class="mobile-submenu-group" id="mobileLicenseGroup">
                <div class="mobile-submenu-row">
                  <a href="license.html" class="nav-link" data-page="license" style="flex:1;">License</a>
                  <button type="button" class="mobile-submenu-arrow" id="mobileLicenseToggle" aria-expanded="false" aria-label="Toggle License submenu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
                </div>
                <div class="mobile-submenu-list">
                  <a href="license.html#drug-license">Drug License Number</a>
                  <a href="license.html#license-name">License Name</a>
                  <a href="license.html#address">Address</a>
                </div>
              </div>
              <a href="pharmacist.html" class="nav-link" data-page="pharmacist">Pharmacist</a>
              <a href="stock.html" class="nav-link" data-page="stock">Stock Update</a>
              <a href="qr.html" class="nav-link" data-page="qr">Website QR</a>
              <a href="contact.html" class="nav-link" data-page="contact">Contact</a>
            </nav>
          </div>
        </header>`;
    }
    if (footerRoot && !footerRoot.innerHTML.trim()) {
      footerRoot.innerHTML = `
        <footer class="site-footer">
          <div class="container">
            <div class="footer-main">
              <div>
                <a href="index.html" class="brand footer-brand">
                  <span class="brand-mark brand-mark-creative"><svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><circle cx="18" cy="18" r="13.5" stroke="rgba(255,255,255,0.34)" stroke-width="1.6"/><path d="M15.5 8.5h5v7h7v5h-7v7h-5v-7h-7v-5h7z" fill="#ffffff"/><circle cx="18" cy="18" r="2.2" fill="#0f766e"/></svg></span>
                  <span class="brand-text"><span class="brand-name">Nuvira Health Institute</span><span class="brand-sub">Open Clinical Transparency</span></span>
                </a>
                <p class="footer-desc">24 Civic Green Boulevard, Sector 12, Harborview Park, Westbridge – 410001.<br /><span style="color:#99f6e4;font-weight:600;">Drug License: DL/DEMO/20/2026/00412</span></p>
                <p class="xs" style="color:rgba(255,255,255,0.62);margin-top:0.65rem;">Emergency &amp; Pharmacy: Open 24×7 · OPD: Mon–Sat, 9 AM – 8 PM</p>
              </div>
              <div>
                <div class="footer-title">Quick Links</div>
                <ul class="footer-links">
                  <li><a href="index.html">Home</a></li>
                  <li><a href="doctors.html">Doctors</a></li>
                  <li><a href="pharmacist.html">Pharmacist</a></li>
                  <li><a href="stock.html">Stock Update</a></li>
                  <li><a href="contact.html">Contact</a></li>
                </ul>
              </div>
              <div>
                <div class="footer-title">License</div>
                <ul class="footer-links">
                  <li><a href="license.html#drug-license">Drug License Number</a></li>
                  <li><a href="license.html#license-name">License Name</a></li>
                  <li><a href="license.html#address">Registered Address</a></li>
                  <li><a href="qr.html">Website QR Code</a></li>
                </ul>
              </div>
              <div>
                <div class="footer-title">24×7 Contact</div>
                <div class="footer-contact-line"><a href="tel:+910045000911" class="tabular">+91 00 4500 0911</a></div>
                <div class="footer-contact-line"><a href="mailto:care@nuvira-health.example">care@nuvira-health.example</a></div>
                <a href="qr.html" class="footer-qr-card" style="margin-top:0.85rem;padding:0.5rem 0.7rem;max-width:210px;border-radius:12px;">
                  <img src="assets/website-qr.png" alt="Website QR" width="52" height="52" style="width:52px;height:52px;border-radius:7px;" />
                  <div><strong style="font-size:0.78rem;margin:0;">Scan Website QR</strong><span style="font-size:0.68rem;">Open on mobile →</span></div>
                </a>
              </div>
            </div>
            <div class="footer-bottom">
              <span>© 2026 Nuvira Health Institute. All rights reserved.</span>
              <span>Factual hospital &amp; pharmacy information only.</span>
            </div>
          </div>
        </footer>`;
    }
  }
};
