import {jhaPhotoController} from './jha-photos.js';
import {mountAttendance,attendanceApprovals} from './report-attendance.js';
import {mountToolboxWorkflow} from './toolbox-workflow.js';
import {moduleIcon} from './module-icons.js';
import {mountConfinedSpaceAssistant} from './confined-space-assistant.js';
import {mountReportSignatures,reportApprovals,toggleQrSignatures} from './report-signatures.js';
import {TOOL_DEFINITIONS,TRAINING_TYPE_GROUPS,MEDICAL_FOLLOWUP_EVENTS,MEDICAL_CASE_STATUSES,MEDICAL_WORK_STATUSES,canCreateTool,canReadTool,isAdminOnlyTool,parseQrValue,summarizeProjects,toolReportHtml,trainingTypeLabel,medicalEventLabel,medicalCaseStatusLabel,medicalWorkStatusLabel,escapeHtml as esc} from './safety-tools-model.js';

const toolboxConnectionError=e=>Number(e?.status)>=500||[0,408,429].includes(e?.status)||/\bload failed\b|failed to fetch|fetch failed|network|timeout|timed out|connection/i.test(`${e?.message||''} ${e?.details||''}`);
export async function saveToolboxRecord(db,record,onRetry=()=>{},wait=ms=>new Promise(resolve=>setTimeout(resolve,ms))){
 let lastError;
 for(let attempt=0;attempt<3;attempt++){
  let saved;try{saved=await db.from('safety_tool_records').insert(record).select('id').single()}catch(error){saved={error}}
  if(!saved.error)return saved.data;
  lastError=saved.error;
  let existing;try{existing=await db.from('safety_tool_records').select('id').eq('id',record.id).eq('project_id',record.project_id).maybeSingle()}catch(error){existing={error}}
  if(existing.data?.id)return existing.data;
  if(!toolboxConnectionError(lastError)&&lastError.code!=='23505')throw lastError;
  if(attempt<2){onRetry(attempt+1);await wait(500*(attempt+1))}
 }
 // A lost response can follow a committed INSERT. Keep its evidence until verified.
 const error=new Error(lastError?.message||'Connection failed');error.toolboxSaveUncertain=true;throw error;
}

export function toolsHomeMarkup(role,tr,displayName=''){
 const firstName=String(displayName||'').trim().split(/\s+/)[0].replace(/[^\p{L}\p{N} .'-]/gu,'').slice(0,35);
 const noteLabel=tr('Notes Safety','Notas Safety')+(firstName?' '+firstName:'');
 return `<section class="st-home"><h2>${tr('New tools','Nuevas herramientas')}</h2><div class="home-actions">${Object.entries(TOOL_DEFINITIONS).filter(([k])=>k!=='qr'&&(canReadTool(k,role)||isAdminOnlyTool(k))).map(([k,d])=>{const locked=isAdminOnlyTool(k)&&role!=='admin';return `<button class="home-action st-tool${locked?' admin-only-module':''}" data-safety-tool="${k}" ${locked?'aria-label="'+tr(d.en,d.es)+' · '+tr('Administrators only','Solo administradores')+'"':''}><span class="action-icon">${moduleIcon(k==='medical_followup'?'medical':k==='safety_notes'?'daily_report':k)}</span><span>${k==='safety_notes'?esc(noteLabel):tr(d.en,d.es)}</span>${locked?'<span class="admin-only-lock" aria-label="'+tr('Administrators only','Solo administradores')+'">🔒</span>':''}</button>`}).join('')}<button class="home-action st-tool${role==='admin'?'':' admin-only-module'}" id="home-manage-projects" type="button"><span class="action-icon">${moduleIcon('team_access_activity')}</span><span>${tr('Manage Projects','Manage Projects')}</span>${role==='admin'?'':'<span class="admin-only-lock" aria-label="'+tr('Administrators only','Solo administradores')+'">🔒</span>'}</button><button class="home-action st-tool${role==='admin'?'':' admin-only-module'}" id="home-team-access-activity" type="button"><span class="action-icon">${moduleIcon('team')}</span><span>${tr('Team Access Activity','Team Access Activity')}</span>${role==='admin'?'':'<span class="admin-only-lock" aria-label="'+tr('Administrators only','Solo administradores')+'">🔒</span>'}</button><button class="home-action st-tool" id="home-help-center" type="button"><span class="action-icon">${moduleIcon('ai_support')}</span><span>${tr('G&E ONE AI Support','G&E ONE Soporte IA')}</span></button></div></section>`;
}
export function createSafetyTools(ctx){
 const {db,state,tr,frame,navigate,captureView,error,confirmAction,onAdminRestricted,enableAutoDraft,draftFilesFor,safetyNotesDraftPhotos,clearDraft,normalizeReportImage,signedDisplayImage,toolboxDraftEvidence,toolboxDraftPhotos,saveToolboxCloud,toolboxWeather}=ctx;
 const table='safety_tool_records',bucket='safety-tool-evidence';
 let cameraCleanup=()=>{},justSavedToolbox=null;
 const toolboxDraftCleanup=new Map();
 function stop(){cameraCleanup();cameraCleanup=()=>{}}
 function assertKind(kind){if(!canReadTool(kind,state.profile?.role))throw Error(tr('Access not available for this role.','Acceso no disponible para este rol.'));return TOOL_DEFINITIONS[kind]}
 const field=([name,en,es,type='text'])=>{let control;if(type==='textarea')control=`<textarea name="${name}" maxlength="12000" rows="3"></textarea>`;else if(type==='medical_restrictions')control=`<textarea name="${name}" maxlength="1000" rows="3" placeholder="${tr('Functional work limits only','Solo límites funcionales del trabajo')}"></textarea>`;else if(type==='medical_condition')control=`<textarea name="${name}" maxlength="1000" rows="3" required placeholder="${tr('Employee-reported status relevant to work','Estado reportado por el empleado relevante para el trabajo')}"></textarea>`;else if(type==='medical_medications')control=`<textarea name="${name}" maxlength="500" rows="2" placeholder="${tr('Optional · names only, if voluntarily shared','Opcional · solo nombres, si los comparte voluntariamente')}"></textarea>`;else if(type==='medical_employee')control=`<input name="${name}" type="text" maxlength="150" required autocomplete="off">`;else if(type==='medical_date')control=`<input name="${name}" type="date" required>`;else if(type==='medical_optional_date')control=`<input name="${name}" type="date">`;else if(type==='checkbox')control=`<input name="${name}" type="checkbox" value="true">`;else if(type==='medical_event'||type==='medical_case_status'||type==='medical_work_status'){const options=type==='medical_event'?MEDICAL_FOLLOWUP_EVENTS:type==='medical_case_status'?MEDICAL_CASE_STATUSES:MEDICAL_WORK_STATUSES;control=`<select name="${name}" required>${options.map(([value,labelEn,labelEs])=>`<option value="${value}">${tr(labelEn,labelEs)}</option>`).join('')}</select>`}else if(type==='priority')control=`<select name="${name}"><option value="low">${tr('Low','Baja')}</option><option value="medium">${tr('Medium','Media')}</option><option value="high">${tr('High','Alta')}</option></select>`;else if(type==='training_type')control=`<select name="${name}" required><option value="">${tr('Select a training type','Seleccione el tipo de capacitación')}</option>${TRAINING_TYPE_GROUPS.map(group=>`<optgroup label="${tr(group.en,group.es)}">${group.options.map(([value,labelEn,labelEs])=>`<option value="${esc(value)}">${tr(labelEn,labelEs)}</option>`).join('')}</optgroup>`).join('')}</select>`;else if(type==='training_method')control=`<select name="${name}"><option value="">${tr('Select method','Seleccione el método')}</option><option value="classroom">${tr('Classroom','Aula')}</option><option value="demonstration">${tr('Demonstration','Demostración')}</option><option value="on_the_job">${tr('On-the-job','En el trabajo')}</option><option value="online">${tr('Online','En línea')}</option><option value="other">${tr('Other','Otro')}</option></select>`;else if(type==='training_result')control=`<select name="${name}"><option value="">${tr('Select outcome','Seleccione el resultado')}</option><option value="completed">${tr('Completed','Completado')}</option><option value="needs_retraining">${tr('Retraining required','Requiere reentrenamiento')}</option><option value="not_assessed">${tr('Not assessed','No evaluado')}</option></select>`;else control=`<input name="${name}" type="${type}" ${type==='number'?'min="0" max="1440"':''} ${['number','date'].includes(type)?'':'maxlength="500"'}>`;return `<label${type==='checkbox'?' class="st-check-field"':''}>${tr(en,es)}${control}</label>`};
 function restricted(kind){
  const tool=TOOL_DEFINITIONS[kind];
  frame(`<section class="card st-shell"><h1>${tr('Access restricted','Acceso restringido')}</h1><p>${esc(tool?tr(tool.en,tool.es):tr('Safety Tools','Herramientas Safety'))} · ${tr('This option is unavailable for your role.','Esta opción no está disponible para su rol.')}</p><button id="st-access-back" type="button">${tr('Back to dashboard','Volver al panel')}</button></section>`);
  document.querySelector('#st-access-back').onclick=()=>navigate('home');
 }
 function bindHome(){document.querySelectorAll('[data-safety-tool]').forEach(b=>b.onclick=()=>{const kind=b.dataset.safetyTool;if(isAdminOnlyTool(kind)&&state.profile?.role!=='admin')return onAdminRestricted?.(kind);navigate(kind==='safety_notes'?'safetyToolForm':'safetyTool',kind)})}
 async function list(kind){
  stop();if(!canReadTool(kind,state.profile?.role))return restricted(kind);
  const d=TOOL_DEFINITIONS[kind],current=captureView(),project=state.project;
  const pageSize=50;let offset=0,loading=false;
  frame(`<section class="card st-shell"><h1>${kind==='safety_notes'?esc(tr('Notes Safety','Notas Safety')+' '+String(state.profile?.name||'').trim().split(/\s+/)[0]):tr(d.en,d.es)}</h1><p>${esc(state.projects.find(p=>p.id===project)?.name||'')}</p>${kind==='medical_followup'?`<p class="st-medical-private">${tr('Confidential · Access is limited to administrators, Safety Directors, and Safety Coordinators assigned to this jobsite. Use employee-reported summaries; do not enter diagnoses, treatment notes, dosages, or attach health records.','Confidencial · Acceso limitado a administradores, directores de Safety y coordinadores de Safety asignados a este jobsite. Use resúmenes reportados por el empleado; no ingrese diagnósticos, notas de tratamiento, dosis ni adjunte expedientes médicos.')}</p>`:''}${canCreateTool(kind,state.profile.role)?`<button id="st-new">＋ ${tr(kind==='qr'?'New lookup':kind==='safety_notes'?'New note':'New report',kind==='qr'?'Nueva consulta':kind==='safety_notes'?'Nueva nota':'Nuevo reporte')}</button>`:''}<h2>${kind==='safety_notes'?tr('My saved notes','Mis notas guardadas'):tr('Saved reports','Reportes guardados')}</h2><input id="st-search" type="search" placeholder="${tr('Search loaded reports','Buscar reportes cargados')}"><div class="st-records"></div><p id="st-list-status" role="status"></p><button id="st-more" class="secondary">${tr('Load more','Cargar más')}</button></section>`);
  const box=document.querySelector('.st-records'),search=document.querySelector('#st-search'),more=document.querySelector('#st-more'),status=document.querySelector('#st-list-status');
  const filter=()=>{box.querySelectorAll('[data-tool-record]').forEach(b=>b.hidden=!b.textContent.toLowerCase().includes(search.value.toLowerCase()))};search.oninput=filter;
  const button=document.querySelector('#st-new');if(button)button.onclick=()=>navigate('safetyToolForm',kind);
  const load=async()=>{if(loading||!current())return;loading=true;more.disabled=true;status.textContent=tr('Loading…','Cargando…');try{
   const notesQuery=db.from(table).select('id,report_number,created_at,topic:payload->>topic,training:payload->>training_type,location:payload->>location,employee:payload->lookup->>employee_name,asset:payload->lookup->>asset_id').eq('project_id',project).eq('kind',kind);
   const scopedQuery=kind==='safety_notes'?notesQuery.eq('created_by',state.profile.id):notesQuery;
   const q=kind==='medical_followup'?await db.from('employee_medical_followups').select('id,followup_number,employee_name,event_type,event_date,case_status,work_status,next_appointment_date,next_followup_date,created_at').eq('project_id',project).order('created_at',{ascending:false}).order('id',{ascending:false}).range(offset,offset+pageSize-1):await scopedQuery.order('created_at',{ascending:false}).order('id',{ascending:false}).range(offset,offset+pageSize-1);
   if(!current())return;if(q.error)throw q.error;
   for(const r of q.data||[]){const b=document.createElement('button');b.className='report-record';b.dataset.toolRecord=r.id;const number=kind==='medical_followup'?r.followup_number:r.report_number,summary=kind==='medical_followup'?`${r.employee_name} · ${medicalEventLabel(r.event_type,tr)} · ${medicalCaseStatusLabel(r.case_status,tr)} · ${tr('Work','Trabajo')}: ${medicalWorkStatusLabel(r.work_status,tr)}${r.next_appointment_date?' · '+tr('Next appointment','Próxima cita')+': '+r.next_appointment_date:''}`:r.topic||r.training&&trainingTypeLabel(r.training,tr)||r.location||r.employee||r.asset||'';b.innerHTML=`<strong>${esc(number)}</strong><span>${esc(summary)} · ${esc(new Date(r.created_at).toLocaleString('en-US'))}</span><span>${kind==='safety_notes'?tr('Open note','Abrir nota'):tr('Open report','Abrir reporte')} ›</span>`;b.onclick=()=>navigate('safetyToolReport',r.id);box.append(b)}
   offset+=q.data.length;more.hidden=q.data.length<pageSize;status.textContent=offset?tr(`${offset} reports loaded.`,`${offset} reportes cargados.`):tr('No saved reports yet.','Todavía no hay reportes guardados.');filter();
  }catch(e){if(current()){status.textContent=tr('Could not load reports. Retry with Load more.','No se pudieron cargar los reportes. Reintente con Cargar más.');error(e)}}finally{loading=false;more.disabled=false}};
  more.onclick=load;await load();
 }
 async function form(kind){
  stop();if(!canReadTool(kind,state.profile?.role)||!canCreateTool(kind,state.profile?.role))return restricted(kind);
  const d=TOOL_DEFINITIONS[kind];
  const current=captureView(),projectId=state.project,userId=state.profile.id,preparedBy=state.profile.name||'';
  const draftScope=JSON.stringify([userId,projectId]);
  if(kind==='toolbox'&&toolboxDraftCleanup.has(draftScope)){
   await toolboxDraftCleanup.get(draftScope);if(!current())return;
  }
  const id=crypto.randomUUID();let toolboxPhotos=new WeakMap();let stored=false,lookup=null,lookupType='employee',lookupPhotos=[],lookupVersion=0,summary=null;
  if(kind==='director'){
    // Query permitted projects in batches, rather than issuing a separate
    // paginated request chain for every project or using the capped dashboard cache.
    const rows=[];for(let start=0;start<state.projects.length;start+=50){const projectIds=state.projects.slice(start,start+50).map(p=>p.id);for(let offset=0;;offset+=500){const q=await db.from('observations').select('project_id,status,priority').in('project_id',projectIds).order('id').range(offset,offset+499);if(!current())return;if(q.error)throw q.error;rows.push(...(q.data||[]));if((q.data||[]).length<500)break}}
   summary=summarizeProjects(state.projects,rows);
  }
  if(!current())return;
  const quickFields=new Set(['purpose','classification','hazards','isolation','acceptable_conditions','monitoring','ventilation','communication','equipment','additional_permits','coordination','entry_conditions_verified','authorization','cancellation']);
  const quickOptions={
    purpose:[['inspection','Inspection / maintenance','Inspección / mantenimiento'],['repair','Repair','Reparación'],['cleaning','Cleaning','Limpieza'],['other','Other (specify in notes)','Otro (detalle en notas)']],
    classification:[['permit','Permit-required confined space','Espacio que requiere permiso'],['nonpermit','Non-permit space (assessment only)','Espacio sin permiso (solo evaluación)']],
    hazards:[['atmospheric','Atmospheric hazard','Riesgo atmosférico'],['electrical','Electrical','Eléctrico'],['mechanical','Mechanical','Mecánico'],['engulfment','Engulfment','Sepultamiento'],['falls','Falls / slips','Caídas / resbalones'],['other','Other','Otro']],
    isolation:[['loto','LOTO verified','LOTO verificado'],['disconnected','Isolated / disconnected','Aislado / desconectado'],['notready','Not ready','No preparado']],
    acceptable_conditions:[['site','Site-specific limits documented','Límites específicos documentados'],['notready','Not established','No establecidos']],
    monitoring:[['continuous','Continuous monitoring','Monitoreo continuo'],['periodic','Periodic retesting per plan','Pruebas periódicas según plan'],['notready','Not arranged','No preparado']],
    ventilation:[['mechanical','Forced-air ventilation verified','Ventilación mecánica verificada'],['natural','Natural ventilation evaluated','Ventilación natural evaluada'],['notready','Not ready','No preparada']],
    communication:[['radio','Radio verified','Radio verificado'],['voice','Voice contact verified','Comunicación verbal verificada'],['other','Other method','Otro método']],
    equipment:[['verified','PPE, detector and retrieval gear inspected','PPE, detector y equipo de extracción inspeccionados'],['notready','Missing / not ready','Falta equipo / no está listo']],
    additional_permits:[['none','None applicable','Ninguno aplica'],['hotwork','Hot work permit reviewed','Permiso de trabajo caliente revisado'],['other','Other permits reviewed','Otros permisos revisados']],
    coordination:[['verified','Contractor coordination completed','Coordinación entre contratistas completada'],['notready','Pending coordination','Coordinación pendiente']],
    entry_conditions_verified:[['verified','Conditions verified on site','Condiciones verificadas en sitio'],['notready','Conditions not verified','Condiciones sin verificar']],
    authorization:[['supervisor','Entry supervisor verified and signed below','Supervisor de entrada verificó y firmó abajo'],['pending','Pending authorization','Autorización pendiente']],
    cancellation:[['pending','Not yet closed','Aún no cerrado'],['closed','All entrants exited / closed','Todos salieron / cerrado'],['cancelled','Permit cancelled','Permiso cancelado']]
  };
  const quickField=item=>{const [name,en,es]=item;if(!quickFields.has(name))return field(item);const multiple=name==='hazards';return `<label>${tr(en,es)}<select name="${name}" ${multiple?'multiple size="6"':''}><option value="">${tr('Select a response','Seleccione una respuesta')}</option>${quickOptions[name].map(([v,a,b])=>`<option value="${esc(v)}">${tr(a,b)}</option>`).join('')}</select></label>`};
  const renderedFields=kind==='safety_notes'?'<div class="st-notepad"><textarea name="description" class="st-notepad-text" aria-label="'+tr('My notes','Mis notas')+'" placeholder="'+tr('Write your safety notes here…','Escriba aquí sus notas de seguridad…')+'"></textarea></div>':d.fields.map(kind==='confined_space'?quickField:field).join('');
  frame(`<section class="card st-shell"><h1>${kind==='safety_notes'?esc(tr('Notes Safety','Notas Safety')+' '+String(state.profile?.name||'').trim().split(/\s+/)[0]):tr(d.en,d.es)}</h1><p>${esc(state.projects.find(p=>p.id===projectId)?.name||'')}</p>${kind==='safety_notes'?`<button type="button" id="st-my-notes" class="secondary">${tr('My saved notes','Mis notas guardadas')} ›</button><p class="st-hint">${tr('Write freely. Notes and optional photos are saved automatically as a draft while you work. Return to New note to continue your draft.','Escriba libremente. Las notas y fotos opcionales se guardan automáticamente como borrador mientras trabaja. Regrese a Nueva nota para continuar su borrador.')}</p>`:''}${kind==='medical_followup'?`<p class="st-medical-private">${tr('Confidential · Access is limited to administrators, Safety Directors, and Safety Coordinators assigned to this jobsite. Record employee-reported summaries; use the private photo field below for a document that must be retained with this report.','Confidencial · Acceso limitado a administradores, directores de Safety y coordinadores de Safety asignados a este jobsite. Anote resúmenes reportados por el empleado; use el campo privado de fotos para documentos que deban conservarse con este reporte.')}</p>`:''}<form id="st-${kind}-form" ${kind==='medical_followup'?'':'data-auto-draft="initializing"'}>${kind==='medical_followup'||kind==='safety_notes'?'':'<input type="hidden" name="signatures"><input type="hidden" name="lookup"><input type="hidden" name="lookup_type"><input type="hidden" name="lookup_evidence">'}${kind==='medical_followup'||kind==='safety_notes'?'':`<label>${tr('Weather (optional)','Clima (opcional)')}<input name="weather" maxlength="150"></label>`}${renderedFields}${d.checklist?`<fieldset class="${kind==='confined_space'?'st-cs-compact-checklist':''}"><legend>${tr('Inspection checklist','Checklist de inspección')}</legend>${d.checklist.map(([en,es],i)=>kind==='confined_space'?`<div class="st-cs-check-row"><strong>${tr(en,es)}</strong><div class="st-cs-choices">${[['reviewed','Yes','Sí'],['follow_up','No','No'],['na','N/A','N/A']].map(([v,enLabel,esLabel])=>`<label><input type="radio" name="check_${i}" value="${v}">${tr(enLabel,esLabel)}</label>`).join('')}</div></div>`:`<label>${tr(en,es)}<select name="check_${i}"><option value="">${tr('Not recorded','Sin registrar')}</option><option value="reviewed">${tr('Reviewed','Revisado')}</option><option value="follow_up">${tr('Follow-up required','Requiere seguimiento')}</option><option value="na">N/A</option></select></label>`).join('')}</fieldset>`:''}${kind==='director'?`<div class="st-summary">${summary.map(x=>`<div><strong>${esc(x.project)}</strong><span>${tr('Open','Abiertas')}: ${x.open} · ${tr('Review','Revisión')}: ${x.review} · ${tr('Closed','Cerradas')}: ${x.closed} · ${tr('High','Alta')}: ${x.high}</span></div>`).join('')}</div>`:''}${kind==='qr'?`<fieldset><legend>${tr('Employee or equipment lookup','Consulta de empleado o equipo')}</legend><select id="st-lookup-type"><option value="employee">${tr('Employee sticker','Sticker del empleado')}</option><option value="equipment">${tr('Equipment asset number','Número del equipo')}</option></select><input id="st-code" maxlength="500" placeholder="${tr('Sticker or asset number','Sticker o número de equipo')}"><div class="st-controls"><button type="button" id="st-find">${tr('Look up','Consultar')}</button><button type="button" id="st-camera">${tr('Scan with camera','Escanear con cámara')}</button><button type="button" id="st-stop" hidden>${tr('Stop camera','Detener cámara')}</button></div><label>${tr('QR image from gallery','Imagen QR de la galería')}<input id="st-qr-file" type="file" accept="image/*"></label><video id="st-video" playsinline muted hidden></video><p id="st-qr-status" role="status"></p><div id="st-lookup-result"></div></fieldset>`:''}${kind==='medical_followup'?`<fieldset class="st-medical-documents"><legend>${tr('Medical documents (photos)','Documentos médicos (fotos)')}</legend><p>${tr('Take a clear photo of each document or choose an image from your device. Photos are private and will appear in this report and PDF.','Tome una foto clara de cada documento o elija una imagen de su dispositivo. Las fotos son privadas y aparecerán en este reporte y su PDF.')}</p><label>${tr('Take photo / add document','Tomar foto / agregar documento')}<input id="st-medical-documents" type="file" accept="image/jpeg,image/png,image/webp,image/heic,image/heif" multiple></label><small>${tr('Up to 12 photos, 10 MB each. Include the full page and make sure the text is readable.','Hasta 12 fotos, 10 MB cada una. Incluya la página completa y asegúrese de que el texto se lea.')}</small><div id="st-medical-document-list" aria-live="polite"></div></fieldset>`:`<label>${tr('Photos / supporting documents (images)','Fotos / documentos de respaldo (imágenes)')}<input name="photos" type="file" accept="image/jpeg,image/png,image/webp,image/heic,image/heif" multiple></label><p>${tr('Up to 12 images per report, 10 MB per image.','Hasta 12 imágenes por reporte, 10 MB por imagen.')}</p>`}<button type="submit">${kind==='safety_notes'?tr('Save note','Guardar nota'):tr('Save and open report','Guardar y abrir reporte')}</button>${kind==='medical_followup'?`<p class="st-hint">${tr('For an urgent situation, call 911 and follow the jobsite emergency plan. This tracker does not replace medical care or provider instructions.','Si hay una emergencia, llame al 911 y siga el plan de emergencia del jobsite. Este registro no sustituye la atención médica ni las indicaciones del profesional.')}</p>`:`<p class="st-hint">${tr('Reports may be saved with incomplete fields. A blank field is not an approval.','Se permite guardar campos incompletos. Un campo vacío no constituye una aprobación.')}</p>`}</form></section>`);
  if(kind==='safety_notes'){const savedNotes=document.querySelector('#st-my-notes');if(savedNotes)savedNotes.onclick=()=>navigate('safetyTool','safety_notes');}
  const f=document.getElementById(`st-${kind}-form`);if(kind==='confined_space')f.confinedSpaceReview=mountConfinedSpaceAssistant(f,d,tr);if(kind!=='medical_followup'&&kind!=='safety_notes')mountReportSignatures(f,kind,tr);if(kind==='toolbox'||kind==='training')mountAttendance(f,tr,{quick:kind==='toolbox'});
   const toolboxUI=kind==='toolbox'?mountToolboxWorkflow(f,{tr,
    defaultInstructor:['admin','safety','safety_director'].includes(state.profile.role)?state.profile:null,
    loadPrevious:async()=>{
     const previous=await db.from(table).select('payload').eq('project_id',projectId).eq('created_by',userId).eq('kind','toolbox').order('created_at',{ascending:false}).limit(1).maybeSingle();
     if(previous.error)throw previous.error;
     return previous.data?.payload;
    },
    loadInstructors:async()=>{const q=await db.from('profiles').select('id,name,position,role').in('role',['safety','safety_director']).order('name');return q.error?[]:q.data||[]},
    getWeather:()=>toolboxWeather?.()||Promise.resolve(null),
    getPhotos:(form,removeIndex)=>toolboxDraftPhotos?toolboxDraftPhotos(form,removeIndex):draftFilesFor(form,'safety_tool_toolbox','default','photos'),
    managedPhotos:()=>Boolean(jhaPhotoController(f)||(!toolboxDraftPhotos&&toolboxDraftEvidence)),onError:error}):null;
   if(kind!=='medical_followup')await enableAutoDraft(f,'safety_tool_'+kind);if(!current())return;
   if(toolboxUI){
    const safetyName=f.elements.namedItem('jha_safety_name');
    if(safetyName&&!safetyName.value&&['safety','safety_director'].includes(state.profile.role))safetyName.value=preparedBy;
    f.querySelector('button[type="submit"]').textContent=tr('Finalize Toolbox Talk','Finalizar Toolbox Talk');
    void toolboxUI.start().catch(error);
   }
  if(kind==='safety_notes'&&!jhaPhotoController(f)){
   const input=f.querySelector('input[name="photos"]');
   const gallery=document.createElement('div');gallery.className='st-note-gallery';gallery.setAttribute('aria-live','polite');
   input.closest('label').after(gallery);
   let urls=[],version=0;
   const redraw=async(removeIndex=null)=>{
    const currentVersion=++version;
    gallery.textContent=tr('Loading photos…','Cargando fotos…');
    try{
     const files=await safetyNotesDraftPhotos(f,removeIndex);
     if(!current()||currentVersion!==version)return;
     urls.forEach(url=>URL.revokeObjectURL(url));urls=[];
     gallery.replaceChildren();
     files.forEach((file,index)=>{
      const card=document.createElement('div');card.className='st-note-photo';
      if(file.type.startsWith('image/')){
       const image=document.createElement('img');const url=URL.createObjectURL(file);urls.push(url);image.src=url;image.alt=file.name;card.append(image);
      }
      const name=document.createElement('small');name.textContent=file.name;
      const remove=document.createElement('button');remove.type='button';remove.className='secondary';remove.textContent=tr('Remove','Eliminar');
      remove.onclick=()=>redraw(index);
      card.append(name,remove);gallery.append(card);
     });
    }catch(e){if(current()&&currentVersion===version){gallery.textContent=tr('Could not load photos. Your draft is preserved.','No se pudieron cargar las fotos. Su borrador está conservado.');error(e)}}
   };
   input.addEventListener('change',()=>redraw());
   await redraw();
  }

  const selectedMedicalDocuments=[];
  if(kind==='medical_followup'){
   const input=f.querySelector('#st-medical-documents'),list=f.querySelector('#st-medical-document-list');
   const camera=input.ownerDocument.createElement('input');camera.type='file';camera.accept=input.accept;camera.setAttribute('capture','environment');camera.hidden=true;
   const take=input.ownerDocument.createElement('button');take.type='button';take.className='secondary report-photo-camera';take.textContent=tr('Take photo','Tomar foto');take.onclick=()=>camera.click();
   input.closest('label').after(take,camera);
   const urls=new Map();
   const renderDocuments=()=>{list.replaceChildren();selectedMedicalDocuments.forEach((file,index)=>{
    const row=document.createElement('div');row.className='jha-photo-card';
    const image=document.createElement('img');image.alt=tr('Medical document','Documento médico')+' '+(index+1);
    if(!urls.has(file))urls.set(file,URL.createObjectURL(file));
    image.src=urls.get(file);
    const remove=document.createElement('button');remove.type='button';remove.className='secondary';remove.textContent=tr('Remove','Quitar');
    remove.onclick=()=>{selectedMedicalDocuments.splice(index,1);URL.revokeObjectURL(urls.get(file));urls.delete(file);renderDocuments()};
    row.append(image,remove);list.append(row)
   })};
   list.classList.add('jha-photo-gallery');
   const pick=event=>{if(f.dataset.submitting==='true')return;const source=event.currentTarget||event.target,picked=[...source.files];source.value='';try{if(selectedMedicalDocuments.length+picked.length>12)throw Error(tr('Maximum 12 document photos per report.','Máximo 12 fotos de documentos por reporte.'));for(const file of picked){const heic=/\.hei[cf]$/i.test(file.name);if(!file.size||(!file.type.startsWith('image/')&&!heic))throw Error(tr('Each document must be a non-empty image.','Cada documento debe ser una imagen no vacía.'))}selectedMedicalDocuments.push(...picked);renderDocuments()}catch(e){error(e)}};
   input.onchange=pick;camera.onchange=pick;
   const observer=new input.ownerDocument.defaultView.MutationObserver(()=>{if(f.isConnected)return;for(const url of urls.values())URL.revokeObjectURL(url);urls.clear();observer.disconnect()});
   observer.observe(document.body,{childList:true,subtree:true});
  }

  const chosen=()=>{try{return JSON.parse(f.elements.lookup.value||'null')}catch{return null}};
  if(kind==='qr'){
   const code=document.querySelector('#st-code'),type=document.querySelector('#st-lookup-type'),result=document.querySelector('#st-lookup-result'),status=document.querySelector('#st-qr-status');
   lookup=chosen();try{lookupPhotos=JSON.parse(f.elements.lookup_evidence.value||'[]')}catch{lookupPhotos=[]}lookupType=f.elements.lookup_type.value||'employee';type.value=lookupType;toggleQrSignatures(f,lookupType);
   const show=()=>{result.innerHTML=lookup?`<dl>${Object.entries(lookup).map(([k,v])=>`<dt>${esc(k.replaceAll('_',' '))}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`:''};show();
   const invalidate=()=>{lookupVersion++;lookup=null;lookupPhotos=[];f.elements.lookup_evidence.value='';f.elements.lookup_type.value=type.value;f.elements.lookup.value='';f.elements.lookup.dispatchEvent(new Event('input',{bubbles:true}));show()};code.oninput=invalidate;type.onchange=()=>{invalidate();toggleQrSignatures(f,type.value)};
   const find=async()=>{invalidate();const token=lookupVersion;try{let parsed=parseQrValue(code.value);if(!/^GE:|^https?:/i.test(code.value.trim()))parsed.type=type.value;lookup=null;lookupPhotos=[];f.elements.lookup.value='';show();status.textContent=tr('Searching…','Buscando…');
    const employee=parsed.type==='employee';let q=employee?await db.from('safety_orientations').select('*').eq('project_id',projectId).eq('sticker_number',parsed.value).maybeSingle():await db.from('equipment_inspections').select('id,asset_id,equipment_name,equipment_type,inspection_at,overall_status,removed_from_service,defects_found,corrective_action').eq('project_id',projectId).ilike('asset_id',parsed.value.replaceAll('_','\\_')).order('inspection_at',{ascending:false}).limit(1).maybeSingle();
    if(!current()||token!==lookupVersion)return;if(q.error)throw q.error;if(!q.data){status.textContent=tr('No accessible record in this project.','No hay un registro accesible en este proyecto.');return}
    const o=q.data;lookupType=parsed.type;lookup=employee?{employee_name:o.employee_name,sticker_number:o.sticker_number,company:o.employee_company||'',position:o.employee_position||'',orientation_date:o.orientation_date||'',certificate_photos:(o.certificate_photo_paths||[]).length}:{asset_id:o.asset_id,equipment_name:o.equipment_name,equipment_type:o.equipment_type,inspection_at:o.inspection_at,overall_status:o.overall_status,removed_from_service:o.removed_from_service?tr('Yes','Sí'):tr('No','No'),defects_found:o.defects_found||'',corrective_action:o.corrective_action||''};
    if(employee)lookupPhotos=[['Employee Face ID',o.orientation_photo_path],['Sticker',o.sticker_photo_path],['Orientation',o.orientation_document_photo_path],...(o.certificate_photo_paths||[]).map((path,i)=>['Certificate '+(i+1),path])].filter(([,p])=>p).map(([label,path])=>({bucket:'orientation-photos',path,label}));
    f.elements.lookup_evidence.value=JSON.stringify(lookupPhotos);f.elements.lookup.value=JSON.stringify(lookup);f.elements.lookup_type.value=lookupType;toggleQrSignatures(f,lookupType);f.elements.lookup.dispatchEvent(new Event('input',{bubbles:true}));show();status.textContent=tr('Record found. Review before saving.','Registro encontrado. Revise antes de guardar.');
   }catch(e){if(current()&&token===lookupVersion){status.textContent=e.message;error(e)}}};
   document.querySelector('#st-find').onclick=find;code.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();find()}};
   const decode=async(source)=>{const {default:jsQR}=await import('jsqr');const canvas=document.createElement('canvas');const w=source.videoWidth||source.width,h=source.videoHeight||source.height;const scale=Math.min(1,1600/Math.max(w,h));canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale);const c=canvas.getContext('2d',{willReadFrequently:true});c.drawImage(source,0,0,canvas.width,canvas.height);const pixels=c.getImageData(0,0,canvas.width,canvas.height);const found=jsQR(pixels.data,pixels.width,pixels.height);canvas.width=canvas.height=0;return found?.data};
   document.querySelector('#st-qr-file').onchange=async e=>{try{const file=e.target.files?.[0];if(!file)return;stop();invalidate();const token=lookupVersion;if(file.size>10*1024*1024)throw Error(tr('QR image must be 10 MB or less.','La imagen QR debe pesar 10 MB o menos.'));const bitmap=await createImageBitmap(await normalizeReportImage(file));let value;try{value=await decode(bitmap)}finally{bitmap.close()}if(!current()||token!==lookupVersion)return;if(value){code.value=value;await find()}else status.textContent=tr('QR not detected. Enter the number manually.','QR no detectado. Ingrese el número manualmente.')}catch(e){error(e)}};
   document.querySelector('#st-camera').onclick=async()=>{try{stop();invalidate();const video=document.querySelector('#st-video'),stopButton=document.querySelector('#st-stop');let active=true,timer,stream;const cleanup=()=>{active=false;clearTimeout(timer);stream?.getTracks().forEach(t=>t.stop());video.srcObject=null;video.hidden=true;stopButton.hidden=true;document.removeEventListener('visibilitychange',hidden)};const hidden=()=>{if(document.hidden)cleanup()};cameraCleanup=cleanup;document.addEventListener('visibilitychange',hidden);
    stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'},audio:false});if(!current()||!active){cleanup();return}video.srcObject=stream;video.hidden=false;stopButton.hidden=false;await video.play();const scan=async()=>{if(!active||!current()){cleanup();return}try{if(video.readyState>=2){const value=await decode(video);if(!active||!current())return;if(value){cleanup();invalidate();code.value=value;await find();return}}}catch(e){cleanup();error(e);return}timer=setTimeout(scan,400)};scan();
   }catch(e){stop();status.textContent=tr('Camera unavailable. Use a QR image or enter the number.','Cámara no disponible. Use una imagen QR o ingrese el número.');error(e)}};
   document.querySelector('#st-stop').onclick=stop;
  }
  f.onsubmit=async e=>{
   e.preventDefault();if(f.dataset.submitting==='true')return;if(kind==='confined_space'){const pending=f.confinedSpaceReview?.review();if(pending?.length){f.confinedSpaceReview.goFirst();return;}}f.dataset.submitting='true';const button=f.querySelector('button[type=submit]');button.disabled=true;f.inert=true;stop();
   const uploaded=[];let medicalDocumentsSaved=false;
   const originalButtonText=button.textContent;
   let saveStatus=f.querySelector('[data-toolbox-save-status]');
   const progress=message=>{if(kind!=='toolbox')return;if(!saveStatus){saveStatus=document.createElement('p');saveStatus.dataset.toolboxSaveStatus='true';saveStatus.setAttribute('role','status');saveStatus.setAttribute('aria-live','polite');button.after(saveStatus)}saveStatus.textContent=message;button.textContent=tr('Saving…','Guardando…')};
   progress(tr('Preparing report and photos… Keep this page open.','Preparando reporte y fotos… Mantenga esta página abierta.'));
   try{
    if(kind==='confined_space'){
      const data=new FormData(f);
      // A record is documentation only. It is never an automatic authorization to enter.
      const required=['space_id','location','purpose','classification','hazards','isolation','acceptable_conditions','atmospheric_tests','entrants','attendants','entry_supervisor','rescue_service','rescue_procedure','entry_conditions_verified','authorization'];
      const incomplete=required.filter(name=>!String(data.get(name)||'').trim());
      if(incomplete.length)throw Error(tr('Required confined-space permit fields are incomplete. Save the auto-draft and complete all permit details before recording.','Faltan campos obligatorios del permiso de espacio confinado. Guarde el borrador automático y complete los detalles antes de registrar.'));
      for(let i=0;i<d.checklist.length;i++){if(!String(data.get('check_'+i)||'').trim())throw Error(tr('Review every confined-space safety checklist item before saving.','Revise cada punto del checklist antes de guardar.'));}
     }
    if(kind==='confined_space'){
      const permits=new FormData(f);
      const roles=['entry_supervisor','attendant','safety'];
      for(const role of roles){
       const name=String(permits.get('jha_'+role+'_name')||'').trim();
       let strokes=[];try{strokes=JSON.parse(permits.get('jha_'+role+'_signature')||'[]')}catch{}
       if(!name||!Array.isArray(strokes)||!strokes.length)throw Error(tr('Entry supervisor, attendant and safety names and signatures are required. A saved record without these is not an authorized entry permit.','Se requieren nombres y firmas del supervisor de entrada, vigía y safety. Un registro sin ellos no autoriza la entrada.'));
      }
      if(String(permits.get('entry_date')||'').trim()===''||!String(permits.get('entry_start')||'').trim()||!String(permits.get('entry_end')||'').trim())throw Error(tr('Entry date and the permit validity window are required.','Se requieren fecha y período de vigencia del permiso.'));
      for(let i=0;i<d.checklist.length;i++){if(permits.get('check_'+i)!=='reviewed'&&permits.get('check_'+i)!=='na')throw Error(tr('Resolve all confined-space checklist follow-ups before authorizing entry.','Resuelva los hallazgos del checklist antes de autorizar la entrada.'));}
     }
    if(kind==='confined_space'){
      const fdata=new FormData(f);
      const unsafe=['notready','pending','nonpermit'];
      for(const key of ['classification','isolation','acceptable_conditions','monitoring','ventilation','equipment','coordination','entry_conditions_verified','authorization']){
       const value=String(fdata.get(key)||'').trim();
       if(!value||unsafe.includes(value)){const item=d.fields.find(field=>field[0]===key);throw Error(tr('Review the highlighted selection before authorizing entry: ','Revise la selección marcada en rojo antes de autorizar la entrada: ')+(item?tr(item[1],item[2]):key));}
      }
     }
    if(kind==='qr'&&!lookup)throw Error(tr('Look up an employee or equipment before saving.','Consulte un empleado o equipo antes de guardar.'));
    const toolboxSelection=toolboxUI?.collect();const submitted=new FormData(f),values=Object.fromEntries(submitted);delete values.photos;delete values.lookup;delete values.lookup_type;delete values.lookup_evidence;
     if(kind==='medical_followup'){
     values.employee_name=String(values.employee_name||'').trim();values.current_condition_summary=String(values.current_condition_summary||'').trim();values.reported_medications=String(values.reported_medications||'').trim();
     if(!values.employee_name||!values.current_condition_summary)throw Error(tr('Enter the employee name and current employee-reported condition.','Ingrese el nombre del empleado y la condición actual reportada por el empleado.'));
     values.clearance_received=submitted.get('clearance_received')==='true';values.work_restrictions_summary=String(values.work_restrictions_summary||'').trim();
     if(values.work_status==='temporary_restrictions'&&!values.work_restrictions_summary)throw Error(tr('Add only the functional work limits needed to assign tasks safely. Do not enter a diagnosis or treatment detail.','Agregue solo los límites funcionales necesarios para asignar tareas seguras. No incluya diagnósticos ni detalles de tratamiento.'));
     if(values.event_type==='case_closed'&&values.case_status!=='closed')throw Error(tr('Mark the follow-up status Closed when recording a closure.','Marque el estado Cerrado al registrar el cierre.'));
     if(values.case_status==='closed'&&values.next_followup_date)throw Error(tr('Clear the next check-in date when closing the follow-up.','Quite la próxima fecha de seguimiento al cerrar el caso.'));
    }else{if(kind!=='safety_notes')values.approvals=reportApprovals(kind,submitted);if(kind==='toolbox'||kind==='training')values.attendance_signatures=attendanceApprovals(submitted);delete values.signatures;for(const key of Object.keys(values))if(key.startsWith('jha_'))delete values[key];values.prepared_by=preparedBy}
    if(kind==='toolbox'&&toolboxSelection){values.topic_ids=toolboxSelection.topic_ids;values.discussion_points=toolboxSelection.discussion_points;for(const key of Object.keys(values))if(key.startsWith('toolbox_'))delete values[key];}
     if(kind==='safety_notes'){values.description=String(values.description||'').trim();values.topic=values.description.split(/\n/)[0].slice(0,100)||tr('Safety note','Nota Safety');}
    if(kind==='director')values.summary=summary;
    if(kind==='qr'){values.lookup=lookup;values.lookup_type=lookupType;values.lookup_evidence=lookupPhotos}
    const cloudToolbox=kind==='toolbox'&&toolboxDraftEvidence&&saveToolboxCloud;const cloudPhotos=cloudToolbox?await toolboxDraftEvidence(f):null;const photos=cloudToolbox?[]:kind==='medical_followup'?selectedMedicalDocuments:await draftFilesFor(f,'safety_tool_'+kind,'default','photos');if(cloudPhotos?.length>12)throw Error(tr('Maximum 12 images per report.','Máximo 12 imágenes por reporte.'));if(photos.length>12)throw Error(tr('Maximum 12 images per report.','Máximo 12 imágenes por reporte.'));
    const medicalPhotos=[];
    if(kind==='medical_followup')for(const raw of photos){
     const heic=/image\/hei[cf]/i.test(raw.type)||/\.hei[cf]$/i.test(raw.name);
     const file=heic||raw.size>10*1024*1024?await normalizeReportImage(raw):raw;
     if(!file?.size||!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>10*1024*1024)
      throw Error(tr('Use a clear image up to 10 MB after processing.','Use una imagen legible de hasta 10 MB después de procesarla.'));
     medicalPhotos.push(file);
    }
    if(!stored){
     if(kind==='medical_followup'){
      const followupNumber='MF-'+String(values.event_date||new Date().toISOString().slice(0,10)).replaceAll('-','')+'-'+id.slice(0,6).toUpperCase();
      const saved=await db.from('employee_medical_followups').insert({id,project_id:projectId,employee_name:values.employee_name,created_by:userId,followup_number:followupNumber,event_type:values.event_type,event_date:values.event_date,last_appointment_date:values.last_appointment_date||null,next_appointment_date:values.next_appointment_date||null,current_condition_summary:values.current_condition_summary,reported_medications:values.reported_medications||null,case_status:values.case_status,work_status:values.work_status,next_followup_date:values.next_followup_date||null,clearance_received:values.clearance_received,work_restrictions_summary:values.work_restrictions_summary||null}).select('id').single();
      if(saved.error)throw saved.error;stored=true;
     }else{
      if(kind==='toolbox'){
       // Finish every started upload before cleanup; keep evidence in selection order.
       let completed=0;
       for(let start=0;start<photos.length;start+=3){
        const results=await Promise.allSettled(photos.slice(start,start+3).map(async raw=>{
         const prior=toolboxPhotos.get(raw);if(prior){completed++;return prior}
         if(raw.size>10*1024*1024)throw Error(tr('Each image must be 10 MB or less.','Cada imagen debe pesar 10 MB o menos.'));
         const file=await normalizeReportImage(raw);
         if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>10*1024*1024)throw Error(tr('Use a supported image up to 10 MB.','Use una imagen compatible de hasta 10 MB.'));
         const path=`${projectId}/${userId}/${id}/${crypto.randomUUID()}.${file.type.split('/')[1]}`;
         const up=await db.storage.from(bucket).upload(path,file,{contentType:file.type});if(up.error)throw up.error;
         completed++;progress(tr(`Saving photos: ${completed} of ${photos.length}. Keep this page open.`,`Guardando fotos: ${completed} de ${photos.length}. Mantenga esta página abierta.`));
         const evidence={path,label:raw.name};toolboxPhotos.set(raw,evidence);return evidence;
        }));
        for(const result of results)if(result.status==='fulfilled')uploaded.push(result.value);
        const failure=results.find(result=>result.status==='rejected');if(failure)throw failure.reason;
       }
       progress(tr('Saving final report…','Guardando reporte final…'));
      }else{
      for(const raw of photos){if(raw.size>10*1024*1024)throw Error(tr('Each image must be 10 MB or less.','Cada imagen debe pesar 10 MB o menos.'));const file=await normalizeReportImage(raw);if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>10*1024*1024)throw Error(tr('Use a supported image up to 10 MB.','Use una imagen compatible de hasta 10 MB.'));const path=`${projectId}/${userId}/${id}/${crypto.randomUUID()}.${file.type.split('/')[1]}`;const up=await db.storage.from(bucket).upload(path,file,{contentType:file.type});if(up.error)throw up.error;uploaded.push({path,label:raw.name})}
      }
      const reportNumber=d.prefix+'-'+new Date().toISOString().slice(0,10).replaceAll('-','')+'-'+id.slice(0,8).toUpperCase();
      const record={id,project_id:projectId,created_by:userId,kind,report_number:reportNumber,payload:values,photos:uploaded};
      if(cloudToolbox){
       progress(tr('Saving report with protected cloud photos…','Guardando reporte con las fotos protegidas en la nube…'));
       const saved=await saveToolboxCloud(record,cloudPhotos);stored=true;
       if(saved?.record?.id===id&&saved.record.project_id===projectId&&saved.record.created_by===userId)
        justSavedToolbox={...saved.record,creator:{name:preparedBy}};
      }else if(kind==='toolbox'){
       await saveToolboxRecord(db,record,attempt=>progress(tr(`Reconnecting to save report (${attempt}/2)… Keep this page open.`,`Reconectando para guardar el reporte (${attempt}/2)… Mantenga esta página abierta.`)));
       stored=true;
      }else{
       const saved=await db.from(table).insert(record).select('id').single();
       if(saved.error){const existing=await db.from(table).select('id').eq('id',id).maybeSingle();if(!existing.data)throw saved.error}
      }
     }
    }
    if(medicalPhotos.length){
      const bucket='employee-medical-documents',documentRows=[];
      for(const [index,file] of medicalPhotos.entries()){
       const extension=file.type.split('/')[1],path=`${projectId}/${userId}/${id}/${crypto.randomUUID()}.${extension}`;
       const up=await db.storage.from(bucket).upload(path,file,{contentType:file.type,cacheControl:'3600',upsert:false});if(up.error)throw up.error;
       uploaded.push({path,label:`${tr('Medical document','Documento médico')} ${index+1}`});
       documentRows.push({followup_id:id,project_id:projectId,uploaded_by:userId,storage_path:path,document_number:index+1,mime_type:file.type,size_bytes:file.size});
      }
     const docs=await db.from('employee_medical_followup_documents').insert(documentRows);if(docs.error)throw docs.error;medicalDocumentsSaved=true;
    }
    stored=true;
    if(kind==='toolbox'){
     const cleanup=clearDraft('safety_tool_toolbox','default',f)
      .catch(err=>console.warn('Saved report draft cleanup failed',err))
      .finally(()=>{if(toolboxDraftCleanup.get(draftScope)===cleanup)toolboxDraftCleanup.delete(draftScope)});
     toolboxDraftCleanup.set(draftScope,cleanup);
     if(current())navigate('safetyToolReport',id);
     return;
    }
    if(kind!=='medical_followup')await clearDraft('safety_tool_'+kind,'default',f).catch(err=>console.warn('Saved report draft cleanup failed',err));confirmAction(tr('Report saved successfully.','Reporte guardado correctamente.'));if(current())navigate('safetyToolReport',id);
   }catch(e){const keepToolboxEvidence=kind==='toolbox'&&(stored||e.toolboxSaveUncertain||toolboxConnectionError(e));if(uploaded.length&&!medicalDocumentsSaved&&!keepToolboxEvidence){await db.storage.from(kind==='medical_followup'?'employee-medical-documents':bucket).remove(uploaded.map(x=>x.path));if(kind==='toolbox')toolboxPhotos=new WeakMap()}if(kind==='medical_followup'&&stored)error(`${tr('The report was saved, but its photos could not be attached. The selected photos are still here; press Save again to retry.','El reporte se guardó, pero no se pudieron adjuntar las fotos. Las fotos seleccionadas siguen aquí; pulse Guardar otra vez para reintentar.')} ${e?.message||''}`);else if(kind==='toolbox'&&e.toolboxSaveUncertain)error(tr('The connection was interrupted before saving could be confirmed. Your form and photos are preserved. Press Save again to verify and retry.','La conexión se interrumpió antes de confirmar el guardado. Sus datos y fotos están conservados. Pulse Guardar otra vez para verificar y reintentar.'));else {if(kind==='confined_space'){const helper=f.querySelector('.st-cs-assistant');helper?.querySelector('button')?.click();helper?.scrollIntoView({behavior:'smooth',block:'start'});}error(e)}}finally{delete f.dataset.submitting;button.disabled=false;f.inert=false;if(kind==='toolbox'){button.textContent=originalButtonText;if(saveStatus&&current())saveStatus.textContent=stored?tr('Report saved.','Reporte guardado.'):tr('Saving could not be confirmed. Your form and photos are still here; try again.','No se pudo confirmar el guardado. Sus datos y fotos siguen aquí; intente otra vez.')}}
  };
 }
 async function report(id){
  stop();const current=captureView(),project=state.project;let r,images=[];
  const fresh=justSavedToolbox?.id===id&&justSavedToolbox.project_id===project&&justSavedToolbox.created_by===state.profile?.id;
  if(fresh){r=justSavedToolbox;justSavedToolbox=null}
  if(!fresh){
   const saved=await db.from(table).select('*,creator:profiles!safety_tool_records_created_by_fkey(name)').eq('id',id).eq('project_id',project).maybeSingle();
   if(!current())return;
   if(saved.error)throw saved.error;
   if(saved.data?.kind)r=saved.data;
  }
  const medical=!r&&canReadTool('medical_followup',state.profile?.role)?await db.from('employee_medical_followups').select('*,incident:incident_reports!employee_medical_followups_incident_id_fkey(id,report_number,incident_type,incident_at,employee_name,employee_job_title,exact_location),creator:profiles!employee_medical_followups_created_by_fkey(name)').eq('id',id).eq('project_id',project).maybeSingle():{data:null,error:null};if(!current())return;if(medical.error)throw medical.error;
  if(medical.data){
   const timeline=await db.from('employee_medical_followups').select('followup_number,employee_name,event_type,event_date,last_appointment_date,next_appointment_date,current_condition_summary,reported_medications,case_status,work_status,next_followup_date,clearance_received,work_restrictions_summary,created_at').eq('employee_name',medical.data.employee_name).eq('project_id',project).order('event_date',{ascending:true}).order('created_at',{ascending:true}).limit(100);if(!current())return;if(timeline.error)throw timeline.error;
   const documents=await db.from('employee_medical_followup_documents').select('storage_path,document_number,mime_type,size_bytes').eq('followup_id',id).eq('project_id',project).order('document_number',{ascending:true});if(!current())return;if(documents.error)throw documents.error;
   r={...medical.data,kind:'medical_followup',report_number:medical.data.followup_number,payload:{...medical.data,incident:medical.data.incident,timeline:timeline.data||[]},photos:(documents.data||[]).map(x=>({path:x.storage_path,label:`${tr('Medical document','Documento médico')} ${x.document_number}`,bucket:'employee-medical-documents'}))};
  }
  if(!r)throw Error(tr('The saved report could not be found.','No se encontró el reporte guardado.'));
  assertKind(r.kind);
  if(r.kind==='safety_notes'&&r.created_by!==state.profile.id)throw Error(tr('This note belongs to another user.','Esta nota pertenece a otro usuario.'));
  const photos=[...(r.photos||[]).map(x=>({...x,bucket:r.kind==='medical_followup'?'employee-medical-documents':bucket})),...(r.payload?.lookup_evidence||[])];
  for(let n=0;n<photos.length;n+=4){
   if(!current())return;
   const batch=await Promise.all(photos.slice(n,n+4).map(async photo=>{
    let url;
    try{url=await signedDisplayImage(photo.bucket,photo.path,r.kind==='medical_followup'?600:3600)}
    catch(cause){if(r.kind!=='toolbox')throw cause}
    if(!url&&r.kind!=='toolbox')throw Error(tr('Evidence failed to load. Please retry.','No se pudo cargar la evidencia. Reintente.'));
    return {...photo,url:url||''};
   }));
   images.push(...batch);
  }
  if(!current())return;
  const missingToolboxEvidence=r.kind==='toolbox'&&images.some(image=>!image.url);
  frame(`<div class="report-actions"><button id="st-back" class="secondary">← ${tr('Saved reports','Reportes guardados')}</button><button id="st-another">＋ ${tr('New report','Nuevo reporte')}</button></div>`+toolReportHtml(r,state.projects.find(p=>p.id===project)||{},images,r.kind==='toolbox'?(en,es)=>en:tr));
  const exported=document.querySelector('article.report');
  if(exported){
   if(fresh)exported.dataset.toolboxJustSaved='true';
   if(missingToolboxEvidence)exported.dataset.toolboxEvidenceMissing='true';
   exported.dataset.geReportDate=r.payload?.report_date||r.payload?.inspection_date||r.payload?.date||r.created_at;
  }
  document.querySelector('#st-back').onclick=()=>navigate('safetyTool',r.kind);const another=document.querySelector('#st-another');another.hidden=!canCreateTool(r.kind,state.profile.role);another.onclick=()=>navigate('safetyToolForm',r.kind);
 }
 return {list,form,report,bindHome,stop};
}
