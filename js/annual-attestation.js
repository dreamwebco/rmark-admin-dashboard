/* Annual Attestation page interactions */
(() => {
  "use strict";

  const toast = document.getElementById("toast");
  let toastTimer;

  function notify(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2400);
  }

  document.querySelectorAll("[data-toast]").forEach((button) => {
    button.addEventListener("click", () => notify(button.dataset.toast));
  });

  document.querySelectorAll('[data-nav="maintenance"], [data-nav="communications"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const message = link.dataset.nav === "maintenance"
        ? "Maintenance Standards is planned for a later screen."
        : "Communications Inbox is planned for a later screen.";
      notify(message);
    });
  });
})();
