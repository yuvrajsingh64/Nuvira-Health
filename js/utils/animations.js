/* =====================================================================
   js/utils/animations.js
   ---------------------------------------------------------------------
   Lightweight, zero-dependency motion controller:
   1. Scroll Progress Bar
   2. Header Elevated Glass State on Scroll
   3. IntersectionObserver Scroll Reveals & Staggers
   4. Smooth Animated Number Counters ([data-count-to])
   5. Cursor Spotlight Glow on .spotlight-card Elements
   6. Floating Back-to-Top Button
   7. Live OPD / Emergency Open Status Pill
   ===================================================================== */

window.MedMotion = {
  init() {
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.mountScrollProgress();
    this.mountHeaderScroll();
    this.mountBackToTop();
    this.observeReveals();
    this.observeCounters();
    this.bindSpotlights();
    this.updateLiveStatus();
  },

  mountScrollProgress() {
    if (document.getElementById("scrollProgressBar")) return;
    const bar = document.createElement("div");
    bar.id = "scrollProgressBar";
    bar.className = "scroll-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.prepend(bar);

    const update = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      bar.style.width = pct.toFixed(2) + "%";
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
  },

  mountHeaderScroll() {
    const header = document.querySelector(".site-header");
    if (!header) return;
    const onScroll = () => {
      header.classList.toggle("scrolled", window.scrollY > 18);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  },

  mountBackToTop() {
    if (document.getElementById("backToTopBtn")) return;
    const btn = document.createElement("button");
    btn.id = "backToTopBtn";
    btn.type = "button";
    btn.className = "back-to-top no-print";
    btn.setAttribute("aria-label", "Back to top");
    btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 15 6-6 6 6"/></svg>`;
    document.body.appendChild(btn);

    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: this.reducedMotion ? "auto" : "smooth" });
    });

    const toggle = () => {
      btn.classList.toggle("visible", window.scrollY > 380);
    };
    window.addEventListener("scroll", toggle, { passive: true });
    toggle();
  },

  observeReveals() {
    const targets = document.querySelectorAll("[data-reveal], [data-stagger]");
    if (!targets.length) return;

    if (this.reducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
  },

  observeCounters() {
    const counters = document.querySelectorAll("[data-count-to]");
    if (!counters.length) return;

    const animate = (el) => {
      const target = Number(el.dataset.countTo);
      const suffix = el.dataset.countSuffix || "";
      if (!Number.isFinite(target)) return;
      if (this.reducedMotion) {
        el.textContent = target.toLocaleString("en-IN") + suffix;
        return;
      }
      const duration = 1150;
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);
        el.textContent = current.toLocaleString("en-IN") + suffix;
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    if (!("IntersectionObserver" in window)) {
      counters.forEach(animate);
      return;
    }

    const obs = new IntersectionObserver(
      (entries, o) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(entry.target);
            o.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach((el) => obs.observe(el));
  },

  bindSpotlights(root = document) {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    root.querySelectorAll(".spotlight-card").forEach((card) => {
      if (card.dataset.spotBound) return;
      card.dataset.spotBound = "1";
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty("--spot-x", x.toFixed(1) + "%");
        card.style.setProperty("--spot-y", y.toFixed(1) + "%");
      });
    });
  },

  updateLiveStatus() {
    const els = document.querySelectorAll("[data-live-opd-status]");
    if (!els.length) return;
    const now = new Date();
    const day = now.getDay(); // 0 = Sun
    const minutes = now.getHours() * 60 + now.getMinutes();
    const isOpen = day === 0 ? minutes >= 600 && minutes <= 840 : minutes >= 540 && minutes <= 1200;

    els.forEach((el) => {
      if (isOpen) {
        el.innerHTML = `<span class="status-dot-live" aria-hidden="true"></span> OPD Open Now · Emergency 24×7`;
      } else {
        el.innerHTML = `<span class="status-dot-amber" aria-hidden="true"></span> Emergency 24×7 Open · OPD Resumes Morning`;
      }
    });
  }
};
