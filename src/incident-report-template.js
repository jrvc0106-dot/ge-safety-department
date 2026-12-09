import {reportSignaturesReport} from './report-signatures.js';
import {orientationSnapshot,renderOrientationRecord} from './incident-employee.js';
import {accidentMechanismLabel,incidentTypeLabel} from './incident-options.js';
import {MEDICAL_DECLINE,isMedicalAttentionDecline} from './medical-attention-decline.js';
export function incidentReportLongDate(value){
 if(!value)return '—';
 const date=/^\d{4}-\d{2}-\d{2}$/.test(String(value))?new Date(String(value)+'T12:00:00Z'):new Date(value);
 if(Number.isNaN(date.getTime()))return '—';
 const parts=new Intl.DateTimeFormat('en-US',{month:'long',day:'2-digit',year:'numeric',timeZone:'America/New_York'}).formatToParts(date);
 const pick=type=>parts.find(p=>p.type===type)?.value||'';
 return pick('month')+' '+pick('day')+', '+pick('year');
}
export function renderIncidentReport(r,photos,{tr,esc,fmt,employeePhotos=[]}){
 const near=r.incident_type==='near_miss',title=near?tr('Near Miss Report By G&E','Reporte Near Miss By G&E'):tr('Incident / Accident Report By G&E','Reporte de Incidente / Accidente By G&E');
 const text=value=>esc(value==null||value===''?'—':value),yes=value=>value?tr('Yes','Sí'):tr('No','No');
 const review=value=>({pending:tr('Pending review','Pendiente de revisión'),yes:tr('Yes','Sí'),no:tr('No','No'),recordable:tr('Recordable','Recordable'),not_recordable:tr('Not recordable','No recordable')})[value]||value;
 const severity=({low:tr('Low','Baja'),moderate:tr('Moderate','Moderada'),serious:tr('Serious','Seria'),critical:tr('Critical','Crítica')})[r.severity]||r.severity;
 const grid=fields=>'<dl class="ir-detail-grid">'+fields.map(([label,value])=>'<div><dt>'+esc(label)+'</dt><dd>'+text(value)+'</dd></div>').join('')+'</dl>';
 const narrative=fields=>fields.map(([label,value])=>'<div class="ir-narrative"><h3>'+esc(label)+'</h3><p>'+text(value)+'</p></div>').join('');
 let number=0;const section=(label,body,cls='')=>'<section class="ir-section '+cls+'"><h2><span>'+String(++number).padStart(2,'0')+'</span>'+esc(label)+'</h2>'+body+'</section>';
 if(isMedicalAttentionDecline(r)){
  const offerTime=new Intl.DateTimeFormat('en-US',{dateStyle:'long',timeStyle:'short',timeZone:'America/New_York'});
  const offeredAt=new Date(r.incident_at||r.created_at);
  return `<article class="report professional-report incident-pdf incident-reference" data-incident-type="custom" data-medical-attention-decline>
    <header class="ir-head"><img src="/ge-logo.png" alt="G&E Florida Contractors"><div><strong>G&E FLORIDA CONTRACTORS</strong><small>SAFETY DEPARTMENT</small></div></header>
    <div class="ir-title"><h1>${MEDICAL_DECLINE}</h1><strong class="ir-person-name">${text(r.employee_name)}</strong><b>${text(r.report_number)}</b></div>
    ${section('Offer details',grid([
      ['Project / Jobsite',r.project?.name],
      ['Exact location',r.exact_location],
      ['Offer date / time (ET)',Number.isFinite(offeredAt.getTime())?offerTime.format(offeredAt):'—'],
      ['Documented by',r.investigator_name||r.creator?.name],
    ])+narrative([['What happened',r.what_happened],['Medical attention offered',r.medical_treatment]]))}
    ${section('Acknowledgment',`<p class="ir-note">${text(r.employee_statement)}</p>`+
      reportSignaturesReport('medical_decline',r.approvals,tr))}
    ${photos.length?section('Person’s photo',`<div class="ir-photos">${photos.map(p=>`<figure><img src="${esc(p.url)}" alt="Photo of the involved person"></figure>`).join('')}</div>`):''}
    <footer><span>G&E SAFETY DEPARTMENT</span><b>${text(r.report_number)}</b></footer>
  </article>`;
 }
 const witnesses=Array.isArray(r.witnesses)?(near?r.witnesses:r.witnesses.slice(0,2)):[];
 const photoSection=()=>(photos.length?section(tr('Photographic evidence','Evidencia fotográfica'),'<div class="ir-photos">'+photos.map((p,i)=>'<figure><img src="'+esc(p.url)+'" alt="'+tr('Evidence photo','Foto de evidencia')+' '+(i+1)+'"><figcaption><b>'+tr('Photo','Foto')+' '+(i+1)+'</b>'+(p.caption?'<p>'+esc(p.caption)+'</p>':'')+'</figcaption></figure>').join('')+'</div>'):'');
 const keyNarrative='<div class="ir-narrative ir-key-description"><h3>'+esc(tr('What happened','Qué sucedió'))+'</h3><p>'+text(r.what_happened)+'</p></div>';
 if(near){
  const present=fields=>fields.filter(([,value])=>value!=null&&String(value).trim()!=='');
  const optionalGrid=(label,fields)=>{
   const filled=present(fields);
   return filled.length?section(label,grid(filled)):'';
  };
  const dateValue=r.incident_at||r.created_at;
  const date=new Date(dateValue);
  const time=r.incident_at&&Number.isFinite(date.getTime())?
   ' · '+new Intl.DateTimeFormat('en-US',{timeStyle:'short',timeZone:'America/New_York'}).format(date)+' ET':'';
  const actions=present([['Immediate actions',r.immediate_actions],['Follow-up action',r.corrective_actions]]);
  const eventDetails=present([
   ['Project / Jobsite',r.project?.name],['Exact location',r.exact_location],
   ['Event date / time',incidentReportLongDate(dateValue)+time],['Potential severity',severity],
   ['Event type',r.accident_mechanism?accidentMechanismLabel(r.accident_mechanism,tr):null],
   ['Documented by',r.investigator_name||r.creator?.name],['General contractor',r.project?.general_contractor],
  ]);
  const orientation=orientationSnapshot(r.employee_orientation_snapshot);
  const personName=String(r.employee_name||'').trim();
  const personJobTitle=String(r.employee_job_title||'').trim();
  return `<article class="report professional-report incident-pdf incident-reference" data-incident-type="near_miss">
    <header class="ir-head"><img src="/ge-logo.png" alt="G&E Florida Contractors"><div><strong>G&E FLORIDA CONTRACTORS</strong><small>SAFETY DEPARTMENT</small></div></header>
    <div class="ir-title"><h1>${esc(title)}</h1><b>${text(r.report_number)}</b>
      ${personName||personJobTitle?`<div class="ir-near-miss-person">
        ${personName?`<span>Person at Risk</span><strong class="ir-person-name">${esc(personName)}</strong>`:''}
        ${personJobTitle?`<p>Job Title / Trade · ${esc(personJobTitle)}</p>`:''}
      </div>`:''}
    </div>
    ${section('Event details',grid(eventDetails)+narrative(present([['Activity before the event',r.activity_before]]))+keyNarrative)}
    ${actions.length?section('Actions taken',narrative(actions)):''}
    ${optionalGrid('People involved',[['Company',r.employee_company],['Supervisor / foreman',r.supervisor_name]])}
    ${orientation?section('Registered Safety Orientation',renderOrientationRecord(orientation,employeePhotos,{tr,esc})):''}
    ${optionalGrid('Additional details',[
      ['Injury / illness description',r.injury_illness_description],['Body part affected',r.body_part],['Object / substance involved',r.object_substance],
      ['Treatment provided',r.medical_treatment],['Treatment facility',r.treatment_facility],
      ['Emergency room',r.emergency_room?'Yes':null],['Hospitalized overnight',r.hospitalized_overnight?'Yes':null],
    ])}
    ${witnesses.length?section('Witness statements',witnesses.map(w=>narrative([[w.name||'Witness',w.statement]])).join('')):''}
    ${photoSection()}
    ${section('Signatures',reportSignaturesReport('incident',r.approvals||{safety:{name:r.investigator_name||r.creator?.name},foreman:{name:r.supervisor_name}},tr))}
    <footer><span>G&E SAFETY DEPARTMENT</span><b>${text(r.report_number)}</b></footer>
  </article>`;
 }
 return '<article class="report professional-report incident-pdf incident-reference" data-incident-type="'+esc(r.incident_type)+'"><div class="ir-watermark"><img src="/ge-logo.png" alt=""></div><header class="ir-head"><img src="/ge-logo.png" alt="G&E Florida Contractors"><div><strong>G&E FLORIDA CONTRACTORS</strong><small>SAFETY DEPARTMENT</small></div></header><div class="ir-title"><small>FIELD INVESTIGATION</small><h1>'+esc(title)+'</h1><strong class="ir-person-name">'+text(r.employee_name)+'</strong><b>'+text(r.report_number)+'</b></div><div class="ir-meta"><span><small>'+tr('PROJECT / JOBSITE','PROYECTO / JOBSITE')+'</small><b>'+text(r.project?.name)+'</b></span><span><small>'+tr('EVENT DATE / TIME','FECHA / HORA DEL EVENTO')+'</small><b>'+text(incidentReportLongDate(r.incident_at||r.created_at))+'</b></span><span><small>'+tr('REPORTED BY','REPORTADO POR')+'</small><b>'+text(r.creator?.name)+'</b></span></div>'+section(tr('Event summary','Resumen del evento'),grid([[tr('Classification','Clasificación'),r.incident_type==='custom'?(r.incident_type_custom||'Custom / Other'):incidentTypeLabel(r.incident_type,tr)],[tr('Accident / event type','Tipo de accidente / evento'),accidentMechanismLabel(r.accident_mechanism,tr)],[near?tr('Potential severity','Severidad potencial'):tr('Severity','Severidad'),severity],[tr('Exact location','Ubicación exacta'),r.exact_location],[tr('General contractor','Contratista general'),r.project?.general_contractor]]))+section(tr('People involved','Personas involucradas'),'<div class="ir-involved-person">'+grid([[tr('Employee / person','Empleado / persona'),r.employee_name],[tr('Job title / trade','Cargo / oficio'),r.employee_job_title],[tr('Company','Compañía'),r.employee_company],[tr('Supervisor / foreman','Supervisor / foreman'),r.supervisor_name]])+'</div>'+(orientationSnapshot(r.employee_orientation_snapshot)?'<h3>'+tr('Registered Safety Orientation','Safety Orientation registrada')+'</h3>'+renderOrientationRecord(orientationSnapshot(r.employee_orientation_snapshot),employeePhotos,{tr,esc}):''))+section(tr('Event description','Descripción del evento'),narrative([[tr('Activity before the event','Actividad antes del evento'),r.activity_before]])+keyNarrative+grid([[tr('Injury / illness description','Descripción de lesión / enfermedad'),r.injury_illness_description],[tr('Body part affected','Parte del cuerpo afectada'),r.body_part],[tr('Object / substance involved','Objeto / sustancia involucrada'),r.object_substance]]))+section(tr('Medical response','Respuesta médica'),grid([[tr('Treatment provided','Tratamiento proporcionado'),r.medical_treatment],[tr('Treatment facility','Centro médico'),r.treatment_facility],[tr('Emergency room','Sala de emergencia'),yes(r.emergency_room)],[tr('Hospitalized overnight','Hospitalizado durante la noche'),yes(r.hospitalized_overnight)]]))+section(tr('Witness statements','Declaraciones de testigos'),witnesses.length?witnesses.map(w=>narrative([[w.name||tr('Witness','Testigo'),w.statement]])).join(''):'<p class="ir-empty">'+tr('No witnesses reported or statements documented.','No se reportaron testigos ni declaraciones.')+'</p>')+photoSection()+section(tr('Investigation & corrective actions','Investigación y acciones correctivas'),narrative([[tr('Immediate actions','Acciones inmediatas'),r.immediate_actions],[tr('Corrective actions / responsible person / due date','Acciones correctivas / responsable / fecha límite'),r.corrective_actions],]))+section(tr('Investigation closeout','Cierre de investigación'),reportSignaturesReport('incident',r.approvals||{safety:{name:r.investigator_name||r.creator?.name},foreman:{name:r.supervisor_name}},tr)+'<p class="ir-note">'+tr('This report records documented facts and prevention actions. Recordability and severe-event reporting require separate review under applicable OSHA requirements.','Este reporte registra los hechos y las acciones preventivas documentadas. La recordabilidad y el reporte de eventos severos requieren revisión separada según los requisitos OSHA aplicables.')+'</p>')+'<footer><span>G&E SAFETY DEPARTMENT · SAFETY TODAY, SAFETY TOMORROW</span><b>'+text(r.report_number)+'</b></footer></article>';
}

