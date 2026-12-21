(() => {
"use strict";
const toast=document.getElementById("toast");let timer;
function notify(message){if(!toast)return;toast.textContent=message;toast.classList.add("show");clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove("show"),2400);}
const statusViews={
open:{kicker:"ATTESTATION WINDOW OPEN · ACTION REQUIRED",heading:"Complete Your Annual Attestation",description:"Review and update your existing application. Your Corporate Officer confirms the attestation after you submit.",role:"Primary Contact",actions:[["View history","secondary","history"],["Start attestation","primary","start"]]},
waiting:{kicker:"SUBMITTED · WAITING FOR OFFICER",heading:"Waiting for Corporate Officer",description:"Your part is complete. The annual attestation is waiting for the Corporate Officer’s confirmation.",role:"Primary Contact",actions:[["View attestation history","secondary","history"]]},
officer:{kicker:"ACTION REQUIRED · CORPORATE OFFICER",heading:"Review and Confirm the Attestation",description:"The company has submitted. Review the application and confirm the annual attestation.",role:"Corporate Officer",actions:[["View history","secondary","history"],["Review & Confirm","primary","confirm"]]},
complete:{kicker:"CURRENT WINDOW · COMPLETE",heading:"Annual Attestation Complete",description:"Officer confirmation recorded January 12, 2027 in this example. Certification and downloads stay available.",role:"Primary Contact",actions:[["View attestation history","secondary","history"]]}
};
const params=new URLSearchParams(location.search),requested=params.get("state"),state=statusViews[requested]?requested:"open",view=statusViews[state];
document.getElementById("attestationKicker").textContent=view.kicker;
document.getElementById("attestationHeading").textContent=view.heading;
document.getElementById("attestationDescription").textContent=view.description;
document.querySelector(".company-topbar .role-pill").textContent=view.role;
const actions=document.getElementById("attestationActions");
view.actions.forEach(([label,style,action])=>{const b=document.createElement("button");b.type="button";b.className=style==="primary"?"company-primary":"company-secondary";b.textContent=label;b.dataset.attestationAction=action;actions.appendChild(b);});
document.querySelectorAll("[data-state-link]").forEach(link=>{if(link.dataset.stateLink===state){link.classList.add("active");link.setAttribute("aria-current","page");}else{link.classList.remove("active");link.removeAttribute("aria-current");}});
document.getElementById("attestationStatus").classList.add("state-"+state);
const dialogs=[...document.querySelectorAll(".company-modal")];
function openDialog(id){const d=document.getElementById(id);if(d&&!d.open)d.showModal();}
function closeDialog(el){const d=el.closest("dialog");if(d)d.close();}
document.addEventListener("click",event=>{
const open=event.target.closest("[data-open-modal]");if(open){openDialog(open.dataset.openModal);return;}
const close=event.target.closest("[data-close-modal]");if(close){closeDialog(close);return;}
const preview=event.target.closest("[data-preview-document]");if(preview){document.getElementById("documentPreviewTitle").textContent="Document Preview";document.getElementById("documentPreviewFilename").textContent=preview.dataset.previewDocument;openDialog("documentPreviewModal");return;}
});
dialogs.forEach(d=>d.addEventListener("click",e=>{if(e.target===d)d.close();}));
actions.addEventListener("click",event=>{const b=event.target.closest("[data-attestation-action]");if(!b)return;const action=b.dataset.attestationAction;if(action==="history"){const data={open:params.get("history")==="notstarted"?["Not Started for This Window","Not submitted","Not confirmed","—","—"]:["Window Closed","Not submitted","Not confirmed","—","—"],waiting:["Awaiting Corporate Officer","Dana Brooks (Primary Contact)","Not confirmed","January 10, 2027","—"],officer:["Awaiting Corporate Officer","Dana Brooks (Primary Contact)","Not confirmed","January 10, 2027","—"],complete:["Annual Attestation Complete","Dana Brooks (Primary Contact)","Jordan Reed","January 10, 2027","January 12, 2027"]}[state];["historyCurrentStatus","historyCurrentContact","historyCurrentOfficer","historyContactDate","historyOfficerDate"].forEach((id,i)=>document.getElementById(id).textContent=data[i]);openDialog("historyModal");}if(action==="start"){configureAttestationReview("primary");openDialog("attestationReviewModal");}if(action==="confirm"){configureAttestationReview("officer");openDialog("attestationReviewModal");}});
document.getElementById("downloadGraphics").addEventListener("click",e=>{e.preventDefault();notify("Approved R-Mark graphics download is a demo action.");});
document.getElementById("viewAgreement").addEventListener("click",()=>openDialog("agreementModal"));
document.getElementById("officerForm").addEventListener("submit",e=>{e.preventDefault();document.getElementById("officerModal").close();notify("Corporate Officer details updated in this prototype.");});
document.getElementById("engineerForm").addEventListener("submit",e=>{e.preventDefault();document.getElementById("engineerModal").close();notify("Reviewing Engineer submitted in this prototype.");});
document.getElementById("saveEngineer").addEventListener("click",()=>{document.getElementById("engineerModal").close();notify("Reviewing Engineer details saved in this prototype.");});
document.querySelectorAll("[data-company-placeholder]").forEach(b=>b.addEventListener("click",()=>notify(b.dataset.companyPlaceholder+" interaction is coming in a later page.")));


/* Reuse the Annual Attestation review modal for both PDF review flows. */
let attestationReviewMode="primary";
function configureAttestationReview(mode){
  attestationReviewMode=mode;
  const officer=mode==="officer";
  attestationDialog?.classList.toggle("officer-review-mode",officer);
  attestationDialog?.querySelectorAll(".attestation-review-grid input").forEach(field=>{
    field.readOnly=officer;
    field.tabIndex=officer?-1:0;
  });
  document.getElementById("attestationReviewerRole").textContent=officer
    ?"Harbor Steel Systems · 2027 · Jordan Reed (Corporate Officer)"
    :"Harbor Steel Systems · 2027 · Dana Brooks (Primary Contact)";
  document.getElementById("attestationReviewerNotice").textContent=officer
    ?"Review the company’s submitted application. Primary Contact confirmed January 10, 2027."
    :"Review and update your application before you confirm. Saved changes are reported to RMark Admin.";
  document.getElementById("attestationReviewTitle").textContent="Annual Attestation · Review Application";
  document.getElementById("attestationConfirmationCopy").textContent=officer
    ?"I confirm that I have reviewed the company’s submitted application and that the information is accurate and complete. I approve this annual attestation on behalf of the company."
    :"I confirm that I have reviewed the company application information above and that it is accurate and complete to the best of my knowledge. I understand that saved changes are reported to RMark Admin and that this submission will be sent to the Corporate Officer for confirmation.";
  document.getElementById("attestationConfirmationLabel").textContent=officer
    ?"I confirm and approve this annual attestation as the Corporate Officer."
    :"I confirm the information provided and submit this annual attestation.";
  document.getElementById("submitPrimaryAttestation").textContent=officer?"Confirm Attestation":"Submit Attestation";
  document.getElementById("primaryAttestationConfirm").checked=false;
}

/* Annual Attestation review modal — PDF pages 25–26 and 30–31. */
const attestationDialog=document.getElementById("attestationReviewModal");
document.querySelectorAll("[data-close-attestation]").forEach(button=>button.addEventListener("click",()=>attestationDialog?.close()));
attestationDialog?.addEventListener("click",event=>{if(event.target===attestationDialog)attestationDialog.close();});
document.getElementById("submitPrimaryAttestation")?.addEventListener("click",()=>{
  const confirmation=document.getElementById("primaryAttestationConfirm");
  if(!confirmation?.checked){confirmation?.focus();notify("Please confirm the attestation statement before submitting.");return;}
  attestationDialog?.close();
  if(attestationReviewMode==="officer"){
    notify("Annual attestation confirmed by the Corporate Officer.");
    window.location.search="?state=complete";
  }else{
    notify("Annual attestation submitted. Waiting for Corporate Officer confirmation.");
    window.location.search="?state=waiting";
  }
});

})();