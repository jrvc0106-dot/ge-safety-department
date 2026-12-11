import {reportSignaturesReport} from './report-signatures.js';

export const RESHORING_TYPE='wood_reshoring';
const name='Temporary Wood RESHORING Safety Inspection';
const reference='OSHA 29 CFR 1926.703(a), (b)(1)–(5), (b)(10), (e)(2), as applicable';
export const RESHORING_GROUPS=[
 ['01 | DOCUMENTATION & WOOD FRAME',[
  'Current approved installation drawings and revisions available on site.',
  'Frame geometry, spacing, dimensions and bracing match approved drawings.',
  'Lumber grade and species verified against approved drawings; no unauthorized substitutions.',
  'Inclined members and base match the approved member sizes and assembly details.',
  'Intermediate horizontal member matches the approved details.',
  'Wood free of significant splits, decay, crushing, excessive warp or damage.',
  'Members secure; no missing components or unauthorized cuts or alterations.',
 ]],
 ['02 | CONNECTIONS & BEARING',[
  'Base and top fasteners and exact connection layout match approved details.',
  'Fasteners secure; no withdrawal, splitting, missing nails or loose joints.',
  'Mudsill material, layers and dimensions match the approved design.',
  'Bearing surface sound, level and capable of supporting design loads; no settlement or voids.',
  'Existing slab and supporting conditions match engineering assumptions; no visible distress.',
 ]],
 ['03 | LOADING, STABILITY & OSHA CONTROLS',[
  'Loads and loading sequence match approved engineering instructions; no unapproved storage or impact loading.',
  'Frame stable against lateral movement; no displacement, bowing or connection distress.',
  'Shoring equipment inspected before erection; damaged equipment not used.',
  'Where concrete placement applies, erected shoring inspected immediately before, during and immediately after placement.',
  'Weakened erected shoring immediately reinforced as required; unsafe area isolated.',
  'No removal of reshoring until supported concrete has adequate strength for all loads, where applicable.',
 ]],
];
const mf2Items={
 2:'Southern Pine No. 2 lumber verified; no unauthorized substitutions.',
 3:'Inclined members and base: (2) 2 x 4 + (1) 4 x 4, as detailed.',
 4:'Intermediate horizontal member: (2) 2 x 4, as detailed.',
 7:'Base nail design: six 30d nails; top nail design: four 16d nails; verify exact connection layout against approved details.',
 9:'Mudsill: three layers of 3/4-inch structural plywood, 24 x 24 inches, per design.',
};
const stages=['Before erection','Before loading','During loading','After loading','Reinspection'];
const dispositions={approved:'Acceptable for inspected stage',remove_from_service:'HOLD / STOP WORK',corrective_action:'Reinspection required'};
const detailFields={
 frame:'Frame ID',employer:'Employer',engineering:'Engineering / approved drawings reference',
 hold:'Engineering hold / condition',response:'Written engineer response / reference',verified_by:'Verified by',
};
const mf2Engineering='RC Group LLC | RC 2610506 | November 3, 2026 | Eduardo Canto, P.E.';
const mf2Hold='RC calculations, PDF page 12 (calculation page 10), show Condition 5 utilization = 1.02, marked “CLOSE ENOUGH.” Obtain written engineer clarification before permitting the affected loading condition. This form does not validate structural capacity.';
export const RESHORING_DEFINITION={name,ref:reference,items:RESHORING_GROUPS.flatMap(([,items])=>items)};
export function mf2ReshoringProject(project){
 const normalized=String(project?.name||'').toLowerCase().replace(/[^a-z0-9]+/g,' ');
 return /\bmiramar cove\b/.test(normalized)&&/\bmf ?2\b/.test(normalized);
}
export function reshoringItems(mf2){return RESHORING_DEFINITION.items.map((item,index)=>mf2?(mf2Items[index]||item):item)}
export function reshoringChecklistHeading(index){
 const group=({0:0,7:1,12:2})[index];
 return group===undefined?'':`<h3>${RESHORING_GROUPS[group][0]}</h3>`;
}
export function reshoringForm(project,esc){
 const mf2=mf2ReshoringProject(project);
 const field=(key,required=false,value='')=>`<label>${detailFields[key]}<input name="wr_${key}" maxlength="160" value="${esc(value)}" ${required?'required':''}></label>`;
 return `<fieldset id="reshoring-details" hidden disabled class="equipment-card"><legend>Wood Re-shoring Inspection Details</legend>
 <div class="equipment-grid">${field('frame',true)}${field('employer',true)}${field('engineering',true,mf2?mf2Engineering:'')}
 <label>Inspection stage<select name="wr_stage" required><option value="">Select stage</option>${stages.map(stage=>`<option>${stage}</option>`).join('')}</select></label></div>
 <h2>Engineering Hold Point</h2>
 ${mf2?`<p class="wr-hold"><strong>HOLD:</strong> ${mf2Hold}</p>`:''}
 <label>Additional engineering hold / condition<textarea name="wr_hold" maxlength="300"></textarea></label>
 <div class="equipment-grid">${field('response')}<label>Verification date<input name="wr_verified_on" type="date"></label>${field('verified_by')}</div>
 <label>Reinspection date / reference<input name="wr_reinspection" maxlength="160"></label>
 </fieldset>`;
}
export function collectReshoring(data,checks,approvals,project){
 const read=key=>String(data.get('wr_'+key)||'').trim();
 const details=Object.fromEntries([...Object.keys(detailFields),'stage','verified_on','reinspection'].map(key=>[key,read(key)]));
 details.mf2=mf2ReshoringProject(project);
 details.signed_at=new Date().toISOString();
 details.project_address=String(project.address||(details.mf2?'10800 Estuary Way, Miramar, FL 33025':''));
 if(!details.frame||!details.employer||!details.engineering||!stages.includes(details.stage))throw Error('Enter the frame ID, employer, approved engineering reference and inspection stage.');
 if(checks.some(row=>row.result==='na'&&!row.note))throw Error('Explain each N/A checklist result in its note field.');
 if(!String(data.get('inspector_name')||'').trim())throw Error('Enter the inspector name.');
 if(['safety','superintendent'].some(role=>!approvals[role]?.name?.trim()||!approvals[role]?.strokes?.length))throw Error('The safety inspector and superintendent must each enter a name and sign.');
 const status=data.get('overall_status');
 if((details.mf2||details.hold)&&(!details.response||!details.verified_on||!details.verified_by)&&status!=='remove_from_service')throw Error('Select HOLD / STOP WORK until the written engineering response, verification date and verifier are documented.');
 if(status==='corrective_action'&&!details.reinspection)throw Error('Enter the reinspection date or reference.');
 return details;
}
export function renderWoodReshoring(r,photos,esc,tr){
 const d=r.approvals?.reshoring||{};
 const list=r.checklist||[];
 const format=(value,opts)=>value?new Intl.DateTimeFormat('en-US',{...opts,timeZone:'America/New_York'}).format(new Date(value)):'—';
 const value=x=>esc(x||'—');
 const line=(label,x)=>`<p><b>${label}</b> ${value(x)}</p>`;
 const bar=title=>`<h2>${title}</h2>`;
 const table=(index,start,end)=>`${bar(RESHORING_GROUPS[index][0])}<table><thead><tr><th>Inspection criteria</th><th>Pass</th><th>Fail</th><th>N/A</th></tr></thead><tbody>
 ${list.slice(start,end).map(row=>`<tr><td>${value(row.item)}</td>${['pass','fail','na'].map(result=>`<td class="${result}">${row.result===result?'✓':''}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
 const header=`<header><img src="/ge-logo.png" alt="G&E Florida Contractors"><div><b>GE ONE / SAFETY DEPARTMENT</b><br>FIELD INSPECTION${d.mf2?' | MF-2':''} · <span class="eq-doc"><b>${value(r.report_number)}</b></span></div></header>`;
 const notes=list.map((row,index)=>({...row,index})).filter(row=>row.note);
 const supplements=[
  ...Array.from({length:Math.ceil(notes.length/3)},(_,i)=>`<h1>CHECKLIST NOTES</h1>${notes.slice(i*3,i*3+3).map(row=>line(`Item ${row.index+1} · ${value(row.item)}`,row.note)).join('')}`),
  ...Array.from({length:Math.ceil(photos.length/4)},(_,i)=>`<h1>PHOTO EVIDENCE</h1><div class="wr-photos">${photos.slice(i*4,i*4+4).map((src,j)=>`<figure><div class="wr-photo-frame"><img src="${esc(src)}" alt="Inspection evidence"></div><figcaption>Photo ${i*4+j+1}</figcaption></figure>`).join('')}</div>`),
 ];
 const sheets=[`<h1>TEMPORARY WOOD RE-SHORING<br>SAFETY INSPECTION</h1>
 ${line('Project:',[r.project?.name,d.project_address].filter(Boolean).join(' | '))}
 ${line('Engineering:',d.engineering)}
 <div class="wr-meta">${line('Date:',format(r.inspection_at,{dateStyle:'medium'}))}${line('Time:',format(r.inspection_at,{timeStyle:'short'}))}${line('Location / frame ID:',[r.location,d.frame].filter(Boolean).join(' / '))}${line('Inspector:',r.inspector_name)}${line('Employer:',d.employer)}${line('Stage:',d.stage)}</div>
 ${table(0,0,7)}${table(1,7,12)}
 <p><b>Mark one status per item.</b> N/A requires explanation. Failed structural items require isolation and correction before affected work resumes.</p>`,
 `<h1>LOAD CONTROL & FIELD RELEASE</h1>${table(2,12,18)}
 ${bar('04 | ENGINEERING HOLD POINT')}
 ${d.mf2?`<p class="wr-hold"><b>HOLD:</b> ${mf2Hold}</p>`:''}
 ${d.hold?line('Additional hold:',d.hold):''}
 ${line('Engineer response / reference:',d.response)}
 ${line('Date:',d.verified_on)}${line('Verified by:',d.verified_by)}
 ${bar('05 | CORRECTIVE ACTIONS & DISPOSITION')}
 ${line('Deficiency / location:',r.defects_found)}${line('Corrective action:',r.corrective_action)}${line('Responsible person / due date:',[r.assigned_to,r.due_date].filter(Boolean).join(' / '))}
 ${r.comments?line('Comments:',r.comments):''}
 ${line('Photo IDs / attachments:',photos.length?`Photos 1–${photos.length}`:'None')}
 <p><b>Disposition:</b> ${Object.entries(dispositions).map(([key,label])=>`<span>${r.overall_status===key?'☒':'☐'} ${label}</span>`).join(' · ')}</p>
 ${line('Reinspection date / reference:',d.reinspection)}
 ${bar('06 | FIELD SIGN-OFF')}
 ${line('Sign-off date / time:',format(d.signed_at,{dateStyle:'medium',timeStyle:'short'}))}
 ${reportSignaturesReport('wood_reshoring',r.approvals||{},tr)}
 <p><b>References:</b> ${reference}${d.mf2?'; RC 2610506, PDF pp. 2–14.':'.'} This is a field inspection record, not an engineering certification or authorization to deviate from approved plans.</p>`,...supplements];
 return `<article class="report professional-report equipment-pdf wood-reshoring-report" data-wood-reshoring data-ge-report-date="${esc(r.inspection_at)}">${sheets.map((sheet,i)=>`<div class="wr-sheet">${header}${sheet}<footer><span>Safety today, safety tomorrow.</span><span>G&E | ${i+1} / ${sheets.length}</span></footer></div>`).join('')}</article>`;
}
