import {scopes,oversight,selectedScopes} from './designation-scopes.js';
import {reportApprovals} from './report-signatures.js';

export const COMPETENT_PERSON_PDF_LAYOUT=3;
export const COMPETENT_PERSON_TYPE='competent_person_jobside';
export const COMPETENT_PERSON_NAME='Competent Person At JobSide';
export const COMPETENT_PERSON_REFERENCE='29 CFR 1926.32(f) | 1926.20(b)(2) | Subpart P (1926.650–652)';
const evidence=[['training','Training records'],['experience','Relevant experience'],['field_evaluation','Field evaluation']];

export function competentPersonForm(project,esc){
 return `<section class="equipment-shell"><div class="equipment-hero"><div><small>G&E SAFETY DEPARTMENT</small><h1>${COMPETENT_PERSON_NAME}</h1><p>Confirm the employee’s competence for each assigned activity.</p></div></div>
 <form id="competent-person-form" data-draft-key="${COMPETENT_PERSON_TYPE}">
 <section class="equipment-card"><h2>Designated Employee</h2><div class="equipment-grid">
 <label>Employee Full Name<input name="employee_name" required maxlength="85"></label>
 <label>Job Title / Position<input name="job_title" required maxlength="65"></label>
 <label>Project<input value="${esc(project.name)}" readonly></label>
 <label>Authorized Work Area<input name="authorized_area" required maxlength="80"></label>
 <label>Effective Date<input type="date" name="effective_date" required></label>
 </div></section>
 <section class="equipment-card"><h2>Work Activities</h2>
 <p>Select up to six per signed page, including custom work. Separate qualifications and licenses still apply.</p>
 ${[[scopes,'Task-specific duties'],[oversight,'Site inspections only · no design or engineering authority']].map(([rows,heading])=>
 `<fieldset class="cp-options"><legend>${heading}</legend>${rows.map(([id,title,section,duty])=>
 `<label><input type="checkbox" name="scope_${id}"><span>${esc(title)}<small>1926.${section} · ${esc(duty)}</small></span></label>`).join('')}</fieldset>`).join('')}
 <label>Other / Custom Work Activity<input name="custom_work" maxlength="84" placeholder="Enter work activity or leave blank"></label>
 <small>Custom work covers general inspections only. Verify any additional task requirements.</small>
 </section>
 <section class="equipment-card"><h2>Employer Designation &amp; Competency</h2>
 <fieldset class="competent-person-evidence"><legend>Verification completed</legend>
 ${evidence.map(([key,label])=>`<label><input type="checkbox" name="${key}"> ${label}</label>`).join('')}
 </fieldset>
 <label>Additional Authorized Scope / Limitations<textarea name="limitations" maxlength="160"></textarea></label>
 </section>
 <section class="equipment-card"><h2>Stop Work Authority</h2>
 <label class="equipment-competent"><input type="checkbox" name="employer_verified" required> The employer verified the employee’s competency and authorizes the employee to stop unsafe work and take prompt corrective measures within the assigned scope.</label>
 </section><button class="equipment-submit" type="submit">Finalize Designation</button></form></section>`;
}

export function competentPersonPayload(data,{project,userId,reportNumber,now}){
 const read=key=>String(data.get(key)||'').trim();
 const details={employee_name:read('employee_name'),job_title:read('job_title'),project_name:String(project.name||''),
  authorized_area:read('authorized_area'),effective_date:read('effective_date'),limitations:read('limitations'),signed_at:now};
 if(!details.employee_name||!details.job_title||!details.project_name||!details.authorized_area)throw Error('Complete the employee, position, project and authorized work area.');
 if(!/^\d{4}-\d{2}-\d{2}$/.test(details.effective_date))throw Error('Enter an effective date for the designation.');
 details.verification=Object.fromEntries(evidence.map(([key])=>[key,data.get(key)==='on']));
 if(!Object.values(details.verification).some(Boolean)||data.get('employer_verified')!=='on')throw Error('Record the competency verification and confirm employer authorization before finalizing.');
 const approvals=reportApprovals('competent_person',data);
 if(!approvals.director?.name?.trim()||!approvals.director?.strokes?.length||!approvals.employee?.strokes?.length)throw Error('The authorized employer representative and the designated competent person must both sign.');
 approvals.employee.name=details.employee_name;
 details.activities=selectedScopes(data);
 approvals.competent_person=details;
 return {project_id:project.id,created_by:userId,report_number:reportNumber,equipment_type:COMPETENT_PERSON_TYPE,
  equipment_name:COMPETENT_PERSON_NAME,location:details.authorized_area,inspection_at:now,
  inspector_name:approvals.director.name.trim(),competent_person:true,osha_reference:'29 CFR '+[...new Set(['32(f)','20(b)(2)',...details.activities.map(a=>a.section)])].map(s=>'1926.'+s).join(', '),
  overall_status:'approved',status:'final',approvals};
}

export function renderCompetentPerson(record,esc){
 const data=record.approvals?.competent_person;
 if(!data)throw Error('This designation is missing its certificate data.');
 return `<article class="report professional-report competent-person-report" data-competent-person-pdf="${COMPETENT_PERSON_PDF_LAYOUT}" data-ge-report-date="${esc(data.effective_date)}">
 <div class="competent-person-report-heading"><h1>Competent Person Designation</h1><span class="eq-doc"><b>${esc(record.report_number)}</b></span></div>
 <iframe title="Competent Person Designation PDF"></iframe>
 </article>`;
}
