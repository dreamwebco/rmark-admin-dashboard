/* Companies directory interactions */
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

  const search = document.getElementById("companySearch");
  const status = document.getElementById("companyStatus");
  const rows = [...document.querySelectorAll("#companyRows tr")];

  function filterCompanies() {
    const query = search.value.trim().toLowerCase();
    let visibleCount = 0;

    rows.forEach((row) => {
      const matchesSearch = `${row.dataset.company} ${row.dataset.contact}`
        .toLowerCase()
        .includes(query);
      const matchesStatus = !status.value || row.dataset.status === status.value;
      const isVisible = matchesSearch && matchesStatus;

      row.classList.toggle("hidden", !isVisible);
      if (isVisible) visibleCount += 1;
    });

    document.getElementById("noCompanyResults").classList.toggle("hidden", visibleCount !== 0);
    document.getElementById("companyResultCount").textContent =
      `${visibleCount} sample rows shown · 17 companies in this example`;
  }

  search?.addEventListener("input", filterCompanies);
  status?.addEventListener("change", filterCompanies);

  document.getElementById("toggleCompanyFilters")?.addEventListener("click", () => {
    const filters = document.getElementById("companyFilters");
    filters.classList.toggle("hidden");
    document.getElementById("toggleCompanyFilters").setAttribute(
      "aria-expanded",
      String(!filters.classList.contains("hidden"))
    );
  });

  document.getElementById("clearCompanyFilters")?.addEventListener("click", () => {
    search.value = "";
    status.value = "";
    filterCompanies();
  });

  document.getElementById("exportCompanies")?.addEventListener("click", () => {
    const visibleRows = rows.filter((row) => !row.classList.contains("hidden"));
    const data = [
      ["Company", "Primary Contact", "Email", "Status", "Last Attestation", "Last Log On"],
      ...visibleRows.map((row) => [
        row.dataset.company,
        row.children[1].childNodes[0].textContent.trim(),
        row.children[1].querySelector("small").textContent,
        row.dataset.status,
        row.children[3].textContent.trim(),
        row.children[4].textContent.trim()
      ])
    ];

    const csv = data.map((line) =>
      line.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(",")
    ).join("\r\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const downloadLink = document.createElement("a");
    downloadLink.href = url;
    downloadLink.download = "r-mark-company-directory.csv";
    downloadLink.click();
    URL.revokeObjectURL(url);
    notify("Company directory exported.");
  });

  document.getElementById("addNewCompany")?.addEventListener("click", () => {
    notify("The Add New Company form will be built as its own screen.");
  });

  document.querySelectorAll("[data-company-open]").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.companyOpen === "Ironbridge Rack Systems") {
        window.location.href = "./company-setup.html";
      } else {
        notify(`Opening ${button.dataset.companyOpen} company record.`);
      }
    });
  });
})();
