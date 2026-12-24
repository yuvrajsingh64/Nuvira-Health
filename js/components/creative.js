/* =====================================================================
   js/components/creative.js
   ---------------------------------------------------------------------
   Creative interactive experiences:
   1. Light / Midnight Clinical Dark Theme Toggle (persisted)
   2. Ambient Bio-Pulse Particle Wave Canvas (Hero Background)
   3. Live 60fps ECG Heartbeat Monitor Canvas (Emergency Bento Card)
   4. Interactive Campus Wing / Floor Explorer (index.html)
   5. Interactive Stay & Diagnostics Cost Estimator (index.html)
   6. Animated SVG Compliance Readiness Radial Gauges
   7. Subtle 3D Perspective Tilt on .tilt-card elements
   ===================================================================== */

window.MedCreative = {
  init() {
    this.initTheme();
    this.initHeroCanvas();
    this.initEcgMonitor();
    this.initWingExplorer();
    this.initCostEstimator();
    this.initGauges();
    this.bindTiltCards();
  },

  /* 1. Theme Toggle */
  applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("nuvira-theme", theme);
    } catch (_) {}
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      const isDark = theme === "dark";
      btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      btn.innerHTML = isDark
        ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`
        : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
    });
  },

  initTheme() {
    let saved = "light";
    try {
      saved = localStorage.getItem("nuvira-theme") || "light";
    } catch (_) {}
    this.applyTheme(saved);
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      if (btn.dataset.bound) return;
      btn.dataset.bound = "1";
      btn.addEventListener("click", () => {
        const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        this.applyTheme(next);
      });
    });
  },

  /* 2. Hero Bio-Pulse Constellation Wave Canvas */
  initHeroCanvas() {
    const canvas = document.getElementById("heroPulseCanvas");
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let t = 0;

    const resize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      t += 0.012;
      ctx.clearRect(0, 0, width, height);

      for (let w = 0; w < 2; w++) {
        ctx.beginPath();
        const baseY = height * (w === 0 ? 0.62 : 0.72);
        for (let x = 0; x <= width; x += 6) {
          const y =
            baseY +
            Math.sin(x * 0.008 + t + w * 1.4) * 20 +
            Math.cos(x * 0.019 - t * 1.2) * 8;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = w === 0 ? "rgba(94, 234, 212, 0.2)" : "rgba(56, 189, 248, 0.14)";
        ctx.lineWidth = w === 0 ? 1.8 : 1.2;
        ctx.stroke();
      }
      requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
  },

  /* 3. Live ECG Monitor Canvas (Emergency Card) */
  initEcgMonitor() {
    const canvas = document.getElementById("liveEcgCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    let cursor = 0;

    const ecgSample = (phase) => {
      const p = phase % 1;
      if (p > 0.14 && p < 0.22) return -Math.sin(((p - 0.14) / 0.08) * Math.PI) * 5;
      if (p > 0.3 && p < 0.33) return 5;
      if (p >= 0.33 && p < 0.37) return -((p - 0.33) / 0.04) * 22;
      if (p >= 0.37 && p < 0.41) return -22 + ((p - 0.37) / 0.04) * 34;
      if (p >= 0.41 && p < 0.45) return 12 - ((p - 0.41) / 0.04) * 12;
      if (p > 0.56 && p < 0.7) return -Math.sin(((p - 0.56) / 0.14) * Math.PI) * 7;
      return 0;
    };

    const mid = h * 0.58;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.beginPath();
      for (let x = 0; x < w; x++) {
        const y = mid + ecgSample((x / w) * 2.1 - cursor);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "rgba(255, 255, 255, 0.9)";
      ctx.lineWidth = 2.1;
      ctx.lineJoin = "round";
      ctx.shadowColor = "rgba(255, 255, 255, 0.7)";
      ctx.shadowBlur = 8;
      ctx.stroke();
      ctx.shadowBlur = 0;

      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        cursor += 0.0085;
        requestAnimationFrame(draw);
      }
    };
    draw();
  },

  /* 4. Interactive Campus Wing Explorer */
  initWingExplorer() {
    const tabsEl = document.getElementById("wingTabs");
    const stageEl = document.getElementById("wingStage");
    if (!tabsEl || !stageEl || !window.WINGS_DATA) return;

    const { escapeHtml, icon } = window.MedUtils;
    const wings = window.WINGS_DATA;
    let activeId = wings[0].id;

    const renderStage = (wing) => {
      stageEl.innerHTML = `
        <div class="wing-media animate-item">
          <img src="${escapeHtml(wing.image)}" alt="${escapeHtml(wing.imageAlt)}" />
        </div>
        <div class="animate-item" style="animation-delay:60ms;">
          <span class="badge" style="background:rgba(45,212,191,0.18);color:#99f6e4;border:1px solid rgba(45,212,191,0.3);margin-bottom:0.75rem;">
            ${escapeHtml(wing.level)} · ${escapeHtml(wing.badge)}
          </span>
          <h3 style="font-size:1.48rem;margin-bottom:0.6rem;">${escapeHtml(wing.title)}</h3>
          <p class="small">${escapeHtml(wing.description)}</p>
          <div class="wing-meter-grid">
            ${wing.metrics
              .map(
                (m) => `
                <div class="wing-meter">
                  <strong class="tabular">${escapeHtml(m.value)}</strong>
                  <span>${escapeHtml(m.label)}</span>
                  <div class="wing-bar"><div class="wing-bar-fill" style="width:${m.percent}%"></div></div>
                </div>`
              )
              .join("")}
          </div>
          <ul class="wing-highlights">
            ${wing.highlights.map((h) => `<li>${icon("check")}<span>${escapeHtml(h)}</span></li>`).join("")}
          </ul>
        </div>
      `;
    };

    const renderTabs = () => {
      tabsEl.innerHTML = wings
        .map(
          (w) => `
          <button type="button" class="wing-tab${w.id === activeId ? " active" : ""}" data-wing="${escapeHtml(w.id)}">
            <span class="wing-lvl">${escapeHtml(w.level)}</span>
            <span class="wing-name">${escapeHtml(w.shortTitle)}</span>
          </button>`
        )
        .join("");

      tabsEl.querySelectorAll("[data-wing]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeId = btn.dataset.wing;
          renderTabs();
          const chosen = wings.find((x) => x.id === activeId);
          if (chosen) renderStage(chosen);
        });
      });
    };

    renderTabs();
    renderStage(wings[0]);
  },

  /* 5. Interactive Stay & Diagnostics Cost Estimator */
  initCostEstimator() {
    const root = document.getElementById("costEstimatorRoot");
    if (!root) return;
    const { formatINR, escapeHtml } = window.MedUtils;

    const roomOptions = [
      { id: "ward", label: "General Ward", rate: 1800 },
      { id: "twin", label: "Twin-Sharing", rate: 3500 },
      { id: "private", label: "Single Private", rate: 5500 },
      { id: "icu", label: "ICU Bed", rate: 8500 }
    ];
    const addons = [
      { id: "consult", label: "Specialist Daily Round (per day)", rate: 700, perDay: true },
      { id: "cbc", label: "Complete Blood Count (CBC)", rate: 350, perDay: false },
      { id: "xray", label: "Digital Chest X-Ray", rate: 400, perDay: false },
      { id: "panel", label: "Basic Health Check Lab Panel", rate: 1850, perDay: false }
    ];

    let selectedRoom = roomOptions[1];
    let days = 2;
    const activeAddons = new Set(["consult", "cbc"]);

    const compute = () => {
      const roomTotal = selectedRoom.rate * days;
      const lines = [{ label: `${selectedRoom.label} (${days} × ${formatINR(selectedRoom.rate)})`, value: roomTotal }];
      let total = roomTotal;

      addons.forEach((a) => {
        if (!activeAddons.has(a.id)) return;
        const val = a.perDay ? a.rate * days : a.rate;
        total += val;
        lines.push({ label: a.perDay ? `${a.label.replace(" (per day)", "")} (${days}d)` : a.label, value: val });
      });

      const totalEl = document.getElementById("estTotalAmount");
      const linesEl = document.getElementById("estBreakdownLines");
      if (totalEl) totalEl.textContent = formatINR(total);
      if (linesEl) {
        linesEl.innerHTML = lines
          .map(
            (l) => `
            <div class="est-breakdown-row">
              <span>${escapeHtml(l.label)}</span>
              <strong class="tabular">${formatINR(l.value)}</strong>
            </div>`
          )
          .join("");
      }
    };

    const roomWrap = document.getElementById("estRoomPills");
    const addonWrap = document.getElementById("estAddons");
    const slider = document.getElementById("estDaysSlider");
    const daysLabel = document.getElementById("estDaysLabel");

    const renderRooms = () => {
      roomWrap.innerHTML = roomOptions
        .map(
          (r) =>
            `<button type="button" class="est-chip${r.id === selectedRoom.id ? " active" : ""}" data-room="${r.id}">${escapeHtml(
              r.label
            )} · ${formatINR(r.rate)}/d</button>`
        )
        .join("");
      roomWrap.querySelectorAll("[data-room]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedRoom = roomOptions.find((x) => x.id === btn.dataset.room) || roomOptions[0];
          renderRooms();
          compute();
        });
      });
    };

    addonWrap.innerHTML = addons
      .map(
        (a) => `
        <label class="est-addon">
          <span style="display:flex;align-items:center;gap:0.55rem;">
            <input type="checkbox" value="${a.id}" ${activeAddons.has(a.id) ? "checked" : ""} />
            <span>${escapeHtml(a.label)}</span>
          </span>
          <span class="tabular muted">${formatINR(a.rate)}</span>
        </label>`
      )
      .join("");

    addonWrap.querySelectorAll("input[type=checkbox]").forEach((cb) => {
      cb.addEventListener("change", () => {
        cb.checked ? activeAddons.add(cb.value) : activeAddons.delete(cb.value);
        compute();
      });
    });

    slider.addEventListener("input", () => {
      days = Number(slider.value);
      daysLabel.textContent = `${days} ${days === 1 ? "day" : "days"}`;
      compute();
    });

    renderRooms();
    compute();
  },

  /* 6. Animated SVG Compliance Gauges */
  initGauges() {
    const gauges = document.querySelectorAll("[data-gauge-percent]");
    if (!gauges.length) return;
    const circumference = 2 * Math.PI * 44;

    const fill = (circle) => {
      const pct = Math.min(100, Math.max(0, Number(circle.dataset.gaugePercent)));
      const offset = circumference * (1 - pct / 100);
      circle.style.strokeDasharray = String(circumference);
      circle.style.strokeDashoffset = String(offset);
    };

    gauges.forEach((c) => {
      c.style.strokeDasharray = String(circumference);
      c.style.strokeDashoffset = String(circumference);
    });

    if (!("IntersectionObserver" in window)) {
      gauges.forEach(fill);
      return;
    }

    const obs = new IntersectionObserver(
      (entries, o) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            fill(entry.target);
            o.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );
    gauges.forEach((c) => obs.observe(c));
  },

  /* 7. Subtle 3D Tilt */
  bindTiltCards(root = document) {
    if (
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    root.querySelectorAll(".tilt-card").forEach((card) => {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = "1";
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-py * 5.5).toFixed(2)}deg) rotateY(${(
          px * 6
        ).toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }
};
