(() => {
"use strict";
const toast=document.getElementById("toast");let timer;
function notify(message){toast.textContent=message;toast.classList.add("show");clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove("show"),2400);}

const statusViews = {
  open: {
    kicker: "ATTESTATION WINDOW OPEN · ACTION REQUIRED",
    heading: "Complete Your Annual Attestation",
    description: "Review and update your existing application. Your Corporate Officer confirms the attestation after you submit.",
    role: "Primary Contact",
    actions: [["View history","secondary","history"],["Start attestation","primary","start"]]
  },
  waiting: {
    kicker: "SUBMITTED · WAITING FOR OFFICER",
    heading: "Waiting for Corporate Officer",
    description: "Your part is complete. The annual attestation is waiting for the Corporate Officer’s confirmation.",
    role: "Primary Contact",
    actions: [["View attestation history","secondary","history"]]
  },
  officer: {
    kicker: "ACTION REQUIRED · CORPORATE OFFICER",
    heading: "Review and Confirm the Attestation",
    description: "The company has submitted. Review the application and confirm the annual attestation.",
    role: "Corporate Officer",
    actions: [["View history","secondary","history"],["Review & Confirm","primary","confirm"]]
  },
  complete: {
    kicker: "CURRENT WINDOW · COMPLETE",
    heading: "Annual Attestation Complete",
    description: "Officer confirmation recorded January 12, 2027 in this example. Certification and downloads stay available.",
    role: "Primary Contact",
    actions: [["View attestation history","secondary","history"]]
  }
};

const params = new URLSearchParams(window.location.search);
const requestedState = params.get("state");
const state = statusViews[requestedState] ? requestedState : "open";
const view = statusViews[state];
document.getElementById("attestationKicker").textContent = view.kicker;
document.getElementById("attestationHeading").textContent = view.heading;
document.getElementById("attestationDescription").textContent = view.description;
document.querySelector(".company-topbar .role-pill").textContent = view.role;

const actions = document.getElementById("attestationActions");
view.actions.forEach(([label,style,action]) => {
  const button=document.createElement("button");
  button.type="button";
  button.className=style==="primary"?"company-primary":"company-secondary";
  button.textContent=label;
  button.dataset.attestationAction=action;
  actions.appendChild(button);
});
document.querySelectorAll("[data-state-link]").forEach(link => {
  if(link.dataset.stateLink===state){link.classList.add("active");link.setAttribute("aria-current","page");}
  else {link.classList.remove("active");link.removeAttribute("aria-current");}
});
document.getElementById("attestationStatus").classList.add("state-"+state);

actions.addEventListener("click",event=>{
  const button=event.target.closest("[data-attestation-action]");
  if(!button)return;
  const action=button.dataset.attestationAction;
  if(action==="history")notify("Attestation History will be added with the attestation pages.");
  if(action==="start")notify("Annual Attestation form will be added with PDF page 25.");
  if(action==="confirm")notify("Corporate Officer confirmation form will be added with PDF page 30.");
});

document.getElementById("downloadGraphics").addEventListener("click",e=>{e.preventDefault();notify("Approved R-Mark graphics download is a demo action.");});
document.getElementById("viewAgreement").addEventListener("click",()=>notify("Signed License Agreement preview will be added with PDF page 22."));
document.querySelectorAll("[data-company-placeholder]").forEach(button=>button.addEventListener("click",()=>notify(button.dataset.companyPlaceholder+" interaction is coming in a later page.")));
})();