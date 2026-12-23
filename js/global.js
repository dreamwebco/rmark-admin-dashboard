/* ===== MODAL EVENT DELEGATION (EARLY BINDING) =====
   Capture clicks before legacy page handlers so modal triggers cannot be
   swallowed by navigation or accordion listeners. */
(() => {
  "use strict";
  document.addEventListener("click", (event) => {
    const close = event.target.closest("[data-modal-close]");
    if (close) {
      const dialog = close.closest("dialog");
      if (dialog?.open) dialog.close();
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }

    const edit = event.target.closest("[data-edit-standard]");
    const trigger = event.target.closest("[data-modal-open]");
    const addCompany = event.target.closest("#addCompany");
    let dialog = null;

    if (edit) {
      dialog = document.getElementById("editStandardModal");
      const row = edit.closest("tr");
      const fields = dialog?.querySelectorAll("input");
      if (fields?.[0]) fields[0].value = row?.children[1]?.textContent.trim() || "";
      if (fields?.[1]) fields[1].value = row?.children[2]?.textContent.trim() || "";
    } else if (trigger) {
      dialog = document.getElementById(trigger.dataset.modalOpen);
    } else if (addCompany) {
      dialog = document.getElementById("addCompanyModal");
    }

    if (!dialog) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (typeof dialog.showModal === "function") {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
      dialog.style.display = "block";
    }
  }, true);
})();

/* R-MARK ADMIN DASHBOARD — SHARED SITE SCRIPT
   Page-specific sections are grouped and documented below. */


/* ===== WORKFLOW STEPS 1–8 ===== */

(()=>{
const n=Number(document.body.dataset.page),$=id=>document.getElementById(id);
if(!n)return;
const cfg={
6:{tag:'New Company · Admin Record',last:'Not recorded',eyebrow:'Company Created',title:'Ironbridge’s Application Has Not Started',message:'This is the saved company record. The Primary Contact completes the application separately.',step:1,kind:'setup'},
7:{tag:'MH16.1 · Structural',last:'Not recorded',eyebrow:'Waiting on Ironbridge Rack Systems',title:'Add Product Integrity Evidence',message:'The other evidence is saved in the draft. Once Product Integrity is added, Ironbridge can submit the package to the assigned Officer.',step:2,kind:'draft'},
8:{tag:'MH16.1 · Structural',last:'Not recorded',eyebrow:'Waiting on Ironbridge Rack Systems',title:'Add Product Integrity Evidence',message:'The other evidence is saved in the draft. Once Product Integrity is added, Ironbridge can submit the package to the assigned Officer.',step:2,kind:'general'},
9:{tag:'MH16.1 · Structural',last:'Not recorded',eyebrow:'Waiting on Ironbridge Rack Systems',title:'Add Product Integrity Evidence',message:'The other evidence is saved in the draft. Once Product Integrity is added, Ironbridge can submit the package to the assigned Officer.',step:2,kind:'docs'},
10:{tag:'MH16.1 · Structural',last:'Dec. 4, 10:20 a.m. ET',eyebrow:'Initial Confirmation Complete',title:'Corporate Officer Confirmation Recorded',message:'Morgan Lee confirmed the submitted version. Ironbridge can now submit the Engineering Review Report.',step:4,kind:'officer'},
11:{tag:'MH16.1 · Structural · Admin review example',last:'Dec. 4, 10:20 a.m. ET',eyebrow:'Waiting on Ironbridge Rack Systems',title:'Awaiting Engineering Review Report',message:'Ironbridge uploads the report. RMark Admin can review it once uploaded.',step:4,kind:'pending'},
12:{tag:'MH16.1 · Structural · Admin review example',last:'Dec. 4, 10:20 a.m. ET',eyebrow:'Waiting on RMark Admin',title:'Ready for Final Review',message:'Ironbridge uploaded the Engineering Review Report. Expand it below to review.',step:5,kind:'uploaded'},
13:{tag:'MH16.1 · Structural · Admin review example',last:'Dec. 4, 10:20 a.m. ET',eyebrow:'Waiting on RMark Admin',title:'Ready for Final Review',message:'Ironbridge uploaded the Engineering Review Report. Expand it below to review.',step:5,kind:'preview'}
};
const x=cfg[n];if(!x)return;
$('recordStageTag').textContent=x.tag;$('recordLastLogin').textContent=x.last;
$('recordBannerEyebrow').textContent=x.eyebrow;$('recordBannerTitle').textContent=x.title;$('recordBannerText').textContent=x.message;$('recordStep').textContent='Step '+x.step+' of 5'+(n===10?' · Engineering Review':'');
const detail=(a,b)=>'<div class="detail-row"><strong>'+a+'</strong><span>'+b+'</span></div>';
const sections=(opened,submitted=false)=>'<div class="application-sections">'+[
['General Application',submitted?'Submitted':'Saved in draft','general'],
['Corporate Officer & Manufacturing Locations',submitted?'Officer and location submitted':'Officer assigned · 1 location saved','officer'],
['Qualified Engineering Delegate',submitted?'Credential submitted':'Credential saved','qed'],
['Product / Model & Standard',submitted?'Submitted':'Product and standard saved','product'],
['Documentation Package',submitted?'3 uploaded':'2 uploaded · 1 missing','docs']
].map(([a,b,c])=>'<div class="application-section '+(opened===c?'open':'')+'"><button type="button" aria-expanded="'+(opened===c)+'"><b>'+a+'</b><span>'+b+'</span><em>'+(opened===c?'−':'+')+'</em></button>'+(opened===c?'<div class="section-content">'+(c==='general'?detail('Name of Application Company','Ironbridge Rack Systems')+detail('Country','United States')+detail('Street Address','Sample facility address')+detail('City','Sample city')+detail('State / Province','Sample state')+detail('Postal Code','Sample postal code')+detail('Primary Contact Name','Avery Chen')+detail('E-mail Address','avery.chen@example.com')+detail('Phone','Sample phone')+detail('Website','example.com')+detail('RMI Member in Good Standing','Yes')+detail('Affiliate Company','Not applicable'):c==='docs'?'<div class="doc-line"><b>Material Integrity</b><span>Material Integrity SOP.pdf · View file</span></div><div class="doc-line"><b>Product Integrity</b><span>Missing · no file uploaded</span></div><div class="doc-line"><b>Welding Integrity</b><span>Welding Integrity SOP.pdf · View file</span></div><div class="doc-line"><b>Third-party evidence</b><span>Not applicable</span></div>':'<p>Saved information is available for admin review.</p>')+'</div>':'')+'</div>').join('')+'</div>';
const contacts=(n===6?[
['Primary Contact','Avery Chen','avery.chen@example.com'],['Corporate Officer','Waiting',''],['QED','Waiting','']
]:n<=9?[
['Primary Contact','Avery Chen','avery.chen@example.com'],['Corporate Officer','Morgan Lee','morgan.lee@example.com'],['QED','Taylor Brooks','taylor.brooks@example.com']
]:n===10?[
['Primary Contact','Avery Chen','avery.chen@example.com'],['Corporate Officer','Morgan Lee','morgan.lee@example.com'],['QED','Taylor Brooks','taylor.brooks@example.com']
]:[
['Primary Contact','Avery Chen','avery.chen@example.com'],['Corporate Officer','Morgan Lee','morgan.lee@example.com'],['QED 1','Taylor Brooks','taylor.brooks@example.com'],['QED 2','Jordan Cole','jordan.cole@example.com'],['Reviewing Engineer','Jordan Ellis','jordan.ellis@example.com']
]).map(([role,name,email])=>'<div class="contact-row"><b>'+role+'</b><span>'+name+(email?'<small>'+email+'</small>':'')+'</span></div>').join('');
$('recordContacts').innerHTML=contacts;
let cards='';
if(x.kind==='setup')cards='<section class="record-card"><h3>Saved Company Details</h3>'+detail('Company','Ironbridge Rack Systems')+detail('Standard','Not yet selected')+detail('Application','Not submitted')+detail('Start Date','December 1, 2026')+'</section>';
if(['draft','general','docs'].includes(x.kind))cards='<section class="record-card"><h3>Application Draft</h3><p class="card-subtitle">Not submitted · Admin can edit directly or impersonate the company</p>'+sections(x.kind==='general'?'general':x.kind==='docs'?'docs':'')+'</section>';
if(x.kind==='officer')cards='<section class="record-card"><h3>Corporate Officer Certification Statement</h3>'+detail('Certification Statement','I confirm that I have reviewed and approved the RMark Application, the QED, and the Documentation Package.')+detail('Assigned Officer','Morgan Lee')+detail('Officer Status','Waiting for January Attestation')+detail('Confirmed Version','Version 1 · Dec. 4, 11:05 a.m. ET')+'</section><section class="record-card"><h3>Submitted Application</h3><p class="card-subtitle">Submitted Version 1 · Admin can edit directly or impersonate the company</p>'+sections('',true)+'</section>';
if(['pending','uploaded','preview'].includes(x.kind))cards='<section class="record-card"><h3>Engineering Review</h3>'+detail('Engineering Review Report',x.kind==='pending'?'Not yet uploaded':'Ironbridge Engineering Review Report.pdf'+(x.kind==='preview'?'':'　＋'))+(x.kind==='preview'?'<div class="report-preview"><b>Ironbridge Engineering Review Report.pdf</b><p>Sample report preview · Jordan Ellis<br>Scope: MH16.1 · Structural. This sample report identifies the product and supporting materials reviewed and records the engineer’s findings.</p><button data-record-toast="Opening sample engineering report">View PDF</button></div>':'')+'</section><section class="record-card"><h3>Submitted Application</h3><p class="card-subtitle">Submitted Version 1 · Admin can edit directly or impersonate the company</p>'+sections('',true)+'</section>';
$('recordMainContent').innerHTML=cards;
$('inspectionCard').classList.toggle('hidden',n<10);
$('progressStages').querySelectorAll('div').forEach((el,i)=>{el.classList.toggle('complete',i<x.step-1);el.classList.toggle('current',i===x.step-1);el.querySelector('small').textContent=i<x.step-1?'Complete':i===x.step-1?'Current Stage':'Upcoming'});
const files=['company-setup.html','application-draft.html','general-application.html','documentation-package.html','officer-confirmation.html','engineering-report-pending.html','final-review-report-uploaded.html','engineering-report-preview.html','final-review-license-agreement-pending.html','certification-issued.html'];
const stepNames=['Company Setup','Application Draft','General Application','Documentation Package','Officer Confirmation','Engineering Report Pending','Final Review · Report Uploaded','Engineering Report Preview','Final Review · License Agreement Pending','Certification Issued'];
let stepNav=document.querySelector('.record-review-nav');
if(!stepNav){
 stepNav=document.createElement('nav');stepNav.className='record-review-nav step-access-nav';
 stepNav.innerHTML='<div><b>Company Workflow Steps</b><p>Use these links to move between the example stages and review each section.</p></div><div class="review-controls"><a class="step-prev">← Previous step</a><a class="step-next">Next step →</a><a href="./company-setup.html">All steps and sections</a></div>';
 document.querySelector('.company-record').append(stepNav);
}
stepNav.querySelector('b').textContent='Company Workflow Steps';
const controls=stepNav.querySelector('.review-controls');
if(controls){
 const prev=controls.querySelector('#prevPage,.step-prev');
 const next=controls.querySelector('#nextPage,.step-next');
 if(prev){prev.href='./'+files[Math.max(0,n-7)];prev.textContent='← Previous step';if(n===6)prev.style.display='none';}
 if(next){next.href='./'+files[Math.min(9,n-5)];next.textContent='Next step →';if(n===13)next.style.display='none';}
 if(!controls.querySelector('a[href="./company-setup.html"]:not(#prevPage)')){const all=document.createElement('a');all.href='./company-setup.html';all.textContent='All steps and sections';controls.append(all);}
}
let stepLinks=stepNav.querySelector('.step-access-links');
if(!stepLinks){stepLinks=document.createElement('div');stepLinks.className='step-access-links';stepNav.append(stepLinks);}
stepLinks.innerHTML=files.map((file,i)=>'<a href="./'+file+'" '+(i===n-6?'aria-current="page"':'')+'>'+(i+1)+'. '+stepNames[i]+'</a>').join('');
if(!document.getElementById('step-access-styles')){
 const style=document.createElement('style');style.id='step-access-styles';style.textContent='.step-access-nav{margin-top:18px}.step-access-links{display:flex;flex-wrap:wrap;gap:7px 16px;margin-top:12px;padding-top:10px;border-top:1px solid var(--line)}.step-access-links a{font-size:13px;color:#984624;text-decoration:none;font-weight:700}.step-access-links a[aria-current="page"]{color:var(--ink);text-decoration:underline;text-underline-offset:3px}.step-access-links a:hover{text-decoration:underline}.step-access-nav .review-controls a{cursor:pointer}';
 document.head.append(style);
}
document.querySelectorAll('[data-record-toast]').forEach(b=>b.addEventListener('click',()=>{const t=$('toast');t.textContent=b.dataset.recordToast+' · Demo action';t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2200)}));
document.querySelectorAll('.application-section>button').forEach(b=>b.addEventListener('click',()=>{const section=b.closest('.application-section');const wasOpen=section.classList.contains('open');section.classList.toggle('open',!wasOpen);b.setAttribute('aria-expanded',String(!wasOpen));b.querySelector('em').textContent=wasOpen?'+':'−';const content=section.querySelector('.section-content');if(content)content.remove();else{const key=section.querySelector('b').textContent;const temp=document.createElement('div');temp.innerHTML=sections(key==='General Application'?'general':key==='Documentation Package'?'docs':'officer');const replacement=temp.querySelector('.application-section.open .section-content');if(replacement)section.append(replacement);}}));
})();


/* ===== WORKFLOW STEPS 9–10 ===== */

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


/* ===== DASHBOARD ===== */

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

  document.getElementById("addCompany")?.addEventListener("click", (event) => {
    const modal = document.getElementById("addCompanyModal");
    if (modal?.showModal) {
      event.preventDefault();
      modal.showModal();
    } else {
      window.location.href = "./companies.html";
    }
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


/* ===== COMPANIES DIRECTORY ===== */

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


/* ===== ANNUAL ATTESTATION ===== */

/* Annual Attestation page interactions */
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
})();


/* ===== PDF SCREENS 22–31: COMMUNICATIONS AND MAINTENANCE =====
   Shared interactions for the submitted application, thread views,
   annual attestation directory and standards directory.
*/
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

  document.querySelectorAll("[data-resolve-thread]").forEach((button) => {
    button.addEventListener("click", () => {
      notify("Thread marked as resolved in this demo.");
      button.textContent = "Resolved";
      button.disabled = true;
    });
  });

  document.querySelectorAll("[data-send-reply]").forEach((button) => {
    button.addEventListener("click", () => {
      const field = document.getElementById("threadReply");
      if (!field || !field.value.trim()) {
        notify("Write a reply before sending.");
        field?.focus();
        return;
      }
      notify("Reply added to this sample conversation.");
      field.value = "";
    });
  });

  const resolveDialog = document.getElementById("resolveDialog");
  document.querySelector("[data-resolve-all]")?.addEventListener("click", () => {
    if (resolveDialog?.showModal) resolveDialog.showModal();
    else notify("Resolve comments confirmation is unavailable in this browser.");
  });
  document.querySelector("[data-close-dialog]")?.addEventListener("click", () => resolveDialog?.close());
  document.querySelector("[data-confirm-resolve]")?.addEventListener("click", () => {
    resolveDialog?.close();
    notify("2 comments resolved. Certification has not advanced.");
    window.location.href = "./northline-engineering-review-resolved.html";
  });

  document.querySelectorAll("[data-ask-question]").forEach((button) => {
    button.addEventListener("click", () => notify("Question composer opened in this demo."));
  });

  document.querySelectorAll(".expand-standard").forEach((button) => {
    button.addEventListener("click", () => {
      const row = button.closest("tr");
      const next = row?.nextElementSibling;
      const isExpanded = button.getAttribute("aria-expanded") === "true";

      if (next?.classList.contains("standard-expanded")) {
        next.remove();
      } else if (!isExpanded && button.dataset.standard === "0") {
        const detailRow = document.createElement("tr");
        detailRow.className = "standard-expanded";
        const cell = document.createElement("td");
        cell.colSpan = 5;
        const table = document.createElement("table");
        table.className = "nested-table";
        table.innerHTML = "<colgroup><col style=\"width:24%\"><col style=\"width:19.7%\"><col style=\"width:29.3%\"><col style=\"width:27%\"></colgroup><thead><tr><th>Company</th><th>Primary Contact Name</th><th>Email</th><th>Last Attested</th></tr></thead><tbody><tr><td>Atlas Storage Systems</td><td>Morgan Parker</td><td>morgan.parker@example.com</td><td>Jan. 22, 2026</td></tr><tr><td>Fox River Storage</td><td>Jordan Smith</td><td>jordan.smith@example.com</td><td>Jan. 14, 2027</td></tr><tr><td>Oakridge Steel Works</td><td>Cameron Lee</td><td>cameron.lee@example.com</td><td>Jan. 28, 2026</td></tr><tr><td>Valley Steel Systems</td><td>Sam Rivera</td><td>sam.rivera@example.com</td><td>Jan. 19, 2027</td></tr></tbody>";
        cell.append(table);
        detailRow.append(cell);
        row.after(detailRow);
      }

      const nextExpanded = !isExpanded;
      button.setAttribute("aria-expanded", String(nextExpanded));
      button.textContent = nextExpanded ? "⌃" : "⌄";
    });
  });

  document.querySelectorAll("[data-toast]").forEach((button) => {
    button.addEventListener("click", () => notify(button.dataset.toast));
  });
})();


/* PDF page 23 — Engineering Review submitted-application accordions.
   This page is a standalone record view, not one of the numbered workflow
   screens, so its accordions are initialized independently here.
*/
(() => {
  const page = document.body.dataset.page;
  if (page !== "23") return;

  const panelContent = {
    "General Application": [
      ["Company", "Ironbridge Rack Systems"],
      ["Country", "United States"],
      ["Street Address", "Sample facility address"],
      ["Primary Contact", "Avery Chen · avery.chen@example.com"]
    ],
    "Corporate Officer & Manufacturing Locations": [
      ["Corporate Officer", "Morgan Lee · morgan.lee@example.com"],
      ["Manufacturing Locations", "Main plant · 1 location submitted"]
    ],
    "Qualified Engineering Delegate": [
      ["Qualified Engineering Delegate", "Taylor Brooks"],
      ["Credential", "Submitted for review"]
    ],
    "Product / Model & Standard": [
      ["Product / Model", "Rack system"],
      ["Applicable Standard", "MH16.1 · Structural"]
    ],
    "Documentation Package": [
      ["Uploaded Documents", "3 files uploaded"],
      ["Status", "Submitted"]
    ]
  };

  document.querySelectorAll(".application-section > button").forEach((button) => {
    button.addEventListener("click", () => {
      const section = button.closest(".application-section");
      const wasOpen = section.classList.contains("open");
      document.querySelectorAll(".application-section.open").forEach((openSection) => {
        openSection.classList.remove("open");
        openSection.querySelector("button")?.setAttribute("aria-expanded", "false");
        const indicator = openSection.querySelector("em");
        if (indicator) indicator.textContent = "+";
        openSection.querySelector(".section-content")?.remove();
      });
      if (wasOpen) return;

      section.classList.add("open");
      button.setAttribute("aria-expanded", "true");
      const indicator = button.querySelector("em");
      if (indicator) indicator.textContent = "−";
      const content = document.createElement("div");
      content.className = "section-content";
      (panelContent[button.querySelector("b")?.textContent.trim()] || []).forEach(([label, value]) => {
        const row = document.createElement("div");
        row.className = "detail-row";
        const strong = document.createElement("strong");
        strong.textContent = label;
        const span = document.createElement("span");
        span.textContent = value;
        row.append(strong, span);
        content.append(row);
      });
      section.append(content);
    });
  });
})();


/* ===== PDF MODAL INTERACTIONS =====
   Shared dialog handling for Add Company, document previews, certification
   actions, and Maintenance standard create/edit forms. */
(() => {
  "use strict";

  const notifyModalAction = (message) => {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(window.__modalToastTimer);
    window.__modalToastTimer = window.setTimeout(() => toast.classList.remove("show"), 2400);
  };

  document.querySelectorAll("[data-modal-open]").forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      const id = trigger.dataset.modalOpen;
      const dialog = document.getElementById(id);
      if (!dialog) return;
      event.preventDefault();
      if (trigger.hasAttribute("data-edit-standard")) {
        const row = trigger.closest("tr");
        const fields = dialog.querySelectorAll("input");
        if (fields[0]) fields[0].value = row?.children[1]?.textContent.trim() || "";
        if (fields[1]) fields[1].value = row?.children[2]?.textContent.trim() || "";
      }
      if (dialog.showModal) dialog.showModal();
    });
  });

  document.querySelectorAll("[data-edit-standard]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const dialog = document.getElementById("editStandardModal");
      if (!dialog) return;
      const row = trigger.closest("tr");
      const fields = dialog.querySelectorAll("input");
      if (fields[0]) fields[0].value = row?.children[1]?.textContent.trim() || "";
      if (fields[1]) fields[1].value = row?.children[2]?.textContent.trim() || "";
      if (dialog.showModal) dialog.showModal();
    });
  });

  document.querySelectorAll("[data-modal-close]").forEach((button) => {
    button.addEventListener("click", () => button.closest("dialog")?.close());
  });

  document.querySelectorAll("dialog.app-modal").forEach((dialog) => {
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  });

  document.getElementById("addCompanyForm")?.addEventListener("submit", (event) => {
    event.preventDefault();
    document.getElementById("addCompanyModal")?.close();
    event.currentTarget.reset();
    notifyModalAction("Company created in this demo.");
  });

  document.querySelectorAll("[data-modal-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const type = form.dataset.modalForm;
      if (type === "manual-attestation") {
        const start = form.elements.startDate.value;
        const end = form.elements.endDate.value;
        if (end < start) {
          form.elements.endDate.setCustomValidity("End Date must be on or after Start Date.");
          form.elements.endDate.reportValidity();
          form.elements.endDate.setCustomValidity("");
          return;
        }
      }
      const dialog = form.closest("dialog");
      dialog?.close();
      if (type === "add-standard") notifyModalAction("Standard created in this demo.");
      else if (type === "edit-standard") notifyModalAction("Standard updated in this demo.");
      else if (type === "pause") notifyModalAction("Certification paused in this demo.");
      else if (type === "revoke") notifyModalAction("Certification revocation recorded in this demo.");
      else if (type === "manual-attestation") notifyModalAction("Manual attestation window opened in this demo.");
      form.reset();
    });
  });
})();


/* ===== SHARED TABLE SORTING =====
   Every data table gets clickable, keyboard-accessible column headings.
   Sorting is client-side and keeps expandable detail rows attached to their
   parent record (for example, expanded Maintenance standards). */
(() => {
  "use strict";

  const collator = new Intl.Collator(undefined, {
    numeric: true,
    sensitivity: "base"
  });

  function getCellValue(row, index) {
    const cell = row.cells[index];
    if (!cell) return "";
    return (cell.dataset.sortValue || cell.innerText || cell.textContent || "")
      .replace(/[↕↑↓]/g, "")
      .replace(/\\s+/g, " ")
      .trim();
  }

  function compareValues(a, b) {
    if (!a) return b ? 1 : 0;
    if (!b) return -1;

    const dateA = Date.parse(a);
    const dateB = Date.parse(b);
    const looksLikeDate = /\\b(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)\\b|\\d{4}-\\d{1,2}-\\d{1,2}/i;
    if (looksLikeDate.test(a) && looksLikeDate.test(b) &&
        Number.isFinite(dateA) && Number.isFinite(dateB)) {
      return dateA - dateB;
    }

    const numberA = Number(a.replace(/[$,%]/g, "").replace(/,/g, ""));
    const numberB = Number(b.replace(/[$,%]/g, "").replace(/,/g, ""));
    if (a !== "" && b !== "" && Number.isFinite(numberA) && Number.isFinite(numberB)) {
      return numberA - numberB;
    }
    return collator.compare(a, b);
  }

  function rowGroups(tbody) {
    const groups = [];
    [...tbody.rows].forEach((row) => {
      if (row.classList.contains("standard-expanded") && groups.length) {
        groups[groups.length - 1].push(row);
      } else {
        groups.push([row]);
      }
    });
    return groups;
  }

  function sortTable(table, columnIndex, direction) {
    const tbody = table.tBodies[0];
    if (!tbody) return;

    const groups = rowGroups(tbody);
    groups.sort((groupA, groupB) => {
      const result = compareValues(
        getCellValue(groupA[0], columnIndex),
        getCellValue(groupB[0], columnIndex)
      );
      return result * (direction === "asc" ? 1 : -1);
    });

    const fragment = document.createDocumentFragment();
    groups.forEach((group) => group.forEach((row) => fragment.append(row)));
    tbody.append(fragment);
  }

  document.querySelectorAll("table").forEach((table) => {
    if (!table.tHead || !table.tBodies.length) return;

    const headerRow = table.tHead.rows[table.tHead.rows.length - 1];
    if (!headerRow) return;

    [...headerRow.cells].forEach((th, index) => {
      const label = th.textContent.replace(/[↕↑↓]/g, "").trim();
      if (!label || /^(actions|action)$/i.test(label) || th.colSpan > 1) return;

      th.classList.add("sortable-column");
      th.setAttribute("aria-sort", "none");

      const button = document.createElement("button");
      button.type = "button";
      button.className = "table-sort-button";
      button.setAttribute("aria-label", `Sort by ${label}`);

      const labelNode = document.createElement("span");
      labelNode.className = "table-sort-label";
      /* Remove legacy static sort glyphs so each header shows one indicator only. */
      const cleanLabel = document.createElement("span");
      cleanLabel.textContent = label;
      labelNode.append(cleanLabel);

      const indicator = document.createElement("span");
      indicator.className = "table-sort-indicator";
      indicator.setAttribute("aria-hidden", "true");
      indicator.textContent = "↕";

      button.append(labelNode, indicator);
      /* Replace the original header text; appending leaves a duplicate label behind. */
      th.replaceChildren(button);

      button.addEventListener("click", () => {
        const current = th.getAttribute("aria-sort");
        const direction = current === "ascending" ? "desc" : "asc";

        headerRow.querySelectorAll("th").forEach((header) => {
          header.setAttribute("aria-sort", "none");
          header.querySelector(".table-sort-indicator")?.replaceChildren("↕");
        });

        th.setAttribute("aria-sort", direction === "asc" ? "ascending" : "descending");
        indicator.textContent = direction === "asc" ? "↑" : "↓";
        sortTable(table, index, direction);
      });
    });
  });
})();

/* ===== COMPANY PORTAL — PDF 1–10 interactions ===== */
(() => {
 "use strict";
 const page=document.body.dataset.companyPage;
 if(!page)return;
 const toast=document.getElementById("toast");let timer;
 const notify=(message)=>{if(!toast)return;toast.textContent=message;toast.classList.add("show");clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove("show"),2400);};
 document.querySelectorAll("[data-company-placeholder]").forEach(el=>el.addEventListener("click",e=>{e.preventDefault();notify(el.dataset.companyPlaceholder+" will be implemented in the next Company screens.");}));
 document.querySelectorAll("[data-company-toast]").forEach(el=>el.addEventListener("click",()=>notify(el.dataset.companyToast)));
 if(page!=="application")return;
 document.querySelectorAll(".company-application-section > .application-toggle:not(.static-toggle)").forEach(toggle=>toggle.addEventListener("click",()=>{
  const section=toggle.closest(".company-application-section"),content=section?.querySelector(".application-content");if(!content)return;
  const opening=toggle.getAttribute("aria-expanded")!=="true";toggle.setAttribute("aria-expanded",String(opening));section.classList.toggle("open",opening);content.hidden=!opening;const icon=toggle.querySelector("i");if(icon)icon.textContent=opening?"⌃":"⌄";
 }));
 const addEntry=(buttonId,hostId,className,title,fields,actionLabel)=>{
  const button=document.getElementById(buttonId);button?.addEventListener("click",()=>{
   const host=document.getElementById(hostId);if(!host||host.firstElementChild)return;
   const entry=document.createElement("div");entry.className=className;
   const titleEl=document.createElement("div");titleEl.className="new-entry-title";titleEl.textContent=title;entry.append(titleEl);
   const grid=document.createElement("div");grid.className="field-grid three";
   fields.forEach(([label,placeholder,value])=>{const wrap=document.createElement("label");wrap.textContent=label;const input=document.createElement("input");input.placeholder=placeholder||"";if(value){input.value=value;input.disabled=true;}wrap.append(input);grid.append(wrap);});
   entry.append(grid);const cancel=document.createElement("button");cancel.type="button";cancel.className="outline-action";cancel.textContent=actionLabel;cancel.addEventListener("click",()=>{entry.remove();button.hidden=false;});entry.append(cancel);host.append(entry);button.hidden=true;
  });
 };
 addEntry("addLocation","newLocationHost","new-location","Manufacturing Location 2 · New",[["Facility","Enter facility name"],["Street Address","Enter street address"],["City","Enter city"],["State / Province","Select state / province"],["Country","Select country"],["Postal Code","Enter postal code"]],"Cancel New Location");
 addEntry("addQed","newQedHost","new-qed","QED 2 · New",[["Active QED","Enter QED name"],["Role Status","","Pending details"],["Qualifications","","Credentials not yet provided"]],"Cancel New QED");
})();


/* ===== ADMIN COMPANIES — ROW ACTIONS MENU =====
   Scoped to the Companies directory. Menus are temporarily placed at the
   document level so the table's horizontal-scroll frame cannot clip them. */
(() => {
  "use strict";
  const view = document.getElementById("companiesView");
  if (!view) return;

  const activeMenus = new Map();

  const closeMenus = () => {
    activeMenus.forEach(({ menu, parent, toggle }) => {
      menu.classList.add("hidden");
      menu.removeAttribute("style");
      parent.append(menu);
      toggle.setAttribute("aria-expanded", "false");
    });
    activeMenus.clear();
  };

  view.querySelectorAll("[data-company-menu-toggle]").forEach((toggle) => {
    const menu = toggle.parentElement.querySelector(".company-row-menu");
    const parent = menu.parentElement;
    menu.dataset.companyName = toggle.closest("tr")?.dataset.company || "Company";

    toggle.addEventListener("click", (event) => {
      event.stopPropagation();
      const alreadyOpen = activeMenus.has(toggle);
      closeMenus();
      if (alreadyOpen) return;

      const rect = toggle.getBoundingClientRect();
      document.body.append(menu);
      menu.classList.remove("hidden");
      menu.style.position = "fixed";
      menu.style.zIndex = "10000";
      menu.style.right = "auto";
      menu.style.left = "0";
      menu.style.top = "0";
      menu.style.maxHeight = "none";
      menu.style.overflow = "visible";

      const menuRect = menu.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      const openUp = spaceBelow < menuRect.height + 8 && rect.top > menuRect.height;
      const top = openUp ? rect.top - menuRect.height - 4 : rect.bottom + 4;
      const left = Math.max(8, Math.min(rect.right - menuRect.width, window.innerWidth - menuRect.width - 8));
      menu.style.top = top + "px";
      menu.style.left = left + "px";

      activeMenus.set(toggle, { menu, parent, toggle });
      toggle.setAttribute("aria-expanded", "true");
    });
  });

  view.querySelectorAll("[data-company-action]").forEach((action) => {
    action.addEventListener("click", () => {
      const company = action.closest(".company-row-menu")?.dataset.companyName || "Company";
      const selected = action.dataset.companyAction;
      closeMenus();
      const toast = document.getElementById("toast");
      if (toast) {
        toast.textContent = selected + " selected for " + company + ".";
        toast.classList.add("show");
        window.clearTimeout(window.__companyActionToastTimer);
        window.__companyActionToastTimer = window.setTimeout(() => toast.classList.remove("show"), 2400);
      }
    });
  });

  document.addEventListener("click", () => closeMenus());
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenus();
  });
  window.addEventListener("resize", closeMenus);
  window.addEventListener("scroll", closeMenus, true);
})();
