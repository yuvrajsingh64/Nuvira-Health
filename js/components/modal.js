/* =====================================================================
   js/components/modal.js
   ---------------------------------------------------------------------
   Accessible reusable modal dialog for Doctor Profile details and
   Itemised Bill previews.
   ===================================================================== */

window.MedModal = {
  backdrop: null,

  ensureMounted() {
    if (this.backdrop) return;
    const { icon } = window.MedUtils;
    const el = document.createElement("div");
    el.className = "modal-backdrop";
    el.id = "medModal";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-labelledby", "medModalTitle");
    el.innerHTML = `
      <div class="modal-dialog">
        <div class="modal-header">
          <h3 id="medModalTitle" style="margin:0;">Details</h3>
          <button type="button" class="modal-close" id="medModalClose" aria-label="Close dialog">
            ${icon("close")}
          </button>
        </div>
        <div class="modal-body" id="medModalBody"></div>
      </div>
    `;
    document.body.appendChild(el);
    this.backdrop = el;

    el.addEventListener("click", (e) => {
      if (e.target === el) this.close();
    });
    document.getElementById("medModalClose").addEventListener("click", () => this.close());
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.backdrop.classList.contains("open")) this.close();
    });
  },

  open(title, bodyHtml) {
    this.ensureMounted();
    document.getElementById("medModalTitle").textContent = title;
    document.getElementById("medModalBody").innerHTML = bodyHtml;
    this.backdrop.classList.add("open");
    document.body.style.overflow = "hidden";
    document.getElementById("medModalClose").focus();
  },

  close() {
    if (!this.backdrop) return;
    this.backdrop.classList.remove("open");
    document.body.style.overflow = "";
  }
};
