(() => {
"use strict";
const openTab=document.getElementById("openTab"), resolvedTab=document.getElementById("resolvedTab");
const openList=document.getElementById("openMessages"), resolvedList=document.getElementById("resolvedMessages");
const openCount=document.getElementById("openCount"), intro=document.getElementById("messagesIntro");
const resolveAll=document.getElementById("resolveAll"), resolveDialog=document.getElementById("resolveDialog");
const askDialog=document.getElementById("askDialog"), toast=document.getElementById("toast");
let count=2, timer;
function notify(message){if(!toast)return;toast.textContent=message;toast.classList.add("show");clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove("show"),2400);}
function setTab(tab){
const isOpen=tab==="open";openList.hidden=!isOpen;resolvedList.hidden=isOpen;
openTab.classList.toggle("active",isOpen);resolvedTab.classList.toggle("active",!isOpen);
openTab.setAttribute("aria-selected",String(isOpen));resolvedTab.setAttribute("aria-selected",String(!isOpen));
intro.textContent=isOpen?(count===1?"1 open comment for Summit Storage Works.":count+" open comments for Summit Storage Works."):"No open comments. Resolved conversations stay here for reference.";
resolveAll.hidden=!isOpen||count===0;
}
function resolve(id){
const card=openList.querySelector('[data-message="'+id+'"]');if(!card)return;
const copy=resolvedList.querySelector('[data-message="'+id+'"]');if(copy)copy.hidden=false;
card.remove();count=Math.max(0,count-1);openCount.textContent=count;setTab("open");
if(count===0){notify("All open comments have been resolved.");setTab("resolved");}
}
openTab.addEventListener("click",()=>setTab("open"));resolvedTab.addEventListener("click",()=>setTab("resolved"));
document.querySelectorAll(".resolve-one").forEach(button=>button.addEventListener("click",()=>resolve(button.closest("[data-message]").dataset.message)));
resolveAll.addEventListener("click",()=>{resolveDialog.hidden=false;});
document.getElementById("cancelResolve").addEventListener("click",()=>resolveDialog.hidden=true);
document.getElementById("confirmResolve").addEventListener("click",()=>{["qed","checklist"].forEach(resolve);resolveDialog.hidden=true;setTab("resolved");});
document.getElementById("askAdmin").addEventListener("click",()=>askDialog.hidden=false);
function closeAsk(){askDialog.hidden=true;}
document.getElementById("closeAsk").addEventListener("click",closeAsk);document.getElementById("cancelAsk").addEventListener("click",closeAsk);
document.getElementById("sendAsk").addEventListener("click",()=>{const subject=document.getElementById("questionSubject").value.trim(),body=document.getElementById("questionBody").value.trim();if(!subject||!body){notify("Please enter a subject and message.");return;}closeAsk();document.getElementById("questionSubject").value="";document.getElementById("questionBody").value="";notify("Your question has been prepared in this demo.");});
[askDialog,resolveDialog].forEach(dialog=>dialog.addEventListener("click",event=>{if(event.target===dialog)dialog.hidden=true;}));
setTab("open");
})();