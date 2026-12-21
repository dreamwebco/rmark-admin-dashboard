/* Company QED modals and prototype form interactions. */
(() => {
"use strict";
const toast=document.getElementById("toast"),manageModal=document.getElementById("manageQedModal"),addModal=document.getElementById("addQedModal");
let toastTimer;
function notify(message){if(!toast)return;toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2800);}
function openDialog(d){if(d&&!d.open)d.showModal();}
document.getElementById("openManageQeds")?.addEventListener("click",()=>{openDialog(manageModal);history.replaceState(null,"","#manage-qeds");});
if(location.hash==="#manage-qeds")openDialog(manageModal);
document.getElementById("openAddQed")?.addEventListener("click",()=>openDialog(addModal));
document.querySelector('[data-close-qed]')?.addEventListener("click",()=>manageModal?.close());
document.querySelector('[data-close-add-qed]')?.addEventListener("click",()=>addModal?.close());
[manageModal,addModal].forEach(d=>d?.addEventListener("click",e=>{if(e.target===d)d.close();}));
addModal?.addEventListener("close",()=>{if(manageModal?.open)manageModal.focus();});
document.getElementById("editMorgan")?.addEventListener("click",()=>{document.getElementById("qedDetails")?.scrollIntoView({behavior:"smooth",block:"start"});document.getElementById("editIndicator").textContent="Editing active QED";notify("Morgan Ellis’ active QED record is ready to edit.");});
document.getElementById("viewCasey")?.addEventListener("click",()=>notify("Casey Morgan’s ended QED is retained in company history."));
document.getElementById("saveQed")?.addEventListener("click",()=>notify("QED changes saved. This is a prototype preview."));
document.getElementById("manageQedForm")?.addEventListener("submit",e=>{e.preventDefault();notify("QED submitted for review. This is a prototype preview.");});
document.getElementById("saveNewQed")?.addEventListener("click",()=>{notify("New QED saved. This is a prototype preview.");addModal?.close();});
document.getElementById("addQedForm")?.addEventListener("submit",e=>{e.preventDefault();notify("New QED submitted for review. This is a prototype preview.");addModal?.close();});
document.addEventListener("click",e=>{\nconst open=e.target.closest("[data-open-modal]");if(open){const target=document.getElementById(open.dataset.openModal);if(target&&!target.open)target.showModal();return;}\nconst close=e.target.closest("[data-close-modal]");if(close){close.closest("dialog")?.close();return;}
const trigger=e.target.closest("[data-preview-document]");if(trigger){const modal=document.getElementById("documentPreviewModal");document.getElementById("documentPreviewFilename").textContent=trigger.dataset.previewDocument;openDialog(modal);}
const close=e.target.closest("[data-close-modal]");if(close)close.closest("dialog")?.close();
});
const preview=document.getElementById("documentPreviewModal");preview?.addEventListener("click",e=>{if(e.target===preview)preview.close();});\ndocument.getElementById("officerForm")?.addEventListener("submit",e=>{e.preventDefault();document.getElementById("officerModal")?.close();notify("Corporate Officer details updated in this prototype.");});\ndocument.getElementById("officerModal")?.addEventListener("click",e=>{if(e.target===e.currentTarget)e.currentTarget.close();});
})();