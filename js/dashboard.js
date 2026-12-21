/* Dashboard page interactions */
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

  document.querySelectorAll("[data-collapse]").forEach((button) => {
    button.addEventListener("click", () => {
      const target = document.getElementById(button.dataset.collapse);
      if (!target) return;
      target.classList.toggle("hidden");
      button.textContent = target.classList.contains("hidden") ? "⌄" : "⌃";
    });
  });

  document.getElementById("addCompany")?.addEventListener("click", () => {
    window.location.href = "./companies.html";
  });

  document.querySelectorAll('[data-open-record="6"]').forEach((button) => {
    button.addEventListener("click", () => {
      window.location.href = "./company-setup.html";
    });
  });

  document.querySelectorAll("[data-dashboard-notice]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      notify(link.dataset.dashboardNotice);
    });
  });

  document.querySelectorAll(".workflow-actions .pill.blue").forEach((button) => {
    button.addEventListener("click", () => {
      window.location.href = "./companies.html";
    });
  });
})();
