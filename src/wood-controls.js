export const stages=['Before Erection','Before Concrete Placement','During Concrete Placement','Immediately After Concrete Placement','Daily Reshoring Inspection','Before Additional Loading','Before Reshoring Removal','Reinspection'];
const field=(key,title,type='text',value='')=>`<label>${title}<input name="wr_${key}" type="${type}" maxlength="160" ${value?'readonly value="'+value+'"':''}></label>`;
const photos=(key,title)=>`<div class="wr-files"><strong>${title}</strong><input name="wr_${key}" type="file" multiple accept="image/*"></div>`;
export const engineeringFields=(rules,esc)=>`
 <div class="equipment-grid">${field('level','Floor / level / grid')}${field('revision','Drawing revision / date','text',esc(rules.revision||''))}
 ${field('capacity','Load capacity / design reference','text',esc(rules.capacity||''))}${field('strength','Concrete strength evidence / test reference')}
 ${field('release','Removal authorization / reference')}${field('prior','Previous inspection ID (reinspection)')}${field('items','Reinspected item numbers, separated by commas')}</div>
 <label>Engineering decision<select name="wr_decision"><option value="">No additional review requested</option><option value="pending">Engineering review required</option><option value="denied">Not released</option><option value="released">Written release verified for this frame and loading stage</option></select></label>
 ${photos('engineer','Written engineering response')}
 <button type="button" class="secondary" id="wr-import">Attach engineering PDF</button>
 <small id="wr-message" role="status">Each page is saved as an image. Review all pages and retain the signed original.</small>`;

export function findingFields(items,esc){
 return `<fieldset id="wr-findings" hidden disabled><legend>Field findings</legend>
 ${items.map((item,i)=>`<section hidden data-wr-item="${i}">
 <h3>Item ${i+1} · ${esc(item)}</h3>
 <p>Describe the deficiency in the checklist note. Photograph only from a safe location.</p>
 <div class="equipment-grid">${field(i+'_location','Exact location')}${field(i+'_action','Corrective action')}${field(i+'_owner','Responsible person')}${field(i+'_due','Due date','date')}
 ${field(i+'_corrected','Correction date (if corrected)','date')}${field(i+'_reason','Reason a photo was unsafe or unavailable')}</div>
 ${photos(i+'_before','Finding photo')}${photos(i+'_after','After correction')}</section>`).join('')}
 </fieldset>`;
}
function requiresReview(d,mf2){
 return mf2||!!d.get('wr_hold')?.trim()||!!d.get('wr_decision')||!!d.get('wr_response')?.trim();
}
export function bindWoodControls(form,items,mf2,esc){
 const document=form.ownerDocument;
 const {FormData,Event}=document.defaultView;
 const list=form.querySelector('#equipment-checklist');
 list.closest('.equipment-card').insertAdjacentHTML('afterend',findingFields(items,esc));
 const panel=form.querySelector('#wr-findings');
 const status=form.querySelector('.equipment-status');
 const banner=document.createElement('p');
 banner.setAttribute('role','status');
 banner.className='wr-hold';
 status.before(banner);
 const input=form.querySelector('[name=wr_engineer]');
 const message=form.querySelector('#wr-message');
 const button=form.querySelector('#wr-import');
 button.onclick=()=>{
  const picker=document.createElement('input');
  picker.type='file';picker.accept='application/pdf';
  picker.onchange=async()=>{
   if(!picker.files.length)return;
   button.disabled=true;message.textContent='Preparing pages…';
   try{
    const {engineerPages}=await import('./wood-engineer.js');
    const pages=await engineerPages(picker.files[0]);
    const transfer=new DataTransfer();
    pages.forEach(page=>transfer.items.add(page));
    input.files=transfer.files;
    input.dispatchEvent(new Event('change',{bubbles:true}));
    message.textContent=pages.length+' page(s) imported. Verify all images before signing.';
   }catch{message.textContent='PDF could not be imported. Attach legible images of all pages or retry with an unlocked PDF.'}
   finally{button.disabled=false}
  };
  picker.click();
 };
 function refresh(){
  const active=form.elements.equipment_type.value==='wood_reshoring';
  panel.disabled=!active;
  banner.hidden=true;
  const [approve,correct,stop]=form.querySelectorAll('[name=overall_status]');
  if(active)approve.disabled=correct.disabled=false;
  if(!active){panel.hidden=true;return}
  const d=new FormData(form);
  const recheck=d.get('wr_stage')==='Reinspection';
  const selected=recheck?String(d.get('wr_items')).split(',').map(Number):[];
  for(const key of ['prior','items'])form.elements['wr_'+key].closest('label').hidden=!recheck;
  let failed=false;
  panel.querySelectorAll('[data-wr-item]').forEach((section,i)=>{
   const result=d.get('check_'+i);
   const retained=['action','location','owner','due','corrected','reason'].some(k=>d.get('wr_'+i+'_'+k)?.trim())||section.querySelector('.jha-photo-gallery img');
   section.hidden=result!=='fail'&&!selected.includes(i+1)&&!retained;
   if(result==='fail')failed=true;
  });
  panel.hidden=!panel.querySelector('section:not([hidden])');
  const review=requiresReview(d,mf2)||!!input.parentNode.querySelector('.jha-photo-gallery img');
  const pending=review&&(!['decision','response','verified_by','verified_on'].every(k=>d.get('wr_'+k)?.trim())||d.get('wr_decision')!=='released');
  const incompleteRelease=review&&!pending&&!(input.files?.length||input.parentNode.querySelector('.jha-photo-gallery img'));
  if(failed||pending||incompleteRelease){
   approve.disabled=correct.disabled=true;
   stop.checked=true;
   banner.hidden=false;
   banner.textContent=(pending||incompleteRelease?'ENGINEERING REVIEW REQUIRED · ':'')+'HOLD / STOP WORK · Do not proceed with affected work.';
  }
 }
 const galleryObserver=new document.defaultView.MutationObserver(refresh);
 galleryObserver.observe(input.parentNode,{childList:true,subtree:true});
 form.addEventListener('change',refresh);
 form.addEventListener('input',e=>{if(e.target.name?.startsWith('wr_'))refresh()});
 return refresh;
}

export async function woodEvidence(data,checks,details,getFiles){
 const files=[],tags=[];
 const append=async(key,tag)=>{
  const values=await getFiles('wr_'+key);
  values.forEach((file,i)=>{files.push(file);tags.push('wr-'+tag+'-'+String(i+1).padStart(4,'0')+'-')});
  return values.length;
 };
 const day=data.get('inspection_at').slice(0,10);
 const held=data.get('overall_status')==='remove_from_service';
 const pages=await append('engineer','engineer');
 details.review=requiresReview(data,details.mf2||!!details.project_rules?.restriction)||pages>0;
 if(details.review){
  const released=details.decision==='released'&&details.response&&details.verified_by&&details.verified_on&&details.verified_on<=day&&pages>0;
  if(!released&&!held)throw Error('HOLD / STOP WORK: attach the written release and verify its reference, date and scope before proceeding.');
  details.reviewStatus=released?'Written release verified':details.decision==='denied'?'Not released':'Engineering review required';
 }
 for(const [i,row] of checks.entries()){
  const reinspected=details.rechecked.includes(i+1);
  if(row.result!=='fail'&&!reinspected){
   const hasFinding=['action','location','owner','due','corrected','reason'].some(k=>data.get('wr_'+i+'_'+k)?.trim());
   if(hasFinding||(await getFiles('wr_'+i+'_before')).length||(await getFiles('wr_'+i+'_after')).length)throw Error('Item '+(i+1)+': retain the failure until a separate reinspection, or remove accidental entries and photos.');
   continue;
  }
  const read=key=>String(data.get('wr_'+i+'_'+key)||'').trim();
  const before=await append(i+'_before',(i+1)+'-before');
  const after=await append(i+'_after',(i+1)+'-after');
  const f=Object.fromEntries(['location','action','owner','due','corrected','reason'].map(k=>[k,read(k)]));
  const problem=msg=>{throw Error('Item '+(i+1)+': '+msg)};
  if(!row.note||!f.location||!f.action||!f.owner||!f.due)problem('enter the finding, exact location, action, owner and due date.');
  if(!before&&!f.reason&&row.result==='fail')problem('attach a photo or explain why it was unavailable.');
  if(reinspected&&row.result==='pass'&&!f.corrected)problem('document the correction date.');
  if(after&&!f.corrected)problem('enter the correction date.');
  const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/New_York'}).format(new Date());
  if(f.corrected&&((reinspected?f.corrected>day:f.corrected<day)||f.corrected>today||(!after&&!f.reason)))problem('verify the correction date and attach after evidence or explain why unavailable.');
  row.finding=f;
 }
 return {files,tags};
}
