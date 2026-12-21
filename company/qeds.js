/* Company QED and stakeholder modal interactions. */
(() => {
  "use strict";
  const toast = document.getElementById("toast");
  const manageModal = document.getElementById("manageQedModal");
  const addModal = document.getElementById("addQedModal");
  let toastTimer;

  function notify(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
  }
  function openDialog(dialog) {
    if (dialog && !dialog.open) dialog.showModal();
  }

  document.getElementById("openManageQeds")?.addEventListener("click", () => {
    openDialog(manageModal);
    history.replaceState(null, "", "#manage-qeds");
  });
  if (location.hash === "#manage-qeds") openDialog(manageModal);
  document.getElementById("openAddQed")?.addEventListener("click", () => openDialog(addModal));
  document.querySelector("[data-close-qed]")?.addEventListener("click", () => manageModal?.close());
  document.querySelector("[data-close-add-qed]")?.addEventListener("click", () => addModal?.close());
  [manageModal, addModal].forEach(dialog => dialog?.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  }));
  addModal?.addEventListener("close", () => {
    if (manageModal?.open) manageModal.focus();
  });

  document.getElementById("editMorgan")?.addEventListener("click", () => {
    document.getElementById("qedDetails")?.scrollIntoView({ behavior: "smooth", block: "start" });
    document.getElementById("editIndicator").textContent = "Editing active QED";
    notify("Morgan Ellis’ active QED record is ready to edit.");
  });
  document.getElementById("viewCasey")?.addEventListener("click", () => notify("Casey Morgan’s ended QED is retained in company history."));
  document.getElementById("saveQed")?.addEventListener("click", () => notify("QED changes saved. This is a prototype preview."));
  document.getElementById("manageQedForm")?.addEventListener("submit", event => {
    event.preventDefault();
    notify("QED submitted for review. This is a prototype preview.");
  });
  document.getElementById("saveNewQed")?.addEventListener("click", () => {
    notify("New QED saved. This is a prototype preview.");
    addModal?.close();
  });
  document.getElementById("addQedForm")?.addEventListener("submit", event => {
    event.preventDefault();
    notify("New QED submitted for review. This is a prototype preview.");
    addModal?.close();
  });

  document.addEventListener("click", event => {
    const openButton = event.target.closest("[data-open-modal]");
    if (openButton) {
      openDialog(document.getElementById(openButton.dataset.openModal));
      return;
    }
    const closeButton = event.target.closest("[data-close-modal]");
    if (closeButton) {
      closeButton.closest("dialog")?.close();
      return;
    }
    const previewButton = event.target.closest("[data-preview-document]");
    if (previewButton) {
      const modal = document.getElementById("documentPreviewModal");
      const filename = document.getElementById("documentPreviewFilename");
      if (filename) filename.textContent = previewButton.dataset.previewDocument;
      openDialog(modal);
    }
  });

  const documentModal = document.getElementById("documentPreviewModal");
  documentModal?.addEventListener("click", event => {
    if (event.target === documentModal) documentModal.close();
  });
  const officerForm = document.getElementById("officerForm");
  officerForm?.addEventListener("submit", event => {
    event.preventDefault();
    document.getElementById("officerModal")?.close();
    notify("Corporate Officer details updated in this prototype.");
  });
  document.getElementById("officerModal")?.addEventListener("click", event => {
    if (event.target === event.currentTarget) event.currentTarget.close();
  });
})();