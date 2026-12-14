import {projectChecks} from './wood-project.js';
import {engineeringFields,stages} from './wood-controls.js';
import {reportSignaturesReport} from './report-signatures.js';

export const RESHORING_TYPE='wood_reshoring';
const name='Temporary Wood RESHORING Safety Inspection';
const reference='OSHA 29 CFR 1926.701(a) and 1926.703(a), (b), (e), as applicable';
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
  'Erected shoring inspected at the recorded placement stage (immediately before, during or immediately after placement).',
  'Weakened erected shoring immediately reinforced as required; unsafe area isolated.',
  'No removal of reshoring until supported concrete has adequate strength for all loads, where applicable.',
 ]],
 ['04 | STRUCTURAL SAFEGUARDS',[
  'Full bearing verified at base and head. Applicable plates, heads and devices in firm contact and secured as required.',
  'No eccentric loading at shore heads unless designed for that loading.',
  'Plumb, alignment and designed inclinations match the current drawings.',
  'No unapproved wedges, shims, cuts or field modifications.',
  'No signs of concrete distress, cracking, spalling or differential settlement at supports.',
  'Load capacity determination documented using information from a person qualified in structural design.',
  'Reshores installed as forms and shores come out where demand exceeds capacity. Removal release verified when due.',
  'Adjacent operations, traffic and material staging do not compromise stability.',
 ]],
];
const mf2Items={
 2:'Southern Pine No. 2 lumber verified; no unauthorized substitutions.',
 3:'Inclined members and base: (2) 2 x 4 + (1) 4 x 4, as detailed.',
 4:'Intermediate horizontal member: (2) 2 x 4, as detailed.',
 7:'Base nail design: six 30d nails; top nail design: four 16d nails; verify exact connection layout against approved details.',
 9:'Mudsill: three layers of 3/4-inch structural plywood, 24 x 24 inches, per design.',
};

const dispositions={approved:'Acceptable for inspected stage',remove_from_service:'HOLD / STOP WORK',corrective_action:'Corrective action required / reinspect'};
const detailFields={
 frame:'Frame ID',employer:'Employer',engineering:'Engineering / approved drawings reference',
 hold:'Engineering hold / condition',response:'Written engineer response / reference',verified_by:'Verified by',
};
const mf2Engineering='RC Group LLC | RC 2610506 | November 3, 2026 | Eduardo Canto, P.E.';
const mf2Hold='RC calculations, PDF page 12 (calculation page 10), show Condition 5 utilization = 1.02, marked “CLOSE ENOUGH.” Obtain written engineer clarification before permitting the affected loading condition. This form does not validate structural capacity.';
export const RESHORING_DEFINITION={name,ref:reference,items:RESHORING_GROUPS.flatMap(([,items])=>items)};
export function mf2ReshoringProject(project){
 if(project?.id)return project.id==='8e75c9ec-3df5-4764-9731-0ee953df9536';
 const normalized=String(project?.name||'').toLowerCase().replace(/[^a-z0-9]+/g,' ');
 return /\bmiramar cove\b/.test(normalized)&&/\bmf ?2\b/.test(normalized);
}
export function woodDefaults(project){
 if(!mf2ReshoringProject(project))return {fields:{}};
 return {hold:mf2Hold,fields:{drawing:mf2Engineering,timber:mf2Items[2],members:mf2Items[3],horizontal:mf2Items[4],connections:mf2Items[7],bearing:mf2Items[9]}};
}
export function reshoringItems(mf2,project){
 const rules=project?.wood_reshoring;
 if(rules?.version)return projectChecks(RESHORING_DEFINITION.items,rules);
 return RESHORING_DEFINITION.items.map((item,index)=>mf2?(mf2Items[index]||item):item);
}
export function reshoringChecklistHeading(index){
 const group=({0:0,7:1,12:2,18:3})[index];
 return group===undefined?'':`<h3>${RESHORING_GROUPS[group][0]}</h3>`;
}
export function reshoringForm(project,esc){
 const mf2=mf2ReshoringProject(project);
 const rules=project.wood_reshoring||{};
 const field=(key,required=false,value='')=>`<label>${detailFields[key]}<input name="wr_${key}" maxlength="160" value="${esc(value)}" ${key==='engineering'&&rules.drawing?'readonly':''} ${required?'required':''}></label>`;
 return `<fieldset id="reshoring-details" hidden disabled class="equipment-card"><legend>Wood Re-shoring Inspection Details</legend>
 <input type="hidden" name="wr_version" value="${esc(rules.version||'')}">
 <p><strong>${esc(project.name)}</strong> · ${rules.version?'Project engineering settings applied':'Verify against current approved drawings'}</p>
 ${rules.restriction?`<p class="wr-hold"><strong>Project hold:</strong> ${esc(rules.restriction)}</p>`:''}
 <div class="equipment-grid">${field('frame',true)}${field('employer',true)}${field('engineering',true,rules.drawing||(mf2?mf2Engineering:''))}
 <label>Inspection stage<select name="wr_stage" required><option value="">Select stage</option>${stages.map(stage=>`<option>${stage}</option>`).join('')}</select></label></div>
 <h2>Engineering Hold Point</h2>${engineeringFields(rules,esc)}
 ${mf2?`<p class="wr-hold"><strong>HOLD:</strong> ${mf2Hold}</p>`:''}
 <label>Additional engineering hold / condition<textarea name="wr_hold" maxlength="300"></textarea></label>
 <div class="equipment-grid">${field('response')}<label>Verification date<input name="wr_verified_on" type="date"></label>${field('verified_by')}</div>
 <label>Reinspection date / reference<input name="wr_reinspection" maxlength="160"></label>
 </fieldset>`;
}
export function collectReshoring(data,checks,approvals,project){
 const read=key=>String(data.get('wr_'+key)||'').trim();
 const details=Object.fromEntries([...Object.keys(detailFields),'stage','verified_on','reinspection','prior','items','level','revision','capacity','strength','release','decision'].map(key=>[key,read(key)]));
 const rules=project.wood_reshoring||{};
 if((rules.version||'')!==read('version'))throw Error('Reload this project and review the latest engineering settings.');
 details.project_rules={...rules};
 details.project_name=project.name;
 if(rules.drawing)details.engineering=rules.drawing;
 if(rules.revision)details.revision=rules.revision;
 if(rules.capacity)details.capacity=rules.capacity;
 details.mf2=mf2ReshoringProject(project);
 details.signed_at=new Date().toISOString();
 details.project_address=String(project.address||(details.mf2?'10800 Estuary Way, Miramar, FL 33025':''));
 if(!details.frame||!details.employer||!details.engineering||!stages.includes(details.stage))throw Error('Enter the frame ID, employer, approved engineering reference and inspection stage.');
 if(checks.some(row=>row.result==='na'&&!row.note))throw Error('Explain each N/A checklist result in its note field.');
 if(!String(data.get('inspector_name')||'').trim())throw Error('Enter the inspector name.');
 if(['safety','superintendent'].some(role=>!approvals[role]?.name?.trim()||!approvals[role]?.strokes?.length))throw Error('The safety inspector and superintendent must each enter a name and sign.');
 const status=data.get('overall_status');
 if(!Object.hasOwn(dispositions,status))throw Error('Select a valid inspection disposition.');
 if((details.mf2||details.hold||rules.restriction)&&(!details.response||!details.verified_on||!details.verified_by)&&status!=='remove_from_service')throw Error('Select HOLD / STOP WORK until the written engineering response, verification date and verifier are documented.');
 if(status==='corrective_action'&&!details.reinspection)throw Error('Enter the reinspection date or reference.');
 if(!details.level||!details.revision)throw Error('Enter floor / grid and drawing revision.');
 if(checks.length!==RESHORING_DEFINITION.items.length||checks.some(c=>!['pass','fail','na'].includes(c.result)))throw Error('Complete all inspection items.');
 if(checks.some(c=>c.result==='fail')&&status!=='remove_from_service')throw Error('HOLD / STOP WORK: a structural check failed.');
 details.rechecked=[];
 if(details.stage==='Reinspection'){
  details.rechecked=details.items.split(',').map(Number);
  if(!details.prior||details.rechecked.some(n=>!Number.isInteger(n)||n<1||n>checks.length||checks[n-1].result==='na'))throw Error('Enter prior inspection ID and reinspected item numbers with Pass or Fail results.');
 }
 if(status==='approved'){
  if(!checks.some(c=>c.result==='pass'))throw Error('An all-N/A inspection cannot be accepted.');
  const requirePass=indices=>{for(const number of indices)if(checks[number-1].result!=='pass')throw Error('Item '+number+' must pass for this stage. Select HOLD if not verified.')};
  requirePass([1]);
  if(details.stage==='Before Erection')requirePass([15]);
  if(stages.slice(1,4).includes(details.stage))requirePass([16]);
  if(stages.slice(1,6).includes(details.stage)){
   requirePass([2,11,13,14,19,20,24]);
   if(!details.capacity)throw Error('Document the load capacity reference before acceptance.');
  }
  if(details.stage==='Before Reshoring Removal'){
   requirePass([18,24,25]);
   if(!details.strength||!details.release||!details.capacity)throw Error('Record concrete strength, load capacity and removal authorization before acceptance.');
  }
 }
 if(details.stage!=='Reinspection'){details.prior='';details.items=''}
 details.version=2;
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
 ${list.slice(start,end).map((row,n)=>`<tr><td><b>${start+n+1}.</b> ${value(row.item)}</td>${['pass','fail','na'].map(result=>`<td class="${result}">${row.result===result?'✓':''}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
 const header=`<header><img src="/ge-logo.png" alt="G&E Florida Contractors"><div><b>GE ONE / SAFETY DEPARTMENT</b><br>FIELD INSPECTION${d.mf2?' | MF-2':''} · <span class="eq-doc"><b>${value(r.report_number)}</b></span></div></header>`;
 const evidence=photos.map((src,i)=>{
  const path=r.photos?.[i]?.path||'';
  const tag=path.split('/').pop().match(/^wr-(engineer|\d+-(?:before|after))-(\d+)-/);
  return {src,tag:tag?.[1]||'',order:Number(tag?.[2]||0)};
 }).sort((a,b)=>a.tag.localeCompare(b.tag,'en',{numeric:true})||a.order-b.order);
 const letters=evidence.filter(p=>p.tag==='engineer');
 const pictures=evidence.filter(p=>p.tag!=='engineer');
 const supplements=[];
 let section='',used=0;
 function flush(){
  if(section)supplements.push('<h1>INSPECTION NOTES & CORRECTIONS</h1>'+section);
  section='';used=0;
 }
 function addNote(html,cost){
  if(used+cost>43)flush();
  section+=html;used+=cost;
 }
 list.forEach((row,i)=>{
  const f=row.finding;
  if(!row.note&&!f)return;
  const lines=f?line('Location:',f.location)+line('Action:',f.action)+line('Owner / due:',f.owner+' / '+f.due)+line('Correction date:',f.corrected||'Open')+(f.reason?line('Photo exception:',f.reason):''):'';
  addNote(bar('ITEM '+(i+1)+' / '+value(row.result).toUpperCase()+' · '+value(row.item))+line('Note:',row.note)+lines,
   4+Math.ceil((row.note||'').length/78)+(f?6+Math.ceil(lines.length/75):0));
 });
 const inlineNotes=used>0&&used<=7&&!pictures.length&&!d.hold&&!d.mf2&&!r.comments&&!r.corrective_action?section:'';
 if(inlineNotes){used=0;section=''}
 const shared=used>0&&used<=19&&pictures.length>0&&pictures.length<=2;
 if(!shared)flush();
 const figure=(src,caption)=>`<figure><div class="wr-photo-frame"><img src="${esc(src)}" alt="Inspection evidence"></div><figcaption>${caption}</figcaption></figure>`;
 for(let i=0;i<pictures.length;i+=4){
  const figures=pictures.slice(i,i+4).map(({src,tag},j)=>{
   const [item,phase]=tag.split('-');
   return figure(src,'Photo '+(i+j+1)+(item?' · Item '+item+(phase==='after'?' · After correction':' · Finding'):' · Site overview'));
  }).join('');
  const heading=shared?'<h1>FINDINGS & PHOTO EVIDENCE</h1>'+section:'<h1>PHOTO EVIDENCE</h1>';
  supplements.push(heading+'<div class="wr-photos'+(shared?' wr-shared':'')+'">'+figures+'</div>');
 }
 letters.forEach(({src},i)=>supplements.push('<h1>ENGINEERING RESPONSE</h1><div class="wr-photos">'+figure(src,'Document image '+(i+1)+' of '+letters.length+' · '+value(d.response))+'</div>'));
 const result=dispositions[r.overall_status]||'Pending';
 const current=d.version===2;
 const sheets=[`<h1>TEMPORARY WOOD RE-SHORING<br>SAFETY INSPECTION</h1>
 <div class="wr-verdict ${r.overall_status==='approved'?'wr-ok':'wr-stop'}">${result} · ${list.filter(row=>row.result==='fail').length} failed${d.reviewStatus?' · '+value(d.reviewStatus):''}</div>
 ${line('Project:',[d.project_name||r.project?.name,d.project_address].filter(Boolean).join(' | '))}
 ${line('Engineering:',d.engineering)}
 <div class="wr-meta">${line('Date:',format(r.inspection_at,{dateStyle:'medium'}))}${line('Time:',format(r.inspection_at,{timeStyle:'short'}))}${line('Location / frame ID:',[r.location,d.frame].filter(Boolean).join(' / '))}${line('Inspector:',r.inspector_name)}${line('Employer:',d.employer)}${line('Stage:',d.stage)}</div>
 ${current?line('Floor / grid and revision:',d.level+' / '+d.revision):''}
 ${table(0,0,7)}${table(1,7,12)}${current?table(2,12,18):''}
 <p>Isolate failed areas. Correct and reinspect before affected work resumes.</p>`,
 `<h1>LOAD CONTROL & FIELD RELEASE</h1>${current?table(3,18,26):table(2,12,18)}
 ${bar('05 | ENGINEERING HOLD POINT')}
 ${current?line('Load capacity reference:',d.capacity)+line('Concrete strength / removal authorization:',[d.strength,d.release].filter(Boolean).join(' / ')):''}
 ${d.reviewStatus?line('Engineering review:',d.reviewStatus+' · '+letters.length+' document image(s)'):''}
 ${d.mf2?`<p class="wr-hold"><b>${d.reviewStatus==='Written release verified'?'Original condition:':'HOLD:'}</b> ${mf2Hold}</p>`:''}
 ${d.project_rules?.restriction?line('Project restriction:',d.project_rules.restriction):''}
 ${d.hold?line('Additional hold:',d.hold):''}
 ${line('Engineer response / reference:',d.response)}
 ${line('Date:',d.verified_on)}${line('Verified by:',d.verified_by)}
 ${bar('06 | CORRECTIVE ACTIONS & DISPOSITION')}
 ${line('Deficiency / location:',r.defects_found)}${line('Corrective action:',r.corrective_action)}${line('Responsible person / due date:',[r.assigned_to,r.due_date].filter(Boolean).join(' / '))}
 ${r.comments?line('Comments:',r.comments):''}
 ${line('Photo IDs / attachments:',pictures.length?`Photos 1–${pictures.length}`:'None')}
 <p><b>Disposition:</b> ${Object.entries(dispositions).map(([key,label])=>`<span>${r.overall_status===key?'☒':'☐'} ${label}</span>`).join(' · ')}</p>
 ${d.prior?line('Previous inspection / items:',d.prior+' / '+d.items):''}
 ${line('Reinspection date / reference:',d.reinspection)}
 ${inlineNotes}
 ${bar('07 | FIELD SIGN-OFF')}
 ${line('Sign-off date / time:',format(d.signed_at,{dateStyle:'medium',timeStyle:'short'}))}
 ${reportSignaturesReport('wood_reshoring',r.approvals||{},tr)}
 <p><b>References:</b> ${reference}${d.mf2?'; RC 2610506, PDF pp. 2–14.':'.'} This is a field inspection record, not an engineering certification or authorization to deviate from approved plans.</p>`,...supplements];
 return `<article class="report professional-report equipment-pdf wood-reshoring-report" data-wood-reshoring data-ge-report-date="${esc(r.inspection_at)}">${sheets.map((sheet,i)=>`<div class="wr-sheet">${header}${sheet}<footer><span>Safety today, safety tomorrow.</span><span>G&E | ${i+1} / ${sheets.length}</span></footer></div>`).join('')}</article>`;
}
