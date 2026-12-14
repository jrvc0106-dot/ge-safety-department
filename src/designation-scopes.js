// Sections in 29 CFR Part 1926. Keep the exact selected wording with each signed record.
export const scopes = [
 ['excavation','Excavation & Trenching','651(k)','Inspect before work, during shifts as needed and after rain. Remove exposed workers from danger.'],
 ['systems','Excavation Protective Systems','652(d)','Check damaged components before reuse. Refer uncertain load capacity to a registered engineer.'],
 ['scaffold','Scaffolding','451(f)','Inspect before each shift and after events that could affect structural integrity.'],
 ['suspended','Suspended Scaffolds','451(d)','Inspect suspension ropes before each shift and after events that could affect rope integrity.'],
 ['fall','Fall Protection','502(h)','Where safety monitoring is permitted, monitor exposed workers and warn them of fall hazards.'],
 ['arrest','Personal Fall Arrest Systems','502(d)(19)','Remove impact-loaded systems from service pending inspection and clearance for reuse.'],
 ['nets','Safety Net Systems','502(c)','Check net condition and clearance. Verify drop tests or applicable certification.'],
 ['roof','Roof Work','501(b)(10)','Check low-slope roofing controls and perimeter exposure. Verify the selected protection is allowed.'],
 ['space','Confined Spaces','1203(a)','Identify confined spaces and evaluate which require a permit before work begins.'],
 ['demolition','Demolition','850(a)','Perform the pre-demolition engineering survey and document structural and collapse hazards.'],
 ['steel','Steel Erection','753(c)','Inspect hoisting equipment before each shift. Refer rigging inspections to a qualified rigger.'],
 ['rigging','Rigging & Material Handling','251(a)','Check slings and attachments before use. Remove damaged equipment from service.'],
 ['crane','Cranes & Derricks','1412(d)','Perform shift visual inspections. Refer required qualified-person inspections separately.'],
 ['hoists','Personnel Hoists','552(c)','Supervise required tests and inspections after installation or major alteration and at intervals.'],
 ['ladder','Ladders & Stairways','1053(b)(15)','Inspect ladders periodically and after damage events. Check stair access and railings.'],
 ['electric','Electrical Safety / Grounding','404(b)(1)','Implement the employer’s assured equipment grounding conductor program where used.'],
 ['silica','Respirable Crystalline Silica','1153(g)','Inspect sites, equipment and materials regularly to implement the written exposure control plan.'],
 ['asbestos','Asbestos Abatement','1101(o)','Verify required asbestos training before assignment. Supervise controls and regulated areas.'],
 ['lead','Lead Exposure Control','62(e)','Inspect the site, materials and equipment under the written lead compliance program.'],
 ['tunnel','Underground Construction','800(j)','Perform required air monitoring and evaluate conditions before underground entry.'],
 ['general','General Jobsite Inspections','20(b)(2)','Conduct frequent and regular inspections of jobsites, materials and equipment.']
];
export const oversight = [
 ['forms','Formwork & Shoring','703','Check supports against plans before, during and after placement. Reserve design for specialists.'],
 ['wood','Temporary Wood Reshoring','703','Check timber condition, bearing and bracing against plans. Escalate deviations before loading.'],
 ['concrete','Concrete Construction','701','Check loading restrictions and rebar protection. Obtain required structural determinations.'],
 ['tilt','Tilt-Up & Precast Panels','704','Verify temporary support and exclusion zones. Refer lifting design to qualified personnel.'],
 ['materials','Material Hoists','552(b)','Check posted limits, gates and landing protection. Verify required engineering designs.'],
 ['water','Marine & Overwater Construction','106','Check flotation devices, ring buoys and rescue skiff availability where required.']
];
export function selectedScopes(data){
 const selected=[...scopes,...oversight].filter(([key])=>data.get('scope_'+key)==='on');
 const custom=String(data.get('custom_work')||'').trim();
 if(custom)selected.push(['custom',custom,'20(b)(2)','Inspect assigned work for hazards. Verify task-specific requirements before work begins.']);
 if(!selected.length)throw Error('Select a work activity or enter a custom activity.');
 if(selected.length>6)throw Error('Use up to six activities per signed page. Create another designation for additional activities.');
 return selected.map(([id,title,section,duty])=>({id,title,section,duty,inspectionOnly:id==='custom'||oversight.some(row=>row[0]===id)}));
}
