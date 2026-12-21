(()=>{
const n=Number(document.body.dataset.page||6),$=id=>document.getElementById(id);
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
const files=['company-setup.html','application-draft.html','general-application.html','documentation-package.html','officer-confirmation.html','engineering-report-pending.html','final-review-report-uploaded.html','engineering-report-preview.html'];
if($('prevPage')){$('prevPage').href=n===11?'./engineering-report-pending.html':'./'+files[n-7];}
if($('nextPage')){$('nextPage').href=n===13?'./engineering-report-preview.html':'./'+files[n-5];}
document.querySelectorAll('[data-record-toast]').forEach(b=>b.addEventListener('click',()=>{const t=$('toast');t.textContent=b.dataset.recordToast+' · Demo action';t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2200)}));
document.querySelectorAll('.application-section>button').forEach(b=>b.addEventListener('click',()=>{const section=b.closest('.application-section');const wasOpen=section.classList.contains('open');section.classList.toggle('open',!wasOpen);b.setAttribute('aria-expanded',String(!wasOpen));b.querySelector('em').textContent=wasOpen?'+':'−';const content=section.querySelector('.section-content');if(content)content.remove();else{const key=section.querySelector('b').textContent;const temp=document.createElement('div');temp.innerHTML=sections(key==='General Application'?'general':key==='Documentation Package'?'docs':'');const replacement=temp.querySelector('.application-section.open .section-content');if(replacement)section.append(replacement);}}));
})();
