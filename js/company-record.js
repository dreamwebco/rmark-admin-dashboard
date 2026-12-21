/* Ironbridge record states from PDF pages 6–13. Review-only demo data. */
(()=>{
const record=document.getElementById('ironbridgeRecord');if(!record)return;
const companies=document.getElementById('companiesView'),dashboard=document.getElementById('dashboardView');
const stateData={
6:{tag:'New Company · Admin Record',last:'Not recorded',eyebrow:'Company Created',title:'Ironbridge’s Application Has Not Started',message:'This is the saved company record. The Primary Contact completes the application separately.',step:1,main:'saved'},
7:{tag:'MH16.1 · Structural',last:'Not recorded',eyebrow:'Waiting on Ironbridge Rack Systems',title:'Add Product Integrity Evidence',message:'The other evidence is saved in the draft. Once Product Integrity is added, Ironbridge can submit the package to the assigned Officer.',step:2,main:'draft'},
8:{tag:'MH16.1 · Structural',last:'Not recorded',eyebrow:'Waiting on Ironbridge Rack Systems',title:'Add Product Integrity Evidence',message:'The other evidence is saved in the draft. Once Product Integrity is added, Ironbridge can submit the package to the assigned Officer.',step:2,main:'general'},
9:{tag:'MH16.1 · Structural',last:'Not recorded',eyebrow:'Waiting on Ironbridge Rack Systems',title:'Add Product Integrity Evidence',message:'The other evidence is saved in the draft. Once Product Integrity is added, Ironbridge can submit the package to the assigned Officer.',step:2,main:'docs'},
10:{tag:'MH16.1 · Structural',last:'Dec. 4, 10:20 a.m. ET',eyebrow:'Initial Confirmation Complete',title:'Corporate Officer Confirmation Recorded',message:'Morgan Lee confirmed the submitted version. Ironbridge can now submit the Engineering Review Report.',step:4,main:'officer'},
11:{tag:'MH16.1 · Structural · Admin review example',last:'Dec. 4, 10:20 a.m. ET',eyebrow:'Waiting on Ironbridge Rack Systems',title:'Awaiting Engineering Review Report',message:'Ironbridge uploads the report. RMark Admin can review it once uploaded.',step:4,main:'pending'},
12:{tag:'MH16.1 · Structural · Admin review example',last:'Dec. 4, 10:20 a.m. ET',eyebrow:'Waiting on RMark Admin',title:'Ready for Final Review',message:'Ironbridge uploaded the Engineering Review Report. Expand it below to review.',step:5,main:'uploaded'},
13:{tag:'MH16.1 · Structural · Admin review example',last:'Dec. 4, 10:20 a.m. ET',eyebrow:'Waiting on RMark Admin',title:'Ready for Final Review',message:'Ironbridge uploaded the Engineering Review Report. Expand it below to review.',step:5,main:'preview'}
};
const contacts=(expanded=false)=>'<div class="contact-row"><b>Primary Contact</b><span>Avery Chen<small>avery.chen@example.com</small></span></div><div class="contact-row"><b>Corporate Officer</b><span>'+(expanded?'Morgan Lee<small>morgan.lee@example.com</small>':'Waiting')+'</span></div><div class="contact-row"><b>QED</b><span>'+(expanded?'Taylor Brooks<small>taylor.brooks@example.com</small>':'Waiting')+'</span></div>'+(expanded?'<div class="contact-row"><b>QED 2</b><span>Jordan Cole<small>jordan.cole@example.com</small></span></div><div class="contact-row"><b>Reviewing Engineer</b><span>Jordan Ellis<small>jordan.ellis@example.com</small></span></div>':'');
const detail=(label,value)=>'<div class="detail-row"><strong>'+label+'</strong><span>'+value+'</span></div>';
const sections=(opened='')=>'<div class="application-sections">'+[
['General Application','Saved in draft','general'],
['Corporate Officer & Manufacturing Locations','Officer assigned · 1 location saved','officer'],
['Qualified Engineering Delegate','Credential saved','qed'],
['Product / Model & Standard','Product and standard saved','product'],
['Documentation Package','2 uploaded · 1 missing','docs']
].map(([name,status,key])=>'<div class="application-section '+(opened===key?'open':'')+'"><button type="button" data-accordion="'+key+'"><b>'+name+'</b><span>'+status+'</span><em>'+(opened===key?'−':'+')+'</em></button>'+(opened===key?'<div class="section-content">'+(key==='general'?detail('Name of Application Company','Ironbridge Rack Systems')+detail('Country','United States')+detail('Street Address','Sample facility address')+detail('City','Sample city')+detail('State / Province','Sample state')+detail('Postal Code','Sample postal code')+detail('Primary Contact Name','Avery Chen')+detail('E-mail Address','avery.chen@example.com')+detail('Phone','Sample phone')+detail('Website','example.com')+detail('RMI Member in Good Standing','Yes')+detail('Affiliate Company','Not applicable'):key==='docs'?'<div class="doc-line"><b>Material Integrity</b><a href="#" data-record-toast="Material Integrity SOP.pdf">Material Integrity SOP.pdf · View file</a></div><div class="doc-line"><b>Product Integrity</b><span>Missing · no file uploaded</span></div><div class="doc-line"><b>Welding Integrity</b><a href="#" data-record-toast="Welding Integrity SOP.pdf">Welding Integrity SOP.pdf · View file</a></div><div class="doc-line"><b>Third-party evidence</b><span>Not applicable</span></div>':'<p>Saved information is available for admin review.</p>')+'</div>':'')+'</div>').join('')+'</div>';
const submittedSections=()=>'<div class="application-sections">'+[
['General Application','Submitted'],['Corporate Officer & Manufacturing Locations','Officer and location submitted'],['Qualified Engineering Delegate','Credential submitted'],['Product / Model & Standard','Submitted'],['Documentation Package','3 uploaded']
].map(([n,s])=>'<div class="application-section"><button type="button" data-accordion="noop"><b>'+n+'</b><span>'+s+'</span><em>+</em></button></div>').join('')+'</div>';
function mainContent(kind){
if(kind==='saved')return '<h3>Saved Company Details</h3><div class="detail-list">'+detail('Company','Ironbridge Rack Systems')+detail('Standard','Not yet selected')+detail('Application','Not submitted')+detail('Start Date','December 1, 2026')+'</div>';
if(['draft','general','docs'].includes(kind))return '<h3>Application Draft</h3><p class="card-subtitle">Not submitted · Admin can edit directly or impersonate the company</p>'+sections(kind==='general'?'general':kind==='docs'?'docs':'');
if(kind==='officer')return '<h3>Corporate Officer Certification Statement</h3>'+detail('Certification Statement','I confirm that I have reviewed and approved the RMark Application, the QED, and the Documentation Package.')+detail('Assigned Officer','Morgan Lee')+detail('Officer Status','Waiting for January Attestation')+detail('Confirmed Version','Version 1 · Dec. 4, 11:05 a.m. ET')+'<h3 class="submitted-title">Submitted Application</h3><p class="card-subtitle">Submitted Version 1 · Admin can edit directly or impersonate the company</p>'+submittedSections();
if(['pending','uploaded','preview'].includes(kind))return (kind==='pending'?'<h3>Engineering Review</h3>'+detail('Engineering Review Report','Not yet uploaded'):kind==='uploaded'?'<h3>Engineering Review</h3>'+detail('Engineering Review Report','Ironbridge Engineering Review Report.pdf')+'<button class="report-expand" data-report-expand>＋ Expand report details</button>': '<h3>Engineering Review</h3>'+detail('Engineering Review Report','Ironbridge Engineering Review Report.pdf')+'<div class="report-preview"><b>Ironbridge Engineering Review Report.pdf</b><p>Sample report preview · Jordan Ellis<br>Scope: MH16.1 · Structural. This sample report identifies the product and supporting materials reviewed and records the engineer’s findings.</p><button data-record-toast="Opening sample engineering report">View PDF</button></div>')+'<h3 class="submitted-title">Submitted Application</h3><p class="card-subtitle">Submitted Version 1 · Admin can edit directly or impersonate the company</p>'+submittedSections();
return '';
}
function render(n){
const d=stateData[n];record.dataset.state=n;
document.getElementById('recordStageTag').textContent='· '+d.tag;
document.getElementById('recordLastLogin').textContent=d.last;
document.getElementById('recordBannerEyebrow').textContent=d.eyebrow;
document.getElementById('recordBannerTitle').textContent=d.title;
document.getElementById('recordBannerText').textContent=d.message;
document.getElementById('recordStep').textContent=n===10?'Step 4 of 5 · Engineering Review':'Step '+d.step+' of 5';
document.getElementById('recordMainCard').innerHTML=mainContent(d.main);
document.getElementById('recordContacts').innerHTML=contacts(n>=7);
document.getElementById('inspectionCard').classList.toggle('hidden',n<10);
document.getElementById('progressStages').querySelectorAll('div').forEach((el,i)=>{el.classList.toggle('complete',i<d.step-1);el.classList.toggle('current',i===d.step-1);const small=el.querySelector('small');if(i<5)small.textContent=i<d.step-1?'Complete':i===d.step-1?'Current Stage':'Upcoming'});
document.querySelectorAll('[data-record-state]').forEach(b=>b.classList.toggle('active',Number(b.dataset.recordState)===n));
document.getElementById('recordPrev').disabled=n===6;document.getElementById('recordNext').disabled=n===13;
document.getElementById('recordPrev').style.opacity=n===6?'.35':'1';document.getElementById('recordNext').style.opacity=n===13?'.35':'1';
}
function openRecord(n=6){companies.classList.add('hidden');dashboard.classList.add('hidden');record.classList.remove('hidden');document.querySelectorAll('.nav button').forEach(b=>b.classList.toggle('active',b.dataset.view==='companies'));render(n);window.scrollTo({top:0,behavior:'smooth'})}
function back(){record.classList.add('hidden');companies.classList.remove('hidden');window.scrollTo({top:0,behavior:'smooth'})}
document.getElementById('recordBack').addEventListener('click',e=>{e.preventDefault();back()});
document.getElementById('recordPrev').addEventListener('click',()=>render(Math.max(6,Number(record.dataset.state)-1)));
document.getElementById('recordNext').addEventListener('click',()=>render(Math.min(13,Number(record.dataset.state)+1)));
document.getElementById('recordAll').addEventListener('click',()=>document.getElementById('recordStatePicker').classList.toggle('visible'));
document.getElementById('recordStatePicker').addEventListener('click',e=>{const b=e.target.closest('[data-record-state]');if(b)render(Number(b.dataset.recordState))});
record.addEventListener('click',e=>{const a=e.target.closest('[data-accordion]');if(a&&a.dataset.accordion!=='noop'){const current=Number(record.dataset.state);render(a.dataset.accordion==='general'?8:a.dataset.accordion==='docs'?9:current);return}if(e.target.closest('[data-report-expand]'))render(13)});
record.addEventListener('click',e=>{const b=e.target.closest('[data-record-toast]');if(b){e.preventDefault();const t=document.getElementById('toast');t.textContent=b.dataset.recordToast+' · Demo action';t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2200)}});
document.addEventListener('click',e=>{const row=e.target.closest('[data-company-open]');const iron=e.target.closest('[data-toast]');if(row&&row.dataset.companyOpen==='Ironbridge Rack Systems'){e.preventDefault();e.stopImmediatePropagation();openRecord(6)}else if(iron&&iron.dataset.toast.includes('Ironbridge Rack Systems')){e.preventDefault();e.stopImmediatePropagation();openRecord(11)}},true);
window.openIronbridgeRecord=openRecord;
})();