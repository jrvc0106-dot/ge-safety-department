const fields=[
 ['drawing','Approved drawings / engineering reference'],
 ['revision','Revision / issue date'],
 ['timber','Lumber species and grade'],
 ['members','Member dimensions / assembly'],
 ['horizontal','Intermediate members'],
 ['spacing','Frame spacing / bracing'],
 ['connections','Fasteners and connection layout'],
 ['bearing','Mudsill / bearing details'],
 ['capacity','Load capacity document reference'],
 ['restriction','Engineering hold / restricted conditions']
];
const itemKeys={1:'spacing',2:'timber',3:'members',4:'horizontal',7:'connections',9:'bearing',23:'capacity'};
export function projectChecks(items,settings={}){
 return items.map((item,i)=>{
  const key=itemKeys[i];
  return key&&settings[key]?item+' | '+settings[key]:item;
 });
}

export function projectRuleFields(settings,esc){
 return fields.map(([key,title])=>`<label>${title}<textarea name="${key}" rows="2" maxlength="${key==='restriction'?300:160}">${esc(settings[key]||'')}</textarea></label>`).join('');
}

export async function saveRules(db,project,form){
 const prior=project.wood_reshoring||{};
 const settings={};
 for(const [key] of fields){
  const value=form.elements.namedItem(key).value.trim();
  if(value)settings[key]=value;
 }
 if(!settings.drawing||!settings.revision)throw Error('Enter the approved drawing reference and revision.');
 if(!form.elements.verified.checked)throw Error('Verify the settings against the current drawings before saving.');
 settings.version=crypto.randomUUID();
 const update=db.from('projects').update({wood_reshoring:settings}).eq('id',project.id);
 const guarded=prior.version?update.eq('wood_reshoring->>version',prior.version):update.is('wood_reshoring->>version',null);
 const result=await guarded.select('id,wood_reshoring').maybeSingle();
 if(result.error)throw result.error;
 if(result.data?.id!==project.id||result.data.wood_reshoring?.version!==settings.version)throw Error('Settings changed or access is no longer available. Reload before editing.');
 project.wood_reshoring=result.data.wood_reshoring;
 return settings;
}

export function mountWoodProjects(projects,db,esc,defaults){
 for(const row of document.querySelectorAll('.project-name-form')){
  const project=projects.find(p=>p.id===row.dataset.projectId);
  if(!project)continue;
  const details=document.createElement('details');
  details.className='wr-project';
  const preset=defaults(project);
  details.innerHTML=`<summary>Wood Reshoring · ${esc(project.name)}</summary>
   <form><p>Use only approved project documents. Unspecified details use the general checklist. Changes apply to new inspections.</p>
   ${preset.hold?`<p class="wr-hold">Standing restriction · ${esc(preset.hold)}</p>`:''}
   <div class="equipment-grid">${projectRuleFields({...preset.fields,...project.wood_reshoring},esc)}</div>
   <label><input type="checkbox" name="verified" required> I checked these details and any changes to restrictions against the current engineering documents.</label>
   <button type="submit">Save reshoring settings</button><p role="status"></p></form>`;
  row.after(details);
  const form=details.querySelector('form'),notice=form.querySelector('[role=status]');
  form.onsubmit=async event=>{
   event.preventDefault();
   const button=form.querySelector('button');
   if(button.disabled)return;
   if(project.wood_reshoring?.restriction&&project.wood_reshoring.restriction!==form.elements.restriction.value.trim()&&!window.confirm('Change this project restriction? Confirm that the new engineering documentation authorizes this change.'))return;
   button.disabled=true;
   form.inert=true;
   try{
    await saveRules(db,project,form);
    notice.textContent='Saved for '+project.name+'.';
    form.elements.verified.checked=false;
   }catch(err){notice.textContent=err.message||'Could not save settings.'}
   finally{button.disabled=false;form.inert=false}
  };
 }
}
