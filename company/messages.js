(() => {
"use strict";
const openList=document.getElementById("openMessages"),resolvedList=document.getElementById("resolvedMessages");
const openCount=document.getElementById("openCount"),resolveAll=document.getElementById("resolveAll");
const resolveDialog=document.getElementById("resolveDialog"),askDialog=document.getElementById("askDialog"),replyDialog=document.getElementById("replyDialog"),toast=document.getElementById("toast");
let count=2,timer;
function notify(message){if(!toast)return;toast.textContent=message;toast.classList.add("show");clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove("show"),2400);}
function resolve(id){
const card=openList.querySelector('[data-message="'+id+'"]');if(!card)return;
card.querySelector(".message-card-top").innerHTML='<span class="message-status resolved">RESOLVED</span>';
const action=card.querySelector(".resolve-one");if(action)action.remove();
const meta=card.querySelector(".message-meta");if(meta)meta.textContent="Resolved by Summit Storage Works";
card.dataset.resolved="true";resolvedList.appendChild(card);
count=Math.max(0,count-1);openCount.textContent=count;
if(count===0){resolveAll.hidden=true;notify("All open comments have been resolved.");}
}
document.querySelectorAll(".resolve-one").forEach(button=>button.addEventListener("click",()=>resolve(button.closest("[data-message]").dataset.message)));
resolveAll.addEventListener("click",()=>{resolveDialog.hidden=false;});
document.getElementById("cancelResolve").addEventListener("click",()=>resolveDialog.hidden=true);
document.getElementById("confirmResolve").addEventListener("click",()=>{["qed","checklist"].forEach(resolve);resolveDialog.hidden=true;});
document.getElementById("askAdmin").addEventListener("click",()=>askDialog.hidden=false);
function closeAsk(){askDialog.hidden=true;}
document.getElementById("closeAsk").addEventListener("click",closeAsk);document.getElementById("cancelAsk").addEventListener("click",closeAsk);
document.getElementById("sendAsk").addEventListener("click",()=>{const subject=document.getElementById("questionSubject").value.trim(),body=document.getElementById("questionBody").value.trim();if(!subject||!body){notify("Please enter a subject and message.");return;}closeAsk();document.getElementById("questionSubject").value="";document.getElementById("questionBody").value="";notify("Your question has been prepared in this demo.");});
document.getElementById("replyThread").addEventListener("click",()=>replyDialog.hidden=false);
function closeReply(){replyDialog.hidden=true;}
document.getElementById("closeReply").addEventListener("click",closeReply);document.getElementById("cancelReply").addEventListener("click",closeReply);
document.getElementById("sendReply").addEventListener("click",()=>{const value=document.getElementById("threadReplyText").value.trim();if(!value){notify("Please enter your reply.");return;}closeReply();document.getElementById("threadReplyText").value="";notify("Your reply has been prepared in this demo.");});
[askDialog,resolveDialog,replyDialog].forEach(dialog=>dialog.addEventListener("click",event=>{if(event.target===dialog)dialog.hidden=true;}));
})();