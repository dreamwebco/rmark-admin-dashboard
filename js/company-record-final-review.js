/* =========================================================
   Final Review workflow interactions
   Used by:
   - Step 9: Final Review — License Agreement Pending
   - Step 10: Certification Issued

   Handles demo action feedback and expandable record sections.
   ========================================================= */

(() => {
  "use strict";

  const toast = document.getElementById("toast");

  /* ---------------------------------------------------------
     Demo action feedback
     --------------------------------------------------------- */
  document.querySelectorAll("[data-demo]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!toast) return;

      toast.textContent = `${button.dataset.demo} · Demo action`;
      toast.classList.add("show");

      window.setTimeout(() => {
        toast.classList.remove("show");
      }, 2200);
    });
  });

  /* ---------------------------------------------------------
     Expandable application and certification sections
     --------------------------------------------------------- */
  const accordionDetails = {
    "General Application": [
      ["Company", "Ironbridge Rack Systems"],
      ["Country", "United States"],
      ["Primary Contact", "Avery Chen · avery.chen@example.com"],
      ["Phone", "On file"],
      ["Website", "On file"],
      ["RMI Member in Good Standing", "Yes"]
    ],
    "Corporate Officer & Manufacturing Locations": [
      ["Corporate Officer", "Morgan Lee · morgan.lee@example.com"],
      ["Officer Confirmation", "Submitted · Dec. 4, 2026"],
      ["Manufacturing Locations", "1 location submitted"],
      ["Location Status", "Included in submitted application"]
    ],
    "Qualified Engineering Delegate": [
      ["QED 1", "Taylor Brooks"],
      ["QED 2", "Jordan Cole"],
      ["Credentials", "Submitted for review"]
    ],
    "Product / Model & Standard": [
      ["Product / Model", "Ironbridge Rack Systems product line"],
      ["Standard", "MH16.1 · Structural"],
      ["Application Status", "Submitted"]
    ],
    "Documentation Package": [
      ["Material Integrity", "Material Integrity SOP.pdf · Uploaded"],
      ["Product Integrity", "Product Integrity documentation · Uploaded"],
      ["Welding Integrity", "Welding Integrity SOP.pdf · Uploaded"],
      ["Supporting Evidence", "3 documents submitted"]
    ],
    "Certifications": [
      ["R-Mark Certificate.pdf", "Uploaded by Jamie Rivera · Dec. 8, 2026"],
      ["Certificate Status", "Issued"],
      ["Certificate Type", "R-Mark Certification"]
    ],
    "License Agreement": [
      ["Signed License Agreement", "Not yet uploaded"],
      ["Required Action", "Upload the signed License Agreement to complete certification."],
      ["Status", "Pending RMark Admin"]
    ]
  };

  function createDetailsPanel(title) {
    const rows = accordionDetails[title] || [
      ["Status", "Submitted information is available for admin review."]
    ];

    const panel = document.createElement("div");
    panel.className = "accordion-panel";

    rows.forEach(([label, value]) => {
      const row = document.createElement("div");
      row.className = "accordion-detail";

      const heading = document.createElement("b");
      heading.textContent = label;

      const content = document.createElement("span");
      content.textContent = value;

      row.append(heading, content);
      panel.append(row);
    });

    return panel;
  }

  document.querySelectorAll(".application-section > button").forEach((button) => {
    button.addEventListener("click", () => {
      const section = button.closest(".application-section");
      if (!section) return;

      const isOpen = section.classList.toggle("open");
      button.setAttribute("aria-expanded", String(isOpen));

      const indicator = button.querySelector("em");
      if (indicator) {
        indicator.textContent = isOpen ? "−" : "+";
      }

      const existingPanel = section.querySelector(".accordion-panel");

      if (!isOpen) {
        existingPanel?.remove();
        return;
      }

      if (!existingPanel) {
        const title = button.querySelector("b")?.textContent.trim() || "Details";
        section.append(createDetailsPanel(title));
      }
    });
  });
})();
