/* Company document preview dialogs for the PDF evidence package. */
(() => {
"use strict";
const modal=document.getElementById("documentPreviewModal");
function open(){if(modal&&!modal.open)modal.showModal();}
document.addEventListener("click",event=>{
const trigger=event.target.closest("[data-preview-document]");
if(trigger){document.getElementById("documentPreviewFilename").textContent=trigger.dataset.previewDocument;open();}
const close=event.target.closest("[data-close-modal]");
if(close)close.closest("dialog")?.close();
});
modal?.addEventListener("click",event=>{if(event.target===modal)modal.close();});
})();