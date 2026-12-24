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
      const res = await fetch(path, { cache: "no-cache" });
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

    /* Desktop License dropdown click toggle */
    const licenseDd = document.getElementById("licenseDropdown");
    const licenseBtn = document.getElementById("licenseDropdownBtn");
    if (licenseDd && licenseBtn && !licenseBtn.dataset.bound) {
      licenseBtn.dataset.bound = "1";
      licenseBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = licenseDd.classList.toggle("open");
        licenseBtn.setAttribute("aria-expanded", String(isOpen));
      });
      document.addEventListener("click", (e) => {
        if (!licenseDd.contains(e.target)) {
          licenseDd.classList.remove("open");
          licenseBtn.setAttribute("aria-expanded", "false");
        }
      });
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

  renderFallback(topRoot, footerRoot, activePageId) {
    const cfg = window.HOSPITAL_CONFIG;
    const { escapeHtml, icon, telHref } = window.MedUtils;
    if (topRoot && !topRoot.innerHTML.trim()) {
      const links = cfg.navItems
        .map(
          (i) =>
            `<a href="${escapeHtml(i.href)}" class="nav-link${i.id === activePageId ? " active" : ""}" data-page="${escapeHtml(i.id)}">${escapeHtml(i.label)}</a>`
        )
        .join("");
      topRoot.innerHTML = `
        <header class="site-header">
          <div class="container header-inner">
            <a href="index.html" class="brand">
              <span class="brand-mark brand-mark-creative">${icon("cross")}</span>
              <span class="brand-text">
                <span class="brand-name">${escapeHtml(cfg.shortName)}</span>
                <span class="brand-sub">Health Institute</span>
              </span>
            </a>
            <nav class="main-nav" aria-label="Primary Navigation">${links}</nav>
            <div class="header-actions">
              <button type="button" class="header-icon-btn" id="cmdOpenBtn" aria-label="Search">${icon("search")}<span class="hide-label-sm">Search</span><span class="kbd-hint">Ctrl K</span></button>
              <button type="button" class="header-icon-btn" data-theme-toggle aria-label="Toggle color theme"></button>
              <button type="button" class="mobile-toggle" id="mobileMenuBtn" aria-expanded="false" aria-controls="mobileDrawer">${icon("menu")}</button>
            </div>
          </div>
          <div class="mobile-drawer" id="mobileDrawer"><nav class="mobile-nav-list">${links}</nav></div>
        </header>`;
    }
    if (footerRoot && !footerRoot.innerHTML.trim()) {
      footerRoot.innerHTML = `
        <footer class="site-footer">
          <div class="container">
            <div class="footer-bottom">
              <span>© ${new Date().getFullYear()} ${escapeHtml(cfg.name)}.</span>
              <span>Emergency: <a href="${telHref(cfg.phoneEmergency)}" style="color:#fff;">${escapeHtml(cfg.phoneEmergency)}</a></span>
            </div>
          </div>
        </footer>`;
    }
  }
};
