import {COMPETENT_PERSON_PDF_LAYOUT,COMPETENT_PERSON_TYPE,COMPETENT_PERSON_NAME,competentPersonForm,competentPersonPayload,renderCompetentPerson} from './competent-person.js';
import competentPersonTemplate from './assets/competent-person-designation.pdf?url';
import './competent-person.css';
import {RESHORING_TYPE,RESHORING_DEFINITION,collectReshoring,mf2ReshoringProject,renderWoodReshoring,reshoringForm,reshoringItems,reshoringChecklistHeading} from './wood-reshoring.js';
import './wood-reshoring.css';
import {woodDefaults} from './wood-reshoring.js';
import {mountWoodProjects} from './wood-project.js';
import {bindWoodControls,woodEvidence} from './wood-controls.js';
import {mountDesktopCommand} from './desktop-command.js';
import {mountDesktopNavigation} from './desktop-navigation.js';
import {mountReportCenterTrainingStatistics} from './report-center-training-statistics.js';
import './report-center-training-statistics.css';
import {mountSafetyIntelligence} from './safety-intelligence.js';
import {isValidPdfBlob,protectPdfReportLogos,validatePdfEvidenceImages} from './report-pdf-quality.js';
import {reportExportFilename,originalReportDateFromElement} from './report-export-filename.js';
import {indexFinalPdfDocuments,openArchivedPdf,downloadArchivedPdf,archivedPdfLink,archivedPdfFilename,loadArchivedJhaPdf} from './finalized-pdf-direct.js';
import {reservePdfDestination,savePdfToDevice,fileShareSupported} from './pdf-save-location.js';
import './finalized-pdf-direct.css';
import './safety-intelligence.css';
import {helpCenterPage} from './help-center.js';
import {simplifyOrientationForm} from './orientation-ui.js';
import {missingRequiredSignatures} from './report-finalization-guard.js';
import './orientation-ui.css';
import {attachDailyReportBulkStatus} from './jha-bulk-status.js';
import {attachJhaPhotos,jhaPhotoController} from './jha-photos.js';
import './jha-photos.css';
import {mountReportSignatures,reportApprovals,reportSignaturesReport} from './report-signatures.js';
import {attachAggregateSignatures} from './aggregate-signatures.js';
import {effectiveWalkStatus} from './daily-walk-report-status.js';
import {jhaSignatureFields,attachJhaSignatures,jhaApprovals,jhaSignaturesReport,signatureStrokes} from './jha-signatures.js';
import {simplifyDisciplineForm,markDisciplineMissingFields} from './discipline-ui.js';
import {attachDisciplineViolationControls,disciplineViolationForSave} from './discipline-osha-reference.js';
import './jha-signatures.css';
import {createSafetyTools,toolsHomeMarkup} from './safety-tools.js';
import {moduleIcon} from './module-icons.js';
import './safety-tools.css';
import {attachIncidentEmployee,orientationSnapshot,orientationEvidence,renderOrientationRecord} from './incident-employee.js';
import {attachJhaPdfActions} from './jha-pdf-actions.js';
import {ACCIDENT_MECHANISMS,attachIncidentOptions} from './incident-options.js';
import {renderIncidentReport} from './incident-report-template.js';
import {MEDICAL_DECLINE,MEDICAL_DECLINE_MODE,isMedicalAttentionDecline,medicalAttentionDeclineFields,medicalAttentionDeclinePayload} from './medical-attention-decline.js';
import {attachIncidentAI} from './incident-ai-pro.js';
import './incident-ai-pro.css';
import {simplifyInventoryForm} from './inventory-ui.js';
import {renderProjectAccess} from './project-access.js';
import {createPdfLoader} from './pdf-loader.js';
import {normalizeEvidencePhoto,normalizeJhaEvidencePhoto} from './photo-optimizer.js';
import {optimizeJhaPhoto} from './jha-photo-size.js';
import {HOTWORK_TYPE,HOTWORK_CHECKS,HOTWORK_OSHA,hotworkFormMarkup,collectHotworkDetails,validateHotwork,setHotworkPresentation,renderHotworkReport,attachHotworkQuickReview} from './hotwork-jobsite.js';
import './hotwork-jobsite.css';
import {nativeJhaHeicToJpeg,normalizeJhaPhoto} from './jha-image-recovery.js';
import {uploadJhaPhotoBatch} from './jha-evidence-batch.js';
import {rasterizePdfSignatures} from './pdf-signatures.js';
import {createImageCache,createTaskQueue} from './image-cache.js';
import {createExpiringRequestCache} from './performance-cache.js';
import {createPdfAttemptRecorder} from './performance-metrics.js';
import {prepareLocalBackup} from './local-backup.js';
import {medicalDropboxStatus,queueMedicalDropboxPdf} from './medical-dropbox-archive.js';
import {dropboxSetupMarkup,isValidDropboxAppKey} from './dropbox-backup-setup.js';
import './dropbox-backup-setup.css';
import {weeklyBackupDue,tabletBackupScope,listTabletBackups,latestTabletBackup,getTabletBackup,saveTabletBackup,createVerifiedTabletBackup} from './tablet-weekly-backup.js';
import {reportCenterHidden,reportCenterVisible,reportCenterTrashRows,changeReportCenterTrash,permanentlyPurgeReportFromSupabase,reportCenterDeleteMessage,reportCenterPermanentMessage} from './report-center-trash.js';
import {nativeReportArchiveAvailable,saveLocalReport,listLocalReports,openLocalReport} from './local-report-archive.js';
import {putOfflineDraftFile,getOfflineDraftFile,deleteOfflineDraftFiles} from './offline-draft-store.js';
import {installConnectivityStatus} from './connectivity-status.js';
import {isOverdueDate} from './field-operations.js';
import {equipmentDateTimeInput,equipmentDay,equipmentInspectionUtc,equipmentReportDate,restoredEquipmentDate} from './equipment-datetime.js';
import './equipment-weather.css';
import { createClient } from '@supabase/supabase-js';
import './style.css';
import './report-groups.css';
import {groupFinalWalkReportsByCreator} from './report-groups.js';
import {compactReportRow} from './report-center-compact.js';
import './report-center-compact.css';
import {installTabletViewport} from './tablet-viewport.js';
import {installMobileExperience,decorateMobileFrame} from './mobile-experience.js';
import './mobile-experience.css';
import './mobile-field-workflow.css';
import {installAppearanceTheme,mountAppearanceSettings} from './appearance-themes.js';
import './appearance-themes.css';
import {normalizeMemberEmail,matchOrientationWarnings,summarizeOrientationWarnings,isFormalOrientationWarning} from './team-identity.js';
import {quickSafetyOrientationForm,quickSafetyOrientationReport,quickSafetyAccountName,attachQuickEmployeeSignatureName,attachQuickCustomTrade,attachQuickHazardSelection,QUICK_ORIENTATION_HAZARDS,QUICK_ORIENTATION_ACK,quickStickerVerificationMarkup,quickStickerDuplicateMarkup,quickOrientationPrimaryPhotoPath} from './quick-safety-orientation.js';
import {registeredSafetyOrientationReport} from './registered-safety-orientation-report.js';
import {loadRegisteredOrientationEvidence} from './registered-orientation-photo-loader.js';
import {canVerifyStickerAcrossJobsites,renderGlobalStickerMatches} from './sticker-verification-access.js';
import {isTeamInviteActivation} from './team-invitation.js';
import {canAccessAdminOnlyPage,adminOnlyAccessMessage} from './admin-only-access.js';
import {isAdminOnlyTool} from './safety-tools-model.js';
import {TEAM_ROLES,teamRoleLabel,isAssignableTeamRole} from './team-roles.js';
installTabletViewport();
// Tablet-only GE ONE: block phones before authentication, reports or field modules mount.
// Use hardware/UA signals rather than viewport width so narrow iPad split-screen remains usable.
function geOnePhoneDevice(win=window){
 const ua=String(win.navigator?.userAgent||'').toLowerCase();
 if(/iphone|ipod|windows phone|android.+mobile/.test(ua))return true;
 if(/ipad|tablet/.test(ua))return false;
 const platform=String(win.navigator?.platform||'').toLowerCase();
 if((ua.includes('macintosh')||platform==='macintel')&&Number(win.navigator?.maxTouchPoints)>1)return false;
 const mobileHint=win.navigator?.userAgentData?.mobile===true;
 const shortest=Math.min(Number(win.screen?.width)||9999,Number(win.screen?.height)||9999);
 const touch=Boolean(win.matchMedia?.('(any-pointer: coarse)').matches);
 return mobileHint||(touch&&shortest<600);
}
if(geOnePhoneDevice()){
 document.documentElement.dataset.gePhoneBlocked='true';
 const notice=document.createElement('div');
 notice.id='ge-one-tablet-only';
 notice.setAttribute('role','alert');
 notice.innerHTML='<div><h1>GE ONE · Tablet Only</h1><p>GE ONE is available exclusively on iPad and Android tablets.</p></div>';
 document.body.appendChild(notice);
 const style=document.createElement('style');
 style.textContent='html[data-ge-phone-blocked] body{margin:0!important;background:#f2f4f6!important}html[data-ge-phone-blocked] #app{display:none!important}#ge-one-tablet-only{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:24px;background:#f2f4f6;color:#183148;font:16px/1.5 Arial,sans-serif;text-align:center}#ge-one-tablet-only>div{max-width:460px;padding:30px;background:white;border:1px solid #d7dee4;border-radius:12px}#ge-one-tablet-only h1{font-size:24px;margin:0 0 16px}';
 document.head.appendChild(style);
}
const url=import.meta.env.VITE_SUPABASE_URL,key=import.meta.env.VITE_SUPABASE_ANON_KEY;
const db=url&&key?createClient(url,key):null;
const app=document.querySelector('#app');
const acceptingInvitation=isTeamInviteActivation(window.location.search,window.location.hash);const state={session:null,profile:null,projects:[],project:null,projectUserId:null,observations:[],lang:'en',page:acceptingInvitation?'setPassword':'home',acceptingInvitation,inviteLink:null,detail:null,history:[]};
const tr=(en,es)=>en;
const mobileExperience=geOnePhoneDevice()?null:installMobileExperience({win:window,doc:document});
const appearanceTheme=installAppearanceTheme({win:window,doc:document});
// Capture finalization before form-specific submit handlers without changing draft saving.
const FINALIZATION_FORM_KINDS={'walk-form':'daily','inventory-form':'inventory','equipment-form':'equipment','competent-person-form':'competent_person','incident-form':'incident','discipline-form':'discipline','observation':'observation','correction':'correction'};
document.addEventListener('submit',event=>{
 const form=event.target;
 let kind=FINALIZATION_FORM_KINDS[form?.id];
 if(kind==='incident'&&form.dataset.draftKey===MEDICAL_DECLINE_MODE)kind='medical_decline';
 if(kind==='equipment'&&form.elements.namedItem('equipment_type')?.value===RESHORING_TYPE)kind='wood_reshoring';
 if(!kind)return;
 const missing=missingRequiredSignatures(form,kind);
 if(!missing.length)return;
 event.preventDefault();event.stopImmediatePropagation();
 let notice=form.querySelector('[data-signature-finalization-warning]');
 if(!notice){notice=document.createElement('div');notice.dataset.signatureFinalizationWarning='true';notice.setAttribute('role','alert');notice.style.cssText='padding:14px;border:2px solid #b42318;border-radius:10px;background:#fff5f4;color:#7a271a;font-weight:700;margin:12px 0';form.prepend(notice)}
 notice.textContent=tr('This report cannot be finalized until all required names and digital signatures are completed.','Este reporte no se puede finalizar hasta que estén completos los nombres y las firmas digitales obligatorias.');
 notice.scrollIntoView?.({block:'center',behavior:'smooth'});
},true);

installConnectivityStatus({window,document,getLanguage:()=>state.lang});
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dateFormatters=new Map();
const fmt=v=>{if(!v)return '';const locale='en-US';let formatter=dateFormatters.get(locale);if(!formatter){formatter=new Intl.DateTimeFormat(locale,{dateStyle:'medium',timeStyle:'short'});dateFormatters.set(locale,formatter)}return formatter.format(new Date(v))};
const localDateKey=(v=new Date())=>{const d=new Date(v),y=d.getFullYear(),m=String(d.getMonth()+1).padStart(2,'0'),day=String(d.getDate()).padStart(2,'0');return `${y}-${m}-${day}`};
const deviceZone=()=>Intl.DateTimeFormat().resolvedOptions().timeZone||'Local';
function confirmAction(message,kind='success'){
  document.getElementById('action-confirmation')?.remove();
  const panel=document.createElement('section'),text=document.createElement('p'),close=document.createElement('button');
  panel.id='action-confirmation';panel.setAttribute('role',kind==='error'?'alert':'status');panel.setAttribute('aria-live',kind==='error'?'assertive':'polite');
  Object.assign(panel.style,{position:'fixed',bottom:'calc(88px + env(safe-area-inset-bottom, 0px))',left:'16px',right:'16px',margin:'0 auto',maxWidth:'560px',zIndex:'10000',padding:'16px',borderRadius:'12px',background:kind==='error'?'#fff1f0':'#f1faf4',color:kind==='error'?'#8b1d1d':'#174b2b',border:'2px solid '+(kind==='error'?'#b33434':'#39764b'),boxShadow:'0 4px 20px #0003',display:'flex',alignItems:'center',gap:'12px'});
  text.textContent=message;Object.assign(text.style,{margin:'0',flex:'1',fontSize:'16px',lineHeight:'1.5'});
  close.type='button';close.textContent=tr('OK','Aceptar');close.setAttribute('aria-label',tr('Dismiss confirmation','Cerrar confirmación'));
  Object.assign(close.style,{background:kind==='error'?'#8b1d1d':'#174b2b',color:'#fff',padding:'10px 14px',borderRadius:'8px',border:'0',flexShrink:'0'});
  close.onclick=()=>panel.remove();panel.append(text,close);document.body.append(panel);
}
const savedAction=(en='Saved successfully.',es='Guardado correctamente.')=>confirmAction(tr(en,es));
const error=e=>{const message=e?.message||String(e),node=document.querySelector('#message');if(node)node.textContent=message;confirmAction(message,'error')};
let restoringHistory=false;


const DRAFT_FORMS={
 'st-toolbox-form':'safety_tool_toolbox',
 'st-training-form':'safety_tool_training',
 'st-safety_net-form':'safety_tool_safety_net',
 'st-emergency-form':'safety_tool_emergency',
 'st-director-form':'safety_tool_director',
 'st-qr-form':'safety_tool_qr',
 'st-hazard-form':'safety_tool_hazard',
 'observation':'observation',
 'correction':'correction',
 'walk-form':'daily_safety_walk',
 'incident-form':'incident',
 'equipment-form':'equipment_inspection',
 'competent-person-form':'equipment_inspection',
 'discipline-form':'disciplinary_action',
 'inventory-form':'inventory_item'
};
const draftTimers=new Map();
const draftLocalTimers=new Map();
const draftWrites=new Map();
const draftUploads=new Map();
const draftFileState=new Map();
const draftOwners=new WeakMap();
function draftOwner(form,type,key){let owner=draftOwners.get(form);if(!owner){owner={user:state.profile?.id,project:state.project,type,key};draftOwners.set(form,owner)}return owner}
function formDraftKey(form,type,key){const o=draftOwner(form,type,key);return `${o.user||'guest'}:${o.project||'none'}:${type}:${key}`}
let activeDraftFlush=null;
const draftContextKey=(type,key='default')=>`${state.profile?.id||'guest'}:${state.project||'none'}:${type}:${key}`;
const draftLocalKey=(type,key='default')=>`ge_draft_v1:${state.profile?.id||'guest'}:${state.project||'none'}:${type}:${key}`;
function serializeDraftForm(form,type=null,key='default'){
 const data={};
 for(const el of form.elements){
  if(!el.name||el.disabled||el.type==='file'||['submit','button','password'].includes(el.type))continue;
  if(el.type==='radio'){if(el.checked)data[el.name]=el.value;continue}
  if(el.type==='checkbox'){data[el.name]=!!el.checked;continue}
  if(el.tagName==='SELECT'&&el.multiple){data[el.name]=[...el.selectedOptions].map(o=>o.value);continue}
  data[el.name]=el.value;
 }
 if(type){const files=draftFileState.get(formDraftKey(form,type,key));if(files&&Object.keys(files).length)data.__files=files}
 const originals={};for(const field of form.querySelectorAll('textarea[name],input[data-ai-writing][name]'))if(field.dataset.aiOriginal!==undefined)originals[field.name]=field.dataset.aiOriginal;
 if(Object.keys(originals).length)data.__ai_originals=originals;
 return data;
}
function applyDraftForm(form,data={}){
 for(const el of form.elements){
  if(!el.name||!(el.name in data)||el.type==='file'||el.type==='password')continue;
  const v=data[el.name];
  if(el.type==='radio')el.checked=el.value===v;
  else if(el.type==='checkbox')el.checked=!!v;
  else if(el.tagName==='SELECT'&&el.multiple){for(const o of el.options)o.selected=Array.isArray(v)&&v.includes(o.value)}
  else el.value=v??'';
  el.dispatchEvent(new Event('change',{bubbles:true}));
 }
 for(const field of form.querySelectorAll('textarea[name],input[data-ai-writing][name]')){if(typeof data.__ai_originals?.[field.name]==='string'){field.dataset.aiOriginal=data.__ai_originals[field.name];field.dispatchEvent(new Event('change',{bubbles:true}))}}
}
function setDraftStatus(form,text,kind='saved'){
 let node=form.querySelector('.draft-save-status');
 if(!node){node=document.createElement('div');node.className='draft-save-status';form.prepend(node)}
 node.dataset.kind=kind;node.textContent=text;
}
async function persistDraft(form,type,key='default',{localOnly=false}={}){
 const owner=draftOwner(form,type,key);if(!owner.user||!owner.project||form.dataset.autoDraft==='false')return;
 const context=formDraftKey(form,type,key),userId=owner.user,projectId=owner.project;
 clearTimeout(draftLocalTimers.get(context));draftLocalTimers.delete(context);
 const payload=serializeDraftForm(form,type,key),localKey='ge_draft_v1:'+formDraftKey(form,type,key),record={payload,updated_at:new Date().toISOString()};
 let localSaved=false;
 try{localStorage.setItem(localKey,JSON.stringify(record));localSaved=true}catch{}
 setDraftStatus(form,tr('Saving draft…','Guardando borrador…'),'saving');
 const previous=draftWrites.get(context)||Promise.resolve();
 const write=previous.catch(()=>{}).then(async()=>{
  if(form.dataset.autoDraft==='false')return;
  if(localOnly||globalThis.navigator?.onLine===false||(type==='daily_safety_walk'&&Object.values(payload.__files||{}).some(items=>items.some(item=>item.localId)))){
   if(!localSaved){
    setDraftStatus(form,tr('Draft NOT saved. Device storage is full or unavailable.','Borrador NO guardado. El almacenamiento del dispositivo está lleno o no disponible.'),'error');
    throw Error('Offline draft could not be stored on this device.');
   }
   if(form.isConnected&&form.dataset.autoDraft!=='false')setDraftStatus(form,tr('Saved on this device · waiting to sync','Guardado en este dispositivo · pendiente de sincronizar'),'local');
   return;
  }
  let result;try{result=await db.from('form_drafts').upsert({user_id:userId,project_id:projectId,form_type:type,draft_key:key,payload,current_field:document.activeElement?.name||null,status:'active',updated_at:record.updated_at},{onConflict:'user_id,project_id,form_type,draft_key'})}catch{result={error:true}}
  if(!form.isConnected||form.dataset.autoDraft==='false')return;
  if(result.error){
   if(!localSaved){
    setDraftStatus(form,tr('Draft NOT saved. Reconnect or free device storage.','Borrador NO guardado. Reconecte o libere espacio en el dispositivo.'),'error');
    throw Error('Draft could not be saved locally or in the cloud.');
   }
   setDraftStatus(form,tr('Saved on this device · Cloud sync pending','Guardado en este dispositivo · Sincronización pendiente'),'local');return;
  }
  setDraftStatus(form,tr('Draft saved ✓','Borrador guardado ✓'),'saved');
 });
 draftWrites.set(context,write);
 try{await write}finally{if(draftWrites.get(context)===write)draftWrites.delete(context)}
}
async function uploadDraftFiles(form,type,key,input){
 if(!input?.name||!input.files?.length)return;
 const owner=draftOwner(form,type,key);
 const ctx=formDraftKey(form,type,key),all={...(draftFileState.get(ctx)||{})},old=all[input.name]||[];
 const saved=[],processed=[];
 if(type==='safety_tool_toolbox'&&old.length+input.files.length>12)throw Error(tr('Maximum 12 Toolbox Talk photos per report.','Máximo 12 fotos por Toolbox Talk.'));
 // Validate the whole selection before writing any temporary objects.
 for(const original of [...input.files]){
  const file=type==='daily_safety_walk'
   ?await normalizeReportImage(original,{jha:true})
   :type==='incident'?await normalizeIncidentPhoto(original):await normalizeReportImage(original);
  if(!file?.size||!/^image\/(jpeg|png|webp)$/i.test(file.type))throw Error(tr('Select a valid JPG, PNG, WEBP or HEIC photo.','Seleccione una foto válida JPG, PNG, WEBP o HEIC.'));
  if(file.size>10*1024*1024)throw Error(tr('Photo is still larger than 10 MB after processing. Choose a smaller image.','La foto sigue superando 10 MB después de procesarse. Seleccione una imagen más pequeña.'));
  processed.push(file);
 }
 const safeName=input.name.replace(/[^a-z0-9_-]/gi,'_');
 const attemptedPaths=[],localIds=[];
 try{
  for(const file of processed){
   const ext=file.type.split('/')[1];
   const path=`${owner.user}/${owner.project}/${type}/${encodeURIComponent(key)}/${safeName}/${crypto.randomUUID()}.${ext}`;
   const localId=crypto.randomUUID();
   let pending=type==='daily_safety_walk'||globalThis.navigator?.onLine===false;
   if(!pending){
    attemptedPaths.push(path);
    try{const up=await db.storage.from('draft-evidence').upload(path,file,{contentType:file.type});pending=Boolean(up.error)}
    catch{pending=true}
   }
   if(pending){localIds.push(localId);await putOfflineDraftFile(localId,file)}
   saved.push({path,name:file.name,type:file.type,size:file.size,...(pending?{localId}: {})});
  }
 }catch(cause){
  await Promise.allSettled([
   ...(attemptedPaths.length?[Promise.resolve().then(()=>db.storage.from('draft-evidence').remove(attemptedPaths))]:[]),
   ...(localIds.length?[Promise.resolve().then(()=>deleteOfflineDraftFiles(localIds))]:[])
  ]);
  throw cause;
 }
 const latest=draftFileState.get(ctx)||all;
 draftFileState.set(ctx,{...latest,[input.name]:[...(latest[input.name]||[]),...saved]});
 try{await persistDraft(form,type,key,{localOnly:type==='daily_safety_walk'})}
 catch(cause){
  draftFileState.set(ctx,latest);
  await deleteOfflineDraftFiles(localIds).catch(()=>{});
  throw cause;
 }
 renderDraftFileBadges(form,draftFileState.get(ctx));
 for(let i=0;i<saved.length;i++)Object.defineProperty(saved[i],'previewFile',{value:processed[i],configurable:true});
 return saved;
}
async function toolboxDraftPhotos(form,removeIndex=null){
 const type='safety_tool_toolbox',key='default',ctx=formDraftKey(form,type,key),uploadKey=ctx+':photos';
 await draftUploads.get(uploadKey);
 const input=form.querySelector('input[name="photos"]');if(input)input.value='';
 if(removeIndex!==null){
  const all=draftFileState.get(ctx)||{},photos=[...(all.photos||[])];
  if(!Number.isInteger(removeIndex)||removeIndex<0||removeIndex>=photos.length)return [];
  const [removed]=photos.splice(removeIndex,1);
  draftFileState.set(ctx,{...all,photos});
  try{await persistDraft(form,type,key)}
  catch(e){draftFileState.set(ctx,all);throw e}
  renderDraftFileBadges(form,draftFileState.get(ctx));
  if(removed?.path&&!removed.localId)await db.storage.from('draft-evidence').remove([removed.path]).catch(()=>{});
  if(removed?.localId)await deleteOfflineDraftFiles([removed.localId]).catch(()=>{});
 }
 return draftFilesFor(form,type,key,'photos');
}
async function safetyNotesDraftPhotos(form,removeIndex=null){
 const type='safety_tool_safety_notes',key='default',ctx=formDraftKey(form,type,key),uploadKey=ctx+':photos';
 await draftUploads.get(uploadKey);
 const input=form.querySelector('input[name="photos"]');if(input)input.value='';
 const all=draftFileState.get(ctx)||{},photos=[...(all.photos||[])];
 if(removeIndex!==null){
  if(!Number.isInteger(removeIndex)||removeIndex<0||removeIndex>=photos.length)return [];
  const [removed]=photos.splice(removeIndex,1);
  draftFileState.set(ctx,{...all,photos});
  renderDraftFileBadges(form,draftFileState.get(ctx));
  await persistDraft(form,type,key);
  if(removed?.path&&!removed.localId)await db.storage.from('draft-evidence').remove([removed.path]).catch(()=>{});
  if(removed?.localId)await deleteOfflineDraftFiles([removed.localId]).catch(()=>{});
 }
 const files=await draftFilesFor(form,type,key,'photos');
 return files;
}
function renderDraftFileBadges(form,files={}){
 form.querySelectorAll('.draft-file-restored').forEach(x=>x.remove());
 for(const [name,items] of Object.entries(files)){
  if(!items?.length)continue;const input=[...form.querySelectorAll('input[type=file]')].find(x=>x.name===name);if(!input)continue;if(input.required)input.required=false;
  const note=document.createElement('div');note.className='draft-file-restored';const pending=items.some(x=>x.localId);note.textContent=pending?tr(`${items.length} photo(s) saved on this device · waiting to sync`,`${items.length} foto(s) guardada(s) en este dispositivo · pendiente(s) de sincronizar`):tr(`${items.length} saved draft photo(s) protected in cloud ✓`,`${items.length} foto(s) del borrador protegida(s) en la nube ✓`);input.insertAdjacentElement('afterend',note);
 }
}
async function draftFilesFor(form,type,key='default',name){
 if(jhaPhotoController(form))return jhaPhotoController(form).files(name);
 await draftUploads.get(formDraftKey(form,type,key)+':'+name);
 const input=[...form.querySelectorAll('input[type=file]')].find(x=>x.name===name);
 if(input?.files?.length)return [...input.files];
 const items=(draftFileState.get(formDraftKey(form,type,key))||{})[name]||[],files=[];
 for(const item of items){if(item.localId){const local=await getOfflineDraftFile(item.localId);if(local){files.push(local);continue}}const d=await db.storage.from('draft-evidence').download(item.path);if(d.error)throw d.error;files.push(new File([d.data],item.name||'draft-photo.jpg',{type:item.type||d.data.type||'image/jpeg'}))}
 return files;
}

async function toolboxDraftEvidence(form){
 const key=formDraftKey(form,'safety_tool_toolbox','default');
 await jhaPhotoController(form)?.ready();
 await draftUploads.get(key+':photos');
 const items=(draftFileState.get(key)||{}).photos||[];
 const input=form.querySelector('input[name="photos"]');
 if(input?.files?.length&&items.length!==input.files.length)throw Error(tr('Photos are still syncing. Wait for the saved draft confirmation before saving.','Las fotos siguen sincronizándose. Espere la confirmación del borrador antes de guardar.'));
 return items;
}
async function saveToolboxCloud(record,draftPhotos){
 const session=await db.auth.getSession();if(session.error)throw session.error;
 const token=session.data.session?.access_token;if(!token)throw Error(tr('Sign in again before saving.','Inicie sesión nuevamente antes de guardar.'));
 const response=await fetch('/api/toolbox-save',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify({record,draftPhotos})});
 const result=await response.json().catch(()=>null);if(!response.ok||!result)throw Object.assign(new Error(result?.error||tr('Saving could not be confirmed.','No se pudo confirmar el guardado.')),{status:response.status});
 if(result.id!==record.id)throw Error(tr('Saving could not be confirmed.','No se pudo confirmar el guardado.'));return result;
}

async function clearDraft(type,key='default',sourceForm=null){
 const owner=sourceForm?draftOwner(sourceForm,type,key):{user:state.profile?.id,project:state.project};
 const ctx=sourceForm?formDraftKey(sourceForm,type,key):draftContextKey(type,key);
 if(sourceForm)sourceForm.dataset.autoDraft='false';
 await Promise.all([...draftUploads.entries()].filter(([name])=>name.startsWith(ctx+':')).map(([,upload])=>upload.catch(()=>{})));
 clearTimeout(draftLocalTimers.get(ctx));draftLocalTimers.delete(ctx);
 const timer=draftTimers.get(ctx);if(timer){clearTimeout(timer);draftTimers.delete(ctx)}
 for(const [id,formType] of Object.entries(DRAFT_FORMS)){
  const form=document.getElementById(id);
  if(form&&(!sourceForm||form===sourceForm)&&formType===type&&(id!=='correction'||(state.detail||'default')===key))form.dataset.autoDraft='false';
 }
 await draftWrites.get(ctx)?.catch(()=>{});
 try{localStorage.removeItem('ge_draft_v1:'+ctx)}catch{}
 const files=draftFileState.get(ctx)||{};
 if(owner.user&&owner.project){
  if(!Object.keys(files).length){const q=await db.from('form_drafts').select('payload').eq('user_id',owner.user).eq('project_id',owner.project).eq('form_type',type).eq('draft_key',key).maybeSingle();Object.assign(files,q.data?.payload?.__files||{})}
  const allItems=Object.values(files).flat();const paths=allItems.map(x=>x.path).filter(Boolean);if(paths.length)await db.storage.from('draft-evidence').remove(paths);if(typeof deleteOfflineDraftFiles==='function')await deleteOfflineDraftFiles(allItems.map(x=>x.localId).filter(Boolean)).catch(()=>{});
  await db.from('form_drafts').delete().eq('user_id',owner.user).eq('project_id',owner.project).eq('form_type',type).eq('draft_key',key);
 }
 draftFileState.delete(ctx);
}
async function restoreDraft(form,type,key='default'){
 const owner=draftOwner(form,type,key);
 const restoreContext=formDraftKey(form,type,key);
 let local=null,cloud=null;
 try{local=JSON.parse(localStorage.getItem('ge_draft_v1:'+formDraftKey(form,type,key))||'null')}catch{}
 if(owner.user&&owner.project&&globalThis.navigator?.onLine!==false){
  try{
   const q=await db.from('form_drafts').select('payload,updated_at,current_field').eq('user_id',owner.user).eq('project_id',owner.project).eq('form_type',type).eq('draft_key',key).eq('status','active').maybeSingle();
   if(!q.error)cloud=q.data;
  }catch(cause){console.warn('Cloud draft restore deferred',cause)}
 }
 if(!form.isConnected||draftContextKey(type,key)!==restoreContext)return false;
 const source=!cloud?local:!local?cloud:(new Date(cloud.updated_at)>=new Date(local.updated_at)?cloud:local);
 if(!source?.payload)return false;
 const resetEquipmentDate=type==='equipment_inspection'&&form.id!=='competent-person-form';
 const restored=resetEquipmentDate?{...source.payload,inspection_at:restoredEquipmentDate(source.payload.inspection_at,new Date())}:source.payload;
 if(resetEquipmentDate&&restored.equipment_type==='wood_reshoring'){
  const version=form.elements.namedItem('wr_version')?.value||'';
  if(version!==(restored.wr_version||'')){
   for(const key of Object.keys(restored)){
    if(/^(check_\d+|overall_status|jha_.*_signature|wr_(version|engineering|revision|capacity|decision|response|verified_by|verified_on))$/.test(key))delete restored[key];
   }
   const notice=document.createElement('p');
   notice.className='wr-hold';
   notice.textContent='Engineering settings changed. Review the current plans and retained evidence, repeat all checks and sign again.';
   form.prepend(notice);
  }
 }
 applyDraftForm(form,restored);
 if(resetEquipmentDate&&restored.inspection_at!==source.payload.inspection_at){
  const dateNotice=document.createElement('div');dateNotice.className='equipment-date-notice';dateNotice.textContent=tr('Older draft restored. Inspection date/time was reset to today in Florida; please verify it before submitting.','Borrador anterior recuperado. La fecha y hora de la inspección se actualizaron a hoy en Florida; verifíquelas antes de finalizar.');
  form.querySelector('[name="inspection_at"]')?.closest('label')?.append(dateNotice);
 }
 if(source.payload.__files){draftFileState.set(formDraftKey(form,type,key),source.payload.__files);renderDraftFileBadges(form,source.payload.__files)}
 setDraftStatus(form,tr('Unfinished draft restored · '+fmt(source.updated_at),'Borrador sin terminar restaurado · '+fmt(source.updated_at)),'restored');
 if(source.current_field){const el=form.elements[source.current_field];if(el)el.scrollIntoView({block:'center'})}
 return true;
}
async function enableAutoDraft(form,type,key='default'){
 if(!form||!type)return;
 draftOwner(form,type,key);form.dataset.autoDraft='initializing';
 form.inert=true;
 const schedule=()=>{
  if(form.dataset.autoDraft!=='true')return;
  const timerKey=formDraftKey(form,type,key);clearTimeout(draftTimers.get(timerKey));
  // Batch synchronous form scans and storage writes during typing on tablets.
  // Navigation and lifecycle flushes still persist the latest values immediately.
  if(!draftLocalTimers.has(timerKey))draftLocalTimers.set(timerKey,setTimeout(()=>{
   draftLocalTimers.delete(timerKey);if(!form.isConnected||form.dataset.autoDraft!=='true')return;
   try{const payload=serializeDraftForm(form,type,key),record={payload,updated_at:new Date().toISOString()};localStorage.setItem('ge_draft_v1:'+timerKey,JSON.stringify(record))}catch{}
  },80));
  setDraftStatus(form,tr('Saving draft…','Guardando borrador…'),'saving');
  draftTimers.set(timerKey,setTimeout(()=>{draftTimers.delete(timerKey);persistDraft(form,type,key).catch(()=>{})},650));
 };
 form.addEventListener('input',schedule);
 form.addEventListener('change',schedule);
 form.addEventListener('change',e=>{if(jhaPhotoController(form)||e.target?.type!=='file'||!e.target.files?.length||form.dataset.autoDraft!=='true')return;
  const uploadKey=formDraftKey(form,type,key)+':'+e.target.name,previous=draftUploads.get(uploadKey)||Promise.resolve();
  const input={name:e.target.name,files:[...e.target.files]};
  const upload=previous.catch(()=>{}).then(()=>uploadDraftFiles(form,type,key,input));
  draftUploads.set(uploadKey,upload);
  upload.catch(error).finally(()=>{if(draftUploads.get(uploadKey)===upload)draftUploads.delete(uploadKey)});
 });
 if(activeDraftFlush){document.removeEventListener('visibilitychange',activeDraftFlush);window.removeEventListener('pagehide',activeDraftFlush)}
 activeDraftFlush=event=>{if((event.type==='pagehide'||document.visibilityState==='hidden')&&form.isConnected)persistDraft(form,type,key).catch(()=>{})};
 document.addEventListener('visibilitychange',activeDraftFlush);
 window.addEventListener('pagehide',activeDraftFlush);
 let restored=false;
 try{
  restored=await restoreDraft(form,type,key);
  if(form.isConnected&&form.id==='incident-form'&&state.detail==='near_miss'){
   const classification=form.elements.namedItem('incident_type');
   classification.value='near_miss';
   classification.dispatchEvent(new Event('change',{bubbles:true}));
  }
 }
 finally{form.inert=false}
 if(!restored&&type==='incident')setDraftStatus(form,tr('Draft ready','Borrador listo'),'ready');
 form.dataset.autoDraft='true';
 if(form.querySelector('input[type=file][name]'))attachJhaPhotos(form,{
  list:name=>(draftFileState.get(formDraftKey(form,type,key))||{})[name]||[],
  add:async(name,files)=>{
   if(type!=='daily_safety_walk')return uploadDraftFiles(form,type,key,{name,files});
   const started=performance.now();
   const items=await uploadDraftFiles(form,type,key,{name,files});
   recordJhaStage(draftOwner(form,type,key),'photos_local',started);
   scheduleDraftEvidenceSync();
   return items;
  },
  remove:async(name,item)=>{const ctx=formDraftKey(form,type,key),all=draftFileState.get(ctx)||{},previous=all[name]||[];all[name]=previous.filter(photo=>photo.path!==item.path);draftFileState.set(ctx,all);try{await persistDraft(form,type,key)}catch(err){all[name]=previous;throw err}renderDraftFileBadges(form,all);
   // Offline removal must work without a network call. Cleanup failures leave an
   // orphaned temporary file, not a deleted photo returning to the report.
   if(item.localId)await deleteOfflineDraftFiles([item.localId]).catch(()=>{});
   else await db.storage.from('draft-evidence').remove([item.path]).catch(()=>{});
  },
  preview:async item=>{
   // Offline evidence must reopen from this device, not from an unreachable URL.
   if(item.localId){const local=await getOfflineDraftFile(item.localId);if(local)return URL.createObjectURL(local)}
   return signedDisplayImage('draft-evidence',item.path,3600);
  },
  download:async item=>{
   // All JHA, Equipment and Observation drafts use the same local-first evidence policy.
   if(item.localId){const local=await getOfflineDraftFile(item.localId);if(local)return local}
   const result=await db.storage.from('draft-evidence').download(item.path);
   if(result.error)throw result.error;
   return new File([result.data],item.name,{type:item.type||result.data.type});
  },tr,onError:error,allowLocalFinalUpload:type==='daily_safety_walk'||type==='equipment_inspection'||type==='incident'
 });
 return restored;
}
function operationalDraftKey(form){return form.dataset.draftKey||(form.id==='correction'?(state.detail||'default'):'default')}
function activateOperationalDrafts(){
 for(const [id,type] of Object.entries(DRAFT_FORMS)){
  const form=document.getElementById(id);
  if(!form||form.dataset.autoDraft)continue;
  const key=operationalDraftKey(form);
  enableAutoDraft(form,type,key).catch(error);
 }
}

const optionalScriptLoads=new Map();
function loadOptionalScript(name,src){
  if(typeof window[name]==='function')return Promise.resolve();
  if(optionalScriptLoads.has(name))return optionalScriptLoads.get(name);
  const task=new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    let timer;
    const finish=err=>{
      clearTimeout(timer);script.onload=null;script.onerror=null;
      if(err){script.remove();reject(err)}else resolve();
    };
    script.async=true;script.src=src;
    script.onload=()=>finish(typeof window[name]==='function'?null:new Error(tr('Unable to initialize the report tool. Please try again.','No se pudo iniciar la herramienta del reporte. Intente nuevamente.')));
    script.onerror=()=>finish(new Error(tr('Unable to download the report tool. Check your connection and try again.','No se pudo descargar la herramienta del reporte. Revise su conexión e intente nuevamente.')));
    timer=setTimeout(()=>finish(new Error(tr('The report tool download timed out. Please try again.','Se agotó el tiempo para descargar la herramienta del reporte. Intente nuevamente.'))),20000);
    document.head.append(script);
  });
  optionalScriptLoads.set(name,task);
  task.catch(()=>optionalScriptLoads.delete(name));
  return task;
}
const ensureHeicConverter=()=>loadOptionalScript('heic2any','https://cdn.jsdelivr.net/npm/heic2any@0.0.4/dist/heic2any.min.js');
let renderPaginatedPdf,renderQuickOrientationPdf;
const loadPdfTools=createPdfLoader(()=>import('./pdf-tools.js'));
async function ensurePdfExporter(){
  try{const tools=await loadPdfTools();renderPaginatedPdf=tools.renderPaginatedPdf;renderQuickOrientationPdf=tools.renderQuickOrientationPdf;return tools.html2pdf}
  catch{throw new Error(tr('PDF tools could not load. Check your connection and try again.','No se pudieron cargar las herramientas PDF. Revise su conexión e intente nuevamente.'))}
}
const preparedReportPdfs=new WeakMap();
// Share one expensive PDF rendering task when automatic archiving and a user action overlap.
const pendingReportPdfs=new WeakMap();
const jhaReportImageUrls=new WeakMap();
let activeJhaPdfReport=null;
function releaseJhaPdfResources(report){
  preparedReportPdfs.delete(report);
  for(const url of jhaReportImageUrls.get(report)||[])URL.revokeObjectURL(url);
  jhaReportImageUrls.delete(report);
}
let pdfActionBusy=false;
function preparedReportPdf(report,highQuality=false){
  const cached=preparedReportPdfs.get(report);
  return cached?.snapshot===report.innerHTML&&(!highQuality||cached.highQuality)?cached:null;
}
function downloadReportPdf(blob,filename){
  const u=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=u;a.download=filename;document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(u),120000);
}
function pdfCanvasScale(width,height){
  // Keep mobile canvas dimensions and memory within conservative limits.
  return Math.min(3,8192/Math.max(width,height),Math.sqrt(4000000/(width*height)));
}

async function normalizeReportImage(file,{nativeFirst=true,jha=false}={}){
  if(!(file instanceof File)||!file.size)return file;
  const heic=/image\/hei[cf]/i.test(file.type)||/\.hei[cf]$/i.test(file.name);
  const prepare=jha?normalizeJhaEvidencePhoto:normalizeEvidencePhoto;
  if(!heic)return prepare(file);
  if(nativeFirst){
   const converted=await normalizeJhaPhoto(file,{normalize:nativeJhaHeicToJpeg,fallback:photo=>normalizeReportImage(photo,{nativeFirst:false,jha})});
   return prepare(converted);
  }
  await ensureHeicConverter();
  const converted=await window.heic2any({blob:file,toType:'image/jpeg',quality:.98});
  const blob=Array.isArray(converted)?converted[0]:converted;
  return new File([blob],(file.name||'photo').replace(/\.hei[cf]$/i,'')+'.jpg',{type:'image/jpeg',lastModified:file.lastModified});
}
async function normalizeIncidentPhoto(file){
  if(!file.size)throw Error(tr('Select a supported evidence image.','Seleccione una imagen de evidencia compatible.'));
  const normalized=await normalizeReportImage(file);
  if(!normalized?.size||!/^image\/(jpeg|png|webp)$/i.test(normalized.type)||normalized.size>10485760)
    throw Error(tr('The evidence photo must be JPG, PNG or WEBP and no larger than 10 MB after processing.','La foto de evidencia debe ser JPG, PNG o WEBP y no superar 10 MB después de procesarla.'));
  return normalized;
}
async function waitForReportImages(report){
  const isDailyJha=state.page==='safetyWalkReport';
  const imgs=[...report.querySelectorAll('img')];
  const failed=[];
  const wait=img=>new Promise(resolve=>{
    if(img.complete)return resolve(img.naturalWidth>0);
    let done=false,timer;
    const onLoad=()=>finish(true),onError=()=>finish(false);
    const finish=ok=>{
      if(done)return;
      done=true;clearTimeout(timer);
      // Always remove both event handlers: failed images may never emit the other event.
      img.removeEventListener?.('load',onLoad);
      img.removeEventListener?.('error',onError);
      resolve(ok&&img.naturalWidth>0);
    };
    timer=setTimeout(()=>finish(false),12000);
    img.addEventListener('load',onLoad,{once:true});
    img.addEventListener('error',onError,{once:true});
  });
  await Promise.all(imgs.map(async(img,index)=>{
    if(await wait(img))return;
    // Signed storage images can be valid while the browser cache still holds a
    // failed request. Fetching once as a local blob removes that cache/CORS race
    // without changing the report markup or its visual layout.
    try{
      const controller=typeof AbortController==='function'?new AbortController():null;
      const deadline=controller?setTimeout(()=>controller.abort(),12000):null;
      let blob;
      try{
        const response=await fetch(img.currentSrc||img.src,{
          cache:'no-store',...(controller?{signal:controller.signal}:{})
        });
        if(!response.ok)throw new Error('image fetch failed');
        blob=await response.blob();
      }finally{if(deadline)clearTimeout(deadline)}
      if(!blob.size)throw new Error('empty image');
      if(typeof document!=='undefined'&&document.querySelector('article.report')!==report)return;
      const url=URL.createObjectURL(blob);
      // All report types (not just JHA) must release recovered blob URLs
      // after navigating away to prevent retained high-resolution photo memory.
      if(typeof jhaReportImageUrls!=='undefined'){
        let urls=jhaReportImageUrls.get(report);
        if(!urls){urls=new Set();jhaReportImageUrls.set(report,urls)}
        urls.add(url);
      }
      img.src=url;
      if(await wait(img))return;
    }catch{}
    failed.push(index);
  }));
  if(failed.length)throw new Error(tr('PDF stopped because '+failed.length+' image(s) did not load. Please check your connection and try again.','El PDF se detuvo porque '+failed.length+' imagen(es) no cargaron. Verifique su conexión e intente nuevamente.'));
  // Opening the JHA preview can hide this tab; animation frames may then stop.
  // Loaded images already have dimensions, so yield without requiring a repaint.
  if(isDailyJha||document.visibilityState==='hidden'||typeof requestAnimationFrame!=='function'){
    await new Promise(resolve=>setTimeout(resolve,0));
  }else{
    // A PDF preview can background this tab on Safari/iPadOS. Never wait
    // indefinitely for animation frames before starting the export.
    await Promise.race([
      new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))),
      new Promise(resolve=>setTimeout(resolve,250))
    ]);
  }
}
function reportPdfFilename(report){
  const meta=currentReportIdentity(report);
  const title=report.querySelector('h1')?.textContent||meta?.title||'';
  const originalDate=originalReportDateFromElement(report,{
    fallback:['report','inventoryReport'].includes(state.page)?localDateKey():null
  });
  return reportExportFilename({title,originalDate,reportType:meta?.reportType,
    equipmentType:meta?.reportType==='equipment_inspection'?title:undefined});
}
function currentReportIdentity(report){
 if(state.page==='safetyToolReport'&&report.dataset?.toolKind==='medical_followup')return null;
 const map={report:'daily_report',quickOrientationReport:'training',safetyOrientationReport:'training',observationReport:'observation',safetyWalkReport:'daily_safety_walk',disciplineReport:'disciplinary_action',incidentReport:'incident',equipmentInspectionReport:'equipment_inspection',inventoryReport:'inventory'};
 const reportType=state.page==='safetyToolReport'?'tool_'+report.dataset.toolKind:state.page==='incidentReport'&&report.dataset?.incidentType==='near_miss'?'near_miss':map[state.page];if(!reportType||!state.project||!state.profile)return null;
 let reportNumber=(report.querySelector('.quick-report-header p')?.textContent||report.querySelector('.ewr-id strong')?.textContent||report.querySelector('.print-report-number b')?.textContent||report.querySelector('.eq-doc b')?.textContent||report.querySelector('.ir-title b')?.textContent||report.querySelector('.inventory-report-number b')?.textContent||report.querySelector('.dr-doc p')?.textContent?.split('·')[0]||'').trim();
 if(!reportNumber)reportNumber='DSR-'+localDateKey().replaceAll('-','')+'-'+String(state.project).slice(0,6).toUpperCase();
 return {projectId:state.project,creatorId:state.profile.id,sourcePage:state.page,reportType,reportNumber,sourceId:state.page==='report'?null:state.detail||null,title:(report.querySelector('h1')?.textContent||'G&E Safety Report').trim()};
}
async function registerFinalReport(blob,report,meta=currentReportIdentity(report)){
 if(!meta)return null;
 // Never register or upload an empty/truncated PDF as a finalized document.
 if(!(await isValidPdfBlob(blob)))throw new Error('The PDF is incomplete; the cloud copy was not saved.');
 let nextVersion=1;
 if(meta.sourceId){
  const prior=await db.from('report_documents').select('version').eq('report_type',meta.reportType).eq('source_id',meta.sourceId).order('version',{ascending:false}).limit(1);
  if(prior.error)throw prior.error;
  nextVersion=(prior.data?.[0]?.version||0)+1;
 }else{
  const prior=await db.from('report_documents').select('version').eq('project_id',meta.projectId).eq('report_number',meta.reportNumber).order('version',{ascending:false}).limit(1);
  if(prior.error)throw prior.error;
  nextVersion=(prior.data?.[0]?.version||0)+1;
 }
 const revision=Math.max(0,nextVersion-1),safe=meta.reportNumber.replace(/[^a-z0-9_-]+/gi,'-');
 const path=`${meta.projectId}/${meta.reportType}/${safe}-REV-${revision}-${Date.now()}.pdf`;
 const stored=await db.storage.from('final-reports').upload(path,blob,{contentType:'application/pdf',cacheControl:'3600',upsert:false});if(stored.error)throw stored.error;
 const doc=await db.from('report_documents').insert({project_id:meta.projectId,report_type:meta.reportType,source_id:meta.sourceId,report_number:meta.reportNumber,title:meta.title,document_status:'final',version:nextVersion,snapshot:{generated_at:new Date().toISOString(),original_report_date:originalReportDateFromElement(report),language:state.lang,source_page:meta.sourcePage,competent_person_layout:report.dataset?.competentPersonPdf?Number(report.dataset.competentPersonPdf):undefined,revision},pdf_path:path,created_by:meta.creatorId,finalized_by:meta.creatorId,finalized_at:new Date().toISOString()}).select('id,pdf_path,report_number,version').single();
 if(doc.error){await db.storage.from('final-reports').remove([path]);throw doc.error}
 const event=await db.from('report_document_events').insert({report_document_id:doc.data.id,actor_id:meta.creatorId,event_type:nextVersion===1?'finalized':'revision_created',detail:{source_page:meta.sourcePage,revision,previous_version:nextVersion>1?nextVersion-1:null}});
 if(event.error)console.warn('Document event log failed',event.error);
 return {...doc.data,revision};
}
function alignJhaPhotoPageStarts(container,pageHeight){if(!container.querySelector('.ge-reference-jha'))return;const rootTop=container.getBoundingClientRect().top;for(const page of container.querySelectorAll('[data-jha-pdf-page]')){const top=page.getBoundingClientRect().top-rootTop+container.scrollTop;const remainder=((top%pageHeight)+pageHeight)%pageHeight;if(remainder>2){const spacer=document.createElement('div');spacer.setAttribute('aria-hidden','true');spacer.style.height=(pageHeight-remainder)+'px';page.parentNode.insertBefore(spacer,page)}}}
function alignEquipmentPhotoPageStarts(container,pageHeight){if(!container.querySelector('.equipment-pdf'))return;const rootTop=container.getBoundingClientRect().top;for(const page of container.querySelectorAll('[data-equipment-pdf-page]')){const top=page.getBoundingClientRect().top-rootTop+container.scrollTop;const remainder=((top%pageHeight)+pageHeight)%pageHeight;if(remainder>2){const spacer=document.createElement('div');spacer.setAttribute('aria-hidden','true');spacer.style.height=(pageHeight-remainder)+'px';page.parentNode.insertBefore(spacer,page)}}}
async function dropboxPdfLink(archived){
  const reply=await db.functions.invoke('dropbox-archive-cleanup',{
    body:{action:'archive_link',project_id:archived.project_id,report_id:archived.id}
  });
  if(reply.error||!reply.data?.url)throw new Error(reply.data?.error||reply.error?.message||
    tr('Dropbox archive cannot be opened right now.','No se puede abrir el archivo de Dropbox en este momento.'));
  return reply.data.url;
}

async function loadJhaPdfWithMissingEvidence(report,highQuality){
  const meta=currentReportIdentity(report);
  if(!meta?.sourceId)throw new Error(tr('JHA report not found.','No se encontró el reporte JHA.'));
  const documents=await db.from('report_documents')
    .select('id,project_id,report_type,source_id,title,document_status,version,pdf_path,created_at,snapshot')
    .eq('project_id',meta.projectId).eq('report_type','daily_safety_walk')
    .eq('source_id',meta.sourceId).eq('document_status','final');
  if(documents.error)throw documents.error;
  const entry=indexFinalPdfDocuments(documents.data,meta.projectId).get('daily_safety_walk:'+meta.sourceId);
  if(!entry)throw new Error(tr(
    'Evidence photos are unavailable and there is no archived professional PDF. Reopen the report to retry loading its photos.',
    'Hay fotos de evidencia que no están disponibles y no se encontró un PDF profesional archivado. Vuelva a abrir el reporte para intentar cargar las fotos.'));
  const snapshot=report.innerHTML;
  const blob=await loadArchivedJhaPdf(db.storage,entry,{fallback:dropboxPdfLink});
  if(document.querySelector('article.report')!==report)
    throw new Error(tr('The report changed. Please try again.','El reporte cambió. Intente nuevamente.'));
  const prepared={blob,filename:reportPdfFilename(report),snapshot,highQuality};
  preparedReportPdfs.set(report,prepared);
  return prepared;
}

async function buildReportPdf(highQuality=false){
  const report=document.querySelector('article.report');
  if(!report)throw new Error(tr('Report document not found.','No se encontró el documento del reporte.'));
  // A stale preview must never bypass a pending/failed document readiness guard.
  if(report.dataset?.loading==='true')throw new Error(tr('The report is still loading. Please wait before exporting.','El reporte sigue cargando. Espere antes de exportar.'));
  if(report.dataset?.loading==='error')throw new Error(tr('The report could not finish loading. Reopen it before exporting.','El reporte no terminó de cargar. Vuelva a abrirlo antes de exportar.'));
  const cached=preparedReportPdf(report,highQuality);
  if(cached)return cached;
  const running=pendingReportPdfs.get(report);
  if(running&&(running.highQuality||!highQuality))return running.promise;
  // The generator retains the existing fonts, image, signature, pagination, PDF
  // integrity checks and archival behavior, but runs only once for each quality.
  const generate=async()=>{

  const report=document.querySelector('article.report');
  if(!report)throw new Error(tr('Report document not found.','No se encontró el documento del reporte.'));
  if(report.dataset?.loading==='true')throw new Error(tr('The report is still loading. Please wait before exporting.','El reporte sigue cargando. Espere antes de exportar.'));
  if(report.dataset?.loading==='error')throw new Error(tr('The report could not finish loading. Reopen it before exporting.','El reporte no terminó de cargar. Vuelva a abrirlo antes de exportar.'));
  const cached=preparedReportPdf(report,highQuality);if(cached)return cached;
  if(report.dataset?.jhaEvidenceMissing==='true')return loadJhaPdfWithMissingEvidence(report,highQuality);
  const meta=currentReportIdentity(report);
  if(report.dataset?.toolKind==='toolbox'&&meta?.sourceId&&(report.dataset.toolboxEvidenceMissing==='true'||(report.dataset.toolboxJustSaved!=='true'&&!nativeReportArchiveAvailable()))){
    const archiveDeadline=ms=>typeof AbortSignal.timeout==='function'?AbortSignal.timeout(ms):undefined;
    let query=db.from('report_documents').select('pdf_path').eq('project_id',meta.projectId)
      .eq('report_type',meta.reportType).eq('source_id',meta.sourceId)
      .eq('document_status','final').order('version',{ascending:false}).limit(1);
    const querySignal=archiveDeadline(2500);
    if(querySignal)query=query.abortSignal(querySignal);
    const prior=await query.maybeSingle().then(result=>result.data,()=>null);
    if(prior?.pdf_path){
      const snapshot=report.innerHTML;
      const file=await db.storage.from('final-reports').download(prior.pdf_path,{}, {signal:archiveDeadline(5000)}).catch(()=>null);
      if(await isValidPdfBlob(file?.data)){
        if(document.querySelector('article.report')!==report||report.innerHTML!==snapshot)
          throw new Error(tr('The report changed. Please try again.','El reporte cambió. Intente nuevamente.'));
        const prepared={blob:file.data,filename:reportPdfFilename(report),report,snapshot,highQuality};
        preparedReportPdfs.set(report,prepared);
        return prepared;
      }
    }
  }
  if(report.dataset?.toolboxEvidenceMissing==='true')
    throw new Error(tr('Some Toolbox Talk photos are unavailable and no complete archived PDF was found. Reopen the report to retry loading its photos.',
      'Algunas fotos del Toolbox Talk no están disponibles y no se encontró un PDF completo archivado. Vuelva a abrir el reporte para intentar cargar las fotos.'));
  if(document.querySelector('article.report')!==report)throw new Error(tr('The report changed. Please try again.','El reporte cambió. Intente nuevamente.'));
  // Decode/verify existing evidence while PDF libraries load: these are
  // independent tasks. Keep the same image integrity guard and render only
  // once both finish. This never changes photo pixels, layout or resolution.
  let snapshot=report.innerHTML;
  let blob=report.dataset?.competentPersonPdf!==undefined?certificatePdfs.get(report):null;
  const options={
    renderDpi:report.dataset?.toolKind==='toolbox'?160:undefined,
    margin:[0.25,0.25,0.3,0.25],filename:reportPdfFilename(report),
    image:{type:'jpeg',quality:0.9},
    photoQuality:0.90,
    html2canvas:{scale:3,useCORS:true,allowTaint:false,backgroundColor:'#ffffff',logging:false,imageTimeout:30000},
    jsPDF:{unit:'in',format:'letter',orientation:report.classList?.contains?.('quick-safety-orientation-report')?'landscape':'portrait'},
    pagebreak:{mode:['css','legacy'],avoid:['.ewr-photo-page','.report-photo','figure','.ewr-hazard','.report-section','.ewr-tr','tr','.ewr-header','.report-header','.dr-header','.ir-head','.eq-pdf-head','.inventory-report-head','.ewr-section-title','.ewr-signatures','.dr-signatures','.ewr-closeout','.report-footer','.ewr-footer','.dr-footer']}
  };
  if(!blob){
  const [html2pdf]=await Promise.all([ensurePdfExporter(),waitForReportImages(report)]);
  if(document.querySelector('article.report')!==report)throw new Error(tr('The report changed. Please try again.','El reporte cambió. Intente nuevamente.'));
  snapshot=report.innerHTML;
  if(report.jhaPdfProgress)options.onPageRendered=report.jhaPdfProgress;
  const worker=html2pdf().set(options).from(report).toContainer();
  const container=await worker.get('container');
  // Preserve the approved layout while preventing logo distortion in the PDF clone.
  protectPdfReportLogos(container,{photos:true});
  try{
    await validatePdfEvidenceImages(container);
    await rasterizePdfSignatures(container);
  }catch(err){(await worker.get('overlay'))?.remove();throw err}
  if(report.dataset?.woodReshoring!==undefined){
    try{
      const {renderWoodReshoringPdf}=await import('./pdf-export.js');
      blob=await renderWoodReshoringPdf(container,options);
    }finally{(await worker.get('overlay'))?.remove()}
  }else if(report.classList?.contains?.('quick-safety-orientation-report')){
    try{
      if(document.fonts?.ready)await document.fonts.ready;
      blob=await renderQuickOrientationPdf(container,await worker.get('pageSize'),options);
    }finally{(await worker.get('overlay'))?.remove()}
  }else if(highQuality){
    try{
      if(document.fonts?.ready)await document.fonts.ready;
      const pageSize=await worker.get('pageSize');
       // The device-independent PDF renderer aligns photo pages once, after
       // applying the final Letter layout. Pre-alignment would leave stale gaps
       // when Safari switches from phone columns to six-photo sheets.
       blob=await renderPaginatedPdf(container,pageSize,report.classList?.contains?.('ge-reference-jha')?{...options,skipBlankLeadingPage:true,photoQuality:0.85}:options);
    }finally{
      const overlay=await worker.get('overlay');overlay?.remove();
    }
  }else{
    const width=Math.max(1,container.scrollWidth),height=Math.max(1,container.scrollHeight);
    await worker.set({html2canvas:{...options.html2canvas,scale:pdfCanvasScale(width,height)}}).toCanvas();
    const canvas=await worker.get('canvas');
    try{
      if(!canvas.width||!canvas.height)throw new Error(tr('Unable to render the PDF. Please try again.','No se pudo generar el PDF. Intente nuevamente.'));
      blob=await worker.outputPdf('blob');
    }finally{canvas.width=0;canvas.height=0}
  }
  }
  if(!(await isValidPdfBlob(blob)))throw new Error(tr('The PDF failed its integrity check. No incomplete file was saved. Please try again.','El PDF no pasó la verificación de integridad. No se guardó ningún archivo incompleto. Intente nuevamente.'));
  if(document.querySelector('article.report')!==report||report.innerHTML!==snapshot)throw new Error(tr('The report changed. Please try again.','El reporte cambió. Intente nuevamente.'));
  const prepared={blob,filename:options.filename,report,snapshot,highQuality};
  preparedReportPdfs.set(report,prepared);
  const archive=async()=>{
  if(nativeReportArchiveAvailable()){
    // Installed iPad app: ONE original PDF in Files; only a local shortcut
    // is kept. Do not upload a second PDF to the cloud.
    if(meta&&state.profile?.id){
      try{
        prepared.localArchive=await saveLocalReport({
          blob,filename:options.filename,projectId:meta.projectId,
          projectName:state.projects.find(p=>p.id===meta.projectId)?.name||'Project',
          reportType:meta.reportType,reportNumber:meta.reportNumber,
          sourceId:meta.sourceId,userId:state.profile.id,
          fingerprint:meta.sourcePage+'|'+snapshot.length+'|'+snapshot
        });
      }catch(err){
        prepared.localArchiveError=err;
        console.warn('iPad local PDF archive failed',err);
        if(document.querySelector('article.report')===report)
          confirmAction(tr('PDF ready, but it could not be saved in iPad Files. Check available storage and retry.','PDF listo, pero no se pudo guardar en Archivos del iPad. Verifique el espacio disponible e intente nuevamente.'),'error');
      }
    }
    // Keep the installed iPad's original PDF in Files. If the Admin has
    // authorized automatic Dropbox reports, archive a separate copy for the
    // server delivery queue. Never block or replace local file saving.
    if(meta&&db&&navigator.onLine!==false){
      void (async()=>{
        try{
          const permission=await db.functions.invoke('auto-dropbox-reports',{
            body:{action:'enabled',project_id:meta.projectId}
          });
          if(permission.error||permission.data?.enabled!==true)return;
          await registerFinalReport(blob,report,meta);
        }catch(err){
          console.warn('Automatic Dropbox PDF archive pending on native iPad',err);
          if(document.querySelector('article.report')===report)
            confirmAction(tr('PDF saved to iPad Files. Dropbox copy was not queued; reconnect and reopen the report to retry.','PDF guardado en Archivos del iPad. No se pudo poner la copia de Dropbox en espera; reconecta y vuelve a abrir el reporte para reintentar.'),'error');
        }
      })();
    }
  }else{
    // Existing web workflow remains unchanged.
    registerFinalReport(blob,report,meta).catch(err=>{
      console.warn('PDF cloud archive failed',err);
      if(document.querySelector('article.report')===report)confirmAction(tr('PDF ready, but its cloud copy could not be saved. You can download or share it; reopen the report to retry saving the cloud copy.','PDF listo, pero no se pudo guardar su copia en la nube. Puede descargarlo o compartirlo; vuelva a abrir el reporte para reintentar guardar la copia en la nube.'),'error');
    });
  }
  };
  if(report.dataset?.toolKind==='toolbox')void archive().catch(err=>console.warn('Toolbox Talk PDF backup failed',err));
  else await archive();
  // Confidential medical reports never enter the general 'final-reports' bucket.
  // A private object is queued for Dropbox only after OAuth authorization.
  if(report.dataset?.toolKind==='medical_followup'&&report.dataset.medicalFollowupId&&state.profile?.id){
    try{
      const status=await medicalDropboxStatus(db,{projectId:state.project,followupId:report.dataset.medicalFollowupId});
      if(status.enabled&&!status.queued)await queueMedicalDropboxPdf(db,{
        blob,projectId:state.project,userId:state.profile.id,followupId:report.dataset.medicalFollowupId
      });
    }catch(err){
      console.warn('Private medical PDF Dropbox delivery pending',err);
      if(document.querySelector('article.report')===report)
        confirmAction(tr('Medical PDF is ready, but Dropbox verification is pending. Open this report again to retry.','El PDF médico está listo, pero falta verificar su envío a Dropbox. Abre este reporte nuevamente para reintentar.'),'error');
    }
  }
  return prepared;
  };
  const promise=generate();
  pendingReportPdfs.set(report,{highQuality,promise});
  try{return await promise}
  finally{if(pendingReportPdfs.get(report)?.promise===promise)pendingReportPdfs.delete(report)}
}
async function auditMedicalPdfAction(action,report){
 if(report?.dataset?.toolKind!=='medical_followup'||!['download','share','save'].includes(action))return;
 if(!['admin','safety_director','safety'].includes(state.profile?.role)||!state.project)throw Error(tr('You are not authorized to export this confidential medical report.','No tiene autorización para exportar este reporte médico confidencial.'));
 const followupId=report.dataset.medicalFollowupId;if(!followupId)throw Error(tr('The medical record could not be verified. Reopen it and try again.','No se pudo verificar el registro médico. Vuelva a abrirlo e inténtelo de nuevo.'));
 const result=await db.from('employee_medical_pdf_events').insert({project_id:state.project,followup_id:followupId,actor_id:state.profile.id,event_type:action==='share'?'share_opened':'download_started'});
 if(result.error)throw result.error;
}
async function runPdfAction(action,button){
  if(pdfActionBusy)return;
  const finishMetric=createPdfAttemptRecorder(db,{projectId:state.project,userId:state.session?.user?.id,page:state.page,action});
  let metricOutcome='action';
  const report=document.querySelector('article.report');
  const isDailyJha=state.page==='safetyWalkReport';
  let prepared=report&&preparedReportPdf(report,true),preview;
  const isJha=report?.dataset?.pdfViewMode==='single-click';
  const readyFirstView=action==='view'&&report?.dataset?.pdfViewMode==='ready-first';
  const original=button?.innerHTML;
  // iOS/Android file sharing and desktop Save picker must start on the user click.
  // Deny unauthorized medical exports before offering a file destination.
  if(action==='save'&&report?.dataset?.toolKind==='medical_followup'&&
    !['admin','safety_director','safety'].includes(state.profile?.role)){
    error(new Error(tr('Not authorized to export this confidential report.','Sin autorización para exportar este reporte confidencial.')));return;
  }
  const saveDestination=action==='save'&&report?reservePdfDestination(reportPdfFilename(report),{win:window}):null;
  pdfActionBusy=true;
  try{
    if(button){button.disabled=true;button.textContent=tr('Preparing PDF…','Preparando PDF…')}
    if(report?.dataset?.toolKind==='medical_followup'&&['share','save'].includes(action))void auditMedicalPdfAction(action,report).catch(e=>console.warn('Medical PDF export audit could not be recorded',e));
    else if(report?.dataset?.toolKind==='medical_followup')await auditMedicalPdfAction(action,report);
    // A canceled desktop location picker should not waste time rendering a PDF.
    if(saveDestination?.kind==='picker'){
      const selected=await saveDestination.result;
      if(selected.error)throw selected.error;
    }
    if(report!==document.querySelector('article.report'))return;
    if(action==='save'&&prepared){
      if(nativeReportArchiveAvailable()&&prepared.localArchive){
        const opened=await openLocalReport(prepared.localArchive);
        confirmAction(opened?tr('Choose Save to Files and select your folder in the system menu.','Seleccione Guardar en Archivos y elija su carpeta en el menú del sistema.'):tr('Save canceled.','Guardado cancelado.'));
        return;
      }
      const saved=await savePdfToDevice(prepared.blob,prepared.filename,{
        destination:saveDestination,win:window,nav:navigator,doc:document,download:downloadReportPdf
      });
      confirmAction(saved.kind==='saved'?tr('PDF saved in the selected folder.','PDF guardado en la carpeta seleccionada.'):
        saved.kind==='shared'?tr('Choose Save to Files and select your folder.','Seleccione Guardar en Archivos y elija su carpeta.'):
        tr('PDF download started. Your browser controls its download folder.','Descarga iniciada. Su navegador controla la carpeta de descargas.'));
      return;
    }
    // Reserve the preview while the click still has browser activation.
    if(action==='view'&&!readyFirstView&&!prepared){
      try{preview=window.open('about:blank','_blank');if(preview)preview.opener=null}
      catch(e){if(!isJha)throw e}
    }
    if(action==='view'&&prepared){
      const url=URL.createObjectURL(prepared.blob);
      try{preview=window.open(url,'_blank')}catch(e){if(!isJha)throw e}
      if(preview)preview.opener=null;
      else{downloadReportPdf(prepared.blob,prepared.filename);confirmAction(tr('PDF ready. The browser blocked the preview, so the download was started.','PDF listo. El navegador bloqueó la vista; se inició la descarga.'))}
      setTimeout(()=>URL.revokeObjectURL(url),600000);return;
    }
    // Download a ready JHA directly during the click, preserving Safari activation.
    if(action==='download'&&prepared){
      downloadReportPdf(prepared.blob,prepared.filename);
      confirmAction(tr('PDF ready. Download started: ','PDF listo. Descarga iniciada: ')+prepared.filename);return;
    }
    // A prepared PDF can be shared directly in this click, before any await.
    if(action==='share'&&prepared){
      const file=new File([prepared.blob],prepared.filename,{type:'application/pdf'});
      if(navigator.share&&navigator.canShare?.({files:[file]})){
        try{
          await navigator.share({title:(report.querySelector('h1')?.textContent||'G&E Safety Report').trim(),files:[file]});
          confirmAction(tr('Sharing completed in the selected app.','Se completó la acción de compartir en la aplicación seleccionada.'));return;
        }catch(e){
          // Some browsers advertise file sharing but deny submission after
          // the asynchronous PDF build. Fall back to the same file; user cancellation
          // is handled separately and must not trigger an unexpected download.
          if(e?.name!=='NotAllowedError')throw e;
        }
      }
      downloadReportPdf(prepared.blob,prepared.filename);
      confirmAction(tr('PDF download started. Attach this file in your email or messaging app to share it.','Descarga del PDF iniciada. Adjunte este archivo en su correo o aplicación de mensajes para compartirlo.'));return;
    }
    prepared=await buildReportPdf(true);
    if(report!==document.querySelector('article.report')){
      if(preview&&!preview.closed)preview.close();
      return;
    }
    const {blob,filename}=prepared;
    if(action==='save'){
      if(nativeReportArchiveAvailable()&&prepared.localArchive){
        const opened=await openLocalReport(prepared.localArchive);
        confirmAction(opened?tr('Choose Save to Files and select your folder.','Seleccione Guardar en Archivos y elija su carpeta.'):
          tr('Save canceled.','Guardado cancelado.'));
        return;
      }
      if(saveDestination?.kind!=='picker'&&fileShareSupported(blob,filename,{nav:navigator,FileClass:File})){
        // Web Share on iOS needs a fresh user gesture; the completed PDF is now
        // cached so the next tap opens the actual Files/share selector.
        confirmAction(tr('PDF prepared. Tap “Save PDF now” to choose a folder.','PDF preparado. Pulse “Guardar PDF ahora” para elegir una carpeta.'));
        return;
      }
      const saved=await savePdfToDevice(blob,filename,{
        destination:saveDestination,win:window,nav:navigator,doc:document,download:downloadReportPdf
      });
      confirmAction(saved.kind==='saved'?tr('PDF saved in the selected folder.','PDF guardado en la carpeta seleccionada.'):
        saved.kind==='shared'?tr('Choose Save to Files and select your folder.','Seleccione Guardar en Archivos y elija su carpeta.'):
        tr('PDF download started. Your browser controls its download folder.','Descarga iniciada. Su navegador controla la carpeta de descargas.'));
      return;
    }
    // Browser user activation may expire during the first high-quality render.
    // A second tap uses the cached validated PDF synchronously.
    if(action==='download'){
      if(navigator.userActivation?.isActive!==false){
        downloadReportPdf(blob,filename);
        confirmAction(tr('PDF ready. Download started: ','PDF listo. Descarga iniciada: ')+filename);
        return;
      }
      confirmAction(tr('PDF ready. Tap “Download PDF” again to save the file.','PDF listo. Pulse “Descargar PDF” nuevamente para guardar el archivo.'));
      return;
    }
    if(action==='view'&&!readyFirstView&&(!preview||preview.closed)&&navigator.userActivation?.isActive!==false){
      downloadReportPdf(blob,filename);
      confirmAction(tr('PDF ready. The browser blocked the preview, so the download was started.','PDF listo. El navegador bloqueó la vista; se inició la descarga.'));return;
    }
    if(action==='view'&&(readyFirstView||!preview||preview.closed)){
      confirmAction(tr('PDF ready. Tap “View PDF now” to open it.','PDF listo. Pulse “Ver PDF ahora” para abrirlo.'));return;
    }
    if(action==='view'&&preview&&!preview.closed){
      const u=URL.createObjectURL(blob);
      try{preview.location.href=u}
      catch(e){
        URL.revokeObjectURL(u);
        if(!isJha)throw e;
        preview.close();downloadReportPdf(blob,filename);
        confirmAction(tr('PDF ready. The browser blocked the preview, so the download was started.','PDF listo. El navegador bloqueó la vista; se inició la descarga.'));return;
      }
      setTimeout(()=>URL.revokeObjectURL(u),120000);return;
    }
    if(action==='share'){
      const file=new File([blob],filename,{type:'application/pdf'});
      if(!navigator.share||!navigator.canShare?.({files:[file]})){
        if(navigator.userActivation?.isActive!==false){
          downloadReportPdf(blob,filename);
          confirmAction(tr('PDF download started. Attach this file in your email or messaging app to share it.','Descarga del PDF iniciada. Adjunte este archivo en su correo o aplicación de mensajes para compartirlo.'));
          return;
        }
        // After an asynchronous render, defer fallback download to a fresh tap.
        confirmAction(tr('PDF ready. Tap “Share PDF now” again to download it and attach the file.','PDF listo. Pulse “Compartir PDF ahora” nuevamente para descargarlo y adjuntarlo.'));return;
      }
      // Safari may expire activation during a long first render. Share immediately
      // when it is still valid; otherwise keep the prepared file for the next tap.
      if(navigator.userActivation?.isActive===true){
        try{
          await navigator.share({title:(report.querySelector('h1')?.textContent||'G&E Safety Report').trim(),files:[file]});
          confirmAction(tr('Sharing completed in the selected app.','Se completó la acción de compartir en la aplicación seleccionada.'));return;
        }catch(e){if(e?.name!=='NotAllowedError')throw e}
      }
      confirmAction(tr('PDF ready. Tap “Share PDF now” to choose an app.','PDF listo. Pulse “Compartir PDF ahora” para elegir una aplicación.'));return;
    }
    if(nativeReportArchiveAvailable()&&prepared.localArchive){
      confirmAction(tr('Saved in iPad Files: ','Guardado en Archivos del iPad: ')+prepared.localArchive.path);
    }else{
      downloadReportPdf(blob,filename);
      confirmAction(tr('PDF ready. Download started: ','PDF listo. Descarga iniciada: ')+filename);
    }
  }catch(e){
    metricOutcome=e?.name==='AbortError'?'cancelled':'failure';
    if(preview&&!preview.closed)preview.close();
    if(e?.name==='AbortError')confirmAction(tr('Sharing canceled.','Se canceló la acción de compartir.'));
    else {
      const labels={view:tr('View PDF','Ver PDF'),download:tr('Download PDF','Descargar PDF'),share:tr('Share PDF','Compartir PDF'),save:tr('Save PDF to…','Guardar PDF en…')};
      const label=labels[action]||tr('PDF action','acción del PDF');
      error(new Error(tr('The PDF could not be completed. Tap ','No se pudo completar el PDF. Pulsa ')+label+tr(' again to retry. Details: ',' otra vez para reintentarlo. Detalle: ')+(e?.message||String(e))));
    }
  }finally{
    finishMetric(metricOutcome);
    pdfActionBusy=false;
    if(button){button.disabled=false;button.innerHTML=original}
    if(action==='view'&&button&&report&&preparedReportPdf(report,true))button.textContent='◉ '+tr('View PDF now','Ver PDF ahora');
    const downloadButton=document.querySelector('.pdf-document-actions .pdf-download');
    if(downloadButton&&downloadButton!==button&&report&&preparedReportPdf(report,true))downloadButton.textContent='↓ '+tr('Download PDF','Descargar PDF');
    const shareButton=action==='share'&&button?button:document.querySelector('.pdf-share');
    if(shareButton&&report&&preparedReportPdf(report,true))shareButton.textContent='↗ '+tr('Share PDF now','Compartir PDF ahora');
  }
}
const DOMUS2_PROJECT_ID='cf784e8e-2367-4efc-bb9b-d5e4016fa115';
function shouldPrepareNewJha(report){
 const pending=state.newWalkPdf;
 if(!pending||state.page!=='safetyWalkReport'||
   pending.id!==state.detail||pending.projectId!==state.project||pending.userId!==state.profile?.id||
   report.dataset.jhaEvidenceMissing==='true')return false;
 delete state.newWalkPdf;
 return true;
}
function installReportDocumentActions(){
  const report=document.querySelector('article.report');if(!report)return;
  let bar=document.querySelector('.report-actions');
  if(!bar){bar=document.createElement('div');bar.className='report-actions';report.before(bar)}
  if(bar.dataset.pdfActions==='1')return;
  bar.dataset.pdfActions='1';
  const actions=document.createElement('div');actions.className='pdf-document-actions';
  // Use the same two export actions for every final report.
  actions.innerHTML='<button type="button" class="pdf-download">↓ '+tr('Download PDF','Descargar PDF')+'</button>'+
    '<button type="button" class="secondary pdf-share">↗ '+tr('Share PDF','Compartir PDF')+'</button>';
  bar.appendChild(actions);
  if(state.profile?.role==='admin'&&['report','safetyWalkReport'].includes(state.page)){
   const kind=state.page==='report'?'daily':'walk';
   const id=kind==='daily'?'daily-'+report.dataset.geReportDate:state.detail;
   const projectId=state.project,current=captureView();
   const title=report.querySelector('h1')?.textContent||tr('Daily Safety Report','Reporte diario de seguridad');
   const remove=document.createElement('button');
   remove.type='button';
   remove.className='report-compact-action report-compact-action--delete';
   remove.textContent=tr('Delete permanently','Borrar definitivamente');
   remove.onclick=async()=>{
    if(!current()||remove.disabled||pdfActionBusy||pendingReportPdfs.has(report))return;
    remove.disabled=true;
    const loading=report.dataset.loading;
    report.dataset.loading='true';
    actions.inert=true;
    try{
     await changeReportCenterTrash(db,{projectId,kind,id,title,action:'trash'});
     await permanentlyPurgeReportFromSupabase(db,{projectId,kind,id});
     if(current()){
      navigate('reportCenter');
      confirmAction(tr('Permanent deletion verified by Supabase.','Eliminación permanente confirmada por Supabase.'));
     }
    }catch(cause){if(current())error(cause)}
    finally{
     if(loading===undefined)delete report.dataset.loading;else report.dataset.loading=loading;
     remove.disabled=false;actions.inert=false;
    }
   };
   bar.appendChild(remove);
  }
  const prepareOnOpen=report.dataset?.toolKind==='toolbox'||(state.newWalkPdf&&shouldPrepareNewJha(report));
  {activeJhaPdfReport=report;attachJhaPdfActions(actions,report,{
    run:runPdfAction,
    warm:()=>ensurePdfExporter(),
    isCurrent:()=>document.querySelector('article.report')===report,
    scheduleIdle:task=>{if(report.dataset?.toolKind==='toolbox')setTimeout(task,0);else if(window.requestIdleCallback)window.requestIdleCallback(task,{timeout:1500});else setTimeout(task,250)},
    nextTurn:()=>new Promise(resolve=>setTimeout(resolve,0)),
    progressText:(page,total)=>tr('Preparing PDF… ','Preparando PDF… ')+page+'/'+total,
    prepare:prepareOnOpen?async()=>{
     const owner={project:state.project,user:state.profile?.id};
     const started=performance.now();
     const pdf=await buildReportPdf(true);
     if(report.classList.contains('ge-reference-jha'))recordJhaStage(owner,'pdf_ready',started);
     return pdf;
    }:null,
    statusText:{
     preparing:tr('Preparing the final PDF…','Preparando el PDF final…'),
     ready:tr('PDF ready','PDF listo'),
     retry:tr('The PDF could not be prepared. Use a PDF button to retry.','No se pudo preparar el PDF. Use un botón del PDF para reintentar.')
    }
  });}
}
const nativeAutoArchiveSeen=new WeakSet();
function scheduleNativePdfArchive(report){
  if(!nativeReportArchiveAvailable()||nativeAutoArchiveSeen.has(report)||report.dataset.jhaEvidenceMissing==='true')return;
  if(!currentReportIdentity(report))return; // no anonymous or sensitive medical bypass
  nativeAutoArchiveSeen.add(report);
  // Work only on the final report screen, after layout settles. Nothing changes
  // on Safari, desktop, or another module while a form is being filled out.
  setTimeout(()=>{
    const start=()=>{
      if(report!==document.querySelector('article.report')||pdfActionBusy||!state.session)return;
      buildReportPdf(true).catch(err=>console.warn('Background local report save failed',err));
    };
    if(typeof window.requestIdleCallback==='function')window.requestIdleCallback(start,{timeout:8000});
    else setTimeout(start,600);
  },2200);
}
const reportActionObserver=new MutationObserver(()=>{
  const report=document.querySelector('article.report');
  if(activeJhaPdfReport&&activeJhaPdfReport!==report){releaseJhaPdfResources(activeJhaPdfReport);activeJhaPdfReport=null}
  if(report){installReportDocumentActions();scheduleNativePdfArchive(report)}
});
reportActionObserver.observe(app,{childList:true,subtree:true});
let draftEvidenceSync=Promise.resolve();
function scheduleDraftEvidenceSync(){
 draftEvidenceSync=draftEvidenceSync.catch(()=>{}).then(()=>syncPendingDraftEvidence());
 void draftEvidenceSync.catch(()=>{});
}
function recordJhaStage({project,user},stage,started){
 try{void recordPerformanceMetric(db,{projectId:project,userId:user,page:'safetyWalk:'+stage,
  metric:'load',duration:performance.now()-started,attemptId:crypto.randomUUID()})}catch{}
}
async function syncPendingDraftEvidence(){
 if(globalThis.navigator?.onLine===false||!state.profile?.id||!state.projects.length)return;
 const userId=state.profile.id,allowed=new Set(state.projects.map(x=>x.id)),prefix='ge_draft_v1:'+userId+':';
 const completedDrafts=new Set();
 for(let i=0;i<localStorage.length;i++){
  const storageKey=localStorage.key(i);if(!storageKey?.startsWith(prefix))continue;
  const originalDraft=localStorage.getItem(storageKey);
  let record;try{record=JSON.parse(originalDraft||'{}')}catch{continue}
  const parts=storageKey.slice(prefix.length).split(':'),projectId=parts.shift(),type=parts.shift(),draftKey=parts.join(':');
  if(state.profile?.id!==userId)return;
  if(!allowed.has(projectId)||!record.payload?.__files)continue;
  // Stage uploaded changes separately. Never delete local originals before BOTH
  // cloud metadata and the updated local draft have been confirmed.
  const updated=JSON.parse(JSON.stringify(record)),uploaded=[];
  for(const [field,items] of Object.entries(record.payload.__files)){
   for(let index=0;index<(items||[]).length;index++){
    const item=items[index];if(!item?.localId)continue;
    try{
     const file=await getOfflineDraftFile(item.localId);if(!file)continue;
     const result=await db.storage.from('draft-evidence').upload(item.path,file,{contentType:item.type||file.type,upsert:true});
     if(result.error)continue;
     delete updated.payload.__files[field][index].localId;
     uploaded.push(item.localId);
    }catch{}
   }
  }
  if(!uploaded.length)continue;
  const context=storageKey.slice('ge_draft_v1:'.length);
  const previous=draftWrites.get(context)||Promise.resolve();
  const write=previous.catch(()=>{}).then(async()=>{
   // Recheck after any active form write. Finalization waits for this same
   // queue before removing draft metadata, so sync cannot recreate a draft.
   if(state.profile?.id!==userId||localStorage.getItem(storageKey)!==originalDraft)return false;
   const result=await db.from('form_drafts').upsert({
    user_id:userId,project_id:projectId,form_type:type,draft_key:draftKey,
    payload:updated.payload,status:'active',updated_at:updated.updated_at||new Date().toISOString()
   },{onConflict:'user_id,project_id,form_type,draft_key'});
   if(result.error||localStorage.getItem(storageKey)!==originalDraft)return false;
   localStorage.setItem(storageKey,JSON.stringify(updated));
   return true;
  });
  draftWrites.set(context,write);
  try{if(!await write)continue}
  catch{continue}
  finally{if(draftWrites.get(context)===write)draftWrites.delete(context)}
  completedDrafts.add(context);
  // Two stores now have the uploaded evidence paths. Cleanup is safe to retry
  // or skip; an orphaned local file is preferable to lost report evidence.
  const synced=new Set(uploaded);
  for(const files of draftFileState.values())for(const group of Object.values(files))for(const item of group||[]){
   if(synced.has(item.localId))delete item.localId;
  }
  await deleteOfflineDraftFiles(uploaded).catch(()=>{});
 }
 for(const form of document.querySelectorAll('form[data-auto-draft="true"]')){
  const context=formDraftKey(form,DRAFT_FORMS[form.id],operationalDraftKey(form));
  const files=draftFileState.get(context)||{};
  renderDraftFileBadges(form,files);
  if(form.id==='walk-form'&&completedDrafts.has(context)&&form.querySelector('.draft-save-status')?.dataset.kind==='local'&&
      !Object.values(files).some(group=>group.some(item=>item.localId)))setDraftStatus(form,'Draft synced','saved');
 }
}
function flushActiveDrafts(){
 const active=[...document.querySelectorAll('form[data-auto-draft="true"],form[data-auto-draft="initializing"]')];
 for(const form of active){const match=Object.entries(DRAFT_FORMS).find(([id])=>form.id===id);if(match){const [,type]=match,key=operationalDraftKey(form);persistDraft(form,type,key).catch(()=>{})}}
}
window.addEventListener('online',()=>{flushActiveDrafts();scheduleDraftEvidenceSync()});
function renderTrackedPage(){render()}
function navigate(page,detail=null,{replace=false,projectId=state.project}={}){safetyTools.stop();flushActiveDrafts();const projectChanged=projectId!==state.project;state.project=projectId;state.page=page;state.detail=detail;const entry={geSafety:true,page,detail,projectId};if(!restoringHistory){if(replace)history.replaceState(entry,'',location.href);else history.pushState(entry,'',location.href)}if(projectChanged)activateProjectObservations(projectId);if(typeof renderTrackedPage==='function')renderTrackedPage();else render()}
function switchProject(projectId){if(projectId===state.project||!state.projects.some(p=>p.id===projectId))return;persistSelectedProject(state.session?.user?.id,projectId);navigate('home',null,{replace:true,projectId});scheduleWeeklyTabletBackup()}
function restoreProjectHistory(h){safetyTools.stop();if(!state.session)return;if(h?.geSafety&&h.projectId===state.project&&state.projects.some(p=>p.id===state.project)){flushActiveDrafts();restoringHistory=true;try{state.page=h.page||'home';state.detail=h.detail||null;if(typeof renderTrackedPage==='function')renderTrackedPage();else render()}finally{restoringHistory=false}}else navigate('home',null,{replace:true})}
function back(){if(history.state?.geSafety&&state.page!=='home')history.back();else navigate('home',null,{replace:true})}
const aiWritingEnabled=()=>localStorage.getItem('ge_ai_writing')!=='off';
function aiWritingError(code,fallback){
 const messages={
  NOT_CONFIGURED:tr('AI writing is not connected yet. Your original text is unchanged.','La IA aún no está conectada. Tu texto original sigue intacto.'),
  PROVIDER_LIMIT:tr('Gemini usage limit reached. Try again later. Your original text is unchanged.','Se alcanzó el límite de Gemini. Inténtalo más tarde. Tu texto original sigue intacto.'),
  DAILY_LIMIT:tr('Daily writing limit reached. Try again tomorrow.','Se alcanzó el límite diario. Inténtalo mañana.'),
  AUTH_REQUIRED:tr('Sign in again to use AI writing.','Inicia sesión nuevamente para usar la IA.'),
  FORBIDDEN:tr('You do not have access to this project.','No tienes acceso a este proyecto.'),
  PROVIDER_ERROR:tr('The AI service could not generate a proposal. Try again later.','La IA no pudo generar una propuesta. Inténtalo más tarde.'),
  REQUEST_FAILED:tr('The writing assistant is temporarily unavailable. Your text is unchanged.','El asistente no está disponible temporalmente. Tu texto sigue intacto.'),
  SERVICE_UNAVAILABLE:tr('The writing assistant is temporarily unavailable. Your text is unchanged.','El asistente no está disponible temporalmente. Tu texto sigue intacto.'),
  INVALID_OUTPUT:tr('No complete proposal was returned. Your text is unchanged.','No se recibió una propuesta completa. Tu texto sigue intacto.')
 };
 return messages[code]||fallback||tr('The writing assistant is unavailable. Your text is unchanged.','El asistente no está disponible. Tu texto sigue intacto.');
}
async function openAiWritingReview(field,{action='improve_writing',sourceField=field}={}){
 if(!aiWritingEnabled()||!field.isConnected)return;
 if(document.querySelector('.ai-writing-review'))return;
 const original=field.value,sourceText=sourceField.value,correctionProposal=action==='suggest_observation_correction',project=state.project,scope=field.form?.id==='member-profile-form'?'profile':'project',context=field.dataset.aiContext||field.closest('label')?.childNodes?.[0]?.textContent?.trim()||field.name,aiLanguage='en',aiAction=field.form?.id==='st-toolbox-form'?'improve_toolbox':action;
 if(!sourceText.trim()){sourceField.focus();return error(tr('Write your note first, then choose Improve writing.','Primero escribe tu nota y después elige Mejorar redacción.'))}
 const maxLength=field.maxLength>0?Math.min(field.maxLength,3000):3000;
 if(sourceText.length>3000)return error(tr('Improve writing supports notes up to 3,000 characters. Shorten this note first; your text is unchanged.','Mejorar redacción admite notas de hasta 3,000 caracteres. Acorta la nota primero; tu texto sigue intacto.'));
 const dialog=document.createElement('dialog');dialog.className='ai-writing-review';
 dialog.innerHTML='<div class="ai-review-heading"><h2>'+(correctionProposal?tr('Review proposed corrective action','Revisar acción correctiva propuesta'):tr('Review writing proposal','Revisar propuesta de redacción'))+'</h2><button type="button" class="secondary ai-review-close" aria-label="'+tr('Close','Cerrar')+'">×</button></div><p>'+tr('Your original text stays unchanged until you choose Use proposal. Review the facts before accepting.','Tu texto original no cambia hasta que elijas Usar propuesta. Revisa los datos antes de aceptar.')+'</p><div class="ai-review-columns"><label>'+tr('Original text','Texto original')+'<textarea class="ai-original" readonly></textarea></label><label>'+tr('Editable proposal','Propuesta editable')+'<textarea class="ai-proposal" maxlength="'+maxLength+'" disabled></textarea></label></div><div class="ai-review-status" role="status" aria-live="polite">'+tr('Preparing proposal…','Preparando propuesta…')+'</div><div class="ai-review-actions"><button type="button" class="ai-review-use" disabled>'+tr('Use proposal','Usar propuesta')+'</button><button type="button" class="secondary ai-review-discard">'+tr('Discard','Descartar')+'</button></div>';
 dialog.querySelector('.ai-original').value=sourceText;
 const status=dialog.querySelector('.ai-review-status'),proposal=dialog.querySelector('.ai-proposal'),use=dialog.querySelector('.ai-review-use'),controller=new AbortController();
 const close=()=>{controller.abort();dialog.close()};
 dialog.querySelector('.ai-review-close').onclick=close;dialog.querySelector('.ai-review-discard').onclick=close;
 dialog.addEventListener('close',()=>{controller.abort();dialog.remove();if(field.isConnected)field.focus()},{once:true});
 dialog.addEventListener('cancel',()=>controller.abort());
 use.onclick=()=>{
  if(!field.isConnected||(scope==='project'&&state.project!==project)||field.value!==original||!sourceField.isConnected||sourceField.value!==sourceText){status.textContent=tr('Your note changed while this proposal was prepared. Close this window and generate a new proposal.','Tu nota cambió mientras se preparaba la propuesta. Cierra esta ventana y genera otra.');use.disabled=true;return}
  if(!proposal.value.trim()){proposal.focus();return}
  if(proposal.value.length>maxLength){status.textContent=tr('The proposal exceeds this field’s character limit. Shorten it before accepting.','La propuesta supera el límite de caracteres. Acórtala antes de aceptarla.');proposal.focus();return}
  if(field.dataset.aiOriginal===undefined)field.dataset.aiOriginal=original;
  field.value=proposal.value;field.dispatchEvent(new Event('input',{bubbles:true}));close();
 };
 document.body.appendChild(dialog);dialog.showModal();
 const timeout=setTimeout(()=>controller.abort(),30000);
 try{
  const session=await db.auth.getSession();const token=session.data?.session?.access_token;
  if(!token)throw Error(aiWritingError('AUTH_REQUIRED'));
  const response=await fetch(url+'/functions/v1/improve-writing',{method:'POST',headers:{Authorization:'Bearer '+token,apikey:key,'Content-Type':'application/json'},signal:controller.signal,body:JSON.stringify({action:aiAction,text:sourceText,project_id:project,scope,max_length:maxLength,context,language:aiLanguage})});
  const result=await response.json().catch(()=>{throw Error(aiWritingError('REQUEST_FAILED'))});
  if(!response.ok)throw Error(aiWritingError(result.code,result.error));
  if(!dialog.isConnected)return;
  if(typeof result.proposal!=='string'||!result.proposal.trim()||result.proposal.length>maxLength)throw Error(aiWritingError('INVALID_OUTPUT'));
  proposal.value=result.proposal;proposal.disabled=false;use.disabled=false;status.textContent=tr('Review and edit the proposal, then accept or discard it.','Revisa y edita la propuesta; después acéptala o descártala.');
 }catch(err){if(dialog.isConnected)status.textContent=err?.name==='AbortError'?tr('The request timed out. Your original text is unchanged.','La solicitud agotó el tiempo de espera. Tu texto original sigue intacto.'):err instanceof TypeError?aiWritingError('REQUEST_FAILED'):err?.message||aiWritingError('')}
 finally{clearTimeout(timeout)}
}
function installAiWritingTools(){
 if(!state.session||!aiWritingEnabled())return;
 const fields=document.querySelectorAll('form textarea[name]:not([data-ai-skip]):not([readonly]):not([disabled]),form input[data-ai-writing][name]:not([readonly]):not([disabled])');
 fields.forEach(field=>{
  if(field.dataset.aiTools)return;field.dataset.aiTools='true';
  const tools=document.createElement('div');tools.className='ai-writing-tools';
  tools.innerHTML='<button type="button" class="secondary ai-improve">'+tr('Improve writing','Mejorar redacción')+'</button><button type="button" class="secondary ai-restore" disabled>'+tr('Restore original','Restaurar original')+'</button>';
  field.insertAdjacentElement('afterend',tools);
  const restore=tools.querySelector('.ai-restore'),sync=()=>restore.disabled=field.dataset.aiOriginal===undefined;
  tools.querySelector('.ai-improve').onclick=()=>openAiWritingReview(field,field.form?.id==='observation'&&field.name==='description'?{action:'improve_observation'}:{});
  restore.onclick=()=>{if(field.dataset.aiOriginal===undefined)return;field.value=field.dataset.aiOriginal;delete field.dataset.aiOriginal;field.dispatchEvent(new Event('input',{bubbles:true}));field.focus()};
  field.addEventListener('input',sync);field.addEventListener('change',sync);
  if(field.form&&!field.form.dataset.aiResetBound){const form=field.form;form.dataset.aiResetBound='true';form.addEventListener('reset',event=>{queueMicrotask(()=>{if(event.defaultPrevented)return;for(const note of form.querySelectorAll('[data-ai-tools]')){delete note.dataset.aiOriginal;note.dispatchEvent(new Event('change',{bubbles:true}))}})})}
  sync();
 });
}
// Detect new note fields when a checklist or form is rebuilt.
const aiWritingObserver=new MutationObserver(records=>{
 if(records.some(record=>[...record.addedNodes].some(node=>node.nodeType===1&&(node.matches('textarea[name],input[data-ai-writing][name]')||node.querySelector('textarea[name],input[data-ai-writing][name]')))))queueMicrotask(installAiWritingTools);
});
aiWritingObserver.observe(app,{childList:true,subtree:true});
async function refreshAiWritingStatus(node){
 try{
  const result=await db.functions.invoke('improve-writing',{body:{action:'status'}});
  if(!node.isConnected)return;
  node.textContent=result.error?tr('Connection could not be checked.','No se pudo comprobar la conexión.'):result.data?.ready?tr('Gemini key configured. Generate a proposal to test the service.','Clave de Gemini configurada. Genera una propuesta para comprobar el servicio.'):tr('Pending connection: an administrator must configure Gemini.','Conexión pendiente: un administrador debe configurar Gemini.');
 }catch{if(node.isConnected)node.textContent=tr('Connection could not be checked.','No se pudo comprobar la conexión.')}
}

function installFormSubmissionGuards(){
 for(const form of document.querySelectorAll('form')){
  if(!form.onsubmit||form.dataset.submitGuard==='true')continue;
  const submit=form.onsubmit;form.dataset.submitGuard='true';
  form.onsubmit=async event=>{
   event.preventDefault();if(form.dataset.operationBusy==='true')return;
   if(typeof form.checkValidity==='function'&&!form.checkValidity()){
    form.reportValidity?.();form.querySelector(':invalid')?.focus?.();return;
   }
   form.dataset.operationBusy='true';const buttons=[...form.querySelectorAll('button[type="submit"],button:not([type]),input[type="submit"]')],disabled=buttons.map(button=>button.disabled);
   buttons.forEach(button=>button.disabled=true);
   try{await submit.call(form,event)}catch(err){if(form.isConnected)error(err)}
   finally{delete form.dataset.operationBusy;buttons.forEach((button,i)=>button.disabled=disabled[i])}
  };
 }
}
const unreadNotificationRequests=createExpiringRequestCache({ttl:8000,limit:2});
function frame(body){app.innerHTML=`<header><div class="brand"><img src="/ge-logo.png" alt="G&E Florida Contractors"><span>G&E ONE <small>SAFETY DEPARTMENT</small></span></div><nav>${state.session&&state.page!=='home'?'<button id="global-back" class="home-nav" aria-label="'+tr('Back','Atrás')+'">← <span>'+tr('Back','Atrás')+'</span></button><button id="global-home" class="home-nav" aria-label="'+tr('Home','Inicio')+'">⌂ <span>'+tr('Home','Inicio')+'</span></button>':''}${state.session?'<button id="notification-menu" class="notification-menu" type="button" aria-label="'+tr('Notifications','Notificaciones')+'" title="'+tr('Notifications','Notificaciones')+'"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"></path><path d="M10 21h4"></path></svg><span id="notification-count" aria-hidden="true"></span></button>':''}</nav></header><div id="message" role="alert"></div><main>${body}</main>${state.session&&state.page!=='home'?'<div class="device-back-bar"><button id="mobile-global-back" class="mobile-nav-button mobile-back-button" aria-label="'+tr('Back','Atrás')+'"><span>←</span><small>'+tr('Back','Atrás')+'</small></button><button id="mobile-global-home" class="mobile-nav-button mobile-home-button" aria-label="'+tr('Home','Inicio')+'"><span>⌂</span><small>'+tr('Home','Inicio')+'</small></button></div>':''}`;mountDesktopNavigation({doc:document,authenticated:!!state.session&&!!state.profile,page:state.page,lang:state.lang,role:state.profile?.role||'',go:(target)=>target==='toolboxTalk'?navigate('safetyTool','toolbox'):navigate(target)});mountDesktopCommand({doc:document,authenticated:!!state.session&&!!state.profile,lang:state.lang,projectId:state.project,projects:state.projects,observations:state.observations,go:(target)=>navigate(target)});decorateMobileFrame({doc:document,mobile:mobileExperience,tr,invitation:state.acceptingInvitation});mountAppearanceSettings({doc:document,appearance:appearanceTheme,tr,invitation:state.acceptingInvitation});const mb=document.querySelector('#mobile-global-back'),mh=document.querySelector('#mobile-global-home');if(mb)mb.onclick=back;if(mh)mh.onclick=()=>navigate('home');if(state.session){const nm=document.querySelector('#notification-menu');if(nm){nm.onclick=()=>navigate('notifications');(()=>{const userId=state.session.user.id;unreadNotificationRequests.get(userId,()=>db.from('notifications').select('id',{count:'exact',head:true}).is('read_at',null)).then(({count})=>{if(state.session?.user?.id!==userId)return;const el=document.querySelector('#notification-count');if(el&&count){el.textContent=count>99?'99+':String(count);el.classList.add('show');const button=el.closest('#notification-menu');if(button){button.classList.add('has-unread');button.setAttribute('aria-label',tr('Notifications','Notificaciones')+' — '+count+' '+tr('unread','sin leer'))}}}).catch(()=>{})})()}const b=document.querySelector('#global-back');if(b)b.onclick=back;const h=document.querySelector('#global-home');if(h)h.onclick=()=>navigate('home');}queueMicrotask(()=>{displayImageCache.collect(new Set([...document.querySelectorAll('img')].map(img=>img.src)));activateOperationalDrafts();installFormSubmissionGuards();installAiWritingTools()})}
function splash(){sessionStorage.setItem('ge_splash_seen','1');app.innerHTML=`<section class="ge-splash"><div class="splash-overlay"></div><div class="splash-brand"><img src="/ge-logo.png" alt="G&E Florida Contractors"><h1>SAFETY DEPARTMENT</h1><p>PEOPLE &nbsp; | &nbsp; SAFETY &nbsp; | &nbsp; RESULTS</p></div><div class="splash-bottom"><strong>${tr('BUILDING A SAFER TOMORROW','CONSTRUYENDO UN MAÑANA MÁS SEGURO')}</strong><span>G&E SAFETY • v1.0</span></div></section>`;setTimeout(()=>{if(!state.session)login()},1350)}
let renderRevision=0;
function captureView(){const revision=renderRevision,user=state.session?.user?.id,project=state.project,page=state.page,detail=state.detail;return ()=>revision===renderRevision&&user===state.session?.user?.id&&project===state.project&&page===state.page&&detail===state.detail}
function render(){renderRevision++;const current=captureView();try{const result=renderPage();if(result?.then)return result.catch(e=>{if(current())renderRecovery(e)});return result}catch(e){if(current())renderRecovery(e)}}
function renderPageWithLoading(load,label){
 const current=captureView();
 frame(`<section class="card page-loading" role="status" aria-live="polite" aria-busy="true"><span class="page-loading-indicator" aria-hidden="true"></span><span>${esc(label)}</span></section>`);
 const loading=document.querySelector('#app > main .page-loading');
 requestAnimationFrame(async()=>{
  if(!current())return;
  try{
   await load();
   if(current()&&loading?.isConnected)renderRecovery(new Error(tr('This page could not finish loading.','Esta página no terminó de cargar.')));
  }catch(cause){
   if(current())renderRecovery(cause);
  }
 });
}
function restrictedReportCreation(){
 frame(`<section class="card" role="alert"><h1>Access restricted</h1><p>Your role can only open existing reports for this module from Report Center.</p><button type="button" id="report-access-center">Open Report Center</button></section>`);
 document.querySelector('#report-access-center').onclick=()=>navigate('reportCenter');
}
function renderPage(){if(!db)return frame(`<section class="card"><h1>${tr('Setup required','Configuración necesaria')}</h1><p>${tr('Create a Supabase project and copy .env.example to .env with its URL and publishable key.','Cree un proyecto de Supabase y copie .env.example a .env con la URL y clave pública.')}</p></section>`);if(!state.session){if(!sessionStorage.getItem('ge_splash_seen'))return splash();return login();}if(state.page==='setPassword')return setPassword();if(state.page==='profile')return profilePage();if(!state.profile)return frame(`<section class="card"><h1>${tr('Access pending','Acceso pendiente')}</h1><p>${tr('An administrator must approve your account and assign a jobsite and role.','Un administrador debe aprobar su cuenta y asignarle un jobsite y un rol.')}</p></section>`);startAppPresence();if(!state.projects.length&&state.profile.role==='safety_director'&&state.page==='home')state.page='projectAccess';if(!state.projects.length&&!['admin','safety_director'].includes(state.profile.role))return frame(`<section class="card"><h1>${tr('Waiting for project access','Esperando acceso al proyecto')}</h1><p>${tr('Your account can access the app after an administrator approves your role and jobsite.','Podrás acceder al app cuando un administrador apruebe tu rol y jobsite.')}</p></section>`);if(['safetyTool','safetyToolForm','safetyToolReport'].includes(state.page)&&isAdminOnlyTool(state.detail)&&!canAccessAdminOnlyPage(state.profile.role,'admin'))return restrictedAdminAccess();if(state.page==='safetyTool')return safetyTools.list(state.detail);if(state.page==='safetyToolForm')return safetyTools.form(state.detail);if(state.page==='safetyToolReport')return renderPageWithLoading(async()=>{
  const current=captureView();
  const id=state.detail;
  void ensurePdfExporter().catch(()=>{});
  try{await safetyTools.report(id)}catch(cause){
   if(!current())return;
   frame(`<section class="card"><h1>${tr('Could not open saved report','No se pudo abrir el reporte guardado')}</h1><p>${esc(cause?.message||tr('Check your connection and retry.','Revise su conexión y vuelva a intentar.'))}</p><button id="retry-safety-report" type="button">${tr('Retry report','Reintentar reporte')}</button></section>`);
   document.querySelector('#retry-safety-report').onclick=()=>{if(current())render()};
   return;
  }
  // Medical follow-ups live in a confidential table and previously produced PDF
  // only when a user tapped Export. Generate once when the report opens if the
  // Admin has approved Dropbox automatic delivery.
  if(!current())return;
  const medical=document.querySelector('article.report[data-tool-kind="medical_followup"]');
  if(!medical||!state.project||!medical.dataset.medicalFollowupId)return;
  try{
    const status=await medicalDropboxStatus(db,{projectId:state.project,followupId:medical.dataset.medicalFollowupId});
    if(status.enabled&&!status.queued&&current())await buildReportPdf(true);
  }catch(err){
    console.warn('Confidential medical PDF Dropbox generation deferred',err);
    if(current())confirmAction(tr('Medical report saved. Automatic Dropbox copy could not be verified; reopen the report to retry.','Reporte médico guardado. No se pudo verificar la copia automática en Dropbox; vuelve a abrir el reporte para reintentar.'),'error');
  }
 },tr('Loading report…','Cargando reporte…'));if(state.page==='notifications')return renderPageWithLoading(notificationsPage,tr('Loading notifications…','Cargando notificaciones…'));if(state.page==='projectAccess')return renderPageWithLoading(()=>renderProjectAccess({db,state,frame,tr,esc,captureView,load,navigate,confirmAction,error,documentRef:document,windowRef:window}),tr('Loading projects and team…','Cargando proyectos y equipo…'));if(state.page==='admin'||state.page==='manageProjects'){if(!canAccessAdminOnlyPage(state.profile.role,state.page))return restrictedAdminAccess();return renderPageWithLoading(admin,tr('Loading administration…','Cargando administración…'));}if(state.page==='team')return team();if(state.page==='safetyOrientationReport')return renderPageWithLoading(()=>registeredSafetyOrientationReportView(state.detail),tr('Loading final orientation report…','Cargando reporte final de orientación…'));if(state.page==='quickOrientation')return quickSafetyOrientation();if(state.page==='quickOrientationReport')return renderPageWithLoading(()=>quickSafetyOrientationReportView(state.detail),tr('Loading report…','Cargando reporte…'));if(state.page==='observations')return observationsList();if(state.page==='corrections')return correctionsList();if(state.page==='cloudBackup')return renderPageWithLoading(cloudBackup,tr('Loading backup center…','Cargando centro de respaldos…'));if(['equipmentInspection','incident'].includes(state.page)&&!['admin','safety_director','safety','supervisor'].includes(state.profile.role))return restrictedReportCreation();if(state.page==='equipmentInspection')return equipmentInspection();if(state.page==='equipmentInspectionReport')return renderPageWithLoading(equipmentInspectionReport,tr('Loading inspection report…','Cargando reporte de inspección…'));if(state.page==='helpCenter')return helpCenterPage({frame,tr,esc,session:state.session,lang:state.lang});if(state.page==='inventory')return renderPageWithLoading(inventoryPage,tr('Loading inventory…','Cargando inventario…'));if(state.page==='inventoryReport')return renderPageWithLoading(inventoryReport,tr('Loading inventory report…','Cargando reporte de inventario…'));if(state.page==='incident')return incidentReportForm();if(state.page==='incidentReport')return renderPageWithLoading(incidentReportView,tr('Loading incident report…','Cargando reporte de incidente…'));if(state.page==='discipline')return renderPageWithLoading(discipline,tr('Loading discipline records…','Cargando registros disciplinarios…'));if(state.page==='disciplineReport')return disciplineReport();if(state.page==='safetyWalk')return safetyWalk();if(state.page==='safetyWalkReport')return renderPageWithLoading(safetyWalkReport,tr('Loading JHA report…','Cargando reporte JHA…'));if(state.page==='observationReport')return renderPageWithLoading(observationReport,tr('Loading observation…','Cargando observación…'));if(state.page==='detail')return renderPageWithLoading(()=>detail(state.observationViewReceipt),tr('Loading observation details…','Cargando detalles de la observación…'));if(state.page==='new')return renderPageWithLoading(newObservation,tr('Loading new observation…','Cargando nueva observación…'));if(state.page==='reportCenter')return renderPageWithLoading(reportCenter,tr('Loading report center…','Cargando centro de reportes…'));if(state.page==='report')return renderPageWithLoading(openDailyReport,tr('Loading daily report…','Cargando reporte diario…'));home()}
async function notificationsPage(){const viewCurrent=captureView();const q=await db.from('notifications').select('id,project_id,observation_id,type,title,message,priority,read_at,created_at').order('created_at',{ascending:false}).limit(100);if(!viewCurrent())return;if(q.error)return error(q.error);const rows=q.data||[],unread=rows.filter(x=>!x.read_at).length;if(!viewCurrent())return;frame(`<section class="notifications-shell"><div class="section-heading"><div><h1>🔔 ${tr('Notifications','Notificaciones')}</h1><p>${tr('Safety actions requiring your attention and follow-up.','Acciones de Safety que requieren su atención y seguimiento.')}</p></div>${unread?`<button class="secondary" id="mark-all">${tr('Mark all read','Marcar todas leídas')}</button>`:''}</div><div class="notification-summary"><strong>${unread}</strong><span>${tr('Unread','Sin leer')}</span></div><div class="notification-list">${rows.length?rows.map(n=>`<button class="notification-card ${n.read_at?'read':'unread'} ${esc(n.priority)}" data-id="${n.id}" data-observation="${n.observation_id||''}" data-project="${n.project_id||''}" data-type="${esc(n.type)}"><div class="notification-icon">${n.type==='observation_reminder'?'⏱':'⚠'}</div><div><div class="notification-card-head"><strong>${esc(n.title)}</strong><time>${esc(fmt(n.created_at))}</time></div><p>${esc(n.message)}</p><small>${n.type==='observation_reminder'?tr('24-hour follow-up reminder','Recordatorio de seguimiento de 24 horas'):tr('Daily safety update','Actualización diaria de Safety')}</small></div></button>`).join(''):`<div class="empty-state"><strong>${tr('No notifications','No hay notificaciones')}</strong><p>${tr('You are up to date.','Está al día.')}</p></div>`}</div></section>`);document.querySelectorAll('.notification-card').forEach(el=>el.onclick=async()=>{const marked=await db.from('notifications').update({read_at:new Date().toISOString()}).eq('id',el.dataset.id);if(!viewCurrent())return;if(marked.error)return error(marked.error);unreadNotificationRequests.invalidate(state.session?.user?.id);if(state.projects.some(p=>p.id===el.dataset.project))state.project=el.dataset.project;if(el.dataset.observation)navigate('detail',el.dataset.observation);else if(el.dataset.type==='incident_alert')navigate('reportCenter');else navigate('observations')});const all=document.querySelector('#mark-all');if(all)all.onclick=async()=>{const r=await db.from('notifications').update({read_at:new Date().toISOString()}).is('read_at',null);if(!viewCurrent())return;if(r.error)return error(r.error);unreadNotificationRequests.invalidate(state.session?.user?.id);render()}}

function login(mode='signIn'){const signup=mode==='signUp';app.innerHTML=`<div class="auth-experience"><section class="auth-panel"><div class="auth-brand"><img src="/ge-logo.png" alt="G&E Florida Contractors"><strong>G&E SAFETY DEPARTMENT</strong><span>PEOPLE &nbsp; | &nbsp; SAFETY &nbsp; | &nbsp; RESULTS</span></div><div class="auth-copy"><h1>${signup?tr('Create Account','Crear Cuenta'):tr('Sign In','Iniciar Sesión')}</h1><p>${tr('Access your G&E Safety account','Accede a tu cuenta de G&E Safety')}</p></div><div id="message" role="alert"></div><form id="login" class="auth-form">${signup?`<label>${tr('Full name','Nombre completo')}<input name="name" required autocomplete="name" placeholder="${tr('Full name','Nombre completo')}"></label>`:''}<label>${tr('Email Address','Correo electrónico')}<input type="email" name="email" required autocomplete="email" placeholder="name@example.com"></label><label>${tr('Password','Contraseña')}<div class="password-field"><input id="auth-password" type="password" name="password" required minlength="8" autocomplete="${signup?'new-password':'current-password'}" placeholder="••••••••"><button type="button" id="toggle-password" aria-label="${tr('Show password','Mostrar contraseña')}">◉</button></div></label>${!signup?`<button type="button" class="auth-forgot" id="forgot">${tr('Forgot Password?','¿Olvidaste tu contraseña?')}</button>`:''}<button class="auth-submit">${signup?tr('Create Account','Crear Cuenta'):tr('Sign In','Entrar')}</button></form><div class="auth-switch"><span>${signup?tr('Already have an account?','¿Ya tienes una cuenta?'):tr('Admin approval required','Acceso exclusivo de la compañía')}</span><button id="mode">${signup?tr('Sign In','Entrar'):tr('Create Account','Crear Cuenta')}</button></div><div class="auth-footer">SAFE PEOPLE &nbsp; • &nbsp; STRONG PROJECTS &nbsp; • &nbsp; BRIGHTER TOMORROW</div></section><aside class="auth-visual"><div class="auth-visual-shade"></div><img src="/ge-logo.png" alt="" aria-hidden="true"><div><small>G&E FLORIDA CONTRACTORS</small><h2>${tr('Building a Safer Tomorrow','Construyendo un Mañana Más Seguro')}</h2><p>${tr('Professional construction safety management, field reporting and accountability.','Gestión profesional de seguridad, reportes de campo y responsabilidad.')}</p></div></aside></div>`;document.querySelector('#mode').onclick=()=>login(signup?'signIn':'signUp');if(!signup)document.querySelector('#forgot').onclick=()=>forgotPassword();const tp=document.querySelector('#toggle-password');if(tp)tp.onclick=()=>{const p=document.querySelector('#auth-password');p.type=p.type==='password'?'text':'password'};document.querySelector('#login').onsubmit=async e=>{e.preventDefault();const form=e.currentTarget;if(form.dataset.authBusy==='true')return;form.dataset.authBusy='true';const button=form.querySelector('.auth-submit'),originalLabel=button?.textContent;if(button){button.disabled=true;button.setAttribute('aria-busy','true');button.textContent=tr('Signing in…','Iniciando sesión…')}try{const f=new FormData(form);const email=signup?normalizeMemberEmail(f.get('email')):String(f.get('email')).trim();const password=String(f.get('password'));if(signup&&!email)return error(tr('Enter a valid email address.','Ingrese un correo electrónico válido.'));const result=signup?await db.auth.signUp({email,password,options:{data:{name:String(f.get('name')).trim()}}}):await db.auth.signInWithPassword({email,password});if(result.error)return error(result.error);if(signup&&!result.data.session){frame(`<section class="card narrow"><h1>${tr('Check your email','Revisa tu correo')}</h1><p>${tr('Confirm your email, then return to sign in.','Confirma tu correo y vuelve a iniciar sesión.')}</p><button id="back-login">${tr('Sign in','Entrar')}</button></section>`);document.querySelector('#back-login').onclick=()=>login()}}catch(err){error(err)}finally{delete form.dataset.authBusy;if(button){button.disabled=false;button.removeAttribute('aria-busy');button.textContent=originalLabel||tr('Sign In','Iniciar Sesión')}}} }
function forgotPassword(){frame(`<section class="card narrow"><h1>${tr('Reset password','Restablecer contraseña')}</h1><form id="reset"><label>${tr('Email address','Correo electrónico')}<input type="email" name="email" required></label><button>${tr('Send recovery link','Enviar enlace')}</button></form><p><button class="secondary" id="back-login">${tr('Back to sign in','Volver a entrar')}</button></p></section>`);document.querySelector('#back-login').onclick=()=>login();document.querySelector('#reset').onsubmit=async e=>{e.preventDefault();const email=String(new FormData(e.target).get('email')).trim();const {error:err}=await db.auth.resetPasswordForEmail(email,{redirectTo:window.location.origin});if(err)return error(err);frame(`<section class="card narrow"><h1>${tr('Check your email','Revisa tu correo')}</h1><p>${tr('If this account exists, a recovery link was sent.','Si la cuenta existe, se envió un enlace de recuperación.')}</p></section>`)}}
const displayImageCache=createImageCache(),queueImageDownload=createTaskQueue(4);let imageCacheUser=null;
async function signedDisplayImage(bucket,path,expires=3600){
 if(!path)return '';const user=state.session?.user?.id||'guest';if(imageCacheUser!==user){displayImageCache.reset();imageCacheUser=user}
 return displayImageCache.get(`${user}:${bucket}:${path}`,()=>queueImageDownload(()=>downloadDisplayImage(bucket,path,expires)),Math.min(300000,Math.max(1000,(expires-30)*1000)));
}
async function downloadDisplayImage(bucket,path,expires=3600){
 if(!path)return '';
 const downloaded=await db.storage.from(bucket).download(path);
 if(!downloaded.error&&downloaded.data?.size){
  let blob=downloaded.data;
  if(/\.hei[cf](?:$|\?)/i.test(path)){
   try{
    await ensureHeicConverter();
    const converted=await window.heic2any({blob,toType:'image/jpeg',quality:.9});
    blob=Array.isArray(converted)?converted[0]:converted;
   }catch{}
  }
  if(bucket==='daily-safety-walks')blob=await optimizeJhaPhoto(blob);
  return URL.createObjectURL(blob);
 }
 const signed=await db.storage.from(bucket).createSignedUrl(path,expires);
 if(signed.error||!signed.data?.signedUrl)return '';
 const raw=signed.data.signedUrl;
 if(!/\.hei[cf](?:$|\?)/i.test(path))return raw;
 try{
  await ensureHeicConverter();
  const response=await fetch(raw);if(!response.ok)throw new Error('image fetch failed');
  const source=await response.blob(),converted=await window.heic2any({blob:source,toType:'image/jpeg',quality:.9});
  const jpeg=Array.isArray(converted)?converted[0]:converted;
  return URL.createObjectURL(jpeg);
 }catch{return raw}
}
async function profileAvatarUrl(path){return signedDisplayImage('profile-avatars',path,3600)}
async function cropProfilePhoto(file){
 const url=URL.createObjectURL(file),img=new Image();await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=e=>{URL.revokeObjectURL(url);reject(e)};img.src=url});
 return await new Promise(resolve=>{let zoom=1,ox=0,oy=0,drag=false,sx=0,sy=0;
  const overlay=document.createElement('div');overlay.className='profile-crop-overlay';
  overlay.innerHTML=`<div class="profile-crop-card"><div class="profile-crop-head"><div><strong>${tr('Adjust profile photo','Ajustar foto de perfil')}</strong><small>${tr('Move and zoom until the photo fits the circle.','Mueve y acerca hasta que la foto encaje en el círculo.')}</small></div><button type="button" id="crop-close">×</button></div><div class="profile-crop-stage"><canvas id="profile-crop-canvas" width="640" height="640"></canvas><div class="profile-crop-ring"></div></div><label class="profile-crop-zoom">${tr('Zoom','Zoom')}<input id="profile-crop-range" type="range" min="1" max="3" step=".01" value="1"></label><div class="profile-crop-actions"><button type="button" class="secondary" id="crop-cancel">${tr('Cancel','Cancelar')}</button><button type="button" id="crop-save">${tr('Use this photo','Usar esta foto')}</button></div></div>`;
  document.body.appendChild(overlay);const canvas=overlay.querySelector('canvas'),ctx=canvas.getContext('2d'),range=overlay.querySelector('#profile-crop-range');
  const base=Math.max(canvas.width/img.width,canvas.height/img.height);
  const clamp=()=>{const w=img.width*base*zoom,h=img.height*base*zoom;ox=Math.min(Math.max(ox,(canvas.width-w)/2),(w-canvas.width)/2);oy=Math.min(Math.max(oy,(canvas.height-h)/2),(h-canvas.height)/2)};
  const draw=()=>{clamp();ctx.clearRect(0,0,640,640);const w=img.width*base*zoom,h=img.height*base*zoom;ctx.drawImage(img,(640-w)/2+ox,(640-h)/2+oy,w,h)};
  const point=e=>{const r=canvas.getBoundingClientRect(),t=e.touches?.[0]||e;return{x:(t.clientX-r.left)*640/r.width,y:(t.clientY-r.top)*640/r.height}};
  const start=e=>{drag=true;const p=point(e);sx=p.x-ox;sy=p.y-oy;e.preventDefault()},move=e=>{if(!drag)return;const p=point(e);ox=p.x-sx;oy=p.y-sy;draw();e.preventDefault()},end=()=>drag=false;
  canvas.addEventListener('pointerdown',start);window.addEventListener('pointermove',move);window.addEventListener('pointerup',end);
  range.oninput=()=>{zoom=Number(range.value);draw()};draw();
  let finished=false;const finish=v=>{if(finished)return;finished=true;window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',end);canvas.removeEventListener('pointerdown',start);URL.revokeObjectURL(url);overlay.remove();resolve(v)};
  overlay.querySelector('#crop-close').onclick=()=>finish(null);overlay.querySelector('#crop-cancel').onclick=()=>finish(null);
  overlay.querySelector('#crop-save').onclick=()=>canvas.toBlob(blob=>finish(blob?new File([blob],'profile-photo.jpg',{type:'image/jpeg',lastModified:Date.now()}):null),'image/jpeg',.92);
 });
}
async function profilePage(){const viewCurrent=captureView();
 const p=state.profile||{},avatar=await profileAvatarUrl(p.avatar_path);if(!viewCurrent())return;
 const first=p.first_name||String(p.name||'').trim().split(/\s+/)[0]||'',last=p.last_name||String(p.name||'').trim().split(/\s+/).slice(1).join(' ');
 const full=[first,last].filter(Boolean).join(' ')||p.name||tr('My Profile','Mi Perfil'),initials=full.split(/\s+/).map(x=>x[0]).join('').slice(0,2).toUpperCase();
 const jobsite=state.projects.find(x=>x.id===p.jobsite_id);
 if(!viewCurrent())return;frame(`<section class="profile-shell"><div class="profile-card profile-card-pro"><header class="profile-pro-head"><div class="profile-avatar-wrap"><div id="profile-avatar-large" class="profile-avatar-large"></div><label class="profile-photo-button">📷 <span>${tr('Change photo','Cambiar foto')}</span><input id="profile-photo" type="file" accept="image/*,.heic,.heif,.tif,.tiff" hidden></label></div><div class="profile-info"><small>${tr('TEAM MEMBER PROFILE','PERFIL DEL INTEGRANTE')}</small><h1>${esc(full)}</h1><p>${esc(p.email||state.session?.user?.email||'')}</p><span>${esc((p.role||'worker').replaceAll('_',' '))}</span></div></header><form id="member-profile-form" class="profile-form"><div class="profile-form-grid"><label>${tr('First name','Nombre')}<input name="first_name" maxlength="60" required value="${esc(first)}"></label><label>${tr('Last name','Apellido')}<input name="last_name" maxlength="80" required value="${esc(last)}"></label><label>${tr('Position / Job title','Cargo / Posición')}<input name="position" maxlength="100" required value="${esc(p.position||'')}" placeholder="${tr('Example: Safety Coordinator','Ejemplo: Safety Coordinator')}"></label><label>${tr('Mobile phone','Teléfono móvil')}<input name="phone" type="tel" inputmode="tel" maxlength="20" value="${esc(p.phone||'')}" placeholder="+1 305 555 0123"></label><label>${tr('Primary Jobsite','Jobsite principal')}<select name="jobsite_id" required><option value="">${tr('Select jobsite','Seleccionar jobsite')}</option>${state.projects.map(x=>`<option value="${esc(x.id)}" ${x.id===p.jobsite_id?'selected':''}>${esc(x.name)}</option>`).join('')}</select></label></div><label class="profile-bio-label">${tr('About me','Acerca de mí')}<textarea name="bio" maxlength="500" placeholder="${tr('Write a short professional description about yourself, your experience or safety responsibilities.','Escribe una breve descripción profesional sobre ti, tu experiencia o responsabilidades de seguridad.')}">${esc(p.bio||'')}</textarea><small>${tr('Maximum 500 characters.','Máximo 500 caracteres.')}</small></label><div class="profile-notification-settings"><div><strong>${tr('Safety Notifications','Notificaciones de Safety')}</strong><small>${tr('Receive a 24-hour summary of new observations and cases that remain open.','Reciba cada 24 horas un resumen de observaciones nuevas y casos que continúan abiertos.')}</small></div><label><input type="checkbox" name="notify_sms" ${p.notify_sms!==false?'checked':''}> ${tr('SMS to my mobile phone every 24 hours','SMS a mi teléfono móvil cada 24 horas')}</label><label><input type="checkbox" name="notify_app" ${p.notify_app!==false?'checked':''}> ${tr('Notifications inside the app','Notificaciones dentro de la app')}</label><label><input type="checkbox" name="notify_email" ${p.notify_email!==false?'checked':''}> ${tr('Email notifications','Notificaciones por correo')}</label></div><div class="profile-summary"><div><small>${tr('COMPANY EMAIL','CORREO DE COMPAÑÍA')}</small><strong>${esc(p.email||state.session?.user?.email||'—')}</strong></div><div><small>${tr('SYSTEM ROLE','ROL DEL SISTEMA')}</small><strong>${esc((p.role||'worker').replaceAll('_',' '))}</strong></div><div><small>${tr('CURRENT JOBSITE','JOBSITE ACTUAL')}</small><strong>${esc(jobsite?.name||tr('Not assigned','No asignado'))}</strong></div></div><div id="profile-message" class="profile-message" aria-live="polite"></div><div class="profile-form-actions"><button type="submit">${tr('Save profile','Guardar perfil')}</button></div></form><div class="profile-note">${tr('Your profile information is used across G&E Safety reports and team activity. Your system role and permissions can only be changed by an administrator.','La información de tu perfil se utiliza en los reportes de G&E Safety y la actividad del equipo. Tu rol y permisos del sistema solo pueden ser cambiados por un administrador.')}</div></div></section>`);
 const av=document.querySelector('#profile-avatar-large');if(avatar){const im=document.createElement('img');im.src=avatar;im.alt=tr('Profile photo','Foto de perfil');av.appendChild(im)}else av.textContent=initials;
 const msg=document.querySelector('#profile-message');
 document.querySelector('#member-profile-form').onsubmit=async e=>{e.preventDefault();const b=e.target.querySelector('button[type=submit]'),d=new FormData(e.target),firstName=String(d.get('first_name')||'').trim(),lastName=String(d.get('last_name')||'').trim(),position=String(d.get('position')||'').trim(),jobsiteId=String(d.get('jobsite_id')||'').trim(),bio=String(d.get('bio')||'').trim(),phone=String(d.get('phone')||'').trim(),notifySms=d.get('notify_sms')==='on',notifyApp=d.get('notify_app')==='on',notifyEmail=d.get('notify_email')==='on';if(phone&&!/^\+?[0-9 ()-]{10,20}$/.test(phone))return error(tr('Enter a valid mobile phone number including area code.','Ingrese un número móvil válido incluyendo código de área.'));if(notifySms&&!phone)return error(tr('Add a mobile phone number to enable SMS notifications.','Agregue un teléfono móvil para activar notificaciones SMS.'));if(!firstName||!lastName||!position||!jobsiteId)return error(tr('Complete all profile fields.','Completa todos los campos del perfil.'));b.disabled=true;msg.textContent=tr('Saving profile…','Guardando perfil…');const changes={first_name:firstName,last_name:lastName,name:firstName+' '+lastName,position,jobsite_id:jobsiteId,bio,phone:phone||null,notify_sms:notifySms,notify_app:notifyApp,notify_email:notifyEmail,updated_at:new Date().toISOString()};const saved=await db.from('profiles').update(changes).eq('id',p.id).select('*').single();b.disabled=false;if(saved.error){msg.textContent=saved.error.message;return}state.profile=saved.data;savedAction('Profile saved successfully.','Perfil guardado correctamente.');msg.textContent=tr('Profile saved successfully.','Perfil guardado correctamente.');setTimeout(()=>profilePage(),500)};
 document.querySelector('#profile-photo').onchange=async e=>{let file=e.target.files?.[0];if(!file)return;const allowed=['image/jpeg','image/png','image/webp','image/heic','image/heif'];if(file.size>5242880){msg.textContent=tr('Photo must be 5 MB or smaller.','La foto debe ser de 5 MB o menos.');return}if(!allowed.includes(file.type)&&!/\.hei[cf]$/i.test(file.name)){msg.textContent=tr('Choose a JPG, PNG, WEBP or HEIC image.','Elige una imagen JPG, PNG, WEBP o HEIC.');return}msg.textContent=tr('Preparing photo…','Preparando foto…');try{file=await normalizeReportImage(file)}catch(err){msg.textContent=err?.message||tr('Could not prepare this photo.','No se pudo preparar esta foto.');return}try{file=await cropProfilePhoto(file)}catch(err){msg.textContent=tr('Could not open the photo editor.','No se pudo abrir el editor de foto.');return}if(!file){msg.textContent=tr('Photo change canceled.','Cambio de foto cancelado.');return}if(file.size>5242880){msg.textContent=tr('Converted photo is larger than 5 MB. Choose another photo.','La foto convertida supera 5 MB. Elige otra foto.');return}msg.textContent=tr('Uploading photo…','Subiendo foto…');const ext=(file.name.split('.').pop()||'jpg').toLowerCase().replace(/[^a-z0-9]/g,''),path=p.id+'/avatar-'+Date.now()+'.'+ext;const up=await db.storage.from('profile-avatars').upload(path,file,{contentType:file.type||'image/jpeg',cacheControl:'3600',upsert:false});if(up.error){msg.textContent=up.error.message;return}const old=p.avatar_path,saved=await db.from('profiles').update({avatar_path:path,updated_at:new Date().toISOString()}).eq('id',p.id).select('*').single();if(saved.error){await db.storage.from('profile-avatars').remove([path]);msg.textContent=saved.error.message;return}if(old)await db.storage.from('profile-avatars').remove([old]);state.profile=saved.data;savedAction('Profile photo saved.','Foto de perfil guardada.');profilePage()};
}
function setPassword(){frame(`<section class="card narrow"><h1>${state.acceptingInvitation?tr('Set your password','Crea tu contraseña'):tr('Settings','Configuración')}</h1><p class="app-language-fixed" aria-label="Application language">Application language: <strong>English (United States)</strong></p><div class="settings-weather"><div><strong>${tr('Gemini Writing Assistant','Asistente de redacción con Gemini')}</strong><small>${tr('Writing proposals for notes and comments across the app. Free tier has usage limits; Google may use the submitted text to improve its products. Avoid confidential details.','Propuestas de redacción para notas y comentarios en toda la app. El nivel gratuito tiene límites; Google puede usar el texto enviado para mejorar sus productos. Evita datos confidenciales.')}</small></div><label class="settings-switch"><input id="ai-writing-toggle" type="checkbox" ${aiWritingEnabled()?'checked':''}><span></span></label></div><p id="ai-writing-status" class="ai-settings-status" role="status">${tr('Checking connection…','Comprobando conexión…')}</p><h2>${tr('Password','Contraseña')}</h2><form id="password-form"><label>${tr('New password','Nueva contraseña')}<input type="password" name="password" required minlength="8" autocomplete="new-password"></label><label>${tr('Confirm password','Confirmar contraseña')}<input type="password" name="confirmation" required minlength="8" autocomplete="new-password"></label><button>${tr('Save password','Guardar contraseña')}</button></form><div class="settings-weather"><div><strong>${tr('Session','Sesión')}</strong></div><button id="settings-signout" type="button" class="secondary">${tr('Sign Out','Cerrar sesión')}</button></div></section>`);document.querySelector('#ai-writing-toggle').onchange=e=>{localStorage.setItem('ge_ai_writing',e.target.checked?'on':'off');savedAction('Writing assistant preference saved.','Preferencia del asistente de redacción guardada.')};refreshAiWritingStatus(document.querySelector('#ai-writing-status'));document.querySelector('#settings-signout').onclick=async e=>{const button=e.currentTarget;button.disabled=true;try{const result=await db.auth.signOut();if(result.error)error(result.error)}catch(err){error(err)}finally{if(button.isConnected)button.disabled=false}};document.querySelector('#password-form').onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target),p=String(f.get('password'));if(p!==f.get('confirmation'))return error(tr('Passwords do not match','Las contraseñas no coinciden'));const {error:err}=await db.auth.updateUser({password:p});if(err)return error(err);if(state.acceptingInvitation){state.acceptingInvitation=false;history.replaceState(history.state,'',location.pathname+location.search)}savedAction('Password updated successfully.','Contraseña actualizada correctamente.');state.page='home';await refresh()}}
function renderRecovery(errorValue){
 console.error('[G&E Safety] app recovery boundary',errorValue);
 const message=esc(errorValue?.message||tr('A temporary connection error interrupted loading.','Un error temporal de conexión interrumpió la carga.'));
 const savedReport=state.page==='safetyToolReport';
 frame(`<section class="card app-recovery"><h1>${tr('Page temporarily unavailable','Página temporalmente no disponible')}</h1><p>${message}</p><button id="app-retry" class="primary">${savedReport?tr('Reload app','Recargar aplicación'):tr('Retry','Intentar de nuevo')}</button></section>`);
 const retry=document.querySelector('#app-retry');
 if(retry)retry.onclick=()=>savedReport?location.reload():refresh();
}
async function refresh(){
 try{
  const savedRoute=history.state;
  const canResumeReport=state.page==='home'&&savedRoute?.geSafety&&savedRoute.page==='safetyToolReport'&&savedRoute.detail;
  const auth=await db.auth.getSession();state.session=auth?.data?.session||null;
  await load();
  if(canResumeReport&&state.page==='home'&&state.session&&state.project===savedRoute.projectId&&
     state.projects.some(project=>project.id===savedRoute.projectId)){
   state.page=savedRoute.page;state.detail=savedRoute.detail;
  }
  render();scheduleWeeklyTabletBackup();
 }catch(e){renderRecovery(e)}
}
const projectObservationsCache=new Map();let observationsRequest=0,observationsCacheUser=null;
function retainProjectObservations(projectId,rows){
 projectObservationsCache.delete(projectId);
 projectObservationsCache.set(projectId,rows);
 // Keep current project data accessible while preventing unlimited memory growth
 // when Safety switches between many jobsites on the same iPad.
 while(projectObservationsCache.size>5)projectObservationsCache.delete(projectObservationsCache.keys().next().value);
}
// The selected jobsite is a per-account device preference, not a profile jobsite or permission.
const PROJECT_PREFERENCE_PREFIX='ge_selected_project_v1:';
function projectPreferenceKey(userId){return userId?PROJECT_PREFERENCE_PREFIX+encodeURIComponent(userId):null}
function readSelectedProject(userId){const storageKey=projectPreferenceKey(userId);if(!storageKey)return null;try{return localStorage.getItem(storageKey)||null}catch{return null}}
function persistSelectedProject(userId,projectId){const storageKey=projectPreferenceKey(userId);if(!storageKey||!projectId)return;try{localStorage.setItem(storageKey,projectId)}catch{}}
function resolveSelectedProject(userId,projects,currentProject,projectUserId){
 const allowed=new Set(projects.map(project=>project.id)),stored=readSelectedProject(userId);
 if(stored&&allowed.has(stored))return stored;
 if(projectUserId===userId&&allowed.has(currentProject))return currentProject;
 return projects[0]?.id||null;
}
async function loadProjectObservations(projectId,{force=false}={}){
 const userId=state.session?.user?.id,request=++observationsRequest;
 if(!projectId||!userId){state.observations=[];return}
 if(observationsCacheUser!==userId){projectObservationsCache.clear();observationsCacheUser=userId}
 if(!force&&projectObservationsCache.has(projectId)){state.observations=projectObservationsCache.get(projectId);return}
 const result=await db.from('observations').select('*, creator:profiles!observations_created_by_fkey(name), assignee:profiles!observations_assigned_to_fkey(name), foreman:profiles!observations_foreman_id_fkey(name), jobsite_safety:profiles!observations_jobsite_safety_id_fkey(name)').eq('project_id',projectId).order('created_at',{ascending:false});
 if(request!==observationsRequest||state.session?.user?.id!==userId||state.project!==projectId)return;
 if(result.error)throw result.error;
 state.observations=result.data||[];retainProjectObservations(projectId,state.observations);
}
function activateProjectObservations(projectId){const userId=state.session?.user?.id;if(observationsCacheUser!==userId){projectObservationsCache.clear();observationsCacheUser=userId}state.observations=projectObservationsCache.get(projectId)||[];loadProjectObservations(projectId,{force:true}).then(()=>{if(state.project===projectId)render()}).catch(error)}
async function load(){
 if(!state.session){observationsRequest++;projectObservationsCache.clear();observationsCacheUser=null;state.profile=null;state.projects=[];state.project=null;state.projectUserId=null;state.observations=[];return}
 const userId=state.session.user.id;
 const [p,projects]=await Promise.all([
  db.from('profiles').select('*').eq('id',userId).maybeSingle(),
  db.from('projects').select('*').order('name')
 ]);
 if(state.session?.user?.id!==userId)return;
 if(p.error)throw p.error;
 state.profile=p.data;if(!p.data)return;
 if(projects.error)throw projects.error;
 state.projects=projects.data||[];
 // Restore only this account's saved selection. Reassign if the project is no longer accessible.
 const nextProject=resolveSelectedProject(userId,state.projects,state.project,state.projectUserId);
 state.project=nextProject;state.projectUserId=userId;
 if(nextProject&&readSelectedProject(userId)!==nextProject)persistSelectedProject(userId,nextProject);
 await loadProjectObservations(state.project,{force:true});
 if(typeof scheduleDraftEvidenceSync==='function')scheduleDraftEvidenceSync();
}

function nav(){return `<div class="toolbar"><select id="project">${state.projects.map(p=>`<option value="${p.id}" ${p.id===state.project?'selected':''}>${esc(p.name)}</option>`).join('')}</select><button id="report">${tr('Daily report','Reporte diario')}</button><button id="new">+ ${tr('Observation','Observación')}</button></div>`}
function bindNav(){document.querySelector('#project').onchange=e=>switchProject(e.target.value);document.querySelector('#report').onclick=()=>navigate('report');document.querySelector('#new').onclick=()=>navigate('new');}
function openAppMenu(){const old=document.querySelector('.app-menu-overlay');if(old)return old.remove();const overlay=document.createElement('div');overlay.className='app-menu-overlay';const projectAccessLink=['admin','safety_director'].includes(state.profile?.role)?'<button data-go="projectAccess"><span>🔐</span>'+tr('Project Access','Acceso a Proyectos')+'</button>':'';const adminLink='<button data-go="team"><span>👥</span>'+tr('Team · Orientation','Team · Orientación')+'</button>'+projectAccessLink+'';const disciplineLink=['admin','safety_director','safety'].includes(state.profile?.role)?'<button data-go="discipline"><span>⚠</span>'+tr('Disciplinary Actions','Acciones Disciplinarias')+'</button>':'';overlay.innerHTML='<aside class="app-menu-panel"><div class="app-menu-head"><div class="app-menu-brand"><img src="/ge-logo.png" alt="G&E"><div><strong>G&E</strong><span>SAFETY DEPARTMENT</span></div></div><button id="app-menu-close" aria-label="'+tr('Close','Cerrar')+'">×</button></div><nav class="app-menu-links"><button data-go="home"><span>⌂</span>'+tr('Dashboard','Panel Principal')+'</button>'+adminLink+'<button data-go="observations"><span>☷</span>'+tr('Safety Observations','Observaciones de Safety')+'</button><button data-go="corrections"><span>✓</span>'+tr('Corrective Actions','Acciones Correctivas')+'</button><button data-go="safetyWalk"><span>☑</span>'+tr('Daily Safety Walk','Daily Safety Walk')+'</button>'+disciplineLink+'<button data-go="reportCenter"><span>▤</span>'+tr('Reports & Export','Reportes y Exportación')+'</button><button data-go="notifications"><span>♢</span>'+tr('Notifications','Notificaciones')+'</button><button data-go="setPassword"><span>⚙</span>'+tr('Settings','Configuración')+'</button></nav><div class="app-menu-foot"><small>'+esc(state.profile?.name||state.session?.user?.email||'G&E Team')+'</small></div></aside>';document.body.appendChild(overlay);requestAnimationFrame(()=>overlay.classList.add('show'));overlay.onclick=e=>{if(e.target===overlay)overlay.remove()};overlay.querySelector('#app-menu-close').onclick=()=>overlay.remove();overlay.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{overlay.remove();const p=b.dataset.go;p==='home'?navigate('home'):navigate(p)});}
let homeRenderVersion=0;
function summarizeDashboardObservations(rows,userId){const counts={open:0,pending:0,closed:0,highOpen:0,myOpen:0};for(const observation of rows){if(observation.status==='open')counts.open++;if(observation.status==='pending_verification')counts.pending++;if(observation.status==='closed')counts.closed++;if((observation.priority==='high'||observation.priority==='critical')&&observation.status!=='closed')counts.highOpen++;if(observation.assigned_to===userId&&observation.status!=='closed')counts.myOpen++}return counts}
function home(){const homeVersion=++homeRenderVersion,homeProjectId=state.project;let homeAvatar='',todayWalk=null;const rows=state.observations,{open,pending,closed,highOpen,myOpen}=summarizeDashboardObservations(rows,state.profile.id),todayKey=localDateKey(new Date()),name=(state.profile?.name?.trim().split(/\s+/)[0]||tr('Team','Equipo')).replace(/^./,letter=>letter.toLocaleUpperCase()),position=String(state.profile?.position||'').trim(),hour=new Date().getHours(),greeting=hour<12?tr('Good morning','Buenos días'):hour<18?tr('Good afternoon','Buenas tardes'):tr('Good evening','Buenas noches'),initials=(state.profile?.name||'GE').split(/\\s+/).map(x=>x[0]).join('').slice(0,2).toUpperCase(),today=new Intl.DateTimeFormat(state.lang==='es'?'es-US':'en-US',{dateStyle:'long'}).format(new Date());if(homeVersion!==homeRenderVersion||state.page!=='home'||state.project!==homeProjectId||!state.session)return;frame(`<section class="home-shell"><div class="home-welcome"><div><h1>${greeting}, ${esc(name)}${position?' '+esc(position):''}</h1><p>${tr('Safety Today. A Safer Tomorrow.','Seguridad hoy. Un mañana más seguro.')}</p></div><button type="button" class="user-avatar home-profile-button" id="home-profile" aria-label="${tr('Open my profile','Abrir mi perfil')}">${homeAvatar?`<img src="${esc(homeAvatar)}" alt="${tr('My profile photo','Mi foto de perfil')}">`:esc(initials)}</button></div><div class="project-label">${tr('Project','Proyecto')}</div><select class="project-picker" id="home-project">${state.projects.map(p=>`<option value="${p.id}" ${p.id===state.project?'selected':''}>${esc(p.name)}</option>`).join('')}</select><div class="today-line"><span>${tr('Today','Hoy')}</span><span>${esc(today)}</span></div><section class="command-center"><div class="command-head"><div><small>${tr("SAFETY COMMAND CENTER","CENTRO DE CONTROL SAFETY")}</small><h2>${tr("Today’s Priorities","Prioridades de Hoy")}</h2></div><span>${esc(today)}</span></div><div class="command-grid"><button class="command-alert high" id="cmd-high"><strong>${highOpen}</strong><span>${tr("High Priority Open","Prioridad Alta Abierta")}</span><small>${tr("Requires attention","Requiere atención")}</small></button><button class="command-alert mine" id="cmd-mine"><strong>${myOpen}</strong><span>${tr("My Open Tasks","Mis Tareas Abiertas")}</span><small>${tr("Assigned directly to you","Asignadas directamente a usted")}</small></button><button class="command-alert review" id="cmd-review"><strong>${pending}</strong><span>${tr("Waiting Safety Review","Esperando Revisión Safety")}</span><small>${tr("Corrections to verify","Correcciones por verificar")}</small></button><button class="command-alert walk ${todayWalk?"done":"due"}" id="cmd-walk"><strong>${todayWalk?"✓":"…"}</strong><span>${todayWalk?tr("Daily Walk Completed","Daily Walk Completado"):tr("Checking Daily Walk…","Verificando Daily Walk…")}</span><small>${todayWalk?fmt(todayWalk.created_at):tr("Open daily inspection","Abrir inspección diaria")}</small></button></div></section><section class="home-open-observations" aria-label="${tr('Open Observations','Observaciones abiertas')}"><div class="home-open-heading"><div><strong>${tr('Open Observations','Observaciones abiertas')}</strong><small>${tr('Open safety observations for this project','Observaciones abiertas de este proyecto')}</small></div><button type="button" id="home-open-all">${tr('See All','Ver todas')} ›</button></div><div class="home-open-list">${rows.filter(o=>o.status==='open').sort((a,b)=>({critical:4,high:3,medium:2,low:1}[b.priority]||0)-({critical:4,high:3,medium:2,low:1}[a.priority]||0)||new Date(b.created_at)-new Date(a.created_at)).slice(0,5).map(o=>`<button type="button" class="home-open-row" data-open-observation="${esc(o.id)}"><span class="home-open-description"><b>${esc(o.description||o.category||tr('Safety observation','Observación de seguridad'))}</b><small>${esc(o.area||tr('Location not specified','Ubicación no especificada'))}</small></span><span class="home-open-priority ${esc(o.priority||'low')}">${esc(String(o.priority||'low').toUpperCase())}</span><span class="home-open-assignee">${esc(o.assignee?.name||tr('Unassigned','Sin asignar'))}</span><span class="home-open-date">${esc(o.created_at?fmt(o.created_at):'')}</span><span aria-hidden="true">›</span></button>`).join('')||`<p class="home-open-empty">${tr('No open observations for this project.','No hay observaciones abiertas en este proyecto.')}</p>`}</div></section><div class="home-actions"><button class="home-action blue" id="home-new"><span class="action-icon">${moduleIcon('observation')}</span><span>${tr('New Observation','Nueva observación')}</span></button><button class="home-action incident-action" id="home-incident"><span class="action-icon">${moduleIcon('incident')}</span><span>${tr('Create Incident / Accident Report','Crear Reporte de Accidente / Incidente')}</span></button><button class="home-action safety-walk" id="home-safety-walk"><span class="action-icon">${moduleIcon('safety_walk')}</span><span>${tr('Create Daily Report (JHA)','Crear Daily Report (JHA)')}</span></button><button class="home-action green" id="home-observations"><span class="action-icon">${moduleIcon('observations')}</span><span>${tr('Observations','Observaciones')}</span></button><button class="home-action orange" id="home-corrections"><span class="action-icon">${moduleIcon('corrections')}</span><span>${tr('Corrections','Correcciones')}</span></button><button class="home-action equipment-module" id="home-equipment"><span class="action-icon">${moduleIcon('equipment')}</span><span>${tr('Equipment Inspections','Inspección de Equipos')}</span></button><button class="home-action purple report-module" id="home-report"><span class="action-icon">${moduleIcon('daily_report')}</span><span>${tr('Daily Report','Reporte diario')}</span></button>${['admin','safety_director','safety'].includes(state.profile.role)?`<button class="home-action discipline" id="home-discipline"><span class="action-icon">${moduleIcon('discipline')}</span><span>${tr('Disciplinary Actions','Acciones de Disciplina')}</span></button>`:''}<button class="home-action inventory-module" id="home-inventory"><span class="action-icon">${moduleIcon('inventory')}</span><span>${tr('Inventory','Inventario')}</span></button><button class="home-action slate" id="home-team"><span class="action-icon" style="transform:scale(1.1025)">${moduleIcon('team_field')}</span><span>${tr('TEAM FIELD','TEAM FIELD')}</span></button><button class="home-action cloud-backup-module" id="home-cloud-backup"><span class="action-icon">${moduleIcon('cloud_backup')}</span><span>${tr('Cloud Backup','Respaldo en la Nube')}</span>${state.profile.role==='admin'?'':'<span class="admin-only-lock" aria-label="'+tr('Administrators only','Solo administradores')+'">🔒</span>'}</button><button class="home-action settings" id="home-settings"><span class="action-icon">${moduleIcon('settings')}</span><span>${tr('Settings','Configuración')}</span></button></div>${toolsHomeMarkup(state.profile.role,tr,state.profile?.name||'')}<div class="home-stats"><div class="home-stat"><strong>${open}</strong>${tr('Open','Abiertas')}</div><div class="home-stat"><strong>${pending}</strong>${tr('In progress','En proceso')}</div><div class="home-stat"><strong>${closed}</strong>${tr('Closed','Cerradas')}</div></div></section><div class="mobile-bottom"><button class="active" id="bottom-home"><span>⌂</span>${tr('Home','Inicio')}</button><button id="bottom-observations"><span>📷</span>${tr('Observations','Observaciones')}</button><button id="bottom-report" class="bottom-report"><span class="bottom-report-icon" aria-hidden="true"></span>${tr('Report','Reporte')}</button><button id="bottom-team"><span>👥</span>${tr('Team','Equipo')}</button><button id="bottom-more"><span>•••</span>${tr('More','Más')}</button></div>`);const project=document.querySelector('#home-project');if(project)project.onchange=e=>switchProject(e.target.value);const goNew=()=>navigate('new'),goObs=()=>navigate('observations'),goCorrections=()=>navigate('corrections'),goReport=()=>navigate('reportCenter'),goTeam=()=>navigate('team');document.querySelector('#home-profile').onclick=()=>navigate('profile');document.querySelector('#home-open-all').onclick=goObs;document.querySelectorAll('[data-open-observation]').forEach(button=>button.onclick=()=>openObservation(button.dataset.openObservation));document.querySelector('#cmd-high').onclick=goObs;document.querySelector('#cmd-mine').onclick=goObs;document.querySelector('#cmd-review').onclick=goCorrections;document.querySelector('#cmd-walk').onclick=()=>todayWalk?navigate('safetyWalkReport',todayWalk.id):navigate('safetyWalk');document.querySelector('#home-new').onclick=goNew;document.querySelector('#home-observations').onclick=goObs;document.querySelector('#home-corrections').onclick=goCorrections;document.querySelector('#home-report').onclick=goReport;if(document.querySelector('#home-cloud-backup'))document.querySelector('#home-cloud-backup').onclick=()=>navigate('cloudBackup');document.querySelector('#home-equipment').onclick=()=>navigate('equipmentInspection');document.querySelector('#home-team').onclick=goTeam;document.querySelector('#home-settings').onclick=()=>navigate('setPassword');const disciplineBtn=document.querySelector('#home-discipline');if(disciplineBtn)disciplineBtn.onclick=()=>navigate('discipline');document.querySelector('#home-safety-walk').onclick=()=>navigate('safetyWalk');document.querySelector('#home-incident').onclick=()=>navigate('incident');document.querySelector('#home-inventory').onclick=()=>navigate('inventory');document.querySelector('#bottom-home').onclick=()=>render();document.querySelector('#bottom-observations').onclick=goObs;document.querySelector('#bottom-report').onclick=goReport;document.querySelector('#bottom-team').onclick=goTeam;const more=document.querySelector('#bottom-more');if(more)more.onclick=openAppMenu
 document.querySelector('#home-manage-projects')?.addEventListener('click',()=>navigate('manageProjects'));
 document.querySelector('#home-team-access-activity')?.addEventListener('click',()=>navigate('admin'));
 document.querySelector('#home-help-center')?.addEventListener('click',()=>navigate('helpCenter'));
 safetyTools.bindHome();
 const isCurrent=()=>homeVersion===homeRenderVersion&&state.page==='home'&&state.project===homeProjectId&&!!state.session;
 const avatarNode=document.querySelector('#home-profile'),walkNode=document.querySelector('#cmd-walk');
 if(state.profile?.avatar_path)profileAvatarUrl(state.profile.avatar_path).then(imageUrl=>{if(!isCurrent()||!avatarNode?.isConnected||!imageUrl)return;homeAvatar=imageUrl;avatarNode.innerHTML=`<img src="${esc(imageUrl)}" alt="${tr('My profile photo','Mi foto de perfil')}">`}).catch(()=>{});
 if(homeProjectId)Promise.resolve(db.from('daily_safety_walks').select('id,overall_status,created_at').eq('project_id',homeProjectId).order('created_at',{ascending:false}).limit(20)).then(result=>{
  if(!isCurrent()||!walkNode?.isConnected)return;
  if(result.error)throw result.error;
  todayWalk=(result.data||[]).find(x=>localDateKey(x.created_at)===todayKey)||null;
  walkNode.classList.toggle('done',!!todayWalk);walkNode.classList.toggle('due',!todayWalk);
  walkNode.querySelector('strong').textContent=todayWalk?'✓':'!';
  walkNode.querySelector('span').textContent=todayWalk?tr('Daily Walk Completed','Daily Walk Completado'):tr('Daily Walk Pending','Daily Walk Pendiente');
  walkNode.querySelector('small').textContent=todayWalk?fmt(todayWalk.created_at):tr('Create today’s inspection','Crear inspección de hoy');
 }).catch(()=>{if(!isCurrent()||!walkNode?.isConnected)return;walkNode.querySelector('strong').textContent='?';walkNode.querySelector('span').textContent=tr('Daily Walk status unavailable','Estado del Daily Walk no disponible');walkNode.querySelector('small').textContent=tr('Open daily inspection','Abrir inspección diaria')});
}

const INVENTORY_CATEGORIES={
 fall_harnesses:['Fall Protection — Harnesses','Protección Contra Caídas — Arneses'],srl_yoyos:['Fall Protection — SRLs / Yoyos','Protección Contra Caídas — SRL / Yoyos'],lanyards:['Fall Protection — Lanyards','Protección Contra Caídas — Lanyards'],lifelines:['Fall Protection — Lifelines','Protección Contra Caídas — Líneas de Vida'],rope_grabs:['Fall Protection — Rope Grabs','Protección Contra Caídas — Rope Grabs'],carabiners_connectors:['Fall Protection — Carabiners / Connectors','Protección Contra Caídas — Mosquetones / Conectores'],concrete_anchors:['Fall Protection — Concrete Anchor Points','Protección Contra Caídas — Anchor Points para Concreto'],steel_anchors:['Fall Protection — Steel Anchors','Protección Contra Caídas — Anclajes para Acero'],roof_anchors:['Fall Protection — Roof Anchors','Protección Contra Caídas — Anclajes de Techo'],anchor_straps:['Fall Protection — Anchor Straps','Protección Contra Caídas — Correas de Anclaje'],horizontal_lifeline:['Fall Protection — Horizontal Lifeline Systems','Protección Contra Caídas — Líneas de Vida Horizontales'],vertical_lifeline:['Fall Protection — Vertical Lifeline Systems','Protección Contra Caídas — Líneas de Vida Verticales'],guardrail_systems:['Fall Protection — Guardrails / Components','Protección Contra Caídas — Barandas / Componentes'],hole_covers:['Fall Protection — Hole Covers / River Caps','Protección Contra Caídas — Hole Covers / River Caps'],safety_nets:['Fall Protection — Safety Nets / Accessories','Protección Contra Caídas — Safety Nets / Accesorios'],
 ladders:['Access — Ladders / Accessories','Acceso — Escaleras / Accesorios'],scaffolding_safety:['Access — Scaffold Safety Components','Acceso — Componentes de Seguridad Scaffold'],
 hard_hats:['PPE — Hard Hats','PPE — Cascos'],safety_vests:['PPE — Safety Vests','PPE — Chalecos de Seguridad'],safety_glasses:['PPE — Safety Glasses / Goggles','PPE — Lentes / Goggles'],face_shields:['PPE — Face Shields','PPE — Protectores Faciales'],hearing_protection:['PPE — Hearing Protection','PPE — Protección Auditiva'],gloves:['PPE — Gloves','PPE — Guantes'],respiratory_protection:['PPE — Respiratory Protection','PPE — Protección Respiratoria'],ppe_other:['PPE — Other','PPE — Otros'],
 fire_extinguishers:['Emergency — Fire Extinguishers','Emergencia — Extintores'],fire_blankets:['Emergency — Fire Blankets','Emergencia — Mantas Contra Incendio'],first_aid:['Emergency — First Aid Supplies / Kits','Emergencia — Primeros Auxilios / Kits'],aed:['Emergency — AED / Accessories','Emergencia — AED / Accesorios'],eyewash:['Emergency — Eyewash','Emergencia — Lavaojos'],emergency_supplies:['Emergency — Other Supplies','Emergencia — Otros Suministros'],
 heat_stress:['Heat Stress — Cooling / Shade Equipment','Heat Stress — Equipos de Enfriamiento / Sombra'],water_coolers:['Heat Stress — Water Coolers / Containers','Heat Stress — Coolers / Contenedores de Agua'],electrolytes:['Heat Stress — Electrolytes / Hydration','Heat Stress — Electrolitos / Hidratación'],lightning_weather:['Weather — Lightning / Weather Safety','Clima — Seguridad Rayos / Clima'],
 barricades:['Site Control — Barricades','Control de Área — Barricadas'],cones:['Site Control — Traffic Cones','Control de Área — Conos'],caution_tape:['Site Control — Caution / Danger Tape','Control de Área — Cinta Caution / Danger'],signage:['Site Control — Safety Signs','Control de Área — Señales de Seguridad'],stickers_labels:['Site Control — Safety Stickers / Labels','Control de Área — Stickers / Etiquetas de Seguridad'],lockout_tagout:['LOTO — Locks / Tags / Devices','LOTO — Candados / Tags / Dispositivos'],
 electrical_gfci:['Electrical — GFCI / Protection','Eléctrico — GFCI / Protección'],extension_cords:['Electrical — Extension Cords','Eléctrico — Extensiones'],temporary_power:['Electrical — Temporary Power Safety','Eléctrico — Seguridad Energía Temporal'],
 rigging_slings:['Rigging — Slings','Rigging — Slings'],chains:['Rigging — Chains','Rigging — Cadenas'],shackles:['Rigging — Shackles','Rigging — Grilletes'],hooks:['Rigging — Hooks','Rigging — Ganchos'],taglines:['Rigging — Taglines','Rigging — Taglines'],lifting_accessories:['Rigging — Lifting Accessories','Rigging — Accesorios de Izaje'],
 mot_traffic:['MOT — Traffic Safety Equipment','MOT — Equipos de Seguridad de Tráfico'],stop_slow_paddles:['MOT — STOP/SLOW Paddles','MOT — Paletas STOP/SLOW'],radios:['Communications — Radios','Comunicaciones — Radios'],communication_accessories:['Communications — Radio Accessories','Comunicaciones — Accesorios de Radios'],
 silica_dust:['Silica / Dust — Control Supplies','Sílica / Polvo — Suministros de Control'],dust_masks:['Silica / Dust — Disposable Respirators','Sílica / Polvo — Respiradores Desechables'],vacuum_hepa:['Silica / Dust — HEPA Vacuums','Sílica / Polvo — Aspiradoras HEPA'],spill_control:['Environmental — Spill Kits / Absorbents','Ambiental — Spill Kits / Absorbentes'],
 housekeeping:['Housekeeping — Safety Supplies','Housekeeping — Suministros de Seguridad'],trash_containers:['Housekeeping — Trash Containers','Housekeeping — Contenedores de Basura'],lighting:['Visibility — Work / Safety Lighting','Visibilidad — Iluminación de Trabajo / Seguridad'],flashlights:['Visibility — Flashlights','Visibilidad — Linternas'],
 inspection_tags:['Inspection — Tags / Color Codes','Inspección — Tags / Códigos de Color'],inspection_forms:['Inspection — Forms / Checklists','Inspección — Formularios / Checklists'],training_materials:['Training — Safety Materials','Training — Materiales de Safety'],office_supplies:['Safety Office — Supplies','Oficina Safety — Suministros'],
 tools:['Tools — Hand Tools','Herramientas — Manuales'],power_tools:['Tools — Power Tools','Herramientas — Eléctricas'],batteries_chargers:['Tools — Batteries / Chargers','Herramientas — Baterías / Cargadores'],measuring_devices:['Tools — Measuring / Testing Devices','Herramientas — Medición / Pruebas'],other:['Other / Custom Safety Item','Otro / Artículo Safety Personalizado']
}
const inventoryLabel=k=>tr(...(INVENTORY_CATEGORIES[k]||[k,k]));
const inventoryCondition=x=>({good:tr('Good','Bueno'),needs_service:tr('Needs Service','Requiere Servicio'),damaged:tr('Damaged','Dañado'),expired:tr('Expired','Expirado'),lost:tr('Lost','Perdido')}[x]||x);
function inventoryOperationalStatus(status){
 const labels={active:tr('Ready to use','Listo para usar'),maintenance:tr('Under maintenance','En mantenimiento'),out_of_service:tr('Do not use','No usar'),retired:tr('Retired','Retirado')};
 return labels[status]||tr('Not specified','Sin especificar');
}
function inventoryReportRecord(item,index){
 const fields=[
  [tr('Category','Categoría'),inventoryLabel(item.category)],
  [tr('Quantity','Cantidad'),item.quantity??'—'],
  [tr('Condition','Condición'),inventoryCondition(item.condition)],
  [tr('Operational status','Estado operacional'),inventoryOperationalStatus(item.status)],
  [tr('Location','Ubicación'),item.location],
  [tr('Assigned to','Asignado a'),item.assigned_to],
  [tr('Brand / Model','Marca / Modelo'),[item.brand,item.model].filter(Boolean).join(' / ')],
  [tr('Asset / ID','Asset / ID'),item.asset_id],
  [tr('Serial number','Número de serie'),item.serial_number],
  [tr('Last inspection','Última inspección'),item.last_inspection_at?localDateKey(item.last_inspection_at):null],
  [tr('Next inspection','Próxima inspección'),item.next_inspection_date]
 ];
 return '<section class="inventory-record"><header><span>'+String(index+1).padStart(2,'0')+'</span><h3>'+esc(item.item_name||tr('Inventory item','Artículo de inventario'))+'</h3>'+(item.url?'<img src="'+esc(item.url)+'" alt="'+esc(item.item_name||'')+'">':'')+'</header><dl>'+fields.map(([label,value])=>'<div><dt>'+esc(label)+'</dt><dd>'+esc(value??'—')+'</dd></div>').join('')+'</dl>'+(item.notes?'<p class="inventory-record-note"><b>'+tr('Notes:','Notas:')+'</b> '+esc(item.notes)+'</p>':'')+(item.approvals?reportSignaturesReport('inventory',item.approvals,tr):'')+'</section>';
}
async function inventoryPage(){const viewCurrent=captureView();
 const q=await db.from('inventory_items').select('*').eq('project_id',state.project).order('category').order('item_name');if(!viewCurrent())return;if(q.error)return error(q.error);const rows=q.data||[],canEdit=['admin','safety_director','safety','supervisor'].includes(state.profile.role);
 const good=rows.filter(x=>x.condition==='good').reduce((n,x)=>n+x.quantity,0),service=rows.filter(x=>x.condition==='needs_service').reduce((n,x)=>n+x.quantity,0),bad=rows.filter(x=>['damaged','expired','lost'].includes(x.condition)||x.status==='out_of_service').reduce((n,x)=>n+x.quantity,0);
 if(!viewCurrent())return;frame('<section class="inventory-shell"><div class="inventory-head"><div><small>G&E SAFETY DEPARTMENT</small><h1>'+tr('Inventory','Inventario')+'</h1><p>'+tr('Safety equipment, tools, communications and project supplies.','Equipos de seguridad, herramientas, comunicaciones y suministros del proyecto.')+'</p></div>'+(canEdit?'<button id="inventory-add">+ '+tr('Add Item','Agregar Artículo')+'</button>':'')+'</div><div class="inventory-tabs"><button class="active">'+tr('Items','Artículos')+'</button><button id="inventory-report">'+tr('View Inventory Report','Ver Reporte de Inventario')+'</button></div><div class="inventory-summary"><div><strong>'+rows.reduce((n,x)=>n+x.quantity,0)+'</strong><span>'+tr('Total Items','Total Artículos')+'</span></div><div class="good"><strong>'+good+'</strong><span>'+tr('Good','Bueno')+'</span></div><div class="service"><strong>'+service+'</strong><span>'+tr('Needs Service','Requiere Servicio')+'</span></div><div class="bad"><strong>'+bad+'</strong><span>'+tr('Out / Damaged','Fuera / Dañado')+'</span></div></div><div class="inventory-tools"><input id="inventory-search" type="search" placeholder="'+tr('Search item, ID, serial, brand…','Buscar artículo, ID, serie, marca…')+'"><select id="inventory-category"><option value="">'+tr('All Categories','Todas las Categorías')+'</option>'+Object.keys(INVENTORY_CATEGORIES).map(k=>'<option value="'+k+'">'+esc(inventoryLabel(k))+'</option>').join('')+'</select><select id="inventory-condition"><option value="">'+tr('All Conditions','Todos los Estados')+'</option><option value="good">'+tr('Good','Bueno')+'</option><option value="needs_service">'+tr('Needs Service','Requiere Servicio')+'</option><option value="damaged">'+tr('Damaged','Dañado')+'</option><option value="expired">'+tr('Expired','Expirado')+'</option><option value="lost">'+tr('Lost','Perdido')+'</option></select></div><div id="inventory-list" class="inventory-list"></div></section>');
 const list=document.querySelector('#inventory-list'),search=document.querySelector('#inventory-search'),cat=document.querySelector('#inventory-category'),cond=document.querySelector('#inventory-condition');
 const draw=()=>{const s=search.value.toLowerCase(),filtered=rows.filter(x=>(!cat.value||x.category===cat.value)&&(!cond.value||x.condition===cond.value)&&[x.item_name,x.brand,x.model,x.serial_number,x.asset_id,x.location].join(' ').toLowerCase().includes(s));list.innerHTML=filtered.length?filtered.map(x=>'<article class="inventory-row"><div class="inventory-item-icon">□</div><div class="inventory-main"><strong>'+esc(x.item_name)+'</strong><small>'+esc(inventoryLabel(x.category))+' · '+esc(x.brand||'—')+' '+esc(x.model||'')+'</small><span>'+tr('ID / Serial','ID / Serie')+': '+esc(x.asset_id||x.serial_number||'—')+' · '+tr('Location','Ubicación')+': '+esc(x.location||'—')+'</span></div><div class="inventory-qty"><strong>'+esc(x.quantity??'—')+'</strong><small>QTY</small></div><div class="inventory-condition '+esc(x.condition)+'"><span></span>'+esc(inventoryCondition(x.condition))+'</div><div class="inventory-status">'+esc(inventoryOperationalStatus(x.status))+'</div></article>').join(''):'<div class="empty-state">'+tr('No inventory items found.','No se encontraron artículos de inventario.')+'</div>'};search.oninput=cat.onchange=cond.onchange=draw;
 for(const [control,title] of [[search,tr('Search inventory','Buscar en inventario')],[cat,tr('Category','Categoría')],[cond,tr('Condition','Condición')]]){const label=document.createElement('label');label.textContent=title;control.before(label);label.append(control)}
 const reset=document.createElement('button');reset.type='button';reset.className='secondary';reset.textContent=tr('Clear filters','Limpiar filtros');reset.onclick=()=>{search.value=cat.value=cond.value='';draw()};document.querySelector('.inventory-tools').append(reset);draw();
 if(canEdit)document.querySelector('#inventory-add').onclick=()=>inventoryItemForm();document.querySelector('#inventory-report').onclick=()=>navigate('inventoryReport');
}
function inventoryItemForm(){const formProjectId=state.project,formUserId=state.profile.id;const viewCurrent=captureView();
 frame('<section class="inventory-shell"><div class="section-heading"><div><h1>'+tr('Add Inventory Item','Agregar Artículo al Inventario')+'</h1><p>'+tr('Select an item, quantity and condition. Add photos or other details only if needed.','Seleccione el artículo, cantidad y condición. Agregue fotos u otros detalles solo si los necesita.')+'</p></div></div><form id="inventory-form" class="inventory-form"><label>'+tr('Category','Categoría')+'<select name="category">'+Object.keys(INVENTORY_CATEGORIES).map(k=>'<option value="'+k+'">'+esc(inventoryLabel(k))+'</option>').join('')+'</select></label><label>'+tr('Item / Description','Artículo / Descripción')+'<input name="item_name" maxlength="160"></label><label>'+tr('Brand','Marca')+'<input name="brand" maxlength="100"></label><label>'+tr('Model','Modelo')+'<input name="model" maxlength="100"></label><label>'+tr('Serial Number','Número de Serie')+'<input name="serial_number" maxlength="120"></label><label>'+tr('Asset / ID','Asset / ID')+'<input name="asset_id" maxlength="120"></label><label>'+tr('Quantity','Cantidad')+'<input name="quantity" type="number" min="0" value="1"></label><label>'+tr('Condition','Condición')+'<select name="condition"><option value="good">'+tr('Good','Bueno')+'</option><option value="needs_service">'+tr('Needs Service','Requiere Servicio')+'</option><option value="damaged">'+tr('Damaged','Dañado')+'</option><option value="expired">'+tr('Expired','Expirado')+'</option><option value="lost">'+tr('Lost','Perdido')+'</option></select></label><label>'+tr('Operational Status','Estado Operacional')+'<select name="status"><option value="active">'+tr('Ready to use','Listo para usar')+'</option><option value="maintenance">'+tr('Under maintenance','En mantenimiento')+'</option><option value="out_of_service">'+tr('Do not use','No usar')+'</option><option value="retired">'+tr('Retired','Retirado')+'</option></select></label><label>'+tr('Location','Ubicación')+'<input name="location" maxlength="160"></label><label>'+tr('Assigned To','Asignado A')+'<input name="assigned_to" maxlength="160"></label><label>'+tr('Last Inspection','Última Inspección')+'<input name="last_inspection_at" type="date"></label><label>'+tr('Next Inspection / Review','Próxima Inspección / Revisión')+'<input name="next_inspection_date" type="date"></label><div class="wide inventory-photo-box"><strong>'+tr('Item Photos / Evidence','Fotos / Evidencia del Artículo')+'</strong><p>'+tr('Take photos now or select several from your gallery. Photos are attached to this inventory item.','Tome fotos ahora o seleccione varias desde su galería. Las fotos quedan vinculadas a este artículo.')+'</p><div class="inventory-photo-actions"><label class="inventory-photo-button">📷 '+tr('Take Photo','Tomar Foto')+'<input name="camera_photo" type="file" accept="image/*" capture="environment"></label><label class="inventory-photo-button">▣ '+tr('Upload Photos','Subir Fotos')+'<input name="photos" type="file" accept="image/*,.heic,.heif,.tif,.tiff" multiple></label></div><label>'+tr('Photo Comments','Comentarios de Fotos')+'<textarea name="photo_comments" data-ai-context="Inventory photo evidence comments" maxlength="1000" placeholder="'+tr('Describe the photos or condition shown…','Describa las fotos o la condición mostrada…')+'"></textarea></label></div><label class="wide">'+tr('Notes / Remarks','Notas / Comentarios')+'<textarea name="notes" data-ai-context="Inventory equipment notes / remarks" maxlength="2000"></textarea></label><div class="inventory-safety-note wide">'+tr('For fall-protection equipment, defective or impact-loaded components must not remain available for use. Mark them Out of Service and follow manufacturer/competent-person requirements.','Para equipos de protección contra caídas, componentes defectuosos o sometidos a impacto no deben permanecer disponibles para uso. Márquelos Fuera de Servicio y siga los requisitos del fabricante/persona competente.')+'</div><button class="wide" type="submit">'+tr('Save Inventory Item','Guardar Artículo')+'</button></form></section>');
 const form=document.querySelector('#inventory-form');simplifyInventoryForm(form,tr);mountReportSignatures(form,'inventory',tr);form.onsubmit=async e=>{e.preventDefault();if(form.dataset.submitting==='true')return;const addAnother=e.submitter?.dataset?.inventoryAddAnother==='true';const b=form.querySelector('button[type="submit"]'),d=new FormData(form),condition=d.get('condition'),status=d.get('status');if(['damaged','expired'].includes(condition)&&status==='active')return error(tr('Damaged or expired equipment cannot remain Active. Select Out of Service or another appropriate status.','Equipo dañado o expirado no puede permanecer Activo. Seleccione Fuera de Servicio u otro estado apropiado.'));form.dataset.submitting='true';b.disabled=true;let id=null;const uploaded=[];try{const [camera,gallery]=await Promise.all([draftFilesFor(form,'inventory_item','default','camera_photo'),draftFilesFor(form,'inventory_item','default','photos')]),files=[...camera,...gallery],caption=String(d.get('photo_comments')||'').trim();const preparedPhotos=[];for(const original of files){const file=await normalizeReportImage(original);if(!file?.size||file.size>10485760||!/^image\/(jpeg|png|webp)$/i.test(file.type||''))throw Error(tr('Photo could not be prepared for inventory. Use JPG, PNG, WEBP or HEIC, up to 10 MB after conversion. Your draft photos are preserved.','No se pudo preparar la foto de inventario. Use JPG, PNG, WEBP o HEIC, máximo 10 MB después de convertir. Las fotos del borrador se conservan.'));preparedPhotos.push(file)}const payload={project_id:formProjectId,category:d.get('category'),item_name:String(d.get('item_name')).trim(),brand:d.get('brand')||null,model:d.get('model')||null,serial_number:d.get('serial_number')||null,asset_id:d.get('asset_id')||null,quantity:d.get('quantity')!==''?Number(d.get('quantity')):null,condition,status,location:d.get('location')||null,assigned_to:d.get('assigned_to')||null,last_inspection_at:d.get('last_inspection_at')?new Date(d.get('last_inspection_at')+'T12:00:00').toISOString():null,next_inspection_date:d.get('next_inspection_date')||null,notes:d.get('notes')||null,created_by:formUserId,updated_by:formUserId,approvals:reportApprovals('inventory',d)};const ins=await db.from('inventory_items').insert(payload).select('id').single();if(ins.error)throw ins.error;id=ins.data.id;for(const file of preparedPhotos){const ext=file.type==='image/jpeg'?'jpg':file.type==='image/png'?'png':'webp',path=formProjectId+'/'+id+'/'+crypto.randomUUID()+'.'+ext;const up=await db.storage.from('inventory-photos').upload(path,file,{contentType:file.type});if(up.error)throw up.error;uploaded.push(path);const row=await db.from('inventory_item_photos').insert({inventory_item_id:id,path,caption:caption||null,uploaded_by:formUserId});if(row.error)throw row.error}if(uploaded[0]){const upRow=await db.from('inventory_items').update({photo_path:uploaded[0]}).eq('id',id);if(upRow.error)throw upRow.error}await clearDraft('inventory_item','default',form).catch(err=>console.warn('Saved inventory draft cleanup failed',err));confirmAction(tr('Inventory item saved.','Artículo de inventario guardado.')+(d.get('assigned_to')?tr(' Assigned to: ',' Asignado a: ')+String(d.get('assigned_to')):''));if(viewCurrent()){if(addAnother)inventoryItemForm();else navigate('inventory')}}catch(err){if(uploaded.length)await db.storage.from('inventory-photos').remove(uploaded);if(id)await db.from('inventory_items').delete().eq('id',id);error(err)}finally{delete form.dataset.submitting;b.disabled=false}};
}

async function inventoryReport(){const viewCurrent=captureView();
 const q=await db.from('inventory_items').select('*').eq('project_id',state.project).order('category').order('item_name');if(!viewCurrent())return;if(q.error)return error(q.error);const rows=q.data||[],project=state.projects.find(x=>x.id===state.project)||{},reportNo='IV-'+localDateKey().replaceAll('-','')+'-'+String(state.project).slice(0,4).toUpperCase(),total=rows.reduce((n,x)=>n+x.quantity,0),good=rows.filter(x=>x.condition==='good').reduce((n,x)=>n+x.quantity,0),service=rows.filter(x=>x.condition==='needs_service').reduce((n,x)=>n+x.quantity,0),bad=rows.filter(x=>['damaged','expired','lost'].includes(x.condition)||x.status==='out_of_service').reduce((n,x)=>n+x.quantity,0);
 const photoQuery=rows.length?await db.from('inventory_item_photos').select('inventory_item_id,path,caption,created_at').in('inventory_item_id',rows.map(x=>x.id)).order('created_at'):{data:[],error:null};if(!viewCurrent())return;if(photoQuery.error)return error(photoQuery.error);const photoRows=photoQuery.data||[],photoMap=new Map();for(const p of photoRows){if(!photoMap.has(p.inventory_item_id))photoMap.set(p.inventory_item_id,[]);photoMap.get(p.inventory_item_id).push(p)}
 const signed=await Promise.all(rows.map(async x=>{const evidence=await Promise.all((photoMap.get(x.id)||[]).map(async p=>({...p,url:await signedDisplayImage('inventory-photos',p.path,3600)})));const url=x.photo_path?await signedDisplayImage('inventory-photos',x.photo_path,3600):evidence[0]?.url||'';if(evidence.some(p=>!p.url)||(x.photo_path&&!url))throw Error(tr('An evidence photo could not be loaded. Please reopen the report to retry.','No se pudo cargar una foto de evidencia. Vuelva a abrir el reporte para reintentar.'));return {...x,url,evidence}}));
 if(!viewCurrent())return;frame('<section class="report-view"><article data-ge-report-date="'+esc(localDateKey())+'" class="report inventory-report"><header class="inventory-report-head"><img src="/ge-logo.png" alt="G&E"><div><small>G&E SAFETY DEPARTMENT</small><h1>'+tr('Inventory Report By G&E','Reporte de Inventario By G&E')+'</h1><p>'+tr('Safety Equipment & Supplies','Equipos de Seguridad y Suministros')+'</p></div><div class="inventory-report-number"><span>'+tr('Report No.','Reporte No.')+'</span><b>'+esc(reportNo)+'</b></div></header><section class="inventory-report-meta"><div><b>'+tr('Project','Proyecto')+':</b> '+esc(project.name||'—')+'</div><div><b>'+tr('Jobsite Address','Dirección')+':</b> '+esc(project.address||'—')+'</div><div><b>'+tr('General Contractor','Contratista General')+':</b> '+esc(project.general_contractor||'—')+'</div><div><b>'+tr('Report Date','Fecha')+':</b> '+esc(localDateKey())+'</div><div><b>'+tr('Created By','Creado Por')+':</b> '+esc(state.profile.name||state.profile.email)+'</div></section><section class="inventory-report-summary"><div><strong>'+total+'</strong><span>'+tr('Total Items','Total Artículos')+'</span></div><div class="good"><strong>'+good+'</strong><span>'+tr('Good Condition','Buena Condición')+'</span></div><div class="service"><strong>'+service+'</strong><span>'+tr('Needs Service','Requiere Servicio')+'</span></div><div class="bad"><strong>'+bad+'</strong><span>'+tr('Out / Damaged','Fuera / Dañado')+'</span></div></section><h2>'+tr('Inventory Details','Detalles del Inventario')+'</h2><div class="inventory-records">'+signed.map((x,i)=>inventoryReportRecord(x,i)).join('')+'</div>'+((signed.some(x=>x.evidence?.length))?'<section class="inventory-evidence"><h2>'+tr('Photo Evidence & Comments','Evidencia Fotográfica y Comentarios')+'</h2>'+signed.filter(x=>x.evidence?.length).map(x=>'<div class="inventory-evidence-item"><h3>'+esc(x.item_name)+' · '+esc(x.asset_id||x.serial_number||inventoryLabel(x.category))+'</h3><div class="inventory-evidence-grid">'+x.evidence.map((p,i)=>'<figure><img src="'+esc(p.url)+'" alt=""><figcaption><b>'+tr('Photo','Foto')+' '+(i+1)+'</b>'+(p.caption?'<span>'+esc(p.caption)+'</span>':'')+'</figcaption></figure>').join('')+'</div></div>').join('')+'</section>':'')+'<section class="inventory-report-notes"><h2>'+tr('Safety / Inventory Summary','Resumen de Safety / Inventario')+'</h2><p>'+bad+' '+tr('item(s) are damaged, expired, lost or out of service.','artículo(s) están dañados, expirados, perdidos o fuera de servicio.')+' '+service+' '+tr('item(s) require service/review.','artículo(s) requieren servicio/revisión.')+'</p><p>'+tr('Fall-protection inventory status does not replace the required pre-use inspection or manufacturer instructions.','El estado del inventario de protección contra caídas no reemplaza la inspección requerida antes del uso ni las instrucciones del fabricante.')+'</p></section><section data-aggregate-signatures>'+reportSignaturesReport('inventory',null,tr)+'</section><footer>G&E SAFETY DEPARTMENT · '+tr('Safety Today. A Safer Tomorrow.','Seguridad hoy. Un mañana más seguro.')+'</footer></article></section>');
 await attachAggregateSignatures({report:document.querySelector('article.report'),kind:'inventory',snapshot:{rows,photos:photoRows},db,state,tr,isCurrent:viewCurrent,enableAutoDraft,clearDraft,confirmAction,error});
}

function observationsList(){const rows=state.observations,{open,pending,closed}=summarizeDashboardObservations(rows,state.profile.id),counts={open,pending,closed},overdue=rows.filter(o=>isOverdueDate(o.due_date,o.status,localDateKey())).length;frame(`<section class="observations-shell"><div class="section-heading"><div><h1>${tr('Safety Observations','Observaciones de seguridad')}</h1><p>${tr('Track hazards, corrections and Safety verification.','Controla peligros, correcciones y verificación de Safety.')}</p></div><button id="obs-new">+ ${tr('New Observation','Nueva observación')}</button></div><div class="obs-summary" role="tablist" aria-label="${tr('Observation status','Estado de observaciones')}"><button class="summary-chip all active" data-status="all" role="tab"><span class="status-mark">●</span><span class="status-copy"><small>${tr('All','Todas')}</small><strong>${rows.length}</strong></span></button><button class="summary-chip open" data-status="open" role="tab"><span class="status-mark">!</span><span class="status-copy"><small>${tr('Open','Abiertas')}</small><strong>${counts.open}</strong></span></button><button class="summary-chip overdue" data-status="overdue" role="tab"><span class="status-mark">⌛</span><span class="status-copy"><small>${tr('Overdue','Atrasadas')}</small><strong>${overdue}</strong></span></button><button class="summary-chip progress" data-status="pending_verification" role="tab"><span class="status-mark">↻</span><span class="status-copy"><small>${tr('In Progress','En proceso')}</small><strong>${counts.pending}</strong></span></button><button class="summary-chip closed" data-status="closed" role="tab"><span class="status-mark">✓</span><span class="status-copy"><small>${tr('Closed','Cerradas')}</small><strong>${counts.closed}</strong></span></button></div><div class="obs-tools"><input id="obs-search" type="search" placeholder="${tr('Search area, category or observation...','Buscar área, categoría u observación...')}"><select id="obs-priority"><option value="all">${tr('All priorities','Todas las prioridades')}</option><option value="high">${tr('High priority','Prioridad alta')}</option><option value="medium">${tr('Medium priority','Prioridad media')}</option><option value="low">${tr('Low priority','Prioridad baja')}</option></select></div><div id="obs-list" class="obs-list"></div></section>`);
 const search=document.querySelector('#obs-search'),priorityFilter=document.querySelector('#obs-priority'),list=document.querySelector('#obs-list');
 const entries=rows.map(o=>({observation:o,searchText:[o.area,o.category,o.description,o.assignee?.name,o.due_date].map(v=>String(v||'').toLowerCase()).join('\0')}));
 list.innerHTML=entries.map(({observation:o})=>`<button class="obs-card" data-id="${o.id}"><div class="obs-card-top"><span class="badge ${esc(o.priority)}">${o.priority==='high'?tr('HIGH','ALTA'):o.priority==='medium'?tr('MEDIUM','MEDIA'):tr('LOW','BAJA')}</span><span class="obs-status">${o.status==='pending_verification'?tr('IN PROGRESS','EN PROCESO'):o.status==='closed'?tr('CLOSED','CERRADA'):tr('OPEN','ABIERTA')}</span></div><h3>${esc(o.area)}</h3><p class="obs-category">${esc(o.category)}</p><p>${esc(o.description)}</p><div class="obs-meta"><span>${esc(o.assignee?.name||tr('Unassigned','Sin asignar'))}</span><span>${fmt(o.created_at)}</span></div>${o.due_date?'<p class="obs-due '+(isOverdueDate(o.due_date,o.status,localDateKey())?'overdue':'')+'"><b>'+tr('Due','Vence')+':</b> '+esc(o.due_date)+(isOverdueDate(o.due_date,o.status,localDateKey())?' · '+tr('OVERDUE','ATRASADA'):'')+'</p>':''}</button>`).join('')+`<div class="empty-state"><strong>${tr('No observations found','No se encontraron observaciones')}</strong><p>${tr('Change the filters or create a new observation.','Cambia los filtros o crea una nueva observación.')}</p></div>`;
 const cards=[...list.querySelectorAll('.obs-card')],emptyState=list.querySelector('.empty-state');
 const userId=state.profile.id,projectId=state.project;
 if(state.observationListState?.userId!==userId)state.observationListState={userId,projects:new Map()};
 const saved=state.observationListState.projects.get(projectId)||{query:'',priority:'all',status:'all',scrollY:0};
 state.observationListState.projects.set(projectId,saved);
 search.value=saved.query;priorityFilter.value=saved.priority;
 let status=saved.status;
 const remember=()=>{saved.query=search.value;saved.priority=priorityFilter.value;saved.status=status;saved.scrollY=document.defaultView?.scrollY||0};
 document.querySelectorAll('[data-status]').forEach(tab=>tab.classList.toggle('active',tab.dataset.status===status));
 const paint=()=>{
  const query=search.value.trim().toLowerCase(),priority=priorityFilter.value;let visible=0;
  entries.forEach(({observation:o,searchText},index)=>{
   const show=(status==='all'||o.status===status||status==='overdue'&&isOverdueDate(o.due_date,o.status,localDateKey()))&&(priority==='all'||o.priority===priority)&&(!query||searchText.includes(query));
   if(cards[index].hidden===show)cards[index].hidden=!show;
   if(show)visible++;
  });
  emptyState.hidden=visible>0;
  saved.query=search.value;saved.priority=priorityFilter.value;saved.status=status;
 };
 list.onclick=event=>{
  const card=event.target.closest('.obs-card');if(!card||!list.contains(card)||card.hidden)return;
  remember();openObservation(card.dataset.id);
 };
 document.querySelector('#obs-new').onclick=()=>{remember();navigate('new')};
 search.oninput=paint;priorityFilter.onchange=paint;
 document.querySelectorAll('[data-status]').forEach(button=>button.onclick=()=>{
  status=button.dataset.status;document.querySelectorAll('[data-status]').forEach(tab=>tab.classList.toggle('active',tab===button));paint();
 });
 paint();
 const viewCurrent=captureView(),view=document.defaultView;
 if(view?.requestAnimationFrame)view.requestAnimationFrame(()=>{
  if(list.isConnected&&viewCurrent())view.scrollTo(0,saved.scrollY);
 });
}
function correctionsList(){const rows=state.observations.filter(o=>o.project_id===state.project&&o.status==='pending_verification');frame(`<section class="observations-shell"><div class="section-heading"><div><h1>${tr('Corrections','Correcciones')}</h1><p>${tr('Review completed corrective actions before final closure.','Revisa las acciones correctivas completadas antes del cierre final.')}</p></div></div><div class="review-banner"><strong>${rows.length}</strong><span>${tr('Awaiting Safety review','Esperando revisión de Safety')}</span></div><div class="obs-list">${rows.length?rows.map(o=>`<button class="obs-card correction-card" data-id="${o.id}"><div class="obs-card-top"><span class="badge ${esc(o.priority)}">${o.priority==='high'?tr('HIGH','ALTA'):o.priority==='medium'?tr('MEDIUM','MEDIA'):tr('LOW','BAJA')}</span><span class="obs-status">${tr('READY FOR REVIEW','LISTA PARA REVISIÓN')}</span></div><h3>${esc(o.area)}</h3><p class="obs-category">${esc(o.category)}</p><p>${esc(o.description)}</p><div class="obs-meta"><span>${esc(o.assignee?.name||tr('Unassigned','Sin asignar'))}</span><span>${fmt(o.created_at)}</span></div></button>`).join(''):`<div class="empty-state"><strong>${tr('No corrections awaiting review','No hay correcciones esperando revisión')}</strong><p>${tr('Completed corrections will appear here automatically.','Las correcciones completadas aparecerán aquí automáticamente.')}</p></div>`}</div></section>`);document.querySelectorAll('[data-id]').forEach(el=>el.onclick=async()=>{const id=el.dataset.id,current=captureView();await markViewed(id);if(current())navigate('detail',id)})}
let presenceTimer=null;
async function updateAppPresence(){if(!state.session||!state.profile||document.visibilityState==='hidden')return;const payload={user_id:state.profile.id,last_seen_at:new Date().toISOString(),updated_at:new Date().toISOString()};try{if(navigator.geolocation&&!sessionStorage.getItem('ge_location_denied'))navigator.geolocation.getCurrentPosition(async pos=>{if(state.profile?.id!==payload.user_id||document.visibilityState==='hidden')return;try{await db.from('user_app_presence').upsert({...payload,latitude:pos.coords.latitude,longitude:pos.coords.longitude,location_accuracy_m:pos.coords.accuracy,location_updated_at:new Date().toISOString()})}catch{}},()=>{sessionStorage.setItem('ge_location_denied','1')},{enableHighAccuracy:false,maximumAge:300000,timeout:5000});await db.from('user_app_presence').upsert(payload)}catch{}}
function startAppPresence(){if(presenceTimer)return;updateAppPresence();presenceTimer=setInterval(updateAppPresence,60000)}

async function readStickerNumber(file){
 if(!file)return '';
 if('TextDetector' in window){let bmp;try{bmp=await createImageBitmap(file);const blocks=await new TextDetector().detect(bmp),text=blocks.map(x=>x.rawValue||'').join(' '),matches=text.match(/[A-Z0-9][A-Z0-9-]{2,63}/gi)||[];return matches.sort((a,b)=>b.length-a.length)[0]||''}catch{}finally{bmp?.close()}}
 return '';
}
function orientationEvidenceField(name,number,title,description,camera,multiple=false){
 return '<div class="orientation-evidence-option"><label><b>#'+number+' · '+title+'</b><small>'+description+'</small></label><div class="orientation-source-actions"><button type="button" class="secondary" data-evidence-source="camera" data-evidence-name="'+name+'">'+tr('Take photo','Tomar foto')+'</button><button type="button" class="secondary" data-evidence-source="gallery" data-evidence-name="'+name+'">'+tr('Choose from gallery','Elegir de la galería')+'</button></div><input type="file" data-evidence-input="'+name+'" data-source="gallery" accept="image/*,.heic,.heif,.tif,.tiff" '+(multiple?'multiple ':'')+'hidden><input type="file" data-evidence-input="'+name+'" data-source="camera" accept="image/*" capture="'+camera+'" hidden><small data-evidence-count="'+name+'" aria-live="polite">'+tr('No photos selected','No hay fotos seleccionadas')+'</small><button type="button" class="secondary" data-evidence-clear="'+name+'" hidden>'+tr('Clear photos','Quitar fotos')+'</button></div>';
}

async function team(){const viewCurrent=captureView(),teamUserId=state.profile.id,teamProjectId=state.project;let lookupVersion=0;
 const project=state.projects.find(p=>p.id===teamProjectId)||{},isAdmin=state.profile.role==='admin',canEdit=['admin','safety_director','safety','supervisor'].includes(state.profile.role),canRegister=canEdit&&!!teamProjectId,canVerifyGlobally=canVerifyStickerAcrossJobsites(state.profile.role);
 frame('<section class="orientation-shell"><div class="section-heading"><div><h1>'+tr('Team · Safety Orientation','Team · Safety Orientation')+'</h1><p>'+tr('Verify a G&E Safety Orientation sticker and retrieve the employee orientation record.','Verifique un sticker de Safety Orientation G&E y consulte la ficha de orientación del empleado.')+'</p></div></div><section class="orientation-scan card"><div class="orientation-scan-icon">▣</div><div><small>G&E SAFETY ORIENTATION</small><h2>'+tr('Scan Sticker Number','Escanear Número del Sticker')+'</h2><p>'+tr('Take a clear photo of the numbered G&E sticker.','Tome una foto clara del sticker numerado de G&E.')+'</p></div><label class="orientation-camera">📷 '+tr('Take Sticker Photo','Tomar Foto del Sticker')+'<input id="sticker-camera" type="file" accept="image/*" capture="environment"></label><div class="orientation-lookup"><input id="sticker-number" maxlength="64" autocomplete="off" placeholder="'+tr('Sticker number','Número del sticker')+'"><button id="sticker-find">'+tr('Verify','Verificar')+'</button></div><small id="sticker-ocr-status"></small></section><div id="orientation-result"></div><div id="orientation-global-results"></div>'+ (canRegister?'<section class="quick-orientation-module card"><div class="quick-orientation-module-icon" aria-hidden="true">✓</div><div class="quick-orientation-module-copy"><small>TEAM FIELD · QUICK REGISTRATION</small><h2>'+tr('Quick Safety Orientation','Rápida Safety Orientación')+'</h2><p>'+tr('Register an employee and create a signed orientation report.','Registre a un empleado y cree un reporte de orientación firmado.')+'</p></div><button type="button" class="quick-orientation-launch" id="quick-orientation-open">'+tr('Open Quick Safety Orientation','Abrir Quick Safety Orientation')+'</button></section>':'')+ (canEdit&&!teamProjectId?'<div class="card">'+tr('Select a jobsite before registering an orientation.','Seleccione un jobsite antes de registrar una orientación.')+'</div>':'')+(canRegister?'<section class="card orientation-editor"><h2>'+tr('Register Safety Orientation','Registrar Safety Orientation')+'</h2><form id="orientation-form"><label>'+tr('Unique Sticker Number','Número Único del Sticker')+'<input name="sticker_number" required maxlength="64"></label><label>'+tr('Employee Name','Nombre del Empleado')+'<input name="employee_name" required maxlength="120"></label><label>'+tr('Company','Compañía')+'<input name="employee_company" maxlength="120"></label><label>'+tr('Position / Trade','Posición / Oficio')+'<input name="employee_position" maxlength="120"></label><label>'+tr('Orientation Date','Fecha de Orientación')+'<input name="orientation_date" type="date" required value="'+localDateKey()+'"></label><fieldset class="orientation-evidence-fields"><legend>'+tr('Required Orientation Evidence','Evidencia Requerida de Orientación')+'</legend>'+orientationEvidenceField('orientation_photo',1,tr('Employee Face ID','Employee Face ID'),tr('Clear front-facing identification photo.','Foto clara de frente para identificación.'),'user',false)+''+orientationEvidenceField('sticker_photo',2,tr('G&E Sticker Number','G&E Sticker Number'),tr('The unique sticker number must be clearly visible.','El número único del sticker debe verse claramente.'),'environment',false)+'</fieldset><label>'+tr('Notes','Notas')+'<textarea name="notes" maxlength="1200"></textarea></label><button type="submit">'+tr('Save Orientation Record','Guardar Ficha de Orientación')+'</button></form></section>':'')+'</section>');
 const quickOrientationBtn=document.querySelector('#quick-orientation-open');if(quickOrientationBtn)quickOrientationBtn.onclick=()=>navigate('quickOrientation');
 const input=document.querySelector('#sticker-number'),result=document.querySelector('#orientation-result'),globalResult=document.querySelector('#orientation-global-results'),status=document.querySelector('#sticker-ocr-status');
 const lookup=async()=>{const version=++lookupVersion,current=()=>viewCurrent()&&version===lookupVersion;const number=input.value.trim().toUpperCase();if(!teamProjectId&&!canVerifyGlobally){status.textContent=tr('Select a jobsite before verifying a sticker.','Seleccione un jobsite antes de verificar un sticker.');return}if(!number){status.textContent=tr('Enter a sticker number first.','Ingrese primero un número de sticker.');return}status.textContent='';globalResult.innerHTML='';try{result.innerHTML='<div class="card">'+tr('Verifying…','Verificando…')+'</div>';const [q,quickQuery,globalLookup]=await Promise.all([
 teamProjectId?db.from('safety_orientations').select('*,employee_profile:profiles!safety_orientations_employee_profile_id_fkey(id,name,email,role,position,phone,bio)').eq('sticker_number',number).eq('project_id',teamProjectId).maybeSingle():Promise.resolve({data:null,error:null}),
 teamProjectId?db.from('quick_safety_orientations').select('*').eq('sticker_number',number).eq('project_id',teamProjectId).eq('status','final').order('orientation_at',{ascending:false}):Promise.resolve({data:[],error:null}),
 canVerifyGlobally?db.rpc('verify_safety_sticker_global',{p_sticker_number:number}):Promise.resolve({data:[],error:null})
]);if(!current())return;if(q.error||quickQuery.error||globalLookup.error)return error(q.error||quickQuery.error||globalLookup.error);
const quickRecords=quickQuery.data||[];
const hasLocalRecord=!!q.data||quickRecords.length>0;
const globalMatches=canVerifyGlobally&&Array.isArray(globalLookup.data)?globalLookup.data:[];
globalResult.innerHTML=renderGlobalStickerMatches(globalMatches,teamProjectId,hasLocalRecord,{tr,esc});
const renderQuickMatches=async()=>{
 if(quickRecords.length>1)return quickStickerDuplicateMarkup(quickRecords,{tr,esc,fmt});
 const record=quickRecords[0];if(!record)return '';
 const photoUrls=await Promise.all((record.photo_paths||[]).slice(0,4).map(async path=>{
  try{return await signedDisplayImage('quick-orientation-photos',path,3600)||''}catch{return ''}
 }));
 const primaryPhotoPath=quickOrientationPrimaryPhotoPath(record);
 const firstStoredPhoto=Array.isArray(record.photo_paths)?record.photo_paths[0]:null;
 const facePhotoUrl=primaryPhotoPath?(primaryPhotoPath===firstStoredPhoto?photoUrls[0]:await signedDisplayImage('quick-orientation-photos',primaryPhotoPath,3600)):'';
 if(primaryPhotoPath&&!facePhotoUrl)throw Error(tr('The first Quick Orientation photo could not be loaded. Please try again.','No se pudo cargar la primera foto de orientación rápida. Intente nuevamente.'));
 const signatures=reportSignaturesReport('orientation',record.approvals||{},tr);
 const differentEmployee=q.data&&String(q.data.employee_name||'').trim().toUpperCase()!==String(record.employee_name||'').trim().toUpperCase();
 const conflict=differentEmployee?'<div class="card orientation-not-found" role="alert"><strong>'+tr('Sticker identity conflict','Conflicto de identidad del sticker')+'</strong><p>'+tr('The traditional and quick orientations assign this number to different employee names. Review both records; they have not been merged.','La orientación tradicional y la rápida asignan este número a nombres de empleados diferentes. Revise ambas fichas; no se han fusionado.')+'</p></div>':'';
 return conflict+quickStickerVerificationMarkup(record,{tr,esc,fmt,projectName:project.name,photos:photoUrls,facePhotoUrl,signatures});
};
const bindQuickReports=()=>result.querySelectorAll('[data-quick-verify-report]').forEach(button=>button.onclick=()=>current()&&navigate('quickOrientationReport',button.dataset.quickVerifyReport));
if(!q.data){
 if(!quickRecords.length){result.innerHTML=globalMatches.length?'':'<div class="card orientation-not-found"><strong>'+tr('Sticker not found','Sticker no encontrado')+'</strong><p>'+tr('No finalized Safety Orientation or Quick Safety Orientation is registered with this number for this jobsite.','No existe una orientación tradicional o rápida finalizada con este número para este jobsite.')+'</p></div>';return}
 result.innerHTML=await renderQuickMatches();if(!current())return;bindQuickReports();return
}
const o=q.data,disciplineQuery=await db.from('safety_discipline').select('*,issuer:profiles!safety_discipline_created_by_fkey(name,position)').eq('project_id',o.project_id).order('incident_date',{ascending:false}),disciplineRecords=matchOrientationWarnings(o,disciplineQuery.data||[]),warnings=disciplineRecords.filter(isFormalOrientationWarning),otherActions=disciplineRecords.filter(record=>!isFormalOrientationWarning(record)),warningTypes=summarizeOrientationWarnings(warnings);const certificatePaths=Array.isArray(o.certificate_photo_paths)?o.certificate_photo_paths:[],paths=[o.orientation_photo_path,o.sticker_photo_path,o.orientation_document_photo_path,...certificatePaths],signed=await Promise.all(paths.map(async p=>{if(!p)return '';return signedDisplayImage('orientation-photos',p)})),[photo,stickerPhoto,documentPhoto,...certificatePhotos]=signed;if(!current())return;const eventLog=await db.from('safety_orientation_events').insert({orientation_id:o.id,actor_id:teamUserId,event_type:'verified',detail:{project_id:teamProjectId}});if(!current())return;if(eventLog.error)return error(eventLog.error);result.innerHTML='<article class="card orientation-record"><div class="orientation-valid">✓ '+tr('ORIENTATION VERIFIED','ORIENTACIÓN VERIFICADA')+'</div><div class="orientation-person">'+(photo?'<img src="'+esc(photo)+'" alt="'+tr('Employee face','Cara del empleado')+'">':'<div class="orientation-photo-empty">👤</div>')+'<div class="orientation-person-summary"><div class="orientation-person-heading"><div><small>'+tr('STICKER NO.','STICKER NO.')+'</small><h2>'+esc(o.sticker_number)+'</h2><h3>'+esc(o.employee_name)+'</h3></div><span class="orientation-warning-badge" role="status" aria-label="'+(disciplineQuery.error?tr('Warning count unavailable','Conteo de advertencias no disponible'):tr('Warnings','Advertencias')+': '+warnings.length)+'">⚠ '+tr('WARNINGS','ADVERTENCIAS')+': '+(disciplineQuery.error?'—':warnings.length)+'</span></div><p>'+esc([o.employee_position,o.employee_company].filter(Boolean).join(' · ')||'—')+'</p></div></div><section class="orientation-record-section"><div class="orientation-record-heading"><div><small>EMPLOYEE SAFETY ORIENTATION RECORD</small><h3>'+tr('Employee Information','Información del Empleado')+'</h3></div><span class="orientation-record-id">'+tr('Sticker','Sticker')+' # '+esc(o.sticker_number)+'</span></div><div class="orientation-detail-grid"><div><small>'+tr('FULL NAME','NOMBRE COMPLETO')+'</small><strong>'+esc(o.employee_name)+'</strong></div><div><small>'+tr('COMPANY','COMPAÑÍA')+'</small><strong>'+esc(o.employee_company||'—')+'</strong></div><div><small>'+tr('POSITION / TRADE','POSICIÓN / OFICIO')+'</small><strong>'+esc(o.employee_position||'—')+'</strong></div><div><small>'+tr('ORIENTATION DATE','FECHA DE ORIENTACIÓN')+'</small><strong>'+esc(o.orientation_date||'—')+'</strong></div><div><small>'+tr('APP ACCOUNT','CUENTA DEL APP')+'</small><strong>'+esc(o.employee_profile?.email||'—')+'</strong></div><div><small>'+tr('APP ROLE','ROL EN EL APP')+'</small><strong>'+esc(o.employee_profile?.role?teamRoleLabel(o.employee_profile.role,tr):'—')+'</strong></div><div><small>'+tr('PHONE','TELÉFONO')+'</small><strong>'+esc(o.employee_profile?.phone||'—')+'</strong></div><div><small>'+tr('PROFILE NOTES','NOTAS DEL PERFIL')+'</small><strong>'+esc(o.employee_profile?.bio||'—')+'</strong></div></div></section><section class="orientation-record-section"><div class="orientation-record-heading"><div><small>DOCUMENTED EVIDENCE</small><h3>'+tr('Safety Orientation Evidence','Evidencia de Safety Orientation')+'</h3></div><span class="orientation-evidence-count">'+(2+(documentPhoto?1:0)+certificatePhotos.filter(Boolean).length)+' '+tr('files','archivos')+'</span></div><div class="orientation-evidence-grid"><figure><b>#1 · '+tr('EMPLOYEE FACE ID','EMPLOYEE FACE ID')+'</b>'+(photo?'<img src="'+esc(photo)+'" alt="">':'<div class="orientation-evidence-missing">'+tr('Legacy record — photo unavailable','Registro anterior — foto no disponible')+'</div>')+'</figure><figure><b>#2 · '+tr('G&E STICKER NUMBER','G&E STICKER NUMBER')+'</b><strong>'+esc(o.sticker_number)+'</strong>'+(stickerPhoto?'<img src="'+esc(stickerPhoto)+'" alt="">':'<div class="orientation-evidence-missing">'+tr('Legacy record — sticker photo unavailable','Registro anterior — foto del sticker no disponible')+'</div>')+'</figure>'+(documentPhoto?'<figure><b>#3 · '+tr('ORIENTATION DOCUMENT','DOCUMENTO DE ORIENTACIÓN')+'</b><img src="'+esc(documentPhoto)+'" alt=""></figure>':'')+(certificatePhotos.some(Boolean)?'<figure class="orientation-certificates"><b>#4 · '+tr('CERTIFICATES','CERTIFICADOS')+'</b><span class="orientation-cert-count">'+certificatePhotos.filter(Boolean).length+' '+tr('certificate photo(s)','foto(s) de certificados')+'</span><div class="orientation-certificate-gallery">'+certificatePhotos.filter(Boolean).map((src,i)=>'<div><small>'+tr('Certificate','Certificado')+' '+(i+1)+'</small><img src="'+esc(src)+'" alt="'+tr('Certificate','Certificado')+' '+(i+1)+'"></div>').join('')+'</div></figure>':'')+'</div><section class="orientation-warnings"><header><div><b>#5 · '+tr('WARNING NOTICES','AVISOS DE WARNING')+'</b><small>'+tr('Formal verbal, written and final warnings','Advertencias formales verbales, escritas y finales')+'</small></div><strong class="warning-count" aria-label="'+tr('Total formal warnings','Total de advertencias formales')+'">'+(disciplineQuery.error?'—':warnings.length)+'</strong></header>'+(disciplineQuery.error?'<p class="warning-unavailable">'+tr('Warning history is not available for your current access level.','El historial de warnings no está disponible para su nivel de acceso actual.')+'</p>':'<div class="warning-history">'+(warnings.length?'<div class="warning-type-summary"><small>'+tr('WARNINGS BY VIOLATION TYPE','WARNINGS POR TIPO DE VIOLACIÓN')+'</small><div>'+warningTypes.map(item=>'<span><b>'+esc(item.type)+'</b><strong>'+item.count+'</strong></span>').join('')+'</div></div><div class="warning-list">'+warnings.map((w,i)=>'<article><span class="warning-sequence">'+tr('WARNING','WARNING')+' '+(warnings.length-i)+'</span><div class="warning-item-content"><strong>'+esc(w.violation_type||tr('Unspecified violation','Violación no especificada'))+'</strong><small>'+esc(w.incident_date?fmt(w.incident_date):'—')+(w.action_level?' · '+esc(w.action_level.replaceAll('_',' ')):'')+'</small><small>'+tr('Recorded by','Registrado por')+': '+esc(w.issuer?.name||tr('Not recorded','No indicado'))+'</small><p><b>'+tr('Reason','Motivo')+':</b> '+esc(w.description||w.hazard_observed||w.company_rule||tr('No reason was entered.','No se indicó el motivo.'))+'</p><button type="button" class="secondary orientation-warning-report" data-record="'+esc(w.id)+'">'+tr('View full report','Ver reporte completo')+'</button></div></article>').join('')+'</div>':'<div class="warning-clear">✓ '+tr('No formal warnings matched this employee in this project.','No se encontraron advertencias formales para este empleado en este proyecto.')+'</div>')+(otherActions.length?'<details class="other-disciplinary-actions"><summary>'+tr('Other disciplinary actions','Otras acciones disciplinarias')+' ('+otherActions.length+')</summary><div class="warning-list">'+otherActions.map(w=>'<article><span>'+tr('OTHER ACTION','OTRA ACCIÓN')+'</span><div class="warning-item-content"><strong>'+esc(disciplinaryActionLabel(w))+'</strong><small>'+esc(w.incident_date?fmt(w.incident_date):'—')+' · '+esc(w.violation_type||tr('Unspecified violation','Violación no especificada'))+'</small><small>'+tr('Recorded by','Registrado por')+': '+esc(w.issuer?.name||tr('Not recorded','No indicado'))+'</small><p><b>'+tr('Reason','Motivo')+':</b> '+esc(w.description||w.hazard_observed||w.company_rule||tr('No reason was entered.','No se indicó el motivo.'))+'</p><button type="button" class="secondary orientation-warning-report" data-record="'+esc(w.id)+'">'+tr('View full report','Ver reporte completo')+'</button></div></article>').join('')+'</div></details>':'')+((disciplineQuery.data||[]).length>disciplineRecords.length?'<p class="warning-linkage-note">'+tr('Other disciplinary records exist in this project but are not directly linked to this orientation sticker. They are not included in this count.','Hay otros registros disciplinarios en este proyecto que no están vinculados a este sticker mediante el perfil del empleado o el nombre exacto. No se incluyen en este conteo.')+'</p>':'')+'</div>')+'</section></section><div class="orientation-meta"><div><small>'+tr('ORIENTATION DATE','FECHA DE ORIENTACIÓN')+'</small><strong>'+esc(o.orientation_date||'—')+'</strong></div><div><small>'+tr('PROJECT','PROYECTO')+'</small><strong>'+esc(project.name||'—')+'</strong></div><div><small>'+tr('STATUS','ESTADO')+'</small><strong>'+tr('Verified','Verificado')+'</strong></div></div>'+(o.notes?'<p class="orientation-notes">'+esc(o.notes)+'</p>':'')+(isAdmin?'<button class="danger orientation-delete" data-id="'+o.id+'" data-photos="'+esc(paths.filter(Boolean).join('|'))+'">× '+tr('Delete Orientation Record','Eliminar Ficha de Orientación')+'</button>':'')+reportSignaturesReport('orientation',o.approvals,tr)+'<button type="button" class="secondary registered-orientation-open-report" data-registered-orientation-report="'+esc(o.id)+'">⇩ '+tr('View Final Safety Orientation Report','Ver Reporte Final de Safety Orientation')+'</button></article>';const registeredReportButton=result.querySelector('[data-registered-orientation-report]');if(registeredReportButton)registeredReportButton.onclick=()=>current()&&navigate('safetyOrientationReport',o.id);if(quickRecords.length){const quickMarkup=await renderQuickMatches();if(!current())return;result.insertAdjacentHTML('beforeend',quickMarkup);bindQuickReports()}result.querySelectorAll('.orientation-warning-report').forEach(button=>button.onclick=()=>viewCurrent()&&navigate('disciplineReport',button.dataset.record));const del=result.querySelector('.orientation-delete');if(del)del.onclick=async()=>{if(!confirm(tr('Delete this orientation record permanently? This action is restricted to Admin.','¿Eliminar permanentemente esta ficha de orientación? Esta acción está restringida al Admin.')))return;const d=await db.from('safety_orientations').delete().eq('id',o.id);if(d.error)return error(d.error);const files=(del.dataset.photos||'').split('|').filter(Boolean);if(files.length)await db.storage.from('orientation-photos').remove(files);result.innerHTML='';input.value=''}}catch(err){if(current())error(err)}};
 document.querySelector('#sticker-find').onclick=lookup;input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();lookup()}};
 document.querySelector('#sticker-camera').onchange=async e=>{const file=e.target.files?.[0];if(!file)return;status.textContent=tr('Reading sticker number…','Leyendo número del sticker…');const number=await readStickerNumber(file);if(number){input.value=number.toUpperCase();status.textContent=tr('Number detected. Verify before opening the record.','Número detectado. Verifique antes de abrir la ficha.');lookup()}else status.textContent=tr('Automatic reading was not available. Enter the visible sticker number manually.','La lectura automática no estuvo disponible. Escriba manualmente el número visible del sticker.')};
 
 const evidencePhotos=new Map();
 const form=document.querySelector('#orientation-form');if(form)mountReportSignatures(form,'orientation',tr);
 const orientationUI=form?simplifyOrientationForm(form,tr):null;
 if(form){
  const updateEvidence=name=>{
   const files=evidencePhotos.get(name)||[];
   form.querySelector('[data-evidence-count="'+name+'"]').textContent=files.length?tr(files.length+' photo(s) selected',files.length+' foto(s) seleccionada(s)'):tr('No photos selected','No hay fotos seleccionadas');
   form.querySelector('[data-evidence-clear="'+name+'"]').hidden=!files.length;
   orientationUI.updateEvidence(name,files);
  };
  form.querySelectorAll('[data-evidence-source]').forEach(button=>button.onclick=()=>form.querySelector('[data-evidence-input="'+button.dataset.evidenceName+'"][data-source="'+button.dataset.evidenceSource+'"]').click());
  form.querySelectorAll('[data-evidence-input]').forEach(input=>input.onchange=()=>{
   const name=input.dataset.evidenceInput,selected=[...input.files];
   if(!selected.length)return;
   if(selected.some(file=>!file.size)){input.value='';return error(tr('Choose image files of 10 MB or less.','Elija imágenes de 10 MB o menos.'))}
   const files=selected.slice(0,1);
   evidencePhotos.set(name,files);input.value='';updateEvidence(name);
  });
  form.querySelectorAll('[data-evidence-clear]').forEach(button=>button.onclick=()=>{evidencePhotos.delete(button.dataset.evidenceClear);updateEvidence(button.dataset.evidenceClear)});
 }
 if(form)form.onsubmit=async e=>{e.preventDefault();const b=form.querySelector('button[type="submit"]'),d=new FormData(form),number=String(d.get('sticker_number')).trim().toUpperCase(),faceOriginal=evidencePhotos.get('orientation_photo')?.[0],stickerOriginal=evidencePhotos.get('sticker_photo')?.[0];if(!faceOriginal||!stickerOriginal){orientationUI.showMissingEvidence(!faceOriginal?'orientation_photo':'sticker_photo');return error(tr('Add Face ID and G&E Sticker Number photos to save the orientation.','Agregue las fotos de Face ID y G&E Sticker Number para guardar la orientación.'));}b.disabled=true;const uploaded=[];try{const exists=await db.from('safety_orientations').select('id').eq('sticker_number',number).maybeSingle();if(exists.error)throw exists.error;if(exists.data)throw Error(tr('This sticker number is already assigned. Every G&E sticker must be unique.','Este número de sticker ya está asignado. Cada sticker G&E debe ser único.'));const uploadEvidence=async(original,kind)=>{const file=await normalizeReportImage(original),ext=((file.name.split('.').pop()||'jpg').toLowerCase()),path=teamUserId+'/'+teamProjectId+'/'+kind+'-'+crypto.randomUUID()+'.'+ext,up=await db.storage.from('orientation-photos').upload(path,file,{contentType:file.type||'image/jpeg'});if(up.error)throw up.error;uploaded.push(path);return path},facePath=await uploadEvidence(faceOriginal,'face'),stickerPath=await uploadEvidence(stickerOriginal,'sticker');const save=await db.from('safety_orientations').insert({sticker_number:number,employee_name:String(d.get('employee_name')).trim(),employee_company:String(d.get('employee_company')||'').trim()||null,employee_position:String(d.get('employee_position')||'').trim()||null,orientation_date:d.get('orientation_date'),project_id:teamProjectId,orientation_photo_path:facePath,sticker_photo_path:stickerPath,notes:String(d.get('notes')||'').trim()||null,created_by:teamUserId,updated_by:teamUserId,approvals:reportApprovals('orientation',d)}).select('id').single();if(save.error)throw save.error;savedAction('Safety orientation and evidence saved.','Orientación de seguridad y evidencias guardadas.');form.reset();evidencePhotos.clear();form.querySelectorAll('[data-evidence-count]').forEach(node=>node.textContent=tr('No photos selected','No hay fotos seleccionadas'));form.querySelectorAll('[data-evidence-clear]').forEach(button=>button.hidden=true);form.querySelector('[name=orientation_date]').value=localDateKey();input.value=number;if(viewCurrent())navigate('safetyOrientationReport',save.data.id)}catch(err){if(uploaded.length)await db.storage.from('orientation-photos').remove(uploaded);error(err)}finally{b.disabled=false}};
}


async function registeredSafetyOrientationReportView(id){
 const viewCurrent=captureView(),projectId=state.project;
 if(!id||!projectId){navigate('team');return}
 const q=await db.from('safety_orientations').select('*').eq('id',id).eq('project_id',projectId).single();
 if(!viewCurrent())return;
 if(q.error)return error(q.error);
 const record=q.data,project=state.projects.find(p=>p.id===projectId)||{};
 try{
  const photos=await loadRegisteredOrientationEvidence(record,{
   fetchImage:path=>signedDisplayImage('orientation-photos',path,3600),
   tr
  });
  if(!viewCurrent())return;
  const signatures=reportSignaturesReport('orientation',record.approvals||{},tr);
  const markup=registeredSafetyOrientationReport(record,{tr,esc,fmt,project,photos,signatureMarkup:signatures});
  frame('<div class="no-print report-actions"><button type="button" class="secondary" id="registered-orientation-back">← '+tr('Back to Sticker Verification','Volver a Verificar Sticker')+'</button></div>'+markup);const exported=document.querySelector('article.report');if(exported)exported.dataset.geReportDate=record.orientation_date||record.created_at;
  const backButton=document.querySelector('#registered-orientation-back');
  if(backButton)backButton.onclick=()=>navigate('team');
 }catch(err){if(viewCurrent())error(err)}
}

function restrictedAdminAccess(){frame('<section class="card admin-access-restricted" role="alert"><h1>🔒 '+adminOnlyAccessMessage(tr)+'</h1><p>'+tr('This module is available only to administrators.','Este módulo solo está disponible para administradores.')+'</p><button type="button" id="team-admin-restricted-close">'+tr('Understood','Entendido')+'</button></section>');document.querySelector('#team-admin-restricted-close').onclick=()=>navigate('home',null,{replace:true});}
function restrictedTeamAdministration(){return restrictedAdminAccess()}
async function admin(){const viewCurrent=captureView();const isProjectsPage=state.page==='manageProjects';if(state.profile.role==='safety_director'&&!isProjectsPage){frame(`<section class="card"><button type="button" class="secondary" id="team-director-back">← ${tr('Back','Atrás')}</button><h1>${tr('Team Access & Activity','Acceso y Actividad del Team')}</h1><p>${tr('Assign access to one or multiple jobsites for each Safety team member.','Asigne acceso a uno o varios jobsites para cada integrante de Safety.')}</p><button type="button" id="team-director-access">☑ ${tr('Assign Projects to Safety','Asignar proyectos a Safety')}</button></section>`);document.querySelector('#team-director-back').onclick=()=>navigate('home');document.querySelector('#team-director-access').onclick=()=>navigate('projectAccess');return;}if(state.profile.role!=='admin')return restrictedAdminAccess();const [people,members,teamActivity]=isProjectsPage?[{data:[],error:null},{data:[],error:null},{data:{members:[]},error:null}]:await Promise.all([db.from('profiles').select('id,email,name,role,position').is('removed_at',null).order('name'),db.from('project_members').select('project_id,user_id'),db.functions.invoke('team-activity')]);if(!viewCurrent())return;if(people.error||members.error)return error(people.error||members.error);if(teamActivity.error||teamActivity.data?.error)return error(teamActivity.error||new Error(teamActivity.data.error));const teamMembers=teamActivity.data?.members||people.data.map(p=>({...p,auth_status:'pending',projects:[],activity:{observations:0,corrections:0,daily_reports:0,disciplinary_actions:0,total_actions:0}}));if(!viewCurrent())return;frame(`<button class="secondary" id="back">← ${tr('Back','Atrás')}</button><section class="card"><h1>${isProjectsPage?tr('Manage Projects','Administrar proyectos'):tr('Team Access Activity','Acceso y actividad del equipo')}</h1><form id="add-project"><label>${tr('Project name','Nombre del proyecto')}<input name="name" required maxlength="120"></label><label>${tr('Jobsite address','Dirección de la obra')}<input name="address" maxlength="240"></label><label>${tr('General contractor','Contratista general')}<input name="general_contractor" maxlength="120"></label><button>${tr('Create project','Crear proyecto')}</button></form></section><section class="card project-name-manager"><div class="section-heading"><div><h2>${tr('Manage projects','Administrar proyectos')}</h2><p>${tr('Update a project name or jobsite address.','Actualice el nombre o la dirección de la obra.')}</p></div></div><div class="project-name-list">${state.projects.length?state.projects.map(project=>'<form class="project-name-form" data-project-id="'+esc(project.id)+'"><label>'+tr('Project name','Nombre del proyecto')+'<input name="name" required maxlength="120" value="'+esc(project.name)+'"></label><label>'+tr('Jobsite address','Dirección de la obra')+'<input name="address" maxlength="240" value="'+esc(project.address||'')+'"></label><div><small>'+esc(project.general_contractor||'')+'</small><button type="submit">'+tr('Save project','Guardar proyecto')+'</button></div></form>').join(''):'<div class="empty-state">'+tr('No projects are available.','No hay proyectos disponibles.')+'</div>'}</div></section><section class="card invite-card"><div class="section-heading"><div><h2>${tr('Invite team member','Invitar miembro del equipo')}</h2><p>${tr('Send the invitation to the employee email address entered below. Any valid email address can be used.','Envía la invitación directamente al correo del empleado. Se puede usar cualquier correo válido.')}</p></div></div><form id="invite-member"><label>${tr('Full name','Nombre completo')}<input name="name" required maxlength="120"></label><label>${tr('Email address','Correo electrónico')}<input name="email" type="email" required placeholder="name@example.com"></label><label>${tr('Role','Rol')}<select name="role" required>${TEAM_ROLES.map(role=>`<option value="${role.value}">${tr(role.en,role.es)}</option>`).join('')}</select></label><label>${tr('Authorized project','Proyecto autorizado')}<select name="project_id" required>${state.projects.map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join('')}</select></label><button type="submit">✉️ ${tr('Send invitation email','Enviar invitación por correo')}</button><div id="invite-result" class="invite-result">${state.inviteLink?`<div class="invite-link-box"><label for="invite-link">${tr('Secure invitation link','Enlace seguro de invitación')}<input id="invite-link" type="url" readonly autocomplete="off" value="${esc(state.inviteLink)}"></label><button id="copy-invite-link" type="button" class="secondary">${tr('Copy invitation link','Copiar enlace de invitación')}</button><small>${tr('Share it privately. Anyone with this one-time link can activate this account.','Compártelo en privado. Cualquier persona con este enlace de un solo uso puede activar esta cuenta.')}</small></div>`:''}</div></form></section><section class="card team-control"><div class="section-heading"><div><h2>${tr('Team Access & Activity','Acceso y Actividad del Team')}</h2><p>${tr('See who accepted the invitation, who has entered the app and the safety work recorded by each member.','Vea quién aceptó la invitación, quién ha entrado al app y el trabajo de Safety registrado por cada miembro.')}</p></div></div><div class="team-project-access-entry"><button type="button" id="team-project-access-open" class="secondary">☑ ${tr('Assign Projects to Safety','Asignar proyectos a Safety')}</button><small>${tr('Select a team member and check authorized jobsites.','Seleccione un miembro del equipo y marque los jobsites autorizados.')}</small></div><div class="team-status-legend"><span class="team-dot active"></span>${tr('Activated','Activado')} <span class="team-dot invited"></span>${tr('Invited','Invitado')} <span class="team-dot pending"></span>${tr('Pending','Pendiente')}</div><div class="team-activity-filters"><label>${tr('Find employee','Buscar empleado')}<input id="team-member-search" type="search" placeholder="${tr('Name, email or role','Nombre, correo o rol')}" autocomplete="off"></label><label>${tr('Project','Proyecto')}<select id="team-project-filter"><option value="">${tr('All projects','Todos los proyectos')}</option>${state.projects.map(project=>`<option value="${esc(project.id)}">${esc(project.name)}</option>`).join('')}</select></label><label>${tr('Account status','Estado de cuenta')}<select id="team-status-filter"><option value="">${tr('All statuses','Todos los estados')}</option><option value="active">${tr('Activated','Activado')}</option><option value="invited">${tr('Invited','Invitado')}</option><option value="pending">${tr('Pending','Pendiente')}</option></select></label><small id="team-filter-count" role="status"></small></div><div class="team-dashboard">${teamMembers.map(p=>{const a=p.activity||{},accepted=p.auth_status==='active',signed=!!p.last_sign_in_at,status=p.active_now?tr('Active Now','Activo Ahora'):accepted?(signed?tr('Has Used App','Ha Usado el App'):tr('Invitation Accepted','Invitación Aceptada')):p.auth_status==='invited'?tr('Invitation Sent','Invitación Enviada'):tr('Pending Activation','Pendiente de Activación'),projects=(p.projects||[]).map(x=>x.name).join(', ')||tr('No project assigned','Sin proyecto asignado');return `<article class="team-user-card" data-search="${esc([p.name,p.email,p.role,p.position].filter(Boolean).join(' ').toLowerCase())}" data-project-ids="${esc((p.projects||[]).map(project=>project.id).join(','))}" data-auth-status="${esc(p.auth_status)}"><header><div class="team-avatar">${esc((p.name||p.email||'?').trim().charAt(0).toUpperCase())}</div><div><h3>${esc(p.name||p.email)}</h3><span>${esc(p.email)}</span><small>${esc(p.position||'')}</small><span class="team-role-badge">${tr('Role','Rol')}: ${esc(teamRoleLabel(p.role,tr))}</span></div><b class="team-state ${esc(p.auth_status)}">${esc(status)}</b></header><div class="team-user-meta"><div><small>${tr('PROJECTS','PROYECTOS')}</small><strong>${esc(projects)}</strong></div><div><small>${tr('INVITED','INVITADO')}</small><strong>${esc(p.invited_at?fmt(p.invited_at):'—')}</strong></div><div><small>${tr('ACCEPTED','ACEPTÓ')}</small><strong>${esc(p.accepted_at?fmt(p.accepted_at):'—')}</strong></div><div><small>${tr('LAST SIGN IN','ÚLTIMO INGRESO')}</small><strong>${esc(p.last_sign_in_at?fmt(p.last_sign_in_at):tr('Never','Nunca'))}</strong></div><div><small>${tr('APP STATUS','ESTADO APP')}</small><strong class="presence-state ${p.active_now?'online':'offline'}">${p.active_now?'● '+tr('ACTIVE NOW','ACTIVO AHORA'):'○ '+tr('OFFLINE','DESCONECTADO')}</strong></div><div><small>${tr('LAST APP ACTIVITY','ÚLTIMA ACTIVIDAD APP')}</small><strong>${esc(p.last_app_activity_at?fmt(p.last_app_activity_at):tr('Never','Nunca'))}</strong></div><div><small>${tr('LOCATION','LOCALIZACIÓN')}</small><strong>${p.location?esc(p.location.latitude.toFixed(5)+', '+p.location.longitude.toFixed(5))+'<small class="location-detail">±'+Math.round(p.location.accuracy_m||0)+'m · '+esc(p.location.updated_at?fmt(p.location.updated_at):'')+'</small>':tr('Location not shared','Localización no compartida')}</strong></div></div><div class="team-activity-grid"><div><strong>${a.observations||0}</strong><span>${tr('Observations','Observaciones')}</span></div><div><strong>${a.corrections||0}</strong><span>${tr('Corrections','Correcciones')}</span></div><div><strong>${a.daily_reports||0}</strong><span>Daily Reports</span></div><div><strong>${a.disciplinary_actions||0}</strong><span>${tr('Discipline','Disciplina')}</span></div></div><details class="team-member-details"><summary>${tr('View employee activity details','Ver detalles de actividad del empleado')}</summary><div class="team-detail-grid"><div><small>${tr('User ID','ID de usuario')}</small><strong>${esc(p.id)}</strong></div><div><small>${tr('Role','Rol')}</small><strong>${esc(teamRoleLabel(p.role,tr))}</strong></div><div><small>${tr('Position','Cargo')}</small><strong>${esc(p.position||tr('Not recorded','No registrado'))}</strong></div><div><small>${tr('Assigned projects','Proyectos asignados')}</small><strong>${esc(projects)}</strong></div><div><small>${tr('Last recorded action','Última acción registrada')}</small><strong>${esc(a.last_action_at?fmt(a.last_action_at):tr('Not recorded','No registrado'))}</strong></div></div><h4>${tr('Recorded report types','Tipos de reportes registrados')}</h4><div class="team-detail-grid">${[['observations',tr('Observations','Observaciones')],['corrections',tr('Corrections','Correcciones')],['daily_reports',tr('Daily JHA / Safety Walk','JHA / Inspección diaria')],['disciplinary_actions',tr('Disciplinary actions','Acciones disciplinarias')]].map(([key,label])=>`<div><small>${label}</small><strong>${Number(a[key]||0)} · ${tr('Latest','Último')}: ${esc(a.last_by_type?.[key]?fmt(a.last_by_type[key]):tr('Not recorded','No registrado'))}</strong></div>`).join('')}</div><h4>${tr('Activity by project','Actividad por proyecto')}</h4><div class="team-detail-grid">${(p.projects||[]).length?(p.projects||[]).map(project=>`<div><small>${esc(project.name)}</small><strong>${a.by_project?.[project.id]?.total_actions??tr('Not available','No disponible')} ${tr('recorded actions','acciones registradas')}</strong></div>`).join(''):`<div>${tr('No project assigned','Sin proyecto asignado')}</div>`}</div><p class="team-detail-note">${tr('Counts cover recorded observations, corrections, daily safety walks and disciplinary actions. Other report types are not included until verified by the data service. Location is shown only when shared by the device; it does not establish attendance at a jobsite.','Los conteos incluyen observaciones, correcciones, inspecciones diarias y acciones disciplinarias registradas. Otros reportes no se incluyen hasta verificar sus datos. La ubicación solo se muestra si el dispositivo la comparte y no acredita presencia en la obra.')}</p></details><footer><div class="team-footer-stats"><span>${tr('Recorded actions','Acciones registradas')}: <b>${a.total_actions||0}</b></span><span>${tr('Last recorded work','Último trabajo registrado')}: <b>${a.last_action_at?esc(fmt(a.last_action_at)):tr('No activity yet','Sin actividad')}</b></span></div><button type="button" class="secondary team-edit-member" data-member-id="${esc(p.id)}" aria-expanded="false">${tr('Edit Member','Editar miembro')}</button>${p.id!==state.profile.id&&p.role!=='admin'?`<button type="button" class="team-remove-member" data-user-id="${esc(p.id)}" data-user-name="${esc(p.name||p.email)}">× ${tr('Permanently Remove','Eliminar definitivamente')}</button>`:''}</footer><form class="team-member-edit" data-member-id="${esc(p.id)}" hidden><label>${tr('Full name','Nombre completo')}<input name="name" value="${esc(p.name||'')}" required maxlength="120" autocomplete="name"></label><label>${tr('Position / Job title','Posición / Cargo')}<input name="position" value="${esc(p.position||'')}" maxlength="120"></label><label>${tr('Role','Rol')}<select name="role" ${p.role==='admin'?'disabled':''}>${p.role==='admin'?'<option value="admin" selected>'+tr('Administrator','Administrador')+'</option>':TEAM_ROLES.map(role=>`<option value="${role.value}"${p.role===role.value?' selected':''}>${tr(role.en,role.es)}</option>`).join('')}</select>${p.role==='admin'?'<small>'+tr('Administrator role is protected.','El rol de administrador está protegido.')+'</small>':''}</label><div class="team-edit-actions"><button type="submit">${tr('Save Changes','Guardar cambios')}</button><button type="button" class="secondary team-edit-cancel">${tr('Cancel','Cancelar')}</button></div><div class="team-edit-status" role="status"></div></form></article>`}).join('')}</div></section>`);document.querySelector('#back').onclick=back;
 const accessButton=document.querySelector('#team-project-access-open');if(accessButton){accessButton.hidden=isProjectsPage||!['admin','safety_director'].includes(state.profile?.role);accessButton.onclick=()=>navigate('projectAccess');}
 // Preserve existing event handlers while presenting the two administration areas independently.
 if(isProjectsPage){if(state.profile.role==='admin')mountWoodProjects(state.projects,db,esc,woodDefaults);document.querySelector('.invite-card').style.display='none';document.querySelector('.team-control').style.display='none';}
 else{document.querySelector('#add-project').closest('.card').style.display='none';document.querySelector('.project-name-manager').style.display='none';}
 if(!isProjectsPage){const search=document.querySelector('#team-member-search'),project=document.querySelector('#team-project-filter'),status=document.querySelector('#team-status-filter'),count=document.querySelector('#team-filter-count');const filter=()=>{let shown=0;document.querySelectorAll('.team-user-card').forEach(card=>{const matches=card.dataset.search.includes(search.value.trim().toLowerCase())&&(!project.value||card.dataset.projectIds.split(',').includes(project.value))&&(!status.value||card.dataset.authStatus===status.value);card.hidden=!matches;if(matches)shown++});count.textContent=shown+' / '+teamMembers.length+' '+tr('members','miembros')};[search,project,status].forEach(control=>control.addEventListener('input',filter));filter();}
 document.querySelectorAll('.team-edit-member').forEach(button=>button.onclick=()=>{const form=button.closest('.team-user-card').querySelector('.team-member-edit');form.hidden=!form.hidden;button.setAttribute('aria-expanded',String(!form.hidden));if(!form.hidden)form.elements.name.focus()});
document.querySelectorAll('.team-member-edit').forEach(form=>{
 const toggle=form.closest('.team-user-card').querySelector('.team-edit-member');
 form.querySelector('.team-edit-cancel').onclick=()=>{form.reset();form.hidden=true;toggle.setAttribute('aria-expanded','false');toggle.focus()};
 form.onsubmit=async event=>{
  event.preventDefault();const name=form.elements.name.value.trim(),position=form.elements.position.value.trim(),role=form.elements.role.value,submit=form.querySelector('[type="submit"]'),status=form.querySelector('.team-edit-status');
  if(!name){form.elements.name.focus();return}if(role!=='admin'&&!isAssignableTeamRole(role)){status.textContent=tr('Select a valid team role.','Seleccione un rol válido.');return}
  const buttons=[...form.querySelectorAll('button')];buttons.forEach(button=>button.disabled=true);status.textContent=tr('Saving…','Guardando…');
  try{
   const result=await db.rpc('admin_update_member_profile',{p_member_id:form.dataset.memberId,p_name:name,p_position:position,p_role:role});
   if(result.error)throw result.error;if(!result.data?.length)throw Error(tr('The change was not saved.','El cambio no se guardó.'));
   if(form.dataset.memberId===state.profile.id)Object.assign(state.profile,result.data[0]);
   savedAction('Member changes saved.','Cambios del miembro guardados.');await load();if(viewCurrent())await admin();
  }catch(err){status.textContent=err?.message||String(err)}
  finally{buttons.forEach(button=>button.disabled=false)}
 };
});document.querySelectorAll('.team-remove-member').forEach(btn=>btn.onclick=async()=>{
 const userId=btn.dataset.userId,userName=btn.dataset.userName||tr('this member','este miembro');
 if(!userId||userId===state.profile.id)return;
 if(!window.confirm(tr(`Permanently remove ${userName} from the team and all jobsites? Access will be revoked. Existing reports will be preserved. You can invite the same email again.`,`¿Eliminar definitivamente a ${userName} del Team y de todos los jobsites? Se retirará su acceso y se conservarán los reportes existentes. Podrá volver a invitar el mismo correo.`)))return;
 const original=btn.textContent;btn.disabled=true;btn.textContent=tr('Removing…','Eliminando…');
 try{
  const result=await db.functions.invoke('remove-team-member',{body:{user_id:userId}});
  if(result.error||result.data?.error)throw Error(result.data?.error||result.error?.message);
  if(!result.data?.ok)throw Error(tr('Removal was not confirmed.','No se confirmó la eliminación.'));
  savedAction('Member permanently removed from the team. You can invite their email again.','Miembro eliminado definitivamente del Team. Puede volver a invitar su correo.');
  await load();if(viewCurrent())await admin();
 }catch(err){error(err)}finally{btn.disabled=false;btn.textContent=original}
});document.querySelector('#add-project').onsubmit=async ev=>{ev.preventDefault();const d=new FormData(ev.target),r=await db.from('projects').insert({name:d.get('name'),address:d.get('address'),general_contractor:d.get('general_contractor')});if(r.error)return error(r.error);savedAction('Project saved.','Proyecto guardado.');await load();if(viewCurrent())admin()};document.querySelectorAll('.project-name-form').forEach(form=>{form.onsubmit=async ev=>{ev.preventDefault();if(form.dataset.submitting==='true')return;const button=form.querySelector('button[type="submit"]'),projectId=form.dataset.projectId,d=new FormData(form),name=String(d.get('name')||'').trim(),address=String(d.get('address')||'').trim(),current=state.projects.find(project=>project.id===projectId);if(!current)return error(tr('This project is no longer available.','Este proyecto ya no está disponible.'));if(!name)return error(tr('Enter a project name.','Ingrese un nombre para el proyecto.'));if(name===current.name&&address===(current.address||''))return confirmAction(tr('No project changes to save.','No hay cambios del proyecto para guardar.'));form.dataset.submitting='true';button.disabled=true;try{const result=await db.from('projects').update({name,address}).eq('id',projectId).select('id').single();if(result.error)throw result.error;savedAction('Project details updated.','Datos del proyecto actualizados.');await load();if(viewCurrent())await admin()}catch(err){error(err)}finally{delete form.dataset.submitting;if(form.isConnected)button.disabled=false}}});const copyInviteButton=document.querySelector('#copy-invite-link');if(copyInviteButton)copyInviteButton.onclick=async()=>{const input=document.querySelector('#invite-link');if(!input)return;input.focus();input.select();try{await navigator.clipboard.writeText(input.value);copyInviteButton.textContent=tr('Copied','Copiado')}catch{const copied=document.execCommand?.('copy');copyInviteButton.textContent=copied?tr('Copied','Copiado'):tr('Select the link and copy it','Selecciona el enlace y cópialo')}};
document.querySelector('#invite-member').onsubmit=async ev=>{
 ev.preventDefault();const form=ev.currentTarget,button=form.querySelector('button[type="submit"]'),out=document.querySelector('#invite-result');
 if(form.dataset.submitting==='true')return;
 const d=new FormData(form),email=normalizeMemberEmail(d.get('email'));
 if(!email){out.className='invite-result error';out.textContent=tr('Enter a valid email address.','Ingrese un correo electrónico válido.');return}
 const name=String(d.get('name')||'').trim(),role=String(d.get('role')||''),projectId=String(d.get('project_id')||'');
 if(!name||!isAssignableTeamRole(role)||!state.projects.some(p=>String(p.id)===projectId)){
  out.className='invite-result error';out.textContent=tr('Check the name, role and authorized project.','Revise el nombre, rol y proyecto autorizado.');return;
 }
 form.dataset.submitting='true';const originalButtonText=button.textContent;
 state.inviteLink=null;out.replaceChildren();out.className='invite-result';out.setAttribute('role','status');out.textContent=tr('Sending invitation email…','Enviando invitación por correo…');button.disabled=true;button.textContent=tr('Sending…','Enviando…');
 try{
  const {data:result,error:err}=await db.functions.invoke('invite-team-member',{body:{name,email,role,project_id:projectId,redirect_to:window.location.origin}});
  if(err||result?.error){let detail=result?.error;if(!detail&&err?.context){try{const response=await err.context.clone().json();detail=response.error||response.message}catch{}}throw new Error(detail||err?.message||tr('Could not send the invitation email.','No se pudo enviar el correo de invitación.'))}
  if(result?.invite_link&&!result?.email_sent){
   state.inviteLink=result.invite_link;
   out.className='invite-result error';
   out.textContent=tr('The account and project access are ready, but automatic email delivery failed. Copy the secure invitation link below and send it privately to '+email+'.','La cuenta y el acceso al proyecto están listos, pero falló el envío automático. Copia el enlace seguro de invitación de abajo y envíaselo en privado a '+email+'.');
   const linkBox=document.createElement('div');linkBox.className='invite-link-box';
   const linkLabel=document.createElement('label');linkLabel.textContent=tr('Secure invitation link','Enlace seguro de invitación');
   const linkInput=document.createElement('input');linkInput.type='url';linkInput.readOnly=true;linkInput.value=result.invite_link;linkInput.setAttribute('aria-label',linkLabel.textContent);
   const copyButton=document.createElement('button');copyButton.type='button';copyButton.className='secondary';copyButton.textContent=tr('Copy invitation link','Copiar enlace de invitación');
   copyButton.onclick=async()=>{try{await navigator.clipboard.writeText(linkInput.value);copyButton.textContent=tr('Copied','Copiado')}catch{linkInput.focus();linkInput.select();copyButton.textContent=tr('Select and copy the link','Selecciona y copia el enlace')}};
   linkBox.append(linkLabel,linkInput,copyButton);form.reset();out.append(linkBox);
   const deliveryDetail=document.createElement('small');deliveryDetail.className='invite-delivery-detail';deliveryDetail.textContent=tr('Email delivery detail: ','Detalle del envío: ')+(result.delivery_error||tr('No additional detail was returned.','No se recibió más detalle.'));out.append(deliveryDetail);
   confirmAction(tr('Automatic email delivery failed. Secure invitation link is available below.','Falló el envío automático. El enlace seguro está disponible abajo.'),'error');return
  }
  if(result?.email_sent!==true&&result?.existing!==true)throw new Error(tr('The server did not confirm that an invitation email was sent.','El servidor no confirmó el envío del correo de invitación.'));
  out.className='invite-result success';out.textContent=result.email_sent?tr('Invitation email sent to '+email+'. Ask the employee to check their inbox and spam folder.','Invitación enviada a '+email+'. Pídele al empleado que revise la bandeja de entrada y de spam.'):tr('Existing team member added to this project successfully.','Miembro existente agregado correctamente a este proyecto.');
  confirmAction(out.textContent);form.reset();await load();
 }catch(err){state.inviteLink=null;out.className='invite-result error';out.textContent=err?.message||tr('Could not send the invitation email.','No se pudo enviar el correo de invitación.')}
 finally{delete form.dataset.submitting;if(button.isConnected){button.disabled=false;button.textContent=originalButtonText}}
}
}

const SAFETY_WALK_ITEMS=[
['Focus Four — Fall Protection','Guardrails, floor openings, covers, leading edges and personal fall protection'],
['Fall Protection Equipment — Harness / SRL / Yo-Yo / Lifelines','Harness condition and labels, connectors, self-retracting lifelines, lifelines, anchorage and pre-use inspection'],
['Floor Openings / Hole Covers / Guardrails','Openings and edges protected; covers secured and identified where applicable; guardrail systems maintained'],
['Rebar / River Caps — Impalement Protection','Exposed reinforcing steel protected against impalement; protection appropriate to the hazard and maintained in place'],
['Focus Four — Struck-By','Falling objects, material handling, vehicles, barricades and overhead work'],
['Focus Four — Caught-In / Between','Pinch points, equipment swing radius, stored energy and crushing hazards'],
['Focus Four — Electrical','Temporary power, cords, GFCI, panels and exposed energized parts'],
['PPE','Hard hats, eye/face protection, gloves, high visibility, footwear and task-specific PPE'],
['Housekeeping / Cleanliness — OSHA 1926.25','Work areas kept clear of debris, scrap lumber, protruding nails, waste and trip hazards throughout the shift; combustible debris removed regularly'],
['Work Area Organization / Material Storage — OSHA 1926.250','Materials stacked and secured against sliding, falling or collapse; staging clear of edges, openings, aisles and access routes'],
['Aisles / Passageways / Emergency Egress','Required access routes, stairs, aisles, passageways and exits clear and unobstructed'],
['Safety Rules / Work-Practice Compliance','Crew follows applicable jobsite safety rules, established controls, posted signs, barricades and task-specific safe-work procedures'],
['Crew Conduct / Respect / Safety Cooperation — G&E Policy','Professional and respectful conduct maintained; workers follow Safety and supervisor instructions, communicate hazards and do not interfere with protective measures'],
['No Smoking / Open Flame Control — G&E Policy / OSHA Fire Prevention','G&E/project no-smoking rules followed; smoking/open flames prohibited and posted where operations or materials create a fire hazard'],
['Posted Signs / Barricades / Restricted Areas','Required warning signs, tags, barricades and controlled/restricted work areas visible, maintained and respected'],
['Ladders / Stairways — OSHA 1926 Subpart X','Ladders inspected and used as designed; stable setup, safe access, proper extension/securement where applicable; damaged ladders removed from service'],
['Fire Protection / Extinguishers — OSHA 1926.150','Required firefighting equipment available, conspicuously located, accessible, inspected and maintained in operating condition'],
['Flammable Liquids / Fuel Storage','Approved containers/storage practices, ignition controls, required signs and separation from unsafe ignition sources'],
['Compressed Gas Cylinders / Welding','Cylinders secured and protected; valves/caps, hoses, regulators, separation and hot-work controls appropriate to the operation'],
['Hand / Power Tools','Guards and safety devices in place; tools and cords visibly serviceable; tools used for intended purpose'],
['Scaffolds / Swing Stage','Access, platforms, guardrails, tie-ins and visible unsafe conditions'],
['Cranes / Rigging / Hoisting','Rigging condition, suspended loads, taglines, exclusion zones and signaling'],
['Radio Communication / Signaling','Working radios available where required; communication between operator, signal person, spotter and crew verified before work'],
['Aerial Lifts / MEWP','Pre-use condition, fall protection, controls and work-area setup'],
['Forklift / Telehandler / Equipment','Operator controls, pedestrian separation, alarms, authorization/training applicable to equipment and operating area'],
['Excavation / Trenching','Competent-person inspection, safe access/egress, utilities, spoil placement, atmospheric concerns where applicable and protective system when required'],
['Concrete / Masonry','Formwork, reinforcing steel protection, pump operations, controlled zones and falling-object exposure'],
['Silica / Dust / Respiratory','Engineering/work-practice controls, wet methods or HEPA where applicable, respiratory protection and exposure concerns'],
['Hazard Communication','Labels, SDS access, chemical storage and employee awareness'],
['Traffic Control / MOT — Daily Compliance','Traffic-control setup reviewed; signs, barricades, devices, flaggers/spotters, high-visibility protection and pedestrian/public protection in place'],
['Potable Drinking Water / Worker Hydration','Adequate potable drinking water available and accessible; sanitary dispensing and drinking supplies maintained'],
['Heat / Weather / Lightning','Water, rest, shade, acclimatization and severe-weather/lightning precautions'],
['Sanitation / Toilets / Handwashing','Required sanitary facilities available, accessible and maintained for the work performed'],
['Illumination / Visibility','Work areas, access routes, stairs and task locations have adequate illumination for safe operations'],
['Noise / Hearing Protection','Noise exposure considered; hearing protection and applicable controls used where required'],
['Emergency / First Aid','First-aid supplies, emergency contacts, emergency access and response readiness'],
['Foreman Daily Report Compliance','Required daily field/safety reports, pre-task/JHA documentation, crew communication and follow-up items completed'],
['Training / Qualifications / Required Documentation','Workers performing regulated or specialized tasks have applicable training, qualification, authorization or documentation'],
['New Worker / Site Orientation','New or transferred workers identified, site orientation completed, applicable hazards communicated and supervisor/foreman aware'],
['Safety Communication / Crew Coordination','Daily safety expectations communicated; foreman, Safety, operators and crews have an effective method to report hazards, changes and emergency information'],
]


async function backupCloudCall(body){
 const result=await db.functions.invoke('backup-cloud',{body});
 if(result.error){let message=result.data?.error;try{if(!message&&result.error.context)message=(await result.error.context.json()).error}catch{}throw Error(message||tr('Cloud connection could not be checked. Try again.','No se pudo comprobar la conexión. Inténtalo nuevamente.'))}
 if(result.data?.error)throw Error(result.data.error);return result.data;
}

let tabletWeeklyTimer=null,tabletWeeklyRunning=false;
function scheduleWeeklyTabletBackup(delay=30000){
 if(tabletWeeklyTimer)clearTimeout(tabletWeeklyTimer);
 tabletWeeklyTimer=setTimeout(()=>{tabletWeeklyTimer=null;void runWeeklyTabletBackup()},delay);
}
async function runWeeklyTabletBackup(){
 // iPad Safari suspends closed/background tabs: do not promise background execution.
 if(tabletWeeklyRunning||document.hidden||navigator.onLine===false||!state.session?.user?.id||state.profile?.role!=='admin'||!state.project)return;
 tabletWeeklyRunning=true;
 const userId=state.session.user.id,projectId=state.project,scope=tabletBackupScope(userId,projectId);
 const retryKey='ge_weekly_backup_attempt:'+scope;
 try{
  const existing=await latestTabletBackup(userId,projectId);
  if(!weeklyBackupDue(existing))return;
  if(Date.now()-Number(localStorage.getItem(retryKey)||0)<6*60*60*1000)return; // Avoid repeated failed large downloads.
  localStorage.setItem(retryKey,String(Date.now()));
  const complete=await createVerifiedTabletBackup({db,userId,projectId});
  localStorage.removeItem('ge_weekly_backup_error:'+scope);
  if(state.page==='cloudBackup'&&state.project===projectId&&state.session?.user?.id===userId){
   const status=document.querySelector('#tablet-weekly-status');
   if(status)status.textContent=tr('Automatic verified copy saved on this device: ','Copia automática verificada guardada en este dispositivo: ')+complete.name;
  }
 }catch(err){
  // Never report completion if verification or local persistence failed.
  localStorage.setItem('ge_weekly_backup_error:'+scope,String(err?.message||err).slice(0,250));
 }finally{tabletWeeklyRunning=false}
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)scheduleWeeklyTabletBackup(5000)});
window.addEventListener('online',()=>scheduleWeeklyTabletBackup(5000));
setInterval(()=>{if(!document.hidden)scheduleWeeklyTabletBackup(5000)},15*60*1000);

async function cloudBackup(){const viewCurrent=captureView();
 if(!canAccessAdminOnlyPage(state.profile.role,'cloudBackup'))return restrictedAdminAccess();
 const projectId=state.project,project=state.projects.find(p=>p.id===projectId);if(!project)return error(tr('Select a project first.','Seleccione un proyecto primero.'));
 const q=await db.from('cloud_backups').select('*').eq('project_id',projectId).order('created_at',{ascending:false}).limit(30);if(!viewCurrent())return;if(q.error)return error(q.error);
 let cloud,connectionError='';try{cloud=await backupCloudCall({action:'status',project_id:projectId})}catch(err){connectionError=err.message;cloud={provider:'supabase',providers:[],exports:[]}}
 if(state.project!==projectId||state.page!=='cloudBackup')return;
 let tabletSaved=[],tabletSaveError='';
 try{tabletSaved=await listTabletBackups(state.session.user.id,projectId)}catch(err){tabletSaveError=String(err?.message||err)}
 if(!viewCurrent())return;
 const latestSaved=tabletSaved[0],tabletScope=tabletBackupScope(state.session.user.id,projectId);
 const lastWeeklyError=localStorage.getItem('ge_weekly_backup_error:'+tabletScope);
 const tabletHistory=tabletSaved.map(row=>'<div class="backup-row"><span class="backup-state completed">✓</span><div><b>'+esc(row.name)+'</b><small>'+esc(fmt(row.savedAt))+' · '+formatBackupBytes(row.size)+' · '+(row.source==='automatic'?tr('Automatic','Automático'):tr('Manual','Manual'))+'</small></div><button type="button" class="secondary" data-tablet-download="'+esc(row.key)+'">'+tr('Save ZIP to Files','Guardar ZIP en Archivos')+'</button></div>').join('');
 const labels={supabase:tr('Local · PC / Tablet / Phone','Local · PC / Tablet / Teléfono'),google_drive:'Google Drive',dropbox:'Dropbox'},current=cloud.provider||'supabase',rows=q.data||[],autoReports=cloud.automatic_reports||{enabled:false,counts:{}};
 const providerCards=['google_drive'].map(p=>{
  const info=(cloud.providers||[]).find(x=>x.provider===p),connected=info?.connection,configured=Boolean(info?.configured);
  const setup=p==='dropbox'?'':(!configured?
   '<details><summary>'+tr('Setup instructions','Instrucciones de configuración')+'</summary><p>'+tr('Create Google OAuth credentials and save these secrets in Supabase:','Crea credenciales OAuth de Google y guarda estos secretos en Supabase:')+'</p><code>GOOGLE_BACKUP_CLIENT_ID<br>GOOGLE_BACKUP_CLIENT_SECRET</code><p>'+tr('Authorized redirect URL:','URL de redirección autorizada:')+'</p><code class="backup-callback">'+esc(cloud.callback_url||'')+'</code><p>'+tr('Enable Drive API and use the drive.file permission.','Habilita Drive API y usa el permiso drive.file.')+'</p></details>':'');
  return '<article class="backup-provider-card"><h3>'+labels[p]+'</h3><p>'+esc(connected?.account_label||(!configured?tr('Provider setup pending','Configuración del proveedor pendiente'):tr('Account not connected','Cuenta sin conectar')))+'</p>'+
   '<button type="button" data-connect="'+p+'" '+(!configured?'disabled':'')+'>'+tr(connected?'Reconnect account':'Connect account',connected?'Reconectar cuenta':'Conectar cuenta')+'</button>'+
   (connected?'<button type="button" class="secondary" data-disconnect="'+p+'">'+tr('Disconnect','Desconectar')+'</button>':'')+setup+'</article>';
 }).join('')+'<article class="backup-provider-card"><h3>'+tr('Local · PC / Tablet / Phone','Local · PC / Tablet / Teléfono')+'</h3><p>'+tr('Download a verified ZIP with records, photos and saved PDFs. No external account needed.','Descarga un ZIP verificado con registros, fotos y PDFs guardados. No requiere cuenta externa.')+'</p><p>'+tr('Up to 200 MB per ZIP. Keep this page open. Save the file in Downloads or Files.','Hasta 200 MB por ZIP. Mantén esta página abierta. Guarda el archivo en Descargas o Archivos.')+'</p><button type="button" id="backup-local-select">'+tr('Select local backup','Seleccionar respaldo local')+'</button></article>';
 const dropboxInfo=(cloud.providers||[]).find(x=>x.provider==='dropbox');
 const dropboxConnected=Boolean(dropboxInfo?.connection);
 const dropboxQuickPanel=dropboxConnected?
  '<div class="backup-card" id="backup-dropbox-start"><h2>'+tr('Dropbox · Company-wide','Dropbox · Corporativo')+'</h2><p>'+tr('Connected account: ','Cuenta conectada: ')+esc(dropboxInfo.connection.account_label||'Dropbox')+'</p><p>'+tr('One authorization works for ALL current and future GE ONE projects on iPad, mobile and desktop.','Una sola autorización funciona para TODOS los proyectos actuales y futuros de GE ONE, en iPad, móvil y computadora.')+'</p><button type="button" id="backup-dropbox-test">'+tr('Test connection and upload','Probar conexión y envío')+'</button> <button type="button" class="secondary" data-connect="dropbox">'+tr('Reconnect Dropbox permissions','Renovar permisos de Dropbox')+'</button> <button type="button" class="secondary" data-disconnect="dropbox">'+tr('Disconnect for ALL projects','Desconectar de TODOS los proyectos')+'</button></div>':
  '<div class="backup-card" id="backup-dropbox-start"><h2>'+tr('Connect company Dropbox once','Conectar Dropbox corporativo una sola vez')+'</h2><p>'+tr('One approval protects PDF reports from every current and future project.','Una sola autorización permite respaldar los PDF de todos los proyectos actuales y futuros.')+'</p>'+
   (dropboxInfo?.configured?'<button type="button" data-connect="dropbox">'+tr('Authorize corporate Dropbox account','Autorizar Dropbox corporativo')+'</button>':dropboxSetupMarkup(cloud.callback_url,tr,esc))+
  '</div>';
 if(!viewCurrent())return;frame('<section class="backup-shell">'+dropboxQuickPanel+'<div class="backup-hero"><span>☁</span><div><small>G&E SAFETY DEPARTMENT</small><h1>'+tr('Cloud Backup Center','Centro de Respaldo en la Nube')+'</h1><p>'+tr('Manage the primary backup destination for this project.','Administra el destino principal de respaldos de este proyecto.')+'</p></div></div><div class="backup-status-card"><div><small>'+tr('CURRENT PROJECT','PROYECTO ACTUAL')+'</small><b>'+esc(project.name)+'</b></div><div><label for="backup-primary-storage"><small>'+tr('PRIMARY STORAGE · BACKUPS','ALMACENAMIENTO PRINCIPAL · RESPALDOS')+'</small></label><select id="backup-primary-storage" '+(connectionError?'disabled':'')+'>'+Object.entries(labels).map(([p,label])=>'<option value="'+p+'" '+(p===current?'selected':'')+' '+(p!=='supabase'&&!(cloud.providers||[]).find(x=>x.provider===p)?.connection?'disabled':'')+'>'+label+'</option>').join('')+'</select></div><div><small>'+tr('BACKUP ENGINE','MOTOR DE RESPALDO')+'</small><b>G&E Verified Backup v2</b></div></div><div class="backup-card"><p>'+tr('The selection is saved for this project. App records and evidence remain available through Supabase; the chosen provider receives backup copies.','La selección se guarda para este proyecto. Los registros y evidencias de la app siguen disponibles mediante Supabase; el proveedor elegido recibe copias de respaldo.')+'</p><div id="backup-progress" role="status" aria-live="polite">'+esc(connectionError)+'</div><button id="backup-refresh" type="button" class="secondary">'+tr('Refresh connection status','Actualizar estado de conexión')+'</button></div><div class="backup-card"><h2>'+tr('Automatic weekly backup · This device','Respaldo automático semanal · Este dispositivo')+'</h2><p>'+tr('Every 7 days, while G&E ONE is open and an Admin is signed in, a verified ZIP is saved in this tablet browser’s private storage. The two newest copies are kept. Open this page to export to Files; iPadOS can remove website storage.','Cada 7 días, cuando G&E ONE está abierta y un Admin tiene sesión, se guarda un ZIP verificado en el almacenamiento privado de este navegador. Se conservan las últimas dos copias. Desde aquí puedes exportarlas a Archivos; iPadOS puede borrar los datos del navegador.')+'</p><p id="tablet-weekly-status" role="status">'+(tabletSaveError?esc(tabletSaveError):latestSaved?tr('Last local backup: ','Último respaldo local: ')+esc(fmt(latestSaved.savedAt))+' · '+formatBackupBytes(latestSaved.size):tr('No verified backup stored on this tablet yet. The first automatic backup will run while the app is active.','Aún no hay respaldo verificado en este tablet. El primer respaldo automático se ejecutará mientras la app esté activa.'))+'</p>'+(lastWeeklyError?'<small class="backup-note">'+tr('Last automatic attempt not completed: ','Último intento automático sin completar: ')+esc(lastWeeklyError)+'</small>':'')+'<div class="backup-history">'+(tabletHistory||'<p class="empty-state">'+tr('No tablet ZIPs yet','No hay ZIPs en este tablet')+'</p>')+'</div></div><div class="backup-card"><h2>'+tr('Create Verified Backup','Crear Respaldo Verificado')+'</h2><p>'+tr('Includes project records, JHA photos, inventory, orientation evidence and saved final PDFs. Keep this page open during an external copy; interrupted copies can be resumed from history.','Incluye registros, fotos de JHA, inventario, evidencia de orientación y PDFs finales guardados. Mantén esta página abierta durante la copia externa; puedes reanudarla desde el historial.')+'</p><button id="create-cloud-backup" class="backup-create" '+(connectionError?'disabled':'')+'>'+tr('Back Up This Project to ','Respaldar Este Proyecto en ')+esc(labels[current])+'</button></div><div class="backup-card"><h2>'+tr('Automatic final PDF reports → Dropbox','Reportes PDF finales automáticos → Dropbox')+'</h2><p>'+tr('After Dropbox authorization, every finalized report PDF is copied by the server for all jobsites. The originals remain in GE ONE. Reports not yet exported to PDF must first be generated.','Después de autorizar Dropbox, el servidor copia los PDF finalizados de todos los jobsites. Los originales permanecen en GE ONE. Los reportes aún sin PDF deben generarlo primero.')+'</p><p id="backup-auto-status" role="status">'+(autoReports.enabled?tr('Automatic delivery ON','Envío automático ACTIVADO'):tr('Automatic delivery OFF','Envío automático DESACTIVADO'))+' · '+(autoReports.counts?.completed||0)+' '+tr('sent','enviados')+' · '+((autoReports.counts?.pending||0)+(autoReports.counts?.sending||0)+(autoReports.counts?.failed||0))+' '+tr('pending / retry','pendientes / reintentos')+'</p><p>'+tr('Confidential medical PDFs: ','PDF médicos confidenciales: ')+(autoReports.medical_counts?.completed||0)+' '+tr('delivered, ','enviados, ')+((autoReports.medical_counts?.pending||0)+(autoReports.medical_counts?.sending||0)+(autoReports.medical_counts?.failed||0))+' '+tr('pending/retry. Stored privately in a separate confidential Dropbox folder.','pendientes/reintentos. Guardados de forma privada en una carpeta confidencial separada de Dropbox.')+'</p>'+(autoReports.enabled?'<button type="button" class="secondary" id="backup-auto-toggle">'+tr('Pause automatic delivery','Pausar envío automático')+'</button>':'<button type="button" id="backup-auto-toggle" '+(!(cloud.providers||[]).some(item=>item.provider==='dropbox'&&item.connection)?'disabled':'')+'>'+tr('Enable automatic Dropbox delivery','Activar envío automático a Dropbox')+'</button>')+'</div><div class="backup-card"><h2>'+tr('Backup Destinations · Admin Only','Destinos de Respaldo · Solo Admin')+'</h2><div class="backup-connection-grid">'+providerCards+'</div><p class="backup-note">'+tr('One company-wide Dropbox connection serves every project. Credentials remain on the server; disconnecting never deletes existing Dropbox files.','Una sola conexión corporativa de Dropbox sirve a todos los proyectos. Las credenciales permanecen en el servidor y desconectar no borra archivos ya guardados.')+'</p></div></section>');
 let busy=false;
 const active=()=>state.project===projectId&&state.page==='cloudBackup',setBusy=value=>{busy=value;document.querySelectorAll('.backup-shell button,.backup-shell select').forEach(button=>{if(button.id==='backup-refresh'||!button.disabled||button.dataset.backupBusy==='true'){button.disabled=value;if(value)button.dataset.backupBusy='true';else delete button.dataset.backupBusy}})};
 const progress=text=>{if(active()){const node=document.querySelector('#backup-progress');if(node)node.textContent=text}};
 const copy=async id=>{let result;do{if(!active())return;result=await backupCloudCall({action:'export',project_id:projectId,provider:current,backup_id:id});progress(tr('Copying to ','Copiando en ')+labels[current]+': '+result.copied_count+'/'+result.total_files)}while(!result.done)};
 let localReady=null;
 const local=async id=>{progress(tr('Preparing local ZIP…','Preparando ZIP local…'));const result=await backupCloudCall({action:'local_download',project_id:projectId,backup_id:id});localReady=await prepareLocalBackup(result,(done,total)=>progress(tr('Downloading and verifying ','Descargando y verificando ')+done+'/'+total));try{await saveTabletBackup({userId:state.session.user.id,projectId,backupId:id,name:localReady.name,blob:localReady.blob,source:'manual'});progress(tr('Verified manual ZIP stored on this device.','ZIP manual verificado guardado en este dispositivo.'))}catch(err){progress(tr('Verified ZIP ready for manual download; tablet storage unavailable: ','ZIP verificado listo para descargar; almacenamiento local no disponible: ')+String(err?.message||err))}};
 const showLocal=()=>{if(!localReady||!active())return;const area=document.querySelector('#backup-progress'),link=document.createElement('a'),url=URL.createObjectURL(localReady.blob);link.href=url;link.download=localReady.name;link.className='button';link.textContent=tr('Save ZIP to this device','Guardar ZIP en este dispositivo');link.onclick=()=>confirmAction(tr('Backup ZIP download started.','Descarga del ZIP de respaldo iniciada.'));area.replaceChildren(link);setTimeout(()=>URL.revokeObjectURL(url),900000);};
 const run=async task=>{if(busy)return;setBusy(true);try{await task();savedAction('Backup action completed successfully.','Acción de respaldo completada correctamente.');if(active()){await cloudBackup();showLocal()}}catch(err){if(active()){await cloudBackup();error(err)}}finally{if(active())setBusy(false)}};
 document.querySelector('#backup-auto-toggle').onclick=()=>run(()=>backupCloudCall({action:'automatic_reports',project_id:projectId,enabled:!autoReports.enabled}));
 document.querySelector('#backup-local-select').onclick=()=>run(()=>backupCloudCall({action:'select',project_id:projectId,provider:'supabase'}));
 document.querySelectorAll('[data-local]').forEach(button=>button.onclick=()=>run(()=>local(button.dataset.local)));
 document.querySelectorAll('[data-tablet-download]').forEach(button=>button.onclick=async()=>{
  if(busy)return;
  button.disabled=true;
  try{
   const saved=await getTabletBackup(button.dataset.tabletDownload);
   if(!active()||!state.session?.user?.id||saved.key.split('|')[0]!==state.session.user.id)return;
   const area=document.querySelector('#backup-progress');
   if(!area)return;
   const url=URL.createObjectURL(saved.blob),link=document.createElement('a');
   link.href=url;link.download=tabletSaved.find(row=>row.key===saved.key)?.name||'GE-ONE-backup.zip';
   link.className='button';link.textContent=tr('Tap to save ZIP to Files','Toca para guardar ZIP en Archivos');
   area.replaceChildren(link);
   setTimeout(()=>URL.revokeObjectURL(url),5*60*1000);
  }catch(err){if(active())error(err)}
  finally{if(button.isConnected)button.disabled=false}
 });
 document.querySelector('#backup-refresh').onclick=()=>{if(!busy)cloudBackup()};
 document.querySelector('#backup-primary-storage').onchange=e=>{const provider=e.target.value;run(()=>backupCloudCall({action:'select',project_id:projectId,provider}))};
 document.querySelector('#create-cloud-backup').onclick=()=>run(async()=>{progress(tr('Creating and verifying local backup…','Creando y verificando respaldo local…'));const result=await db.functions.invoke('create-cloud-backup',{body:{project_id:projectId}});if(result.error||!result.data?.ok)throw Error(result.data?.error||result.error?.message||tr('Backup failed','El respaldo falló'));if(current!=='supabase')await copy(result.data.id);else await local(result.data.id)});
 document.querySelectorAll('[data-copy]').forEach(button=>button.onclick=()=>run(()=>copy(button.dataset.copy)));
 document.querySelectorAll('[data-disconnect]').forEach(button=>button.onclick=()=>{
  if(button.dataset.disconnect==='dropbox'&&!window.confirm(tr('Disconnect Dropbox for ALL G&E ONE projects? Automatic report sending will stop. Existing PDFs will not be deleted.','¿Desconectar Dropbox de TODOS los proyectos de G&E ONE? Se detendrá el envío automático. Los PDF existentes no se eliminarán.')))return;
  run(()=>backupCloudCall({action:'disconnect',project_id:projectId,provider:button.dataset.disconnect}));
 });
 const testDropbox=document.querySelector('#backup-dropbox-test');
 if(testDropbox)testDropbox.onclick=()=>run(async()=>{
  progress(tr('Testing Dropbox upload…','Probando el envío a Dropbox…'));
  const result=await backupCloudCall({action:'test_dropbox',project_id:projectId,provider:'dropbox'});
  if(!result.ok)throw Error(tr('Dropbox did not confirm the test file.','Dropbox no confirmó el archivo de prueba.'));
 });
 async function beginBackupConnection(provider,appKey=null){
  if(busy)return;
  // Open synchronously from the user gesture: Safari/iPad blocks windows opened after a network call.
  const popup=window.open('about:blank','ge_backup_connect','popup,width=650,height=750');
  setBusy(true);
  try{
   if(appKey!==null)await backupCloudCall({action:'setup_dropbox',project_id:projectId,provider:'dropbox',app_key:appKey});
   const result=await backupCloudCall({action:'connect',project_id:projectId,provider});
   // On phones with blocked popups, use same-tab OAuth rather than leaving the button unusable.
   if(!popup){window.location.assign(result.authorization_url);return;}
   const callbackOrigin=new URL(cloud.callback_url).origin;
   let timer=null;
   const finish=()=>{if(timer)clearInterval(timer);window.removeEventListener('message',onMessage)};
   const onMessage=event=>{
    if(event.source!==popup||event.origin!==callbackOrigin||event.data?.type!=='ge-cloud-backup-oauth')return;
    finish();if(active())cloudBackup();
    if(!event.data.success&&active())error(new Error(tr('Dropbox authorization was canceled or expired.','La autorización de Dropbox se canceló o expiró.')));
   };
   window.addEventListener('message',onMessage);
   popup.location.href=result.authorization_url;
   let ticks=0;
   timer=setInterval(()=>{if(++ticks>300||!active()){finish();return}if(popup.closed){finish();if(active())cloudBackup()}},2000);
  }catch(err){popup?.close();if(active())error(err)}
  finally{if(active())setBusy(false)}
 }
 document.querySelectorAll('[data-connect]').forEach(button=>button.onclick=()=>beginBackupConnection(button.dataset.connect));
 const dropboxSetup=document.querySelector('#backup-dropbox-setup-connect');
 if(dropboxSetup)dropboxSetup.onclick=()=>{
  const input=document.querySelector('#backup-dropbox-key'),key=String(input?.value||'').trim();
  if(!isValidDropboxAppKey(key)){input?.setCustomValidity(tr('Enter a valid App Key.','Introduce una App Key válida.'));input?.reportValidity();input?.setCustomValidity('');return;}
  void beginBackupConnection('dropbox',key);
 };
 const copyCallback=document.querySelector('#backup-dropbox-copy-callback');
 if(copyCallback)copyCallback.onclick=async()=>{
  try{await navigator.clipboard.writeText(cloud.callback_url);progress(tr('Callback address copied.','Dirección copiada.'))}
  catch{progress(tr('Select and copy the callback address shown above.','Selecciona y copia la dirección mostrada arriba.'))}
 };
 document.querySelectorAll('[data-manifest]').forEach(button=>button.onclick=async()=>{const result=await db.storage.from('cloud-backups').createSignedUrl(button.dataset.manifest,120);if(result.error)return error(result.error);window.open(result.data.signedUrl,'_blank','noopener')});
}
function formatBackupBytes(n){n=Number(n||0);if(n<1024)return n+' B';if(n<1048576)return (n/1024).toFixed(1)+' KB';if(n<1073741824)return (n/1048576).toFixed(1)+' MB';return (n/1073741824).toFixed(2)+' GB'}

const equipmentInspectionTypes={
 hotwork_jobsite:{name:'HOTWORK JOBSIDE',ref:HOTWORK_OSHA,items:HOTWORK_CHECKS},
 [RESHORING_TYPE]:RESHORING_DEFINITION,
 forklift:{name:'Forklift / Powered Industrial Truck',ref:'29 CFR 1910.178 / applicable construction equipment requirements',items:['Forks — cracks, bends, locking pins and heel wear','Mast, carriage, lift chains and rollers','Hydraulic cylinders, hoses and visible leaks','Tires / wheels / lug condition','Overhead guard and load backrest','Seat belt / operator restraint','Horn, backup alarm and warning devices','Lights / gauges / controls','Steering and service / parking brakes','Fluid levels / battery or fuel system','Data plate / capacity markings legible','No unusual noise, vibration or operational defect']},
 fire_extinguisher:{name:'Portable Fire Extinguisher',ref:'29 CFR 1926.150',items:['Extinguisher is conspicuously located and accessible','Correct type / rating for hazard and area','Safety pin and tamper seal intact','Pressure gauge / indicator in operable range where equipped','Hose and nozzle unobstructed and undamaged','Cylinder has no corrosion, dents, leakage or physical damage','Operating instructions / label legible','Inspection / maintenance information current','Mounting / cabinet secure and unobstructed','Unit is in operating condition; defective equipment replaced']},
 harness:{name:'Full Body Harness',ref:'29 CFR 1926.502(d)',items:['Manufacturer label / identification legible','Webbing free of cuts, tears, burns, abrasion and chemical damage','No mold, undue stretching or deterioration','D-rings not distorted, cracked or corroded','Buckles / adjusters operate and are not distorted','Stitching intact with no pulled or broken threads','Attachment points and mountings secure','No unauthorized alterations or additions','No evidence of fall arrest loading unless cleared per manufacturer','Equipment suitable for intended use and compatible system']},
 srl:{name:'Self-Retracting Lifeline (SRL / Yo-Yo)',ref:'29 CFR 1926.502(d)',items:['Manufacturer label / model / rating legible','Housing free of cracks, distortion and damage','Lifeline / web / cable free of cuts, kinks, broken wires or abrasion','Lifeline extends and retracts smoothly through full usable range','Locking mechanism engages during sharp pull test','Snap hook / carabiner closes and locks correctly','Swivel / connector free and undamaged','Impact / fall indicator not deployed','No corrosion, chemical, heat or welding damage','Anchorage/use configuration follows manufacturer limitations']},
 chain_sling:{name:'Alloy Steel Chain Sling',ref:'29 CFR 1926.251',items:['Permanent identification / rated capacity legible','Chain links free of cracks, deformation and excessive wear','No stretched, bent or twisted links','Hooks free of cracks, excessive throat opening or twist','Master links and coupling components undamaged','No makeshift fasteners / bolts used as repair','No evidence of heat, weld or chemical damage','Working load limit appropriate for planned lift','Sling has required inspection status / documentation','Defective sling immediately removed from service']},
 synthetic_sling:{name:'Synthetic Web Sling',ref:'29 CFR 1926.251',items:['Identification / rated capacity tag present and legible','Webbing free of acid / caustic burns','No melting, charring or weld spatter','No holes, tears, cuts, snags or embedded particles','No broken or worn stitching in load-bearing splice','No excessive abrasive wear or knots','Fittings free of distortion, cracks, pits or corrosion','Edges / contact surfaces will not cut or damage sling','Working load limit appropriate for hitch and lift','Defective sling immediately removed from service']},
 wire_rope_sling:{name:'Wire Rope Sling',ref:'29 CFR 1926.251',items:['Identification / rated capacity legible','No excessive broken wires','No kinking, crushing, bird-caging or distortion','No heat damage or arc strikes','No excessive corrosion or wear','End attachments / eyes / thimbles secure','Hooks and fittings free of cracks / deformation','No damaged core or localized diameter reduction','Working load limit appropriate for planned lift','Defective sling immediately removed from service']},
 power_tools:{name:'Portable Power Tools',ref:'29 CFR 1926 Subpart I / Subpart K as applicable',items:['Tool body / housing intact','Guards and safety devices installed and functional','Trigger / switch operates correctly','Cord, plug and strain relief undamaged','Grounding pin present or tool is double-insulated as applicable','Extension cord suitable and undamaged','GFCI protection used where required','Blades / bits / wheels compatible and in safe condition','Handles and auxiliary grips secure','No unauthorized modification or exposed wiring','Tool is clean and suitable for intended task']},
 scissor_lift:{name:'Scissor Lift',ref:'OSHA construction requirements applicable to mobile elevating work platforms',items:['Platform, deck and entry gate condition','Guardrails / midrails / toe protection intact','Controls and emergency stop function','Emergency lowering system functional','Tires / wheels / steering condition','Hydraulic system / cylinders / hoses — no leaks','Pothole protection / stabilizing system as equipped','Horn / alarms / warning devices functional','Battery / fuel / fluid condition','Manufacturer labels / capacity decals legible','No structural cracks, loose parts or unauthorized modifications']},
 boom_lift:{name:'Boom Lift / Aerial Lift',ref:'29 CFR 1926.453 and applicable fall protection requirements',items:['Platform / basket and gate condition','Boom / jib structural condition','Upper and lower controls functional','Emergency stop / emergency lowering functional','Hydraulic hoses / cylinders — no leaks or damage','Tires / wheels / outriggers as equipped','Alarms / horn / warning devices functional','Anchor point identified and undamaged','Harness / lanyard or restraint system available as required','Capacity / warning labels legible','No unauthorized modifications or structural damage']},
 ladder:{name:'Portable Ladder',ref:'29 CFR 1926.1053',items:['Rails free of cracks, bends and splits','Rungs / steps clean, secure and undamaged','Feet / non-slip bases present and serviceable','Spreaders / locking devices functional where equipped','Hardware and fasteners secure','No oil, grease or slippery contamination','Labels / duty rating legible','No field modifications or makeshift repairs','Correct ladder type and length for intended work','Defective ladder tagged and removed from service']},
 electrical:{name:'Extension Cords / GFCI / Temporary Power',ref:'29 CFR 1926 Subpart K',items:['Cord jacket free of cuts, abrasion and exposed conductors','Plug and receptacle bodies intact','Grounding pin present where required','Strain relief secure','No makeshift splices or taped repairs','GFCI protection provided where required','GFCI test/reset functions correctly','Cord rated for jobsite / intended environment','Connections protected from water and physical damage','Damaged equipment removed from service']},
 excavator:{name:'Excavator',ref:'29 CFR 1926.602 and manufacturer requirements',items:['Tracks / tires and undercarriage condition','Bucket / attachment / pins / locking system','Hydraulic hoses, cylinders and leaks','Boom / stick structural condition','Cab / windows / mirrors / camera visibility','Seat belt / restraint functional','Horn / backup alarm / warning devices','Lights / gauges / controls','Swing area / counterweight condition','Fire extinguisher if provided / required by site program','No unusual noise, damage or operational defect']},
 skid_steer:{name:'Skid Steer / Bobcat',ref:'29 CFR 1926.602 and manufacturer requirements',items:['Tires / tracks and wheel condition','Bucket / attachment and locking system','Lift arms / cylinders / hydraulic leaks','ROPS / FOPS structure condition','Seat belt and operator restraint bar','Interlocks / controls functional','Horn / backup alarm','Lights / gauges','Steps / grab handles clean and secure','No unauthorized modifications or operational defects']},
 backhoe_loader:{name:'Backhoe Loader',ref:'29 CFR 1926.602 and manufacturer requirements',items:['Tires / wheels / lug condition and inflation','Front loader bucket / cutting edge / pins / locking components','Backhoe boom / dipper / bucket / pins and linkage','Hydraulic hoses, cylinders, fittings and visible leaks','Outriggers / stabilizers and pads functional and undamaged','ROPS / FOPS and cab structural condition','Seat belt / operator restraint functional','Service brake / parking brake / steering controls','Horn / backup alarm / warning devices functional','Lights / mirrors / windows / camera visibility as equipped','Steps / handholds clean, secure and accessible','Controls / gauges / indicators operate correctly','Fluid levels and engine compartment visual condition','Manufacturer safety / capacity / warning labels legible','No unusual noise, structural damage, unauthorized modification or condition requiring removal from service']},
 excavation_daily:{name:'Daily Excavation Inspection',ref:'29 CFR 1926 Subpart P (1926.650–652); Appendix A–F as applicable',items:[
 'Competent person inspected before work and as needed after rain or changed conditions (1926.651(k))',
 'Underground utilities located and protected before excavation (1926.651(b))',
 'Soil classification and site conditions evaluated by competent person (Appendix A)',
 'Protective system in place at 5 ft or deeper unless stable rock; under 5 ft if hazardous (1926.652(a))',
 'Sloping, benching, shoring or shield designed and installed for actual conditions (1926.652)',
 'Protective system inspected for damage, movement or failure (1926.651(k))',
 'Safe egress for trenches 4 ft or deeper, within 25 ft lateral travel (1926.651(c)(2))',
 'Spoil piles and materials at least 2 ft from edge or restrained (1926.651(j)(2))',
 'Water accumulation controlled and precautions in place (1926.651(h))',
 'Hazardous atmosphere tested where reasonably expected in excavations over 4 ft (1926.651(g))',
 'Adjacent structures, foundations and sidewalks adequately supported (1926.651(i))',
 'Mobile equipment and workers protected from edge/falling loads (1926.651(e),(f))',
 'Excavation barricades, pedestrian protection and traffic controls adequate (1926.651(d))',
 'No employees beneath suspended loads or in unprotected hazardous areas (1926.651(e))',
 'No evidence of cave-in, fissures, sloughing, water seepage or other imminent hazard (1926.651(k))'
 ]},
 other:{name:'Other Equipment / Custom Inspection',ref:'Applicable OSHA standard + manufacturer instructions',items:['Equipment identification and manufacturer information verified','Safety guards / protective devices installed','Structural condition acceptable','Controls / emergency stops functional','Electrical / hydraulic / mechanical systems visually acceptable','Warnings / capacity / operating labels legible','No leaks, exposed hazards or unauthorized modifications','Required PPE / operator protection available','Manufacturer pre-use requirements completed','No condition requiring removal from service']}
};
function equipmentWeatherText(wx,tr,label){
 if(!wx||!Number.isFinite(Number(wx.temperature_f)))return tr('Weather unavailable','Clima no disponible');
 const bits=[label(wx.condition_code),Math.round(Number(wx.temperature_f))+'°F'];
 if(Number.isFinite(Number(wx.humidity_pct))&&wx.humidity_pct!==null)bits.push(tr('Humidity','Humedad')+' '+Math.round(Number(wx.humidity_pct))+'%');
 if(Number.isFinite(Number(wx.wind_mph))&&wx.wind_mph!==null)bits.push(tr('Wind','Viento')+' '+Math.round(Number(wx.wind_mph))+' mph');
 return bits.join(' · ');
}
async function equipmentInspection(){const formProjectId=state.project,formUserId=state.profile.id;const viewCurrent=captureView();
 const project=state.projects.find(p=>p.id===formProjectId);if(!project)return error(tr('Select a project first.','Seleccione un proyecto primero.'));
 if(state.detail===COMPETENT_PERSON_TYPE)return openCompetentPersonForm(project,formUserId,viewCurrent);
 const options=Object.entries(equipmentInspectionTypes).map(([k,v])=>`<option value="${k}">${esc(v.name)}</option>`).join('')+`<option value="${COMPETENT_PERSON_TYPE}">${COMPETENT_PERSON_NAME}</option>`;
 frame(`<section class="equipment-shell"><div class="equipment-hero"><span class="equipment-hero-icon">✓</span><div><small>G&E SAFETY DEPARTMENT</small><h1>${tr('Equipment Inspections','Inspección de Equipos')}</h1><p>${tr('Select equipment, complete the OSHA-oriented inspection, document defects and create the final PDF.','Seleccione el equipo, complete la inspección orientada a OSHA, documente defectos y cree el PDF final.')}</p></div></div><form id="equipment-form"><div class="equipment-card"><h2>1. ${tr('Select Equipment','Seleccione el Equipo')}</h2><div class="equipment-grid"><label>${tr('Equipment Type','Tipo de Equipo')}<select id="equipment-type" name="equipment_type">${options}</select></label><label>${tr('Inspection Date / Time','Fecha / Hora')}<input type="datetime-local" name="inspection_at" required><small>${tr('Florida / Eastern Time · verify before submitting','Hora de Florida / Este · verifique antes de finalizar')}</small></label><label>${tr('Equipment / Unit Name','Nombre del Equipo / Unidad')}<input name="equipment_name" placeholder="Forklift #2" required maxlength="120"></label><label>${tr('Asset / ID Number','Número Asset / ID')}<input name="asset_id"></label><label>${tr('Manufacturer','Fabricante')}<input name="manufacturer"></label><label>${tr('Model','Modelo')}<input name="model"></label><label>${tr('Serial Number','Número de Serie')}<input name="serial_number"></label><label>${tr('Location / Work Area','Ubicación / Área')}<input name="location" required maxlength="160"></label></div><div id="equipment-weather" class="equipment-weather" role="status" aria-live="polite">${tr('Loading jobsite weather…','Consultando clima del jobsite…')}</div><div id="equipment-standard" class="equipment-standard"></div></div><div class="equipment-card"><h2>2. ${tr('Inspector Information','Información del Inspector')}</h2><div class="equipment-grid"><label>${tr('Inspector / Safety Person','Inspector / Persona Safety')}<input name="inspector_name" required maxlength="120" value="${esc(state.profile.name||'')}"></label><label>${tr('Role','Cargo')}<input name="inspector_role" value="${esc(state.profile.role||'Safety')}"></label></div><label class="equipment-competent"><input type="checkbox" name="competent_person"> ${tr('Inspector is designated/qualified for this inspection where the applicable standard or employer program requires it.','El inspector está designado/calificado para esta inspección cuando la norma aplicable o el programa del empleador lo requiere.')}</label></div><div class="equipment-card"><h2>3. ${tr('Inspection Checklist','Checklist de Inspección')}</h2><div class="equipment-legend"><span class="pass">● PASS</span><span class="fail">● FAIL</span><span class="na">● N/A</span></div><div id="equipment-checklist"></div></div><div class="equipment-card"><h2>4. ${tr('Evidence & Corrective Action','Evidencia y Acción Correctiva')}</h2><label>${tr('Defects / Findings','Defectos / Hallazgos')}<textarea name="defects_found"></textarea></label><label>${tr('Corrective Action','Acción Correctiva')}<textarea name="corrective_action"></textarea></label><div class="equipment-grid"><label>${tr('Assigned To','Asignado A')}<input name="assigned_to"></label><label>${tr('Due Date','Fecha Límite')}<input type="date" name="due_date"></label></div><div class="equipment-evidence-field"><strong>${tr('Photos / Evidence','Fotos / Evidencia')}</strong><p>${tr('Take photos with the camera or select existing images from the gallery. Review thumbnails and remove unwanted photos before finishing. Images are optimized without stretching.','Tome fotos con la cámara o seleccione imágenes de la galería. Revise las miniaturas y elimine las fotos que no necesite antes de finalizar. Las imágenes se optimizan sin deformarse.')}</p><div class="equipment-photo-choices"><label>📷 ${tr('Take Photo','Tomar Foto')}<input type="file" name="evidence_camera" accept="image/*" capture="environment" multiple></label><label>▣ ${tr('Choose from Gallery','Elegir de Galería')}<input type="file" name="evidence" accept="image/*,.heic,.heif,.tif,.tiff" multiple></label></div></div><label>${tr('Additional Comments','Comentarios Adicionales')}<textarea name="comments"></textarea></label></div><div class="equipment-card equipment-final"><h2>5. ${tr('Final Equipment Status','Estado Final del Equipo')}</h2><div class="equipment-status"><label class="approved"><input type="radio" name="overall_status" value="approved"><span>✓ ${tr('APPROVED FOR USE','APROBADO PARA USO')}</span></label><label class="corrective"><input type="radio" name="overall_status" value="corrective_action"><span>! ${tr('CORRECTIVE ACTION REQUIRED','REQUIERE ACCIÓN CORRECTIVA')}</span></label><label class="remove"><input type="radio" name="overall_status" value="remove_from_service"><span>✕ ${tr('REMOVE FROM SERVICE','RETIRAR DE SERVICIO')}</span></label></div><div id="remove-options" hidden><label><input type="checkbox" name="removed_from_service"> ${tr('Equipment physically removed / isolated from service','Equipo físicamente retirado / aislado del servicio')}</label><label><input type="checkbox" name="tag_applied"> ${tr('Do Not Use / Out of Service tag applied','Etiqueta Do Not Use / Out of Service colocada')}</label></div></div><button type="submit" class="equipment-submit">${tr('Complete Equipment Inspection','Completar Inspección de Equipo')}</button></form></section>`);
 const form=document.querySelector('#equipment-form'),type=document.querySelector('#equipment-type'),list=document.querySelector('#equipment-checklist'),standard=document.querySelector('#equipment-standard'),remove=document.querySelector('#remove-options');mountReportSignatures(form,'equipment_form',tr);
 list.closest('.equipment-card').insertAdjacentHTML('beforebegin',reshoringForm(project,esc));
 const equipmentStatusLabels=[...form.querySelectorAll('.equipment-status label span')];
 const originalStatuses=equipmentStatusLabels.map(label=>label.textContent);
 const defectsFound=form.elements.namedItem('defects_found');
 const evidenceComments=form.elements.namedItem('comments');
 const correctiveAction=form.elements.namedItem('corrective_action');
 const mf2=mf2ReshoringProject(project);
 const updateWood=bindWoodControls(form,reshoringItems(mf2,project),mf2||!!project.wood_reshoring?.restriction,esc);
 form.querySelector('.jha-approval-fields').insertAdjacentHTML('beforebegin',`<section class="equipment-card" id="excavation-details" hidden><h2>EXCAVATION / TRENCH DETAILS</h2><div class="equipment-grid"><label>Depth (ft)<input name="exc_depth" type="number" min="0" step="0.1"></label><label>Width (ft)<input name="exc_width" type="number" min="0" step="0.1"></label><label>Soil classification<select name="exc_soil"><option value="">Select</option><option>Stable rock</option><option>Type A</option><option>Type B</option><option>Type C</option><option>Pending competent-person evaluation</option></select></label><label>Protective system<select name="exc_protection"><option value="">Select</option><option>Sloping</option><option>Benching</option><option>Shoring</option><option>Trench box / shield</option><option>Stable rock</option><option>Under 5 ft, competent person confirms no cave-in potential</option><option>Not installed / entry prohibited</option></select></label></div><p>Competent-person inspection is required before entry. Unsafe conditions require immediate removal of exposed workers.</p></section>`);
 form.querySelector('.jha-approval-fields').insertAdjacentHTML('beforebegin',hotworkFormMarkup());
 form.querySelector('.jha-approval-fields').insertAdjacentHTML('beforebegin',`<section id="hotwork-ai-review" class="equipment-card hw-ai-review" hidden><h2>AI QUICK REVIEW & IMPROVE</h2><p>Instant checklist guidance. Missing fields and unsafe answers appear in red; the review does not authorize hazardous work.</p><button type="button" class="secondary" data-hotwork-review-button>Review & Highlight Issues</button><div data-hotwork-review-results role="status" aria-live="polite"></div></section>`);
 const safetyName=form.elements.namedItem('jha_safety_name');const loggedSafetyName=String(state.profile.name||'').trim();if(safetyName&&loggedSafetyName&&form.elements.namedItem('equipment_type')?.value===HOTWORK_TYPE){safetyName.value=loggedSafetyName;safetyName.dispatchEvent(new Event('change',{bubbles:true}))}
 const reviewHotwork=attachHotworkQuickReview(form);
 const supervisorName=form.elements.namedItem('hw_supervisor'),foremanSignatureName=form.elements.namedItem('jha_foreman_name');
 supervisorName?.addEventListener('input',()=>{if(type.value===HOTWORK_TYPE&&foremanSignatureName){foremanSignatureName.value=supervisorName.value}});
 form.elements.namedItem('inspection_at').value=equipmentDateTimeInput(new Date());

 const weatherNode=form.querySelector('#equipment-weather');
 let lastWeather=null,lastWeatherAt=0;
 async function refreshEquipmentWeather(){
  let observed=null;
  try{observed=await captureJobsiteWeather(project)||await captureToolboxWeather(project)}catch(err){console.warn('Equipment weather unavailable',err)}
  if(observed&&Number.isFinite(Number(observed.temperature_f))){
   lastWeather={...observed,captured_at:new Date().toISOString(),location_source:observed.location_source||'project'};
   lastWeatherAt=Date.now();
  }else{lastWeather=null;lastWeatherAt=Date.now()}
  if(weatherNode.isConnected)weatherNode.textContent=lastWeather?tr('Jobsite weather: ','Clima del jobsite: ')+equipmentWeatherText(lastWeather,tr,weatherCodeLabel)+' · '+(lastWeather.location_label||tr('Device area','Área del dispositivo')):tr('Weather unavailable; inspection can still be completed.','Clima no disponible; puede completar la inspección.');
  return lastWeather;
 }
 let weatherTask=refreshEquipmentWeather();
 const draw=()=>{const def=equipmentInspectionTypes[type.value],isHotwork=type.value===HOTWORK_TYPE,isExcavation=type.value==='excavation_daily',isReshoring=type.value===RESHORING_TYPE;
 const woodFields=form.querySelector('#reshoring-details');
 woodFields.hidden=woodFields.disabled=!isReshoring;
 const checks=isReshoring?reshoringItems(mf2,project):def.items;
 for(const [role,visible] of [['foreman',!isReshoring],['superintendent',isReshoring]]){
  const section=form.querySelector(`[data-jha-signature="${role}"]`).closest('section');
  section.hidden=!visible;
  section.querySelectorAll('input,button').forEach(control=>control.disabled=!visible);
 }
 if(isReshoring&&safetyName&&!safetyName.value.trim())safetyName.value=form.elements.namedItem('inspector_name').value;
 const safetyLabel=safetyName?.closest('label')?.firstChild;

 const statusText=['Acceptable for inspected stage','Corrective action required / reinspect','HOLD / STOP WORK'];
 equipmentStatusLabels.forEach((label,index)=>label.textContent=isReshoring?statusText[index]:originalStatuses[index]);
 for(const field of [defectsFound,correctiveAction,evidenceComments]){
  if(isReshoring)field.maxLength=450;
  else field.removeAttribute('maxlength');
 }
 const removalOptions=form.querySelector('#remove-options');
 removalOptions.hidden=isReshoring||form.overall_status?.value!=='remove_from_service';
 removalOptions.querySelectorAll('input').forEach(el=>el.disabled=isReshoring);
 const excavationDetails=form.querySelector('#excavation-details');if(excavationDetails){excavationDetails.hidden=!isExcavation;excavationDetails.querySelectorAll('input,select').forEach(el=>{el.disabled=!isExcavation;el.required=isExcavation})}standard.innerHTML='<b>'+esc(def.name)+'</b><span>'+esc(def.ref)+'</span>';list.innerHTML=checks.map((x,i)=>`${isReshoring?reshoringChecklistHeading(i):''}<div class="equipment-check"><div><b>${String(i+1).padStart(2,'0')}</b><span>${esc(x)}</span></div><div class="equipment-result"><label class="pass"><input type="radio" name="check_${i}" value="pass">${isHotwork?'YES':'PASS'}</label><label class="fail"><input type="radio" name="check_${i}" value="fail">${isHotwork?'NO':'FAIL'}</label><label class="na"><input type="radio" name="check_${i}" value="na">N/A</label></div><input class="equipment-note" name="note_${i}" data-ai-writing data-ai-context="${esc(def.name+' — '+x)}" maxlength="1200" placeholder="${tr('Finding / note (optional)','Hallazgo / nota (opcional)')}"></div>`).join('');setHotworkPresentation(form,isHotwork);if(isReshoring&&safetyLabel)safetyLabel.textContent='Safety Inspector / Competent Person (if applicable)';for(const name of ['equipment_name','asset_id','manufacturer','model','serial_number']){const field=form.elements.namedItem(name);field.disabled=isExcavation||isReshoring;if(field.disabled)field.closest('label').hidden=true}if(isHotwork&&loggedSafetyName&&safetyName){safetyName.value=loggedSafetyName}if(isHotwork&&foremanSignatureName&&supervisorName){foremanSignatureName.value=supervisorName.value}const reviewCard=form.querySelector('#hotwork-ai-review');if(reviewCard)reviewCard.hidden=!isHotwork;const finalCard=form.querySelector('.equipment-final');if(finalCard){finalCard.hidden=isHotwork;finalCard.querySelectorAll('input').forEach(el=>el.disabled=isHotwork)}};draw();updateWood();
 let activeEquipmentType=type.value;
 type.onchange=()=>{
  if(type.value===COMPETENT_PERSON_TYPE){type.value=activeEquipmentType;navigate('equipmentInspection',COMPETENT_PERSON_TYPE);return}
  activeEquipmentType=type.value;
  draw();
 };
 form.onchange=()=>{remove.hidden=type.value===RESHORING_TYPE||form.overall_status?.value!=='remove_from_service'};
 form.onsubmit=async e=>{e.preventDefault();const btn=form.querySelector('.equipment-submit');if(form.dataset.submitting==='true')return;form.dataset.submitting='true';btn.disabled=true;try{const d=new FormData(form),def=equipmentInspectionTypes[d.get('equipment_type')],isHotwork=d.get('equipment_type')===HOTWORK_TYPE,hotwork=isHotwork?collectHotworkDetails(d):null;
  if(isHotwork){const decision=hotwork.permit_status;d.set('overall_status',decision==='approved'?'approved':'corrective_action')}
  const isExcavation=d.get('equipment_type')==='excavation_daily';
  const isReshoring=d.get('equipment_type')===RESHORING_TYPE;
  const approvals=reportApprovals(isReshoring?'wood_reshoring':'equipment',d);
  if(isExcavation){
   if(d.get('competent_person')!=='on')throw Error('Excavation: designated competent person must conduct this inspection.');
   const depth=Number(d.get('exc_depth')),width=Number(d.get('exc_width'));
   if(!String(d.get('exc_depth')||'').trim()||!String(d.get('exc_width')||'').trim()||!Number.isFinite(depth)||depth<0||!Number.isFinite(width)||width<=0)throw Error('Enter valid excavation dimensions.');
   const soil=String(d.get('exc_soil')||''),protection=String(d.get('exc_protection')||'');
   const noEntry=protection==='Not installed / entry prohibited'||soil==='Pending competent-person evaluation';
   if(noEntry&&d.get('overall_status')==='approved')throw Error('DO NOT ENTER: soil classification/protective system not verified.');
   if(depth>=5&&protection==='Under 5 ft, competent person confirms no cave-in potential'&&d.get('overall_status')==='approved')throw Error('Protective system required at 5 ft or deeper unless excavation is entirely in stable rock.');
   const excavationInfo='EXCAVATION DETAILS | Depth: '+depth+' ft | Width: '+width+' ft | Soil: '+soil+' | Protection: '+protection;
   d.set('comments',[excavationInfo,String(d.get('comments')||'')].filter(Boolean).join('\n'));
  }
 
 const selectedDate=String(d.get('inspection_at')||''),inspectionUtc=equipmentInspectionUtc(selectedDate),selectedDay=selectedDate.slice(0,10);
 if(new Date(inspectionUtc).getTime()>Date.now()+300000)throw Error(tr('Inspection date/time cannot be in the future.','La fecha y hora de inspección no pueden estar en el futuro.'));
 if(selectedDay!==equipmentDay(new Date())&&!window.confirm(tr('The selected inspection date differs from today in Florida. Save this historical inspection date?','La fecha de inspección seleccionada es distinta de hoy en Florida. ¿Guardar esta fecha histórica?')))return;
 const files=[...await draftFilesFor(form,'equipment_inspection','default','evidence'),...await draftFilesFor(form,'equipment_inspection','default','evidence_camera')],checks=(isReshoring?reshoringItems(mf2,project):def.items).map((item,i)=>({item,result:d.get('check_'+i),note:String(d.get('note_'+i)||'').trim()}));if(isExcavation){
   const critical=checks.some(x=>x.result==='fail')||checks.some(x=>x.result==='na'&&/competent person inspected|protective system in place|protective system inspected|no evidence of cave-in/i.test(x.item));
   const incomplete=String(d.get('exc_protection')||'')==='Not installed / entry prohibited'||String(d.get('exc_soil')||'')==='Pending competent-person evaluation';
   if((critical||incomplete)&&d.get('overall_status')==='approved')throw Error('STOP WORK / DO NOT ENTER: excavation hazards or critical checks require corrective action.');
   if(critical&&!String(d.get('corrective_action')||'').trim())throw Error('Document immediate protective action and remove exposed workers where hazardous conditions exist.');
  }if(checks.some(x=>!x.result))throw Error(tr('Complete PASS, FAIL or N/A for every checklist item.','Complete PASS, FAIL o N/A en todos los puntos de inspección.'));if(isHotwork){const issues=reviewHotwork?.run()||[];if(issues.length){form.querySelector('#hotwork-ai-review')?.scrollIntoView?.({behavior:'smooth',block:'center'});throw Error('HOTWORK: review the red highlighted items before finalizing.')}validateHotwork(hotwork,checks)}if(!d.get('overall_status'))throw Error(tr('Select a final equipment status.','Seleccione el estado final del equipo.'));const evidenceTags=[];
 if(isReshoring){
  if(form.querySelector('#wr-import').disabled)throw Error('Wait for engineering pages to finish importing.');
  approvals.reshoring=collectReshoring(d,checks,approvals,project);
  const evidence=await woodEvidence(d,checks,approvals.reshoring,name=>draftFilesFor(form,'equipment_inspection','default',name));
  const failed=checks.filter(row=>row.result==='fail');
  if(failed.length){
   if(!d.get('defects_found')?.trim())d.set('defects_found','See individual findings for items '+checks.flatMap((row,i)=>row.result==='fail'?[i+1]:[]).join(', ')+'.');
   if(!d.get('corrective_action')?.trim())d.set('corrective_action','See assigned actions by item. Keep affected work on hold pending reinspection.');
  }
  evidenceTags.push(...Array(files.length).fill(''),...evidence.tags);
  files.push(...evidence.files);
 }
 if(!isHotwork&&checks.some(x=>x.result==='fail')&&!String(d.get('defects_found')||'').trim())throw Error(tr('Describe the defects for all failed inspection items.','Describa los defectos de los puntos FAIL.'));if(!isHotwork&&checks.some(x=>x.result==='fail')&&!String(d.get('corrective_action')||'').trim())throw Error(tr('Document corrective action for failed items.','Documente la acción correctiva para los puntos FAIL.'));if(checks.some(x=>x.result==='fail')&&d.get('overall_status')==='approved')return error(tr('An inspection with failed items cannot be marked Approved for Use.','Una inspección con puntos FAIL no puede marcarse Aprobada para Uso.'));btn.disabled=true;let id=null;const uploaded=[];try{const preparedPhotos=[];for(const file of files){if(!file?.size||(!/^image\/(jpeg|png|webp|heic|heif|tiff?)$/i.test(file.type||'')&&!/\.(jpe?g|png|webp|hei[cf]|tiff?)$/i.test(file.name||'')))throw Error(tr('Select a supported photo from the camera or gallery.','Seleccione una foto compatible de la cámara o galería.'));const normalized=await normalizeReportImage(file);if(!normalized?.size||normalized.size>10485760||!/^image\/(jpeg|png|webp)$/i.test(normalized.type||''))throw Error(tr('Photo optimization failed or the photo exceeds 10 MB after compression.','No se pudo optimizar la foto o supera 10 MB después de comprimirla.'));preparedPhotos.push(normalized)};if(!lastWeatherAt||Date.now()-lastWeatherAt>600000)weatherTask=refreshEquipmentWeather();
 await weatherTask;
 const inspectionIsToday=selectedDay===equipmentDay(new Date());
 const inspectionWeather=inspectionIsToday?lastWeather:null;
 const number='EI-'+equipmentDay(new Date()).replaceAll('-','')+'-'+crypto.randomUUID().slice(0,6).toUpperCase(),payload={project_id:formProjectId,created_by:formUserId,report_number:number,equipment_type:d.get('equipment_type'),equipment_name:d.get('equipment_name')||def.name,asset_id:d.get('asset_id')||null,manufacturer:d.get('manufacturer')||null,model:d.get('model')||null,serial_number:d.get('serial_number')||null,location:d.get('location'),inspection_at:inspectionUtc,weather_snapshot:inspectionWeather,hotwork_details:hotwork,inspector_name:d.get('inspector_name'),inspector_role:d.get('inspector_role')||null,competent_person:d.get('competent_person')==='on',checklist:checks,defects_found:d.get('defects_found')||null,corrective_action:d.get('corrective_action')||null,assigned_to:d.get('assigned_to')||null,due_date:d.get('due_date')||null,overall_status:d.get('overall_status'),removed_from_service:isReshoring?d.get('overall_status')==='remove_from_service':d.get('removed_from_service')==='on',tag_applied:d.get('tag_applied')==='on',comments:d.get('comments')||null,approvals,osha_reference:def.ref,status:'draft'};const ins=await db.from('equipment_inspections').insert(payload).select('id').single();if(ins.error)throw ins.error;id=ins.data.id;for(const [photoIndex,normalized] of preparedPhotos.entries()){const ext=normalized.type==='image/png'?'png':normalized.type==='image/webp'?'webp':'jpg',path=id+'/'+(evidenceTags[photoIndex]||'')+crypto.randomUUID()+'.'+ext,up=await db.storage.from('equipment-inspections').upload(path,normalized,{contentType:normalized.type});if(up.error)throw up.error;uploaded.push(path);const meta=await db.from('equipment_inspection_photos').insert({inspection_id:id,path,uploaded_by:formUserId});if(meta.error)throw meta.error}const finalUpdate=db.from('equipment_inspections').update({status:'final',updated_at:new Date().toISOString()}).eq('id',id).eq('status','draft');
 const fin=isReshoring?await finalUpdate.select('id,status').maybeSingle():await finalUpdate;
 if(fin.error)throw fin.error;
 if(isReshoring&&fin.data?.status!=='final')throw Error('Finalization could not be confirmed. Your inspection draft is available to retry.');await clearDraft('equipment_inspection','default',form).catch(err=>console.warn('Saved equipment_inspection draft cleanup failed',err));confirmAction(tr('Equipment inspection saved.','Inspección de equipo guardada.')+(d.get('assigned_to')?tr(' Assigned to: ',' Asignada a: ')+String(d.get('assigned_to')):''));viewCurrent()&&navigate('equipmentInspectionReport',id)}catch(err){
 if(isReshoring&&id){
  try{
   const removed=await db.from('equipment_inspections').delete().eq('id',id).eq('status','draft').select('id').maybeSingle();
   if(removed.error)throw removed.error;
   if(removed.data?.id===id&&uploaded.length)await db.storage.from('equipment-inspections').remove(uploaded);
   if(!removed.data){
    const existing=await db.from('equipment_inspections').select('status').eq('id',id).maybeSingle();
    if(existing.data?.status==='final'||existing.data?.status==='closed'){
     await clearDraft('equipment_inspection','default',form).catch(e=>console.warn('Equipment draft cleanup failed',e));
     if(viewCurrent())navigate('equipmentInspectionReport',id);
     return;
    }
   }
  }catch(cleanupError){console.warn('Reshoring draft cleanup could not be confirmed',cleanupError)}
 }else{
  if(uploaded.length)await db.storage.from('equipment-inspections').remove(uploaded);
  if(id)await db.from('equipment_inspections').delete().eq('id',id).eq('status','draft');
 }
 error(err);
 }finally{btn.disabled=false}}catch(err){error(err)}finally{delete form.dataset.submitting;btn.disabled=false}};
}
const certificatePdfs=new WeakMap();
async function buildCompetentPersonCertificate(record){
 const [module,response]=await Promise.all([import('./competent-person-pdf.js'),fetch(competentPersonTemplate)]);
 if(!response.ok)throw Error('The designation template could not be loaded. Try again.');
 const bytes=await module.fillCompetentPersonPdf(await response.arrayBuffer(),record);
 const blob=new Blob([bytes],{type:'application/pdf'});
 if(!await isValidPdfBlob(blob))throw Error('The designation PDF did not pass its integrity check.');
 return blob;
}
function openCompetentPersonForm(project,userId,viewCurrent){
 frame(competentPersonForm(project,esc));
 const form=document.querySelector('#competent-person-form');
 mountReportSignatures(form,'competent_person',tr);
 const name=form.elements.namedItem('employee_name');
 const signedName=form.elements.namedItem('jha_employee_name');
 signedName.readOnly=true;
 const signature=form.elements.namedItem('jha_employee_signature');
 const syncName=()=>{
  const next=name.value.trim();
  if(signedName.value===next)return;
  signedName.value=next;
  signature.value='[]';
  signature.dispatchEvent(new Event('change',{bubbles:true}));
 };
 name.addEventListener('input',syncName);
 name.addEventListener('change',syncName);
 const representative=form.elements.namedItem('jha_director_name');
 if(state.profile.role==='safety_director')representative.value=state.profile.name||'';
 const key=COMPETENT_PERSON_TYPE;
 let attemptId=null;
 form.onsubmit=async event=>{
  event.preventDefault();
  if(form.inert||form.dataset.submitting==='true')return;
  form.dataset.submitting='true';
  const button=form.querySelector('button[type="submit"]');
  button.disabled=true;
  try{
   const now=new Date();
   const candidate=attemptId||crypto.randomUUID();
   const reportNumber='CP-'+equipmentDay(now).replaceAll('-','')+'-'+candidate.slice(0,8).toUpperCase();
   const payload=competentPersonPayload(new FormData(form),{project,userId,reportNumber,now:now.toISOString()});
   await buildCompetentPersonCertificate(payload);
   if(!viewCurrent())return;
   attemptId=candidate;
   const inserted=await db.from('equipment_inspections').insert({...payload,id:candidate}).select('id').single();
   if(inserted.error){
    const existing=await db.from('equipment_inspections').select('id').eq('id',candidate)
     .eq('project_id',project.id).eq('created_by',userId).eq('equipment_type',key).eq('status','final').maybeSingle();
    if(existing.data?.id!==candidate)throw inserted.error;
   }
   await clearDraft('equipment_inspection',key,form).catch(err=>console.warn('Designation draft cleanup failed',err));
   if(!viewCurrent())return;
   confirmAction('Competent person designation saved.');
   navigate('equipmentInspectionReport',candidate);
  }catch(err){if(viewCurrent())error(err)}
  finally{delete form.dataset.submitting;button.disabled=false}
 };
}
async function displayCompetentPerson(record,viewCurrent){
 const blob=await buildCompetentPersonCertificate(record);
 if(!viewCurrent())return;
 frame(renderCompetentPerson(record,esc));
 const report=document.querySelector('article[data-competent-person-pdf]');
 if(!report)return;
 certificatePdfs.set(report,blob);
 const url=URL.createObjectURL(blob);
 report.querySelector('iframe').src=url;
 const detach=new MutationObserver(()=>{
  if(report.isConnected)return;
  URL.revokeObjectURL(url);
  detach.disconnect();
 });
 detach.observe(app,{childList:true,subtree:true});
 if(record.status==='final')void archiveEquipmentTemplatePdf(record.id,report,viewCurrent);
}
async function archiveEquipmentTemplatePdf(id,report,viewCurrent){
 try{
  const docs=await db.from('report_documents').select('pdf_path,snapshot')
   .eq('report_type','equipment_inspection').eq('source_id',id).eq('document_status','final')
   .order('version',{ascending:false}).limit(10);
  if(docs.error)throw docs.error;
  if(!viewCurrent()||document.querySelector('article.report')!==report||
   (docs.data||[]).some(doc=>doc.pdf_path&&doc.snapshot?.source_page==='equipmentInspectionReport'&&
    (!report.dataset.competentPersonPdf||doc.snapshot?.competent_person_layout===Number(report.dataset.competentPersonPdf))))return;
  await buildReportPdf(true);
 }catch(err){
  console.error('Equipment template PDF archive failed',err);
  if(viewCurrent())confirmAction('Inspection saved. Use Download PDF to retry creating the final document.','error');
 }
}
async function equipmentInspectionReport(){const viewCurrent=captureView();
 const q=await db.from('equipment_inspections').select('*,project:projects(name),creator:profiles!equipment_inspections_created_by_fkey(name),photos:equipment_inspection_photos(id,path,caption)').eq('id',state.detail).eq('project_id',state.project).single();if(!viewCurrent())return;if(q.error)return error(q.error);
 const r=q.data;
 if(r.equipment_type===COMPETENT_PERSON_TYPE)return displayCompetentPerson(r,viewCurrent);
 const photos=await Promise.all((r.photos||[]).map(async p=>{const url=await signedDisplayImage('equipment-inspections',p.path,3600);if(!url)throw Error(tr('An evidence photo could not be loaded. Please reopen the report to retry.','No se pudo cargar una foto de evidencia. Vuelva a abrir el reporte para reintentar.'));return url}));if(r.equipment_type===HOTWORK_TYPE){if(!viewCurrent())return;frame(renderHotworkReport(r,photos,esc,reportSignaturesReport('equipment',r.approvals||{},tr),equipmentReportDate(r.inspection_at,state.lang)));return}
 if(r.equipment_type===RESHORING_TYPE){
  if(!viewCurrent())return;
  frame(renderWoodReshoring(r,photos,esc,tr));
  const report=document.querySelector('article[data-wood-reshoring]');
  if(r.status==='final'&&report)void archiveEquipmentTemplatePdf(r.id,report,viewCurrent);
  return;
 }
 const isExcavation=r.equipment_type==='excavation_daily';
 const photosPerGroup=isExcavation?2:6;
 const findings=r.checklist.filter(row=>row.result==='fail');
 const counts={pass:r.checklist.filter(x=>x.result==='pass').length,fail:r.checklist.filter(x=>x.result==='fail').length,na:r.checklist.filter(x=>x.result==='na').length},status=!r.overall_status?tr('PENDING','PENDIENTE'):r.overall_status==='approved'?'APPROVED FOR USE':r.overall_status==='remove_from_service'?'REMOVE FROM SERVICE':'CORRECTIVE ACTION REQUIRED';
 if(!viewCurrent())return;frame(`<article data-ge-report-date="${esc(r.inspection_at||r.created_at)}" class="report professional-report equipment-pdf"${isExcavation?' data-excavation-pdf':''}><header class="eq-pdf-head"><img src="/ge-logo.png" alt="G&E Florida Contractors"><div><strong>G&E FLORIDA CONTRACTORS</strong><small>SAFETY DEPARTMENT · DAILY FIELD INSPECTION</small><h1 style="color:#111;font-weight:900">${esc(equipmentInspectionTypes[r.equipment_type]?.name||r.equipment_type||r.equipment_name||'Equipment')}</h1></div><div class="eq-doc"><small>REPORT NUMBER</small><b>${esc(r.report_number)}</b></div></header><div class="eq-pdf-meta"><span><small>PROJECT</small><b>${esc(r.project?.name||'')}</b></span><span><small>LOCATION</small><b>${esc(r.location)}</b></span><span><small>INSPECTION DATE</small><b>${esc(equipmentReportDate(r.inspection_at,state.lang))}</b></span><span><small>INSPECTOR / SAFETY</small><b>${esc(r.inspector_name)}</b></span></div><div class="eq-weather"><small>WEATHER · JOBSITE CONDITIONS</small><strong>${esc(r.weather_snapshot?equipmentWeatherText(r.weather_snapshot,tr,weatherCodeLabel):tr('Not recorded','No registrado'))}</strong><small>${esc(r.weather_snapshot?.location_label||'')}${r.weather_snapshot?.captured_at?' · '+esc(tr('Captured','Registrado'))+' '+esc(equipmentReportDate(r.weather_snapshot.captured_at,state.lang)):''}</small></div><section><h2>01 · ${isExcavation?'EXCAVATION INSPECTION REFERENCE':'EQUIPMENT IDENTIFICATION'}</h2><div class="eq-info"><p><b>Type</b>${esc(equipmentInspectionTypes[r.equipment_type]?.name||r.equipment_type)}</p>${isExcavation?'':`<p><b>Equipment / Unit</b>${esc(r.equipment_name||'—')}</p><p><b>Asset / ID</b>${esc(r.asset_id||'—')}</p><p><b>Manufacturer</b>${esc(r.manufacturer||'—')}</p><p><b>Model</b>${esc(r.model||'—')}</p><p><b>Serial Number</b>${esc(r.serial_number||'—')}</p>`}<p><b>Reference</b>${esc(r.osha_reference||'—')}</p></div></section><div class="eq-summary"><span class="pass"><b>${counts.pass}</b>PASS</span><span class="fail"><b>${counts.fail}</b>FAIL</span><span class="na"><b>${counts.na}</b>N/A</span><span class="total"><b>${r.checklist.length}</b>TOTAL</span></div><section><h2>02 · INSPECTION CHECKLIST</h2><table class="eq-table"><thead><tr><th>#</th><th>Inspection Item</th><th>Result</th><th>Finding / Note</th></tr></thead><tbody>${r.checklist.map((x,i)=>`<tr><td>${i+1}</td><td>${esc(x.item)}</td><td><b class="eq-${x.result}">${x.result?x.result.toUpperCase():tr('PENDING','PENDIENTE')}</b></td><td>${esc(x.note||'—')}</td></tr>`).join('')}</tbody></table></section><section><h2>03 · DEFECTS & CORRECTIVE ACTION</h2><div class="eq-corrective"><div><b>Defects / Findings</b>${isExcavation&&findings.length?`<ul class="eq-excavation-findings">${findings.map(row=>`<li>${esc(row.item)}${row.note?' · '+esc(row.note):''}</li>`).join('')}</ul>`:''}<p>${esc(r.defects_found||'None documented')}</p><b>Corrective Action</b><p>${esc(r.corrective_action||'—')}</p></div><div><b>Assigned To</b><p>${esc(r.assigned_to||'—')}</p><b>Due Date</b><p>${esc(r.due_date||'—')}</p><b>Comments</b><p>${esc(r.comments||'—')}</p></div></div></section>${Array.from({length:Math.ceil(photos.length/photosPerGroup)},(_,page)=>`<section class="eq-photo-page" ${isExcavation?'':'data-equipment-pdf-page'}>${page&&isExcavation?'':`<h2>04 · PHOTO EVIDENCE${page?' · CONTINUED':''}</h2>`}<div class="eq-photos">${photos.slice(page*photosPerGroup,(page+1)*photosPerGroup).map((x,i)=>`<figure><div class="eq-photo-frame"><img src="${esc(x)}" alt="Inspection Evidence ${page*photosPerGroup+i+1}"></div><figcaption>Inspection Evidence ${page*photosPerGroup+i+1}</figcaption></figure>`).join('')}</div></section>`).join('')}<section><h2>05 · FINAL STATUS</h2><div class="eq-final-status ${r.overall_status}"><strong>${status}</strong><span>${r.removed_from_service?'Equipment removed / isolated from service. ':''}${r.tag_applied?'Out of Service tag applied.':''}</span></div>${reportSignaturesReport('equipment',r.approvals||{safety:{name:r.inspector_name},foreman:{name:r.assigned_to}},tr)}<p class="eq-disclaimer">Inspection criteria combine applicable OSHA requirements, recognized OSHA guidance and manufacturer/site-program checks. Manufacturer instructions and equipment-specific requirements remain controlling where more specific.</p></section><footer>G&E SAFETY DEPARTMENT · SAFETY TODAY. A SAFER TOMORROW. <b>${esc(r.report_number)}</b></footer></article>`);
}

async function incidentReportForm(){const formProjectId=state.project,formUserId=state.profile.id;const viewCurrent=captureView();
 const project=state.projects.find(p=>p.id===formProjectId);if(!project)return error(tr('Select a project first.','Seleccione un proyecto primero.'));
 const decline=Boolean(state.detail)&&state.detail===MEDICAL_DECLINE_MODE;
 const draftKey=decline?MEDICAL_DECLINE_MODE:'default';
 const modeButtons=`<div class="incident-mode-options" role="group" aria-label="Report type"><button type="button" ${decline?'data-return-mode="injury"':'data-event-mode="injury"'}>${tr('Incident / Accident','Incidente / Accidente')}</button><button type="button" ${decline?'data-return-mode="near_miss"':'data-event-mode="near_miss"'}>${tr('Near Miss / Close Call','Near Miss / Casi accidente')}</button><button type="button" data-medical-decline aria-pressed="${decline}">Decline Medical Attention</button></div>`;
 if(!viewCurrent())return;
 if(decline){
  const now=new Date();
  const dateTime=localDateKey(now)+'T'+[now.getHours(),now.getMinutes()].map(n=>String(n).padStart(2,'0')).join(':');
  frame(`<section class="incident-shell"><div class="incident-title"><div><small>G&E SAFETY DEPARTMENT</small><h1>${MEDICAL_DECLINE}</h1></div></div>
    <form id="incident-form" data-draft-key="${draftKey}">${modeButtons}${medicalAttentionDeclineFields({projectName:project.name,dateTime,esc})}</form></section>`);
 }else frame(`<section class="incident-shell"><div class="incident-title"><span class="incident-alert">!</span><div><small>G&E SAFETY DEPARTMENT</small><h1 data-incident-heading>${tr('Create Incident / Accident Report','Crear Reporte de Accidente / Incidente')}</h1><p data-incident-intro>${tr('Document facts, evidence, root causes and corrective actions. OSHA recordability is reviewed separately.','Documente hechos, evidencia, causas raíz y acciones correctivas. La recordabilidad OSHA se revisa por separado.')}</p></div></div><form id="incident-form">
 <div class="incident-card"><h2 data-near-miss-title="1. Event Details">1. ${tr('Event Classification','Clasificación del Evento')}</h2>${modeButtons}<div class="incident-grid"><label data-near-miss-classification>${tr('Event classification','Clasificación del evento')}<select name="incident_type"><option value="injury">${tr('Injury','Lesión')}</option><option value="illness">${tr('Illness','Enfermedad')}</option><option value="near_miss">${tr('Near Miss / Close Call','Near Miss / Casi accidente')}</option><option value="property_damage">${tr('Property Damage','Daño a Propiedad')}</option><option value="environmental">${tr('Environmental','Ambiental')}</option><option value="custom">Custom / Other</option></select><input name="incident_type_custom" maxlength="160" placeholder="Describe classification" hidden></label><label>${tr('Accident / Event Type','Tipo de Accidente / Evento')}<select name="accident_mechanism"><option value="">${tr('Select event type (optional)','Seleccione el tipo de evento (opcional)')}</option>${ACCIDENT_MECHANISMS.map(([value,en,es])=>'<option value="'+value+'">'+esc(tr(en,es))+'</option>').join('')}</select><input name="accident_mechanism_custom" maxlength="160" placeholder="Describe accident / event type" hidden></label><label><span data-severity-label>${tr('Severity','Severidad')}</span><select name="severity"><option value="low">${tr('Low','Baja')}</option><option value="moderate">${tr('Moderate','Moderada')}</option><option value="serious">${tr('Serious','Seria')}</option><option value="critical">${tr('Critical','Crítica')}</option></select></label><label>${tr('Incident Date / Time','Fecha / Hora del Incidente')}<input type="datetime-local" name="incident_at"></label><label>${tr('Exact Location','Ubicación Exacta')}<input name="exact_location" placeholder="${tr('Floor, area, side, equipment...','Piso, área, lado, equipo...')}"></label></div></div>
 <fieldset class="incident-card incident-optional-fields" data-near-miss-person hidden disabled><legend>Person at Risk (optional)</legend><div class="incident-grid"><label>Full Name<input name="near_miss_person_name" maxlength="160"></label><label>Job Title / Trade<input name="near_miss_person_job_title" maxlength="160"></label></div></fieldset>
 <fieldset class="incident-card incident-optional-fields" data-incident-only><h2>2. ${tr('Employee / Involved Person','Empleado / Persona Involucrada')}</h2><input type="hidden" name="employee_orientation_snapshot"><div class="incident-employee-picker"><label>${tr('Employee Sticker Number','Número de Sticker del Empleado')}<input name="employee_sticker" list="incident-sticker-list" maxlength="64" autocomplete="off" placeholder="${tr('Select or enter sticker number','Seleccione o escriba el número de sticker')}"><datalist id="incident-sticker-list"></datalist></label><button type="button" class="secondary" data-employee-find>${tr('Load employee','Cargar empleado')}</button></div><p data-employee-status role="status" aria-live="polite"></p><details class="incident-employee-record"><summary>${tr('Registered Safety Orientation information','Información registrada de Safety Orientation')}</summary><div data-employee-record></div></details><div class="incident-grid"><label>${tr('Name','Nombre')}<input name="employee_name"></label><label>${tr('Job Title / Trade','Cargo / Oficio')}<input name="employee_job_title"></label><label>${tr('Company','Compañía')}<input name="employee_company" value="G&E Florida Contractors"></label><label>${tr('Supervisor / Foreman','Supervisor / Foreman')}<input name="supervisor_name"></label><label>${tr('Date of Birth','Fecha de Nacimiento')}<input type="date" name="employee_dob"></label><label class="wide">${tr('Employee Address (OSHA 301 equivalent information)','Dirección del Empleado (información equivalente OSHA 301)')}<input name="employee_address"></label></div></fieldset>
 <div class="incident-card"><h2 data-near-miss-title="2. What Happened">3. ${tr('What Happened','Qué Sucedió')}</h2><fieldset class="incident-inline-fields" data-incident-only><label>${tr('What was the employee doing just before the incident?','¿Qué estaba haciendo el empleado justo antes del incidente?')}<textarea name="activity_before"></textarea></label></fieldset><label>${tr('Describe what happened objectively','Describa objetivamente qué sucedió')}<textarea name="what_happened"></textarea></label><fieldset class="incident-grid incident-inline-fields" data-incident-only><label>${tr('Injury / Illness Description','Descripción de Lesión / Enfermedad')}<input name="injury_illness_description" data-ai-writing data-ai-context="Incident injury / illness description" maxlength="1200"></label><label>${tr('Body Part Affected','Parte del Cuerpo Afectada')}<input name="body_part"></label><label class="wide">${tr('Object / Substance that directly harmed the employee','Objeto / Sustancia que lesionó directamente al empleado')}<input name="object_substance"></label></fieldset></div>
 <fieldset class="incident-card incident-optional-fields" data-incident-only><h2>4. ${tr('Medical Response','Respuesta Médica')}</h2><div class="incident-grid"><label>${tr('Treatment Provided','Tratamiento Proporcionado')}<select name="medical_treatment_choice"><option value="">Select treatment</option><option>Treated at Jobsite</option><option>First Aid Provided at Jobsite</option><option>No Medical Treatment Required</option><option>Medical Treatment at Clinic</option><option>Emergency Room Treatment</option><option>Hospitalization</option><option value="custom">Other / Custom Treatment</option></select><input name="medical_treatment_custom" maxlength="1200" placeholder="Describe treatment" hidden></label><label>${tr('Treatment Facility','Centro Médico')}<input name="treatment_facility"></label></div><div class="incident-checks"><label><input type="checkbox" name="emergency_room"> ${tr('Emergency Room','Sala de Emergencia')}</label><label><input type="checkbox" name="hospitalized_overnight"> ${tr('Hospitalized overnight','Hospitalizado durante la noche')}</label></div></fieldset>
 <div class="incident-card"><h2 data-near-miss-title="3. Photos and Witnesses">7. ${tr('Witnesses & Evidence','Testigos y Evidencia')}</h2><details data-incident-witnesses open><summary>Witnesses (optional)</summary><div class="incident-grid incident-witness-grid">${[1,2].map(n=>`<fieldset class="incident-witness"><legend>${tr('Witness','Testigo')} ${n}</legend><label>${tr('Name','Nombre')}<input name="w${n}_name"></label><label>${tr('Statement','Declaración')}<textarea name="w${n}_statement"></textarea></label></fieldset>`).join('')}</div></details><div class="incident-photo-actions"><label class="incident-photo-button">📷 ${tr('Take Photo','Tomar Foto')}<input type="file" name="camera_evidence" accept="image/*" capture="environment"></label><label class="incident-photo-button">▣ ${tr('Upload Photos','Subir Fotos')}<input type="file" name="evidence" accept="image/*,.heic,.heif,.tif,.tiff" multiple></label></div></div>
 <div class="incident-card"><h2 data-near-miss-title="4. Actions Taken">8. ${tr('Investigation & Corrective Action','Investigación y Acción Correctiva')}</h2><label>${tr('Immediate Actions Taken','Acciones Inmediatas Tomadas')}<textarea name="immediate_actions"></textarea></label><label><span data-near-miss-title="Follow-up Action (optional)">${tr('Corrective Actions / Responsible Person / Due Date','Acciones Correctivas / Responsable / Fecha Límite')}</span><textarea name="corrective_actions"></textarea></label><fieldset class="incident-inline-fields" data-incident-only><label>${tr('Investigator / Safety Representative','Investigador / Representante Safety')}<input name="investigator_name" value="${esc(state.profile.name||'')}"></label></fieldset></div>
 <div class="incident-submit"><p data-incident-only>${tr('Complete facts first. OSHA recordability and severe-event reporting remain separate compliance determinations.','Complete primero los hechos. La recordabilidad OSHA y el reporte de evento severo siguen siendo determinaciones de cumplimiento separadas.')}</p><button type="submit" class="incident-complete" data-near-miss-title="Finalize Near Miss Report">${tr('Complete Incident Report','Completar Reporte de Incidente')}</button></div></form></section>`);
 const form=document.querySelector('#incident-form');
 const signatures=decline?'medical_decline':'incident';
 mountReportSignatures(form,signatures,tr);
 if(typeof form.querySelectorAll==='function'){
  form.querySelector('[data-medical-decline]').onclick=()=>{if(!decline&&!form.inert)navigate('incident',MEDICAL_DECLINE_MODE,{replace:true})};
  for(const button of form.querySelectorAll('[data-return-mode]')){
   button.onclick=()=>{if(!form.inert&&!form.dataset.submitting)navigate('incident',button.dataset.returnMode==='near_miss'?'near_miss':null,{replace:true})};
  }
 }
 const safetyName=form.elements?.namedItem?.('jha_safety_name');
 if(safetyName&&!safetyName.value.trim())safetyName.value=String(state.profile.name||'').trim();
 if(!decline){
 // The injured person's full name is entered in employee_name.
 const customFields=()=>{for(const [selectName,customName] of [['incident_type','incident_type_custom'],['accident_mechanism','accident_mechanism_custom'],['medical_treatment_choice','medical_treatment_custom']]){const select=form.elements?.namedItem?.(selectName),input=form.elements?.namedItem?.(customName);if(!select||!input)continue;input.hidden=select.value!=='custom';input.required=select.value==='custom';}};
 form.addEventListener?.('change',customFields);customFields();
 attachIncidentOptions(form,tr);
 attachIncidentEmployee(form,{db,tr,esc,sign:signedDisplayImage,isCurrent:viewCurrent,onError:error});
 attachIncidentAI(form,{db,url,key,project:formProjectId,tr});
 }
 form.onsubmit=async e=>{
  e.preventDefault();
  if(form.dataset.submitting==='true')return;
  const button=form.querySelector('.incident-complete');
  form.dataset.submitting='true';
  button.disabled=true;
  let id=null;
  const uploaded=[];
  let message,finalized=false;
  try{
   const d=new FormData(form);
   const nearMiss=d.get('incident_type')==='near_miss';
   const personName=nearMiss?String(d.get('near_miss_person_name')||'').trim():d.get('employee_name');
   const personJobTitle=nearMiss?String(d.get('near_miss_person_job_title')||'').trim():d.get('employee_job_title');
   message=decline?['Decline Medical Attention report saved.','Reporte de rechazo de atención médica guardado.']:
    nearMiss?['Near Miss report saved.','Reporte Near Miss guardado.']:['Incident report saved.','Reporte de incidente guardado.'];
   const photoSets=await Promise.all(['evidence','camera_evidence'].map(name=>draftFilesFor(form,'incident',draftKey,name)));
   const files=photoSets.flat();
   if(nearMiss&&(!d.get('incident_at')||!String(d.get('exact_location')||'').trim()||!String(d.get('what_happened')||'').trim())){
    throw Error(tr('Enter the event date and time, exact location, and what happened.','Ingrese la fecha y hora, la ubicación exacta y lo que ocurrió.'));
   }
   if(nearMiss&&['death','inpatient_hospitalization','amputation','loss_of_eye','days_away','restricted_work','job_transfer','medical_beyond_first_aid','loss_of_consciousness','significant_diagnosis'].some(name=>d.get(name)==='on'))throw Error(tr('An injury / illness outcome is selected. Change the event classification or correct those selections before saving a Near Miss.','Hay una consecuencia de lesión / enfermedad seleccionada. Cambie la clasificación o corrija esas selecciones antes de guardar un Near Miss.'));if(decline&&!files.length)throw Error("Take or upload a photo of the person before finalizing.");
   const evidence=[];
   for(const file of files)evidence.push(await normalizeIncidentPhoto(file));
   const reportNumber=(decline?'DMA-':nearMiss?'NM-':'IR-')+localDateKey().replaceAll('-','')+'-'+crypto.randomUUID().slice(0,6).toUpperCase(),witnesses=[1,2].map(n=>({name:String(d.get('w'+n+'_name')||'').trim(),statement:String(d.get('w'+n+'_statement')||'').trim()})).filter(x=>x.name||x.statement),bool=n=>d.get(n)==='on',fatal=bool('death'),severeOther=bool('inpatient_hospitalization')||bool('amputation')||bool('loss_of_eye'),payload={project_id:formProjectId,created_by:formUserId,report_number:reportNumber,incident_type:d.get('incident_type'),incident_type_custom:d.get('incident_type')==='custom'?String(d.get('incident_type_custom')||'').trim():null,accident_mechanism:d.get('accident_mechanism')==='custom'?String(d.get('accident_mechanism_custom')||'').trim():d.get('accident_mechanism')||null,potential_outcome:null,severity:d.get('severity'),incident_at:d.get('incident_at')?new Date(d.get('incident_at')).toISOString():null,exact_location:d.get('exact_location'),employee_orientation_snapshot:orientationSnapshot(d.get('employee_orientation_snapshot')),employee_name:personName||null,employee_job_title:personJobTitle||null,employee_company:d.get('employee_company')||null,employee_address:d.get('employee_address')||null,employee_dob:d.get('employee_dob')||null,date_hired:null,supervisor_name:d.get('supervisor_name')||null,what_happened:d.get('what_happened'),activity_before:d.get('activity_before')||null,injury_illness_description:d.get('injury_illness_description')||null,body_part:d.get('body_part')||null,object_substance:d.get('object_substance')||null,medical_treatment:d.get('medical_treatment_choice')==='custom'?String(d.get('medical_treatment_custom')||'').trim():d.get('medical_treatment_choice')||null,treatment_facility:d.get('treatment_facility')||null,emergency_room:bool('emergency_room'),hospitalized_overnight:bool('hospitalized_overnight'),death:fatal,amputation:bool('amputation'),loss_of_eye:bool('loss_of_eye'),inpatient_hospitalization:bool('inpatient_hospitalization'),days_away:bool('days_away'),restricted_work:bool('restricted_work'),job_transfer:bool('job_transfer'),medical_beyond_first_aid:bool('medical_beyond_first_aid'),loss_of_consciousness:bool('loss_of_consciousness'),significant_diagnosis:bool('significant_diagnosis'),work_related_review:d.get('work_related_review')||'pending',new_case_review:d.get('new_case_review')||'pending',recordability_review:d.get('recordability_review')||'pending',severe_event_report_required:fatal||severeOther,osha_case_number:d.get('osha_case_number')||null,witnesses,immediate_actions:d.get('immediate_actions'),root_causes:null,contributing_factors:null,corrective_actions:d.get('corrective_actions'),employee_statement:null,investigator_name:d.get('investigator_name'),approvals:reportApprovals(signatures,d),status:'draft'};
   if(decline)Object.assign(payload,medicalAttentionDeclinePayload(d,payload.approvals),{investigator_name:state.profile.name||null});
   const ins=await db.from('incident_reports').insert(payload).select('id').single();
   if(ins.error)throw ins.error;
   id=ins.data.id;
   for(const normalized of evidence){
    const ext=(normalized.name.split('.').pop()||'jpg').toLowerCase();
    const path=id+'/'+crypto.randomUUID()+'.'+ext;
    const up=await db.storage.from('incident-evidence').upload(path,normalized,{contentType:normalized.type});
    if(up.error)throw up.error;
    uploaded.push(path);
    const meta=await db.from('incident_report_photos').insert({incident_id:id,path,uploaded_by:formUserId});
    if(meta.error)throw meta.error;
   }
   const final=await db.from('incident_reports').update({status:'final',updated_at:new Date().toISOString()})
    .eq('id',id).eq('status','draft').select('id,status').maybeSingle();
   if(final.error)throw final.error;
   if(final.data?.status!=='final')throw Error(tr('The report could not be finalized. Your form draft is available to retry.','No se pudo finalizar el reporte. El borrador del formulario está disponible para reintentar.'));
   finalized=true;
  }catch(err){
   if(id){
    try{
     // Delete only a confirmed draft before removing evidence. A lost update
     // response can leave a finalized report whose photos must be preserved.
     const removed=await db.from('incident_reports').delete().eq('id',id).eq('status','draft').select('id').maybeSingle();
     if(removed.error)throw removed.error;
     if(removed.data?.id===id&&uploaded.length){
      const cleanup=await db.storage.from('incident-evidence').remove(uploaded);
      if(cleanup.error)throw cleanup.error;
     }else if(!removed.data){
      const current=await db.from('incident_reports').select('status').eq('id',id).maybeSingle();
      finalized=current.data?.status==='final'||current.data?.status==='closed';
     }
    }catch(cleanupError){console.warn('Incident draft cleanup failed',cleanupError)}
   }
   if(!finalized){error(err);return}
  }finally{
   if(!finalized){
    delete form.dataset.submitting;
    button.disabled=false;
   }
  }
  try{
   await clearDraft('incident',draftKey,form).catch(err=>console.warn('Saved incident draft cleanup failed',err));
   savedAction(...message);
   if(viewCurrent())navigate('incidentReport',id);
  }finally{
   delete form.dataset.submitting;
   button.disabled=false;
  }
 };
}
async function incidentReportView(){const viewCurrent=captureView();
 const id=state.detail;if(!id)return navigate('home',null,{replace:true});
 const q=await db.from('incident_reports').select('*,project:projects(name,address,general_contractor),creator:profiles!incident_reports_created_by_fkey(name),photos:incident_report_photos(id,path,caption)').eq('id',id).eq('project_id',state.project).single();if(!viewCurrent())return;if(q.error)return error(q.error);
 const r=q.data;try{const photos=await Promise.all((r.photos||[]).map(async p=>{const url=await signedDisplayImage('incident-evidence',p.path,3600);if(!url)throw Error(tr('An evidence photo could not be loaded. Please reopen the report to retry.','No se pudo cargar una foto de evidencia. Vuelva a abrir el reporte para reintentar.'));return {url,caption:p.caption}}));if(!viewCurrent())return;const orientation=orientationSnapshot(r.employee_orientation_snapshot),employeePhotos=orientation?await orientationEvidence(orientation,signedDisplayImage,tr):[];if(employeePhotos.some(p=>!p.url))throw Error(tr('An employee orientation image could not be loaded. Reopen the report to retry.','No se pudo cargar una imagen de orientación del empleado. Vuelva a abrir el reporte para reintentar.'));if(!viewCurrent())return;frame(renderIncidentReport(r,photos,{tr,esc,fmt,employeePhotos}));const exported=document.querySelector('article.report');if(exported){
 exported.dataset.geReportDate=r.incident_at||r.created_at;
 // Final incident records require the genuine professional template in cloud storage.
 // Do not wait for an optional PDF click: background recovery previously supplied a
 // generic RECOVERED document that did not match the signed field-investigation PDF.
 if(r.status==='final'){
  const thisReport=exported;
  void (async()=>{
   try{
    const docs=await db.from('report_documents').select('id,pdf_path,snapshot')
      .eq('report_type',r.incident_type==='near_miss'?'near_miss':'incident').eq('source_id',r.id).eq('document_status','final')
      .order('created_at',{ascending:false}).limit(10);
    if(docs.error)throw docs.error;
    const professional=(docs.data||[]).some(item=>item.pdf_path&&!item.pdf_path.includes('-RECOVERED-')&&item.snapshot?.source_page!=='recoveredSourceReport');
    if(professional||!viewCurrent()||document.querySelector('article.report')!==thisReport)return;
    // This also upgrades previously recovered incidents without overwriting originals.
    await buildReportPdf(true);
   }catch(e){
    console.error('[Incident professional PDF archive]',e);
    if(viewCurrent()&&document.querySelector('article.report')===thisReport)
      confirmAction(tr('The incident is saved, but its professional PDF still needs verification. Use Download PDF to retry.','El incidente está guardado, pero aún falta verificar su PDF profesional. Use Descargar PDF para reintentar.'),'error');
   }
  })();
 }
} }catch(err){if(viewCurrent())error(err)}
}

function weatherCodeLabel(code){
 const n=Number(code);if(n===0)return tr('Clear','Despejado');if([1,2].includes(n))return tr('Partly Cloudy','Parcialmente Nublado');if(n===3)return tr('Overcast','Nublado');if([45,48].includes(n))return tr('Fog','Niebla');if(n>=51&&n<=57)return tr('Drizzle','Llovizna');if(n>=61&&n<=67)return tr('Rain','Lluvia');if(n>=71&&n<=77)return tr('Snow','Nieve');if(n>=80&&n<=82)return tr('Rain Showers','Chubascos');if(n>=85&&n<=86)return tr('Snow Showers','Chubascos de Nieve');if(n>=95)return tr('Thunderstorm','Tormenta Eléctrica');return tr('Weather Recorded','Clima Registrado');
}
const homeWeatherCache=new Map();
async function captureHomeWeather(project){
 const key=[project?.id||'default',project?.address||'',project?.city||''].join(':'),cached=homeWeatherCache.get(key);
 if(cached&&Date.now()-cached.savedAt<600000)return cached.weather;
 let weather=await captureJobsiteWeather(project);
 if(weather){weather.location_source='project';homeWeatherCache.set(key,{weather,savedAt:Date.now()});return weather}
 if(String(project?.address||'').trim())return null;
 try{
  const coordinates=await new Promise(resolve=>{
   if(!navigator.geolocation||!window.isSecureContext)return resolve(null);
   let done=false;const finish=value=>{if(done)return;done=true;clearTimeout(timer);resolve(value)};
   const timer=setTimeout(()=>finish(null),5500);
   navigator.geolocation.getCurrentPosition(position=>finish(position.coords),()=>finish(null),{enableHighAccuracy:false,maximumAge:600000,timeout:5000});
  });
  if(coordinates){
   const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),7000);
   try{
    const response=await fetch('https://api.open-meteo.com/v1/forecast?latitude='+encodeURIComponent(coordinates.latitude)+'&longitude='+encodeURIComponent(coordinates.longitude)+'&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_gusts_10m&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=auto',{signal:controller.signal});
    if(!response.ok)throw Error('weather');
    const result=await response.json(),cur=result.current;
    if(cur&&Number.isFinite(cur.temperature_2m))weather={condition_code:cur.weather_code,temperature_f:cur.temperature_2m,apparent_temperature_f:cur.apparent_temperature,humidity_pct:cur.relative_humidity_2m,wind_mph:cur.wind_speed_10m,gust_mph:cur.wind_gusts_10m,observed_at:cur.time,source:'Open-Meteo',location_label:tr('Your current location','Tu ubicación actual'),location_source:'device'};
   }finally{clearTimeout(timer)}
  }
 }catch{}
 if(weather)homeWeatherCache.set(key,{weather,savedAt:Date.now()});
 return weather;
}

async function captureToolboxWeather(project){
 // Browser location is intentionally approximate (Wi-Fi / cellular / IP-assisted).
 // Only the weather summary is saved, never the coordinates.
 try{
  if(window.isSecureContext&&navigator.geolocation){
   const coords=await new Promise(resolve=>{
    let completed=false;
    const finish=value=>{if(completed)return;completed=true;clearTimeout(timer);resolve(value)};
    const timer=setTimeout(()=>finish(null),8500);
    navigator.geolocation.getCurrentPosition(p=>finish(p.coords),()=>finish(null),{enableHighAccuracy:false,maximumAge:600000,timeout:7500});
   });
   if(coords){
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),7500);
    try{
     const endpoint='https://api.open-meteo.com/v1/forecast?latitude='+encodeURIComponent(coords.latitude)+'&longitude='+encodeURIComponent(coords.longitude)+'&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=auto';
     const response=await fetch(endpoint,{signal:controller.signal});
     if(!response.ok)throw Error('Weather API unavailable');
     const result=await response.json(),c=result.current;
     if(c&&Number.isFinite(Number(c.temperature_2m)))return {condition_code:c.weather_code,temperature_f:c.temperature_2m,apparent_temperature_f:c.apparent_temperature,humidity_pct:c.relative_humidity_2m,wind_mph:c.wind_speed_10m,observed_at:c.time,location_label:tr('Device area','Área del dispositivo'),location_source:'device'};
    }finally{clearTimeout(timer)}
   }
  }
 }catch{}
 const fallback=await captureJobsiteWeather(project);
 return fallback?{...fallback,location_source:'project'}:null;
}
async function captureJobsiteWeather(project){
 const address=String(project?.address||'').trim();if(!address)return null;
 try{
  const postalCodes=[...address.matchAll(/\b\d{5}(?:-\d{4})?\b/g)].map(match=>match[0].slice(0,5));
  const parts=address.split(',').map(part=>part.trim());
  const city=String(project?.city||'').trim()||parts.map(part=>part.replace(/\b(?:FL|Florida)\b.*$/i,'').replace(/\b\d{5}(?:-\d{4})?\b/g,'').trim()).filter(part=>part&&!/\d/.test(part)&&!/^USA$|^United States$/i.test(part)).pop();
  const queries=[...new Set([postalCodes.at(-1),city,address].filter(Boolean))];
  let place=null;
  for(const query of queries){
   const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),5000);
   try{
    const response=await fetch('https://geocoding-api.open-meteo.com/v1/search?name='+encodeURIComponent(query)+'&count=5&countryCode=US&language=en&format=json',{signal:controller.signal});
    if(!response.ok)continue;
    const geo=await response.json();place=geo?.results?.[0];
    if(place)break;
   }catch{}finally{clearTimeout(timer)}
  }
  if(!place)return null;
  const url='https://api.open-meteo.com/v1/forecast?latitude='+encodeURIComponent(place.latitude)+'&longitude='+encodeURIComponent(place.longitude)+'&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_gusts_10m&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=auto';
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),7000);
  let wx;try{const response=await fetch(url,{signal:controller.signal});if(!response.ok)throw Error('weather');wx=await response.json()}finally{clearTimeout(timer)}
  const cur=wx?.current;if(!cur||cur.temperature_2m==null||!Number.isFinite(Number(cur.temperature_2m)))return null;
  return {condition_code:cur.weather_code,temperature_f:cur.temperature_2m,apparent_temperature_f:cur.apparent_temperature,humidity_pct:cur.relative_humidity_2m,wind_mph:cur.wind_speed_10m,gust_mph:cur.wind_gusts_10m,observed_at:cur.time||new Date().toISOString(),source:'Open-Meteo',location_label:[place.name,place.admin1].filter(Boolean).join(', '),jobsite_address:address};
 }catch{return null}
}


function homeTodaySummary(weather){
 const now=new Date(),locale='en-US';
 const day=new Intl.DateTimeFormat(locale,{weekday:'long'}).format(now);
 const date=new Intl.DateTimeFormat(locale,{month:'short',day:'numeric',year:'numeric'}).format(now);
 const available=weather?.temperature_f!=null&&Number.isFinite(Number(weather.temperature_f));
 const code=Number(weather?.condition_code),icon=!weather?'◌':code>=95?'⚡':code>=51?'☂':code>=1?'☁':'☀';
 const temperature=available?Math.round(Number(weather.temperature_f))+'°F':'—';
 const description=available?weatherCodeLabel(weather.condition_code):tr('Weather unavailable','Clima no disponible');
 return '<div class="home-today-summary" title="'+esc(weather?.location_label||'')+'" aria-label="'+esc(tr('Today’s date and local temperature','Fecha de hoy y temperatura local'))+'"><div class="home-today-temperature"><span aria-hidden="true">'+icon+'</span><strong>'+esc(temperature)+'</strong></div><span class="home-today-condition">'+esc(description)+'</span><span class="home-today-weekday">'+esc(day)+'</span><time datetime="'+localDateKey(now)+'">'+esc(date)+'</time></div>';
}

function homeWeatherMode(wx){
 if(!wx)return 'none';const code=Number(wx.condition_code),feels=Number(wx.apparent_temperature_f);
 if(code>=95)return 'thunder';if((code>=51&&code<=67)||(code>=80&&code<=82))return 'rain';if(feels>=90)return 'heat';return 'none';
}
function homeWeatherBanner(wx,mode){
 if(!wx)return '';const icon=mode==='thunder'?'⚡':mode==='rain'?'🌧️':mode==='heat'?'☀️':'🌤️',label=mode==='thunder'?tr('THUNDERSTORM ALERT','ALERTA DE TORMENTA'):mode==='rain'?tr('RAIN AT JOBSITE','LLUVIA EN JOBSITE'):mode==='heat'?tr('HEAT CAUTION','PRECAUCIÓN POR CALOR'):weatherCodeLabel(wx.condition_code);
 return '<div class="home-weather-banner '+mode+'"><span class="home-weather-icon">'+icon+'</span><div><strong>'+esc(label)+'</strong><small>'+esc(weatherCodeLabel(wx.condition_code)+' · '+Math.round(Number(wx.temperature_f))+'°F · '+tr('Feels','Sensación')+' '+Math.round(Number(wx.apparent_temperature_f))+'°F · '+tr('Humidity','Humedad')+' '+Math.round(Number(wx.humidity_pct))+'%')+'</small></div></div>';
}

function attachJhaReview(form,config){
 const button=form?.querySelector('#review-jha-ai'),panel=form?.querySelector('#jha-ai-review-result');
 if(!button||!panel)return;
 const label=button.textContent;
 button.onclick=async()=>{
  if(button.disabled)return;
  const notes=String(form.querySelector('[name="notes"]')?.value||'').trim();
  const items=config.items.map((entry,index)=>{
   const selected=form.querySelector('[name="status_'+index+'"]:checked');
   if(selected?.value!=='unsafe')return null;
   return {item_index:index,category:entry[0],hazard:String(form.querySelector('[name="hazard_'+index+'"]')?.value||'').trim(),correction:String(form.querySelector('[name="correction_'+index+'"]')?.value||'').trim()};
  }).filter(Boolean);
  if(!items.length&&!notes){panel.hidden=false;panel.innerHTML='<p>'+esc(tr('Mark an unsafe item or add inspector notes before requesting a review.','Marca un punto inseguro o agrega notas del inspector antes de solicitar la revisión.'))+'</p>';return}
  panel.hidden=false;panel.setAttribute('aria-busy','true');panel.innerHTML='<p>'+esc(tr('Reviewing the draft…','Revisando el borrador…'))+'</p>';
  button.disabled=true;button.textContent=tr('Reviewing…','Revisando…');
  try{
   const result=await db.functions.invoke('improve-writing',{body:{action:'review_jha',project_id:config.projectId,items,notes,language:config.lang}});
   if(!form.isConnected||!config.isCurrent())return;
   if(result.error||!result.data)throw new Error(result.data?.error||tr('The AI review is unavailable. Your draft has not changed.','La revisión de IA no está disponible. El borrador no ha cambiado.'));
   const suggestions=Array.isArray(result.data.suggestions)?result.data.suggestions.filter(s=>{
    const index=Number(s.item_index),field=String(s.field||'');
    return Number.isInteger(index)&&(index===-1?field==='notes'&&!!notes:items.some(item=>item.item_index===index)&&['hazard','correction'].includes(field))&&typeof s.message==='string'&&s.message.trim();
   }).slice(0,4):[];
   if(!suggestions.length){panel.innerHTML='<strong>'+esc(tr('Review complete','Revisión lista'))+'</strong><p>'+esc(tr('No additional detail was suggested for the unsafe items and notes provided. Review the report normally before saving.','No se sugirió información adicional para los puntos inseguros y notas proporcionados. Revisa el reporte normalmente antes de guardarlo.'))+'</p>';return}
   panel.innerHTML='<div class="jha-ai-review-heading"><strong>'+esc(tr('Suggested details to review','Detalles sugeridos para revisar'))+'</strong><span>'+suggestions.length+'</span></div>'+suggestions.map(s=>{
    const index=Number(s.item_index),field=String(s.field),category=index===-1?tr('Inspector summary','Resumen del inspector'):config.items[index]?.[0]||tr('Checklist item','Punto de verificación'),fieldLabel=field==='hazard'?tr('Hazard / Finding','Peligro / Hallazgo'):field==='correction'?tr('Correction / Action','Corrección / Acción'):tr('Inspector notes','Notas del inspector');
    return '<article class="jha-ai-suggestion"><div><strong>'+esc(category)+' · '+esc(fieldLabel)+'</strong><p>'+esc(s.message.trim().slice(0,240))+'</p></div><button type="button" class="secondary jha-ai-jump" data-index="'+index+'" data-field="'+esc(field)+'">'+esc(tr('Review field','Revisar campo'))+'</button></article>';
   }).join('');
   panel.querySelectorAll('.jha-ai-jump').forEach(jump=>jump.onclick=()=>{
    const index=Number(jump.dataset.index),field=jump.dataset.field,fieldName=index===-1?'notes':field+'_'+index,target=form.querySelector('[name="'+fieldName+'"]');
    if(!target)return;target.classList.add('jha-ai-highlight');target.scrollIntoView({behavior:'smooth',block:'center'});target.focus();setTimeout(()=>target.classList.remove('jha-ai-highlight'),2200);
   });
  }catch(err){if(form.isConnected&&config.isCurrent())panel.innerHTML='<p class="jha-ai-error">'+esc(err?.message||tr('The AI review is unavailable. Your draft has not changed.','La revisión de IA no está disponible. El borrador no ha cambiado.'))+'</p>'}
  finally{if(form.isConnected&&config.isCurrent()){button.disabled=false;button.textContent=label;panel.removeAttribute('aria-busy')}}
 };
}
async function safetyWalk(){const formProjectId=state.project,formUserId=state.profile.id;const viewCurrent=captureView();let weatherReady=false,weatherSnapshot=null,weatherTask=null;if(!['admin','safety_director','safety','supervisor'].includes(state.profile.role))return error(tr('You do not have permission to create this report.','No tiene permiso para crear este reporte.'));const project=state.projects.find(p=>p.id===formProjectId)||{};frame('<section class="observations-shell safety-walk-shell"><div class="section-heading"><div><h1>'+tr('Create Daily Report (JHA)','Crear Daily Report (JHA)')+'</h1><p>'+tr('JHA / Daily Safety Walk — document findings and actions, then use Improve writing to review a proposal.','JHA / Daily Safety Walk — escribe los hallazgos y acciones; después usa Mejorar redacción para revisar una propuesta.')+'</p></div></div><div class="walk-meta"><div><small>'+tr('PROJECT','PROYECTO')+'</small><strong>'+esc(project.name||'—')+'</strong></div><div><small>'+tr('CREATED BY','CREADO POR')+'</small><strong>'+esc(state.profile.name||state.profile.email)+'</strong></div><div><small>'+tr('DATE / TIME','FECHA / HORA')+'</small><strong>'+esc(fmt(new Date().toISOString()))+'</strong></div></div><form id="walk-form"><div class="walk-legend"><span>✓ '+tr('Safe','Seguro')+'</span><span>! '+tr('Unsafe','No seguro')+'</span><span>— N/A</span><button type="button" class="walk-select-all" data-jha-select-all title="'+tr('Mark unanswered items SAFE; you can change or clear each answer.','Marcar SAFE en respuestas pendientes; puedes cambiar o quitar cada respuesta.')+'">✓ '+tr('Select All','Seleccionar todos')+'</button></div><div class="walk-items">'+SAFETY_WALK_ITEMS.map((x,i)=>'<section class="walk-item"><div class="walk-item-head"><div><span class="walk-number">'+(i+1)+'</span><h3>'+esc(x[0])+'</h3><p>'+esc(x[1])+'</p></div><div class="walk-status"><label><input type="radio" name="status_'+i+'" value="safe"> ✓ '+tr('Safe','Seguro')+'</label><label><input type="radio" name="status_'+i+'" value="unsafe"> ! '+tr('Unsafe','No seguro')+'</label><label><input type="radio" name="status_'+i+'" value="na"> N/A</label></div></div><div class="walk-details"><label>'+tr('Hazard / Finding','Peligro / Hallazgo')+'<textarea name="hazard_'+i+'" data-ai-context="'+esc(x[0])+' — Hazard / Finding" maxlength="1200"></textarea></label><label>'+tr('Correction / Action Taken','Corrección / Acción tomada')+'<textarea name="correction_'+i+'" data-ai-context="'+esc(x[0])+' — Correction / Action Taken" maxlength="1200"></textarea></label><label>'+tr('Photos','Fotos')+'<input type="file" name="photos_'+i+'" accept="image/*,.heic,.heif,.tif,.tiff" multiple></label></div></section>').join('')+'</div><section class="card walk-final"><label>'+tr('Overall jobsite condition','Condición general del jobsite')+'<select name="overall_status"><option value="safe">'+tr('Safe','Seguro')+'</option><option value="needs_attention">'+tr('Needs Attention','Necesita atención')+'</option><option value="unsafe">'+tr('Unsafe — Immediate Action Required','No seguro — Acción inmediata requerida')+'</option></select></label><label>'+tr('Inspector summary / notes','Resumen / notas del inspector')+'<textarea name="notes" data-ai-context="JHA inspector summary / notes" maxlength="3000"></textarea></label><div class="jha-ai-review-tools"><button type="button" class="secondary" id="review-jha-ai">✨ '+tr('Review JHA with AI','Revisar JHA con IA')+'</button><p>'+tr('Only unsafe-item notes and the inspector summary are reviewed. Avoid personal or medical details. AI suggestions do not change or save this report.','Solo se revisan las notas de puntos inseguros y el resumen del inspector. Evita datos personales o médicos. Las sugerencias de IA no cambian ni guardan este reporte.')+'</p><div id="jha-ai-review-result" class="jha-ai-review-result" role="status" aria-live="polite" hidden></div></div>'+jhaSignatureFields(tr)+'<button type="submit">'+tr('Complete Daily Safety Walk','Completar Daily Safety Walk')+'</button></section></form></section>');const walkForm=document.querySelector('#walk-form');attachDailyReportBulkStatus(walkForm);attachJhaSignatures(walkForm);attachJhaReview(walkForm,{projectId:formProjectId,items:SAFETY_WALK_ITEMS,lang:state.lang,isCurrent:viewCurrent});weatherTask=captureJobsiteWeather(project).then(snapshot=>{weatherReady=true;weatherSnapshot=snapshot;return snapshot}).catch(err=>{weatherReady=true;console.warn('JHA weather snapshot unavailable',err);return null});document.querySelector('#walk-form').onsubmit=async ev=>{ev.preventDefault();const form=ev.target,b=form.querySelector('button[type="submit"]');if(form.dataset.submitting==='true')return;form.dataset.submitting='true';b.disabled=true;try{
 const jhaSaveStarted=globalThis.performance?.now()||0;
 const d=new FormData(form),approvals=jhaApprovals(d);
 if(formProjectId===DOMUS2_PROJECT_ID){
  const unsigned=[['safety','Assigned Safety'],['superintendent','Jobsite Superintendent']]
   .filter(([role])=>!approvals[role].name.trim()||!approvals[role].strokes.length);
  if(unsigned.length)throw Error('Enter the full name and digital signature for: '+unsigned.map(([,label])=>label).join(', ')+'.');
 }
 if(globalThis.navigator?.onLine===false){
  if(typeof jhaPhotoController==='function')await jhaPhotoController(form)?.ready();
  await persistDraft(form,'daily_safety_walk','default');
  throw Error('Your JHA draft is saved on this device. Reconnect to finalize it.');
 }
 const authCheck=await db.auth.getSession();if(authCheck.error)throw authCheck.error;let activeSession=authCheck.data?.session;if(!activeSession||activeSession.user?.id!==formUserId)throw Error(tr('Your session expired. Sign in again; your JHA remains on this screen.','Su sesión expiró. Inicie sesión nuevamente; su JHA permanece en esta pantalla.'));if(!activeSession.expires_at||activeSession.expires_at*1000-Date.now()<120000){const renewed=await db.auth.refreshSession();if(renewed.error||!renewed.data?.session)throw renewed.error||Error(tr('Unable to renew your session. Your JHA has not been submitted.','No se pudo renovar la sesión. Su JHA no se ha enviado.'));activeSession=renewed.data.session;}
 if(activeSession.user?.id!==formUserId)throw Error('The signed-in account changed. Reopen your JHA draft with the original account.');
 if(!viewCurrent())return;
 state.session=activeSession;const walkPhotoSets=await Promise.all(SAFETY_WALK_ITEMS.map((_,i)=>draftFilesFor(form,'daily_safety_walk','default','photos_'+i)));if(!viewCurrent())return;b.disabled=true;let walkId=null;const uploaded=[];try{const weatherForSave=weatherReady?weatherSnapshot:null;const w=await db.from('daily_safety_walks').insert({project_id:formProjectId,created_by:formUserId,overall_status:d.get('overall_status'),notes:d.get('notes')||null,approvals,weather_snapshot:weatherForSave}).select('id').single();if(w.error)throw w.error;walkId=w.data.id;const checklist=SAFETY_WALK_ITEMS.map((entry,i)=>({walk_id:walkId,category:entry[0],item_text:entry[1],status:d.get('status_'+i),hazard:String(d.get('hazard_'+i)||'').trim()||null,correction:String(d.get('correction_'+i)||'').trim()||null,sort_order:i}));const insertedItems=await db.from('daily_safety_walk_items').insert(checklist).select('id,sort_order');if(insertedItems.error)throw insertedItems.error;const itemIds=new Map(insertedItems.data.map(item=>[item.sort_order,item.id]));await uploadJhaPhotoBatch({
 filesByItem:walkPhotoSets,itemIds,
 statuses:SAFETY_WALK_ITEMS.map((_,i)=>d.get('status_'+i)),
 userId:formUserId,
 normalize:file=>normalizeReportImage(file,{jha:true}),
 storageUpload:(path,file)=>db.storage.from('daily-safety-walks').upload(path,file,{contentType:file.type||'image/jpeg'}),
 insertPhotoRows:rows=>db.from('daily_safety_walk_photos').insert(rows),
 makePath:(itemId,file)=>walkId+'/'+itemId+'/'+crypto.randomUUID()+'.'+(file.name.split('.').pop()||'jpg').toLowerCase(),
 onStored:path=>uploaded.push(path),
 tooLargeError:()=>Error(tr('This JHA photo is larger than 10 MB after processing.','Esta foto del JHA supera los 10 MB después de procesarse.')),
 concurrency:3
});if(typeof recordJhaStage==='function')recordJhaStage({project:formProjectId,user:formUserId},'finalize',jhaSaveStarted);if(!weatherForSave&&weatherTask)weatherTask.then(snapshot=>{if(!snapshot)return;return db.from('daily_safety_walks').update({weather_snapshot:snapshot}).eq('id',walkId).eq('project_id',formProjectId)}).then(result=>{if(result?.error)console.warn('Saved JHA weather snapshot could not be updated',result.error)}).catch(err=>console.warn('Saved JHA weather snapshot could not be updated',err));await clearDraft('daily_safety_walk','default',form).catch(err=>console.warn('Saved JHA draft cleanup failed',err));savedAction('Daily report / JHA saved.','Reporte diario / JHA guardado.');if(viewCurrent()){
 state.newWalkPdf={id:walkId,projectId:formProjectId,userId:formUserId};
 navigate('safetyWalkReport',walkId)
}}catch(err){
 if(walkId){
  try{
   const rollback=await db.from('daily_safety_walks').delete().eq('id',walkId).eq('project_id',formProjectId).eq('created_by',formUserId).select('id').maybeSingle();
   if(rollback.error||!rollback.data?.id)throw rollback.error||Error('The incomplete JHA could not be confirmed removed.');
   if(uploaded.length){
    const cleanup=await db.storage.from('daily-safety-walks').remove(uploaded);
    if(cleanup.error)console.warn('JHA temporary photo cleanup pending',cleanup.error);
   }
  }catch(cleanupError){
   console.warn('JHA rollback could not be confirmed',cleanupError);
   if(viewCurrent())error(Error('The JHA submission could not be confirmed. Your draft is preserved. Check Report Center before retrying.'));
   return;
  }
 }
 if(viewCurrent())error(err)
}finally{b.disabled=false}}catch(err){error(err)}finally{delete form.dataset.submitting;b.disabled=false}};
}
async function safetyWalkReport(){const viewCurrent=captureView();const id=state.detail;if(!id)return navigate('home',null,{replace:true});const q=await db.from('daily_safety_walks').select('*,creator:profiles!daily_safety_walks_created_by_fkey(name,email),items:daily_safety_walk_items(*,photos:daily_safety_walk_photos(id,path,kind))').eq('id',id).eq('project_id',state.project).single();if(!viewCurrent())return;if(q.error)return error(q.error);const w=q.data,project=state.projects.find(p=>p.id===w.project_id)||{},items=[...(w.items||[])].sort((a,b)=>a.sort_order-b.sort_order);const revisionPromise=db.from('report_documents').select('version').eq('report_type','daily_safety_walk').eq('source_id',w.id).order('version',{ascending:false}).limit(1);await Promise.all(items.map(async item=>{
 const photos=item.photos||[];
 const results=await Promise.allSettled(photos.map(photo=>signedDisplayImage('daily-safety-walks',photo.path,3600)));
 item.urls=results.flatMap(result=>result.status==='fulfilled'&&result.value?[result.value]:[]);
 item.missingPhotos=photos.length-item.urls.length;
}));const missingPhotos=items.reduce((count,item)=>count+item.missingPhotos,0);if(!viewCurrent())return;const unsafeItems=items.filter(x=>x.status==='unsafe'),safe=items.filter(x=>x.status==='safe').length,unsafe=unsafeItems.length,na=items.filter(x=>x.status==='na').length,total=items.length,reviewed=safe+unsafe,compliance=reviewed?Math.round(safe/reviewed*100):items.some(x=>!x.status)?'—':100,corrected=unsafeItems.filter(x=>x.correction).length,openHazards=unsafeItems.filter(x=>!x.correction).length,photoCount=items.reduce((n,x)=>n+x.urls.length,0),when=new Date(w.created_at),dateText=new Intl.DateTimeFormat(state.lang==='es'?'es-US':'en-US',{weekday:'long',year:'numeric',month:'long',day:'numeric'}).format(when),timeText=new Intl.DateTimeFormat(state.lang==='es'?'es-US':'en-US',{hour:'numeric',minute:'2-digit'}).format(when),statusKey=effectiveWalkStatus(w.overall_status,items),statusLabel=statusKey==='safe'?tr('SAFE','SEGURO'):statusKey==='unsafe'?tr('UNSAFE — IMMEDIATE ACTION REQUIRED','NO SEGURO — ACCIÓN INMEDIATA'):tr('NEEDS ATTENTION','NECESITA ATENCIÓN'),reportNo='DSW-'+localDateKey(when).replaceAll('-','')+'-'+String(w.id).slice(0,6).toUpperCase();const revisionQuery=await revisionPromise,nextRevision=Math.max(0,(revisionQuery.data?.[0]?.version||0));const status=x=>!x?tr('PENDING','PENDIENTE'):x==='safe'?tr('SAFE','SEGURO'):x==='unsafe'?tr('UNSAFE','NO SEGURO'):'N/A';let evidencePhotoIndex=0;const jhaPhotoPageGroups=(cards,heading)=>{const pages=[];for(let start=0;start<cards.length;start+=6)pages.push('<section class="ewr-section ewr-photo-page" data-jha-pdf-page>'+heading+'<div class="ewr-photo-register-grid">'+cards.slice(start,start+6).join('')+'</div></section>');return pages.join('')};const evidencePhotoCards=items.filter(x=>x.urls.length).flatMap(x=>x.urls.map((u,j)=>'<figure class="ewr-photo-card"><img src="'+esc(u)+'" alt="JHA evidence"><figcaption><div><b>'+tr('Evidence','Evidencia')+' '+(++evidencePhotoIndex)+'</b><span>'+esc(x.category)+'</span></div><em class="ewr-photo-status '+x.status+'">'+status(x.status)+'</em></figcaption>'+(x.hazard||x.correction?'<p>'+(x.hazard?'<b>'+tr('Finding:','Hallazgo:')+'</b> '+esc(x.hazard):'')+(x.correction?'<br><b>'+tr('Action:','Acción:')+'</b> '+esc(x.correction):'')+'</p>':'')+'</figure>'));const hazardPhotoCards=unsafeItems.flatMap((x,i)=>x.urls.map((u,j)=>'<figure class="ewr-photo-card ewr-hazard-photo-card"><img src="'+esc(u)+'" alt="Safety evidence"><figcaption><div><b>'+tr('HAZARD','PELIGRO')+' '+(i+1)+' · '+tr('PHOTO','FOTO')+' '+(j+1)+'</b><span>'+esc(x.category)+'</span></div><em class="ewr-photo-status unsafe">'+tr('UNSAFE','NO SEGURO')+'</em></figcaption><p><b>'+tr('Finding:','Hallazgo:')+'</b> '+esc(x.hazard||tr('Unsafe status recorded; no additional description entered.','Estado no seguro registrado; no se ingresó descripción adicional.'))+'<br><b>'+tr('Action:','Acción:')+'</b> '+esc(x.correction||tr('Corrective action pending / not documented.','Acción correctiva pendiente / no documentada.'))+'</p></figure>'));const evidenceHeading='<div class="ewr-section-title ewr-photo-register-title"><div><small>'+tr(unsafeItems.length?'SECTION 03':'SECTION 02',unsafeItems.length?'SECCIÓN 03':'SECCIÓN 02')+'</small><h2>'+tr('Photo Evidence Register','Registro de Evidencia Fotográfica')+'</h2><p>'+tr('Complete photographic record attached to this JHA / Daily Safety Walk.','Registro fotográfico completo adjunto a este JHA / Daily Safety Walk.')+'</p></div><strong class="ewr-photo-count">'+photoCount+' '+tr('PHOTOS','FOTOS')+'</strong></div>';const hazardHeading='<div class="ewr-section-title"><div><small>'+tr('SECTION 02','SECCIÓN 02')+'</small><h2>'+tr('Hazards & Corrective Actions','Peligros y Acciones Correctivas')+'</h2><p>'+tr('Detailed record of unsafe conditions identified and actions documented.','Registro detallado de condiciones no seguras identificadas y acciones documentadas.')+'</p></div></div>';const jhaPhotoRegisterPages=jhaPhotoPageGroups(evidencePhotoCards,evidenceHeading),jhaHazardPhotoPages=jhaPhotoPageGroups(hazardPhotoCards,hazardHeading);const hazardNoPhotoMarkup=unsafeItems.map((x,i)=>x.urls.length?'':'<article class="ewr-hazard"><header><div><small>'+tr('HAZARD','PELIGRO')+' '+(i+1)+'</small><h3>'+esc(x.category)+'</h3></div><b class="ewr-status unsafe">'+tr('UNSAFE','NO SEGURO')+'</b></header><div class="ewr-hazard-grid"><div><small>'+tr('CONDITION / FINDING','CONDICIÓN / HALLAZGO')+'</small><p>'+esc(x.hazard||tr('Unsafe status recorded; no additional description entered.','Estado no seguro registrado; no se ingresó descripción adicional.'))+'</p></div><div><small>'+tr('CORRECTIVE ACTION / CONTROL','ACCIÓN CORRECTIVA / CONTROL')+'</small><p>'+esc(x.correction||tr('Corrective action pending / not documented.','Acción correctiva pendiente / no documentada.'))+'</p></div></div></article>').join('');const jhaNoPhotoHazardSection=hazardNoPhotoMarkup?hazardHeading+hazardNoPhotoMarkup:'';if(!viewCurrent())return;frame('<div class="report-actions walk-report-actions"><button class="secondary" id="back">← '+tr('Back','Atrás')+'</button><button type="button" id="new-jha">＋ '+tr('Start New JHA','Iniciar Nuevo JHA')+'</button></div>'+(missingPhotos?'<p class="card" role="status">'+esc(tr(
 missingPhotos+' evidence photo(s) could not be loaded. PDF actions will use the original archived PDF if available.',
 'No se pudieron cargar '+missingPhotos+' foto(s) de evidencia. Las acciones del PDF usarán el original archivado si está disponible.'))+'</p>':'')+'<article data-jha-evidence-missing="'+Boolean(missingPhotos)+'" data-ge-report-date="'+esc(w.created_at)+'" class="report professional-report executive-walk-report ge-reference-jha"><div class="ewr-watermark"><img src="/ge-logo.png" alt=""></div><header class="ewr-header"><div class="ewr-brand"><img src="/ge-logo.png" alt="G&E Florida Contractors"><div><strong>G&E FLORIDA CONTRACTORS</strong><span>SAFETY DEPARTMENT</span></div></div><div class="ewr-document"><small>'+tr('OFFICIAL FIELD INSPECTION','INSPECCIÓN OFICIAL DE CAMPO')+'</small><h1>'+tr('DAILY REPORT (JHA)','REPORTE DIARIO (JHA)')+'</h1><p>'+tr('Job Hazard Analysis · Construction Safety Inspection','Job Hazard Analysis · Inspección de Seguridad en Construcción')+'</p></div><div class="ewr-id"><small>'+tr('REPORT NO.','REPORTE NO.')+'</small><strong>'+esc(reportNo)+'</strong><span>'+tr('REV.','REV.')+' '+nextRevision+' · '+esc(localDateKey(when))+'</span></div></header><section class="ewr-project"><div class="wide"><small>'+tr('PROJECT / JOBSITE','PROYECTO / JOBSITE')+'</small><strong>'+esc(project.name||'—')+'</strong><span>'+esc(project.address||tr('Address not entered','Dirección no registrada'))+'</span></div><div><small>'+tr('GENERAL CONTRACTOR','CONTRATISTA GENERAL')+'</small><strong>'+esc(project.general_contractor||'—')+'</strong></div><div><small>'+tr('INSPECTED / PREPARED BY','INSPECCIONADO / PREPARADO POR')+'</small><strong>'+esc(w.creator?.name||w.creator?.email||'—')+'</strong></div><div class="ewr-weather"><small>'+tr('WEATHER AT JOBSITE','CLIMA EN JOBSITE')+'</small><strong>'+(w.weather_snapshot?esc(weatherCodeLabel(w.weather_snapshot.condition_code)+' · '+Math.round(Number(w.weather_snapshot.temperature_f))+'°F'):'—')+'</strong><span>'+(w.weather_snapshot?esc(tr('Feels','Sensación')+' '+Math.round(Number(w.weather_snapshot.apparent_temperature_f))+'°F · '+tr('Humidity','Humedad')+' '+Math.round(Number(w.weather_snapshot.humidity_pct))+'%') : tr('Weather unavailable','Clima no disponible'))+'</span></div><div><small>'+tr('INSPECTION DATE','FECHA DE INSPECCIÓN')+'</small><strong>'+esc(dateText)+'</strong></div><div><small>'+tr('INSPECTION TIME','HORA DE INSPECCIÓN')+'</small><strong>'+esc(timeText)+'</strong></div></section><section class="ewr-executive"><div class="ewr-executive-title"><div><small>'+tr('EXECUTIVE SAFETY SUMMARY','RESUMEN EJECUTIVO DE SEGURIDAD')+'</small><h2>'+statusLabel+'</h2><p>'+tr('Field inspection status at the time this report was completed.','Estado de la inspección de campo al momento de completar este reporte.')+'</p></div><div class="ewr-score"><strong>'+compliance+'%</strong><span>'+tr('COMPLIANCE','CUMPLIMIENTO')+'</span></div></div><div class="ewr-summary-line"><div><span>'+tr('Items Reviewed','Ítems Revisados')+'</span><strong>'+reviewed+'</strong></div><div><span>'+tr('Safe','Seguro')+'</span><strong>'+safe+'</strong></div><div><span>'+tr('Unsafe','No Seguro')+'</span><strong>'+unsafe+'</strong></div><div><span>'+tr('Corrected','Corregidos')+'</span><strong>'+corrected+'</strong></div><div><span>'+tr('Open Hazards','Peligros Abiertos')+'</span><strong>'+openHazards+'</strong></div><div><span>'+tr('Photos','Fotos')+'</span><strong>'+photoCount+'</strong></div></div>'+(w.notes?'<div class="ewr-inspector-note"><small>'+tr('INSPECTOR SUMMARY','RESUMEN DEL INSPECTOR')+'</small><p>'+esc(w.notes)+'</p></div>':'')+'</section><section class="ewr-section"><div class="ewr-section-title"><div><small>'+tr('SECTION 01','SECCIÓN 01')+'</small><h2>'+tr('Inspection Checklist Summary','Resumen del Checklist de Inspección')+'</h2><p>'+tr('Status of every safety category reviewed during this field walk.','Estado de cada categoría de seguridad revisada durante la caminata.')+'</p></div></div><div class="ewr-table"><div class="ewr-tr ewr-th"><span>#</span><span>'+tr('Safety Category','Categoría de Seguridad')+'</span><span>'+tr('Status','Estado')+'</span><span>'+tr('Finding / Correction','Hallazgo / Corrección')+'</span></div>'+items.map((x,i)=>'<div class="ewr-tr"><span>'+(i+1)+'</span><span><strong>'+esc(x.category)+'</strong><small>'+esc(x.item_text)+'</small></span><span><b class="ewr-status '+x.status+'">'+status(x.status)+'</b></span><span>'+(x.hazard?'<strong class="ewr-finding-label">'+tr('Finding:','Hallazgo:')+'</strong> '+esc(x.hazard):'')+(x.correction?'<small class="ewr-correction-line"><b>'+tr('Correction:','Corrección:')+'</b> '+esc(x.correction)+'</small>':(!x.hazard?esc(x.status?tr('No adverse finding documented.','Sin hallazgo adverso documentado.'):tr('Pending review.','Revisión pendiente.')):''))+'</span></div>').join('')+'</div></section>'+(unsafeItems.length?'<section class="ewr-section ewr-hazard-section">'+(jhaHazardPhotoPages||jhaNoPhotoHazardSection)+(jhaHazardPhotoPages&&jhaNoPhotoHazardSection?jhaNoPhotoHazardSection:'')+'</section>':'')+(photoCount?jhaPhotoRegisterPages:'')+'<section class="ewr-section"><div class="ewr-section-title"><div><small>'+tr(photoCount?(unsafeItems.length?'SECTION 04':'SECTION 03'):(unsafeItems.length?'SECTION 03':'SECTION 02'),photoCount?(unsafeItems.length?'SECCIÓN 04':'SECCIÓN 03'):(unsafeItems.length?'SECCIÓN 03':'SECCIÓN 02'))+'</small><h2>'+tr('Inspection Closeout','Cierre de Inspección')+'</h2><p>'+tr('Acknowledgment of the field inspection record and documented findings.','Reconocimiento del registro de inspección de campo y hallazgos documentados.')+'</p></div></div><div class="ewr-closeout"><div><small>'+tr('OVERALL JOBSITE CONDITION','CONDICIÓN GENERAL DEL JOBSITE')+'</small><strong>'+statusLabel+'</strong></div><div><small>'+tr('OPEN HAZARDS REQUIRING FOLLOW-UP','PELIGROS ABIERTOS QUE REQUIEREN SEGUIMIENTO')+'</small><strong>'+openHazards+'</strong></div><div><small>'+tr('REPORT GENERATED','REPORTE GENERADO')+'</small><strong>'+esc(dateText)+' · '+esc(timeText)+'</strong></div></div>'+(w.approvals?jhaSignaturesReport(w.approvals,tr):'<div class="ewr-signatures"><div><span></span><strong>'+esc(w.creator?.name||'—')+'</strong><small>'+tr('Safety Inspector / Prepared By','Inspector de Seguridad / Preparado por')+'</small></div><div><span></span><strong>&nbsp;</strong><small>'+tr('Supervisor / Foreman Acknowledgment','Reconocimiento Supervisor / Foreman')+'</small></div></div>')+'<div class="ewr-note">'+tr('This report documents conditions observed during the field walk and corrective actions recorded at the time of inspection. Items requiring follow-up should remain tracked until resolved.','Este reporte documenta las condiciones observadas durante la caminata y las acciones correctivas registradas al momento de la inspección. Los asuntos que requieren seguimiento deben mantenerse controlados hasta su resolución.')+'</div></section><footer class="ewr-footer"><div><img src="/ge-logo.png" alt=""><span><strong>G&E Safety Department</strong><br>'+tr('Safety Today. A Safer Tomorrow.','Seguridad hoy. Un mañana más seguro.')+'</span></div><div><strong>'+esc(reportNo)+'</strong><br>'+tr('Daily Report (JHA) — Safety Inspection Record','Reporte Diario (JHA) — Registro de Inspección de Seguridad')+'</div></footer></article>');document.querySelector('#back').onclick=back;const newJha=document.querySelector('#new-jha');if(newJha)newJha.onclick=async()=>{await clearDraft('daily_safety_walk');state.detail=null;navigate('safetyWalk')};}
function disciplinaryActionLabel(record){
 const level=record?.action_level;
 if(level==='custom')return String(record?.custom_action||'').trim()||tr('Other / Custom Action','Otra / Acción personalizada');
 const labels={
  coaching:tr('Safety Coaching / Counseling','Orientación / Consejería de Seguridad'),
  verbal_warning:tr('Verbal Warning','Advertencia Verbal'),
  written_warning:tr('Written Warning','Advertencia Escrita'),
  final_warning:tr('Final Written Warning','Advertencia Escrita Final'),
  removal_suspension:tr('Removal from Task / Suspension','Retiro de Tarea / Suspensión'),
  removed_from_jobsite:tr('Removed From The Jobsite','Retirado del proyecto')
 };
 return labels[level]||String(level||'').replaceAll('_',' ');
}
async function discipline(){const formProjectId=state.project,formUserId=state.profile.id;const viewCurrent=captureView();if(!['admin','safety_director','safety'].includes(state.profile.role)){viewCurrent()&&navigate('home',null,{replace:true});return}const [members,records,orientationRecords,quickOrientations]=await Promise.all([db.from('project_members').select('user_id, profile:profiles(id,name,email,position,removed_at)').eq('project_id',formProjectId),db.from('safety_discipline').select('*, employee:profiles!safety_discipline_employee_id_fkey(name,email), issuer:profiles!safety_discipline_created_by_fkey(name), photos:discipline_photos(id,path)').eq('project_id',formProjectId).order('incident_date',{ascending:false}),db.from('safety_orientations').select('id,sticker_number,employee_name,employee_position,employee_profile_id').eq('project_id',formProjectId).order('employee_name'),db.from('quick_safety_orientations').select('id,sticker_number,employee_name,employee_trade').eq('project_id',formProjectId).eq('status','final').order('employee_name')]);if(!viewCurrent())return;if(members.error||records.error||orientationRecords.error||quickOrientations.error)return error(members.error||records.error||orientationRecords.error||quickOrientations.error);const actions=[['coaching',tr('Safety Coaching / Counseling','Orientación / Consejería de seguridad')],['verbal_warning',tr('Verbal Warning','Advertencia verbal')],['written_warning',tr('Written Warning','Advertencia escrita')],['final_warning',tr('Final Written Warning','Advertencia escrita final')],['removal_suspension',tr('Removal from Task / Suspension','Retiro de la tarea / Suspensión')],['removed_from_jobsite',tr('Removed From The Jobsite','Retirado del proyecto')],['custom',tr('Other / Custom Action','Otra / Acción personalizada')]];if(!viewCurrent())return;frame(`<section class="observations-shell discipline-shell"><div class="section-heading"><div><h1>${tr('Employee Safety Discipline','Disciplina de seguridad del trabajador')}</h1><p>${tr('Document violations of established safety rules consistently. Never use discipline for reporting an injury, illness, hazard or safety concern.','Documenta de forma consistente las violaciones de reglas de seguridad establecidas. Nunca uses disciplina por reportar una lesión, enfermedad, peligro o preocupación de seguridad.')}</p></div></div><div class="discipline-notice"><strong>${tr('Important OSHA safeguard','Protección importante de OSHA')}</strong><span>${tr('Discipline must address the rule violation—not the act of reporting an injury or hazard.','La disciplina debe responder a la violación de la regla, no al hecho de reportar una lesión o un peligro.')}</span></div><section class="card"><h2>${tr('New disciplinary record','Nuevo registro disciplinario')}</h2><form id="discipline-form"><section class="discipline-ai-guide" aria-live="polite" style="padding:15px;margin:12px 0 18px;border:1px solid #c9d5df;border-left:5px solid #27577b;border-radius:10px;background:#f5f8fb;color:#213648"><strong>${tr('AI Report Quality Assistant','Asistente IA de Calidad del Reporte')}</strong><p style="margin:7px 0">${tr('Checks missing information and recommends what to complete. It does not invent facts or change your answers.','Detecta información faltante y recomienda qué completar. No inventa hechos ni modifica sus respuestas.')}</p><div id="discipline-ai-status" role="status"></div><ul id="discipline-ai-missing" style="margin:8px 0;padding-left:22px"></ul><button type="button" id="discipline-ai-review" class="secondary">${tr('Review report completeness','Revisar información del reporte')}</button></section><label id="discipline-sticker-disambiguation" hidden style="display:none">${tr('Select the matching employee (duplicate sticker only)','Seleccione al trabajador correcto (solo sticker duplicado)')}<select name="employee_orientation_id"><option value="">${tr('Unlinked — excluded from sticker warning count','Sin vincular — excluido del conteo de warnings del sticker')}</option>${orientationRecords.data.map(o=>`<option value="${esc(o.id)}">${esc('#'+o.sticker_number+' · '+o.employee_name+(o.employee_position?' · '+o.employee_position:''))}</option>`).join('')}${(quickOrientations.data||[]).map(o=>`<option value="quick:${esc(o.id)}">${esc('#'+o.sticker_number+' · '+o.employee_name+(o.employee_trade?' · '+o.employee_trade:'')+' [Quick]')}</option>`).join('')}</select></label><div class="discipline-sticker-lookup"><label>${tr('Scan or enter sticker number','Escanear o ingresar número del sticker')}<input id="discipline-sticker-number" maxlength="64" autocomplete="off" placeholder="${tr('Sticker number','Número del sticker')}"></label><button type="button" id="discipline-sticker-verify" class="secondary">${tr('Find sticker','Buscar sticker')}</button><label class="discipline-sticker-camera">${tr('Or take a sticker photo','O tomar foto del sticker')}<input id="discipline-sticker-camera" type="file" accept="image/*" capture="environment"></label><small id="discipline-sticker-status" role="status">${tr('Choose a sticker above or save this record as unlinked.','Elija un sticker arriba o guarde este registro sin vincular.')}</small></div><label>${tr('Employee name','Nombre del trabajador')}<input name="employee_name" required maxlength="160" placeholder="${tr('Full name','Nombre completo')}"></label><label>${tr('Link to a TEAM member (optional)','Vincular a un miembro de TEAM (opcional)')}<select name="employee_id"><option value="">${tr('Not linked to an app account','Sin vínculo a una cuenta del app')}</option>${members.data.filter(m=>m.profile&&!m.profile.removed_at).map(m=>`<option value="${esc(m.user_id)}" data-name="${esc(m.profile.name||m.profile.email||'')}" data-position="${esc(m.profile.position||'')}">${esc(m.profile.name||m.profile.email||m.user_id)}</option>`).join('')}</select></label><label>${tr('Position / Trade','Posición / Oficio')}<input name="employee_position" maxlength="120" placeholder="${tr('Example: Foreman, Laborer, Carpenter','Ejemplo: Foreman, Laborer, Carpenter')}"></label><label>${tr('Age','Edad')}<input name="employee_age" type="number" min="14" max="100"></label><div id="employee-discipline-summary" class="employee-discipline-summary"><div><small>${tr('POSITION / TRADE','POSICIÓN / OFICIO')}</small><strong id="employee-position">—</strong></div><div><small>${tr('DISCIPLINARY ACTIONS','ACCIONES DE DISCIPLINA')}</small><strong id="employee-discipline-count">0</strong></div><div><small>${tr('LAST ACTION','ÚLTIMA ACCIÓN')}</small><strong id="employee-last-action">—</strong></div><div id="employee-history-preview" class="employee-history-preview"></div></div><label>${tr('Safety rule / violation','Regla / violación de seguridad')}<select name="violation_type"><option>Fall Protection</option><option>PPE</option><option>Ladders / Stairways</option><option>Scaffolds / Swing Stage</option><option>Electrical</option><option>Tools / Power Tools</option><option>Cranes / Rigging</option><option>Forklift / Heavy Equipment</option><option>Housekeeping</option><option>Traffic Control / MOT</option><option>Unauthorized Unsafe Act</option><option>Failure to Follow Safety Instruction</option><option>Other</option><option value="No face shield">${tr('No face shield','No usar protector facial (face shield)')}</option><option value="No N95 respirator">${tr('No N95 respirator','No usar mascarilla/respirador N95')}</option><option value="Missing required safety whistle">${tr('Missing required safety whistle','No portar el silbato de seguridad requerido')}</option><option value="No tagline / tag line">${tr('No tagline / tag line','No usar cuerda guía (tagline)')}</option><option value="Improper high-visibility clothing">${tr('Improper high-visibility clothing','Ropa de seguridad o alta visibilidad inadecuada')}</option><option value="Disrespect toward coworkers or leaders">${tr('Disrespect toward coworkers or leaders','Falta de respeto a compañeros o líderes')}</option><option value="Drugs or alcohol at work">${tr('Drugs or alcohol at work','Drogas o alcohol en el trabajo')}</option><option value="Theft">${tr('Theft','Robo')}</option><option value="Unsafe use of work equipment">${tr('Unsafe use of work equipment','Uso inseguro del equipo de trabajo')}</option><option value="Fighting or physical altercation">${tr('Fighting or physical altercation','Peleas o agresión física')}</option><option value="Smoking in a prohibited area">${tr('Smoking in a prohibited area','Fumar en un área prohibida')}</option><option value="__custom__">${tr('Custom Violation — Write your own','Falta personalizada — Escribir')}</option></select></label><label id="discipline-custom-violation-field" style="display:none" hidden>${tr('Describe custom safety violation','Describa la falta personalizada')}<input name="violation_custom" maxlength="180" autocomplete="off" disabled placeholder="${esc(tr('Write the specific rule violation','Escriba la falta o regla específica'))}"></label><label>${tr('Exact location / work area','Ubicación exacta / área de trabajo')}<input name="incident_location" maxlength="180" placeholder="${tr('Example: Level 12 - North elevation','Ejemplo: Piso 12 - elevación Norte')}"></label><label>${tr('Company safety rule','Regla de seguridad de la compañía')}<input name="company_rule" maxlength="250" placeholder="${tr('Specific established rule or instruction','Regla o instrucción establecida específica')}"></label><label>${tr('Applicable OSHA reference','Referencia OSHA aplicable')}<select name="osha_reference"><option value="">${tr('Select only if applicable','Seleccione solo si aplica')}</option></select></label><label>${tr('Hazard observed','Peligro observado')}<textarea name="hazard_observed" maxlength="1200" placeholder="${tr('Describe the hazard created by the unsafe act or condition.','Describa el peligro creado por el acto o condición insegura.')}"></textarea></label><label>${tr('Facts observed','Hechos observados')}<textarea name="description" maxlength="3000" required placeholder="${tr('Document objective facts: what occurred, who observed it, equipment involved and circumstances.','Documente hechos objetivos: qué ocurrió, quién lo observó, equipo involucrado y circunstancias.')}"></textarea></label><label>${tr('Immediate corrective action','Acción correctiva inmediata')}<textarea name="immediate_action" maxlength="1500" placeholder="${tr('Example: Work stopped, employee removed from exposure, PPE corrected, supervisor notified.','Ejemplo: Trabajo detenido, empleado retirado de la exposición, PPE corregido, supervisor notificado.')}"></textarea></label><label>${tr('Supervisor / Foreman','Supervisor / Foreman')}<input name="supervisor_name" maxlength="160"></label><label>${tr('Disciplinary action','Acción disciplinaria')}<select name="action_level">${actions.map(a=>`<option value="${a[0]}">${a[1]}</option>`).join('')}</select></label><label id="discipline-custom-action-field" style="display:none">${tr('Describe custom disciplinary action','Describa la acción disciplinaria personalizada')}<textarea name="custom_action" maxlength="500" placeholder="${tr('Describe the specific disciplinary action taken','Describa la medida disciplinaria aplicada')}"></textarea></label><label class="check-line"><input type="checkbox" name="retraining_required"> ${tr('Safety retraining required','Reentrenamiento de seguridad requerido')}</label><label>${tr('Retraining topic','Tema del reentrenamiento')}<input name="retraining_topic" maxlength="250"></label><label class="check-line"><input type="checkbox" name="follow_up_required"> ${tr('Follow-up inspection / verification required','Se requiere inspección / verificación de seguimiento')}</label><label>${tr('Follow-up notes','Notas de seguimiento')}<textarea name="follow_up_notes" maxlength="1500"></textarea></label><label>${tr('Employee comments','Comentarios del trabajador')}<textarea name="employee_comments" maxlength="2000"></textarea></label><label class="check-line"><input type="checkbox" name="employee_acknowledged"> ${tr('Employee received and acknowledged this notice','El trabajador recibió y reconoció este aviso')}</label><label>${tr('Photo evidence','Evidencia fotográfica')}<input name="evidence" type="file" accept="image/*,.heic,.heif,.tif,.tiff" multiple></label><small>${tr('Select one or multiple photos from your phone or tablet photo gallery. Maximum 10 MB each.','Seleccione una o varias fotos desde la galería de su teléfono o tablet. Máximo 10 MB cada una.')}</small><button type="submit">${tr('Save disciplinary record','Guardar registro disciplinario')}</button></form></section><section class="card"><h2>${tr('Discipline history','Historial disciplinario')}</h2><div class="discipline-history">${records.data.length?records.data.map(r=>`<div class="discipline-record"><div><strong>${esc(r.employee_name||r.employee?.name||r.employee?.email||'—')}</strong><span>${esc(fmt(r.incident_date))}</span></div><span class="badge">${esc(disciplinaryActionLabel(r))}</span><p><b>${esc(r.violation_type)}</b> — ${esc(r.description)}</p><small>${r.employee_sticker_number?tr('Sticker','Sticker')+' #'+esc(r.employee_sticker_number):tr('Unlinked — excluded from sticker warning count','Sin vincular — excluido del conteo de warnings del sticker')} · ${tr('Issued by','Emitido por')}: ${esc(r.issuer?.name||'—')}${r.retraining_required?' · '+tr('Retraining required','Reentrenamiento requerido'):''} · 📷 ${(r.photos||[]).length} ${tr('photo(s)','foto(s)')}</small><div class="discipline-record-actions"><button type="button" class="secondary discipline-report-btn" data-record="${r.id}">▤ ${tr('View Report','Ver Reporte')}</button>${(r.photos||[]).length?`<button type="button" class="secondary discipline-evidence-btn" data-record="${r.id}">${tr('View evidence','Ver evidencia')}</button>`:''}</div></div>`).join(''):`<div class="empty-state">${tr('No disciplinary records for this project.','No hay registros disciplinarios para este proyecto.')}</div>`}</div></section></section>`);const stickerDisambiguation=document.querySelector('#discipline-sticker-disambiguation');const setStickerDisambiguation=visible=>{if(!stickerDisambiguation)return;stickerDisambiguation.hidden=!visible;stickerDisambiguation.style.display=visible?'':'none'};const employeeOrientationInput=document.querySelector('[name="employee_orientation_id"]'),employeeIdInput=document.querySelector('[name="employee_id"]'),employeeName=document.querySelector('[name="employee_name"]'),employeePositionInput=document.querySelector('[name="employee_position"]'),employeePosition=document.querySelector('#employee-position'),employeeCount=document.querySelector('#employee-discipline-count'),employeeLast=document.querySelector('#employee-last-action'),employeeHistory=document.querySelector('#employee-history-preview'),stickerLookupInput=document.querySelector('#discipline-sticker-number'),stickerStatus=document.querySelector('#discipline-sticker-status');
 const normalizeSticker=value=>String(value||'').trim().toUpperCase().replace(/^#\s*/,'').replace(/\s+/g,'');
 let orientationOptions=[
  ...(orientationRecords.data||[]).map(o=>({kind:'standard',record:o,optionId:o.id})),
  ...(quickOrientations.data||[]).map(o=>({kind:'quick',record:o,optionId:'quick:'+o.id}))
 ];
 // Do not rely on an old snapshot: a worker can finish orientation while
 // this form stays open. Refresh both registration sources on each lookup.
 let stickerLookupBusy=false;
 const refreshStickerOptions=async()=>{
  const [traditional,quick]=await Promise.all([
   db.from('safety_orientations').select('id,sticker_number,employee_name,employee_position,employee_profile_id').eq('project_id',formProjectId).order('employee_name'),
   db.from('quick_safety_orientations').select('id,sticker_number,employee_name,employee_trade').eq('project_id',formProjectId).eq('status','final').order('employee_name')
  ]);
  if(traditional.error||quick.error)throw traditional.error||quick.error;
  if(!viewCurrent())return false;
  orientationOptions=[
   ...(traditional.data||[]).map(o=>({kind:'standard',record:o,optionId:o.id})),
   ...(quick.data||[]).map(o=>({kind:'quick',record:o,optionId:'quick:'+o.id}))
  ];
  const previousSelection=employeeOrientationInput.value;
  const select=document.createElement('select');
  const placeholder=document.createElement('option');
  placeholder.value='';placeholder.textContent=tr('Unlinked — excluded from sticker warning count','Sin vincular — excluido del conteo de warnings del sticker');
  select.append(placeholder);
  for(const option of orientationOptions){
   const item=document.createElement('option');item.value=option.optionId;
   const o=option.record;
   item.textContent='#'+(o.sticker_number||'')+' · '+(o.employee_name||'')+
    (option.kind==='quick'?(o.employee_trade?' · '+o.employee_trade:'')+' [Quick]':(o.employee_position?' · '+o.employee_position:''));
   select.append(item)
  }
  employeeOrientationInput.replaceChildren(...Array.from(select.children));
  if(orientationOptions.some(o=>o.optionId===previousSelection))employeeOrientationInput.value=previousSelection;
  return true
 };
 const clearOrientationLink=()=>{setStickerDisambiguation(false);employeeOrientationInput.value='';stickerLookupInput.value=''};
 const syncEmployeeSignatory=(nextName,changedWorker=false)=>{
  const form=document.querySelector('#discipline-form');
  if(!form)return;
  const signer=form.elements.namedItem('jha_employee_name');
  const previousSigner=String(signer?.value||'').trim();
  const signature=form.elements.namedItem('jha_employee_signature');
  const hasSignature=Boolean(signature?.value&&signature.value!=='[]');
  if(changedWorker||hasSignature&&previousSigner&&previousSigner.toUpperCase()!==String(nextName||'').trim().toUpperCase()){
   form.querySelector('[data-jha-clear="employee"]')?.click();
   if(form.elements.employee_acknowledged)form.elements.employee_acknowledged.checked=false;
  }
  if(signer&&(!previousSigner||changedWorker||hasSignature&&previousSigner.toUpperCase()!==String(nextName||'').trim().toUpperCase()))signer.value=nextName||'';
 };
 const paintEmployeeHistory=()=>{
  const employeeId=employeeIdInput.value,selected=orientationOptions.find(o=>o.optionId===employeeOrientationInput.value);
  const history=selected?records.data.filter(r=>selected.kind==='quick'?r.employee_quick_orientation_id===selected.record.id:r.employee_orientation_id===selected.record.id):employeeId?records.data.filter(r=>r.employee_id===employeeId):[];
  employeePosition.textContent=employeePositionInput.value.trim()||tr('Not specified','No especificada');
  employeeCount.textContent=String(history.length);employeeLast.textContent=history.length?fmt(history[0].incident_date):'—';
  employeeHistory.innerHTML=history.length?`<small>${tr('Previous records','Registros anteriores')}</small>${history.slice(0,5).map(r=>`<div><span>${esc(fmt(r.incident_date))}</span><b>${esc(r.violation_type)}</b><span>${esc(disciplinaryActionLabel(r))}</span></div>`).join('')}`:'';
 };
 const applyStickerOrientation=selected=>{
  setStickerDisambiguation(false);
  const o=selected.record;
  const changedWorker=Boolean(employeeOrientationInput.value&&employeeOrientationInput.value!==selected.optionId)||Boolean(employeeName.value.trim()&&employeeName.value.trim().toUpperCase()!==String(o.employee_name||'').trim().toUpperCase());
  syncEmployeeSignatory(o.employee_name||'',changedWorker);
  employeeOrientationInput.value=selected.optionId;
  employeeName.value=o.employee_name||'';employeePositionInput.value=selected.kind==='quick'?(o.employee_trade||''):(o.employee_position||'');
  employeeIdInput.value=selected.kind==='quick'?'':(o.employee_profile_id||'');
  stickerLookupInput.value=o.sticker_number||'';
  stickerStatus.textContent=selected.kind==='quick'?tr('Quick Safety Orientation sticker linked. Employee name and trade filled automatically.','Sticker de Quick Safety Orientation vinculado. Nombre y oficio completados automáticamente.'):tr('Safety Orientation sticker linked. Name and position filled automatically.','Sticker de Safety Orientation vinculado. Nombre y puesto completados automáticamente.');
  paintEmployeeHistory();
 };
 const findStickerOrientation=async()=>{
  const number=normalizeSticker(stickerLookupInput.value);
  if(!number){stickerStatus.textContent=tr('Enter a sticker number first.','Ingrese primero un número de sticker.');return}
  if(stickerLookupBusy)return;
  const button=document.querySelector('#discipline-sticker-verify');
  const submitButton=document.querySelector('#discipline-form button[type="submit"]');
  const hadStickerLink=Boolean(employeeOrientationInput.value);
  const clearUnverifiedLink=()=>{
   setStickerDisambiguation(false);employeeOrientationInput.value='';employeeIdInput.value='';
   // Do not leave the previous employee's identity on screen if a new
   // sticker could not be verified. Preserve intentionally typed manual data.
   if(hadStickerLink){
    employeeName.value='';employeePositionInput.value='';
    syncEmployeeSignatory('',true);
   }
   paintEmployeeHistory();
  };
  stickerLookupBusy=true;button.disabled=true;
  const submitWasDisabled=Boolean(submitButton?.disabled);
  if(submitButton)submitButton.disabled=true;
  stickerStatus.textContent=tr('Checking this project’s registered stickers…','Verificando los stickers registrados en este proyecto…');
  try{
   if(!await refreshStickerOptions())return;
   if(normalizeSticker(stickerLookupInput.value)!==number){
    clearUnverifiedLink();
    stickerStatus.textContent=tr('The sticker number changed during lookup. Press Find Sticker again.','El número de sticker cambió durante la búsqueda. Presione Find Sticker otra vez.');
    return
   }
   const matches=orientationOptions.filter(o=>normalizeSticker(o.record.sticker_number)===number);
  if(!matches.length){clearUnverifiedLink();stickerStatus.textContent=tr('Sticker not found in this project. Check the selected jobsite and sticker number.','Sticker no encontrado en este proyecto. Verifique el jobsite seleccionado y el número de sticker.');return}
  if(matches.length>1){
   const sameName=matches.every(m=>String(m.record.employee_name||'').trim().toUpperCase()===String(matches[0].record.employee_name||'').trim().toUpperCase());
   if(!sameName||matches.filter(m=>m.kind==='quick').length>1||matches.filter(m=>m.kind==='standard').length>1){
    clearUnverifiedLink();setStickerDisambiguation(true);
    stickerStatus.textContent=tr('Multiple employee records use this sticker. Select the correct employee below.','Este sticker coincide con varios registros. Seleccione el trabajador correcto abajo.');
    return
   }
   // If both registries represent the same person, favor the original verified
   // orientation to retain existing warning history and database linkage.
   applyStickerOrientation(matches.find(m=>m.kind==='standard')||matches[0]);return
  }
  applyStickerOrientation(matches[0]);
  }catch(err){
   clearUnverifiedLink();
   stickerStatus.textContent=tr('Could not refresh sticker registrations. Please check the connection and try Find Sticker again.','No se pudieron consultar los registros de stickers. Revise la conexión e intente Find Sticker nuevamente.');
   console.warn('Disciplinary sticker lookup failed',err);
  }finally{
   stickerLookupBusy=false;button.disabled=false;
   if(submitButton&&!submitButton.closest('form')?.dataset.submitting)submitButton.disabled=submitWasDisabled;
  }
 };
 document.querySelector('#discipline-sticker-verify').onclick=findStickerOrientation;
 stickerLookupInput.oninput=()=>{
  const linked=orientationOptions.find(o=>o.optionId===employeeOrientationInput.value);
  if(linked&&normalizeSticker(stickerLookupInput.value)!==normalizeSticker(linked.record.sticker_number)){
   setStickerDisambiguation(false);employeeOrientationInput.value='';employeeIdInput.value='';
   employeeName.value='';employeePositionInput.value='';
   syncEmployeeSignatory('',true);paintEmployeeHistory();
   stickerStatus.textContent=tr('Sticker changed. Press Find Sticker again to identify the worker.','Sticker modificado. Presione Find Sticker nuevamente para identificar al trabajador.');
  }
 };
 stickerLookupInput.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();findStickerOrientation()}};
 document.querySelector('#discipline-sticker-camera').onchange=async e=>{
  const file=e.target.files?.[0];if(!file)return;
  stickerStatus.textContent=tr('Reading sticker number…','Leyendo número del sticker…');
  const number=await readStickerNumber(file);
  if(number){stickerLookupInput.value=String(number).toUpperCase();await findStickerOrientation()}
  else stickerStatus.textContent=tr('Automatic reading was not available. Enter the visible sticker number manually.','La lectura automática no estuvo disponible. Escriba manualmente el número visible del sticker.');
 };
 employeeOrientationInput.onchange=()=>{
  const selected=orientationOptions.find(o=>o.optionId===employeeOrientationInput.value);
  if(selected)applyStickerOrientation(selected);
  else{stickerLookupInput.value='';stickerStatus.textContent=tr('This record is not linked to a sticker. It will not appear in a sticker warning count.','Este registro no está vinculado a un sticker. No aparecerá en el conteo de warnings del sticker.');paintEmployeeHistory()}
 };
 employeeName.oninput=()=>{
  const signer=document.querySelector('#discipline-form [name="jha_employee_name"]');
  const shouldReset=Boolean(employeeOrientationInput.value)||Boolean(signer?.value&&signer.value.trim().toUpperCase()!==employeeName.value.trim().toUpperCase());
  if(shouldReset)syncEmployeeSignatory(employeeName.value,true);
  clearOrientationLink();employeeIdInput.value='';
  stickerStatus.textContent=tr('Employee edited manually. Find Sticker again to restore a verified sticker link.','Trabajador editado manualmente. Use Find Sticker nuevamente para restablecer el vínculo verificado con su sticker.');
  paintEmployeeHistory()
 };
 employeeIdInput.onchange=()=>{
  clearOrientationLink();const option=employeeIdInput.selectedOptions[0];
  if(option?.value){employeeName.value=option.dataset.name||'';employeePositionInput.value=option.dataset.position||'';stickerStatus.textContent=tr('This record is linked to a TEAM account only, not to a sticker. It will not appear in a sticker warning count.','Este registro está vinculado solo a una cuenta de TEAM, no a un sticker. No aparecerá en el conteo de warnings del sticker.')}
  else stickerStatus.textContent=tr('Choose a sticker above or save this record as unlinked.','Elija un sticker arriba o guarde este registro sin vincular.');
  paintEmployeeHistory()
 };
 employeePositionInput.oninput=()=>{clearOrientationLink();stickerStatus.textContent=tr('This record is not linked to a sticker. It will not appear in a sticker warning count.','Este registro no está vinculado a un sticker. No aparecerá en el conteo de warnings del sticker.');paintEmployeeHistory()};
 paintEmployeeHistory();document.querySelectorAll('.discipline-report-btn').forEach(btn=>btn.onclick=()=>viewCurrent()&&navigate('disciplineReport',btn.dataset.record));document.querySelectorAll('.discipline-evidence-btn').forEach(btn=>btn.onclick=async()=>{const rec=records.data.find(x=>x.id===btn.dataset.record);if(!rec||btn.dataset.loading==='true')return;const w=window.open('about:blank','_blank');if(!w)return error(tr('Allow pop-ups to view evidence.','Permita ventanas emergentes para ver la evidencia.'));w.opener=null;const original=btn.innerHTML;btn.dataset.loading='true';btn.disabled=true;btn.textContent=tr('Loading evidence…','Cargando evidencia…');w.document.write('<title>'+tr('Disciplinary Evidence','Evidencia Disciplinaria')+'</title><body style="font:16px Arial;padding:24px;background:#f4f6f8;color:#102a43">'+tr('Loading evidence…','Cargando evidencia…')+'</body>');try{const urls=(await Promise.all((rec.photos||[]).map(p=>signedDisplayImage('discipline-evidence',p.path,300)))).filter(Boolean);if(!urls.length)throw Error(tr('Evidence could not be loaded. Reopen the report and try again.','No se pudo cargar la evidencia. Vuelva a abrir el reporte e inténtelo de nuevo.'));w.document.open();w.document.write(`<title>${tr('Disciplinary Evidence','Evidencia Disciplinaria')}</title><style>body{font-family:Arial;margin:24px;background:#f4f6f8}h1{color:#102a43}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px}img{width:100%;max-height:520px;object-fit:contain;background:#fff;border-radius:12px;box-shadow:0 3px 14px #0002}</style><h1>${tr('Disciplinary Evidence','Evidencia Disciplinaria')}</h1><div class="grid">${urls.map((u,i)=>`<img src="${esc(u)}" alt="${tr('Evidence photo','Foto de evidencia')} ${i+1}">`).join('')}</div>`);w.document.close()}catch(err){if(!w.closed)w.close();error(err)}finally{delete btn.dataset.loading;btn.disabled=false;btn.innerHTML=original}});mountReportSignatures(document.querySelector('#discipline-form'),'discipline',tr);const disciplineForm=document.querySelector('#discipline-form'),actionLevelInput=disciplineForm.elements.action_level,customActionField=document.querySelector('#discipline-custom-action-field'),customActionInput=disciplineForm.elements.custom_action;const syncDisciplineCustomAction=()=>{const isCustom=actionLevelInput.value==='custom';customActionField.style.display=isCustom?'':'none';customActionInput.required=isCustom;customActionInput.disabled=!isCustom};actionLevelInput.addEventListener('change',syncDisciplineCustomAction);syncDisciplineCustomAction();attachDisciplineViolationControls(disciplineForm,tr);simplifyDisciplineForm(disciplineForm,tr);
 const aiStatus=disciplineForm.querySelector('#discipline-ai-status'),aiMissing=disciplineForm.querySelector('#discipline-ai-missing');let disciplineAiReviewed=false;
 const aiFields=[
  ['employee_name','Employee full name','Nombre completo del trabajador'],
  ['employee_position','Position / trade','Posición / oficio'],
  ['incident_location','Exact work location','Ubicación exacta'],
  ['company_rule','Specific company safety rule','Regla específica de seguridad'],
  ['hazard_observed','Hazard observed','Peligro observado'],
  ['description','Objective facts observed','Hechos objetivos observados'],
  ['immediate_action','Immediate corrective action','Acción correctiva inmediata'],
  ['supervisor_name','Supervisor / foreman','Supervisor / foreman']
 ];
 const reviewDiscipline=({focus=false}={})=>{
  const missing=aiFields.filter(([name])=>!String(disciplineForm.elements.namedItem(name)?.value||'').trim());
  if(disciplineForm.elements.retraining_required?.checked&&!String(disciplineForm.elements.retraining_topic?.value||'').trim())missing.push(['retraining_topic','Retraining topic','Tema del reentrenamiento']);
  if(disciplineForm.elements.follow_up_required?.checked&&!String(disciplineForm.elements.follow_up_notes?.value||'').trim())missing.push(['follow_up_notes','Follow-up plan','Plan de seguimiento']);
  if(disciplineForm.elements.action_level?.value==='custom'&&!String(disciplineForm.elements.custom_action?.value||'').trim())missing.push(['custom_action','Custom action description','Descripción de acción personalizada']);
  if(disciplineForm.elements.violation_type?.value==='__custom__'&&!String(disciplineForm.elements.violation_custom?.value||'').trim())missing.push(['violation_custom','Custom violation description','Descripción de la falta personalizada']);
  for(const role of ['safety','employee']){
   const signature=disciplineForm.elements.namedItem('jha_'+role+'_signature');
   if(signature&&(!String(signature.value||'').trim()||signature.value==='[]'))missing.push(['jha_'+role+'_signature',role==='safety'?'Safety signature':'Employee signature',role==='safety'?'Firma de Safety':'Firma del trabajador']);
  }
  if(focus)disciplineAiReviewed=true;
  markDisciplineMissingFields(disciplineForm,missing,{active:disciplineAiReviewed});
  aiMissing.replaceChildren();
  for(const [name,en,es] of missing){const li=document.createElement('li'),button=document.createElement('button');button.type='button';button.className='secondary';button.textContent=tr(en,es);button.style.cssText='margin:3px 0;padding:5px 9px;font-size:13px';button.addEventListener('click',()=>{const input=disciplineForm.elements.namedItem(name);const details=input?.closest('details');if(details)details.open=true;input?.focus();});li.append(button);aiMissing.append(li)}
  aiStatus.textContent=missing.length?tr('Recommended fields to complete: ','Campos recomendados por completar: ')+missing.length:tr('All recommended report details are complete. Verify accuracy, supporting evidence and signatures before saving.','Todos los datos recomendados están completos. Verifique exactitud, evidencia y firmas antes de guardar.');
  if(focus&&missing.length){const input=disciplineForm.elements.namedItem(missing[0][0]);const details=input?.closest('details');if(details)details.open=true;input?.focus();}
  return missing.length;
 };
 disciplineForm.querySelector('#discipline-ai-review').addEventListener('click',()=>reviewDiscipline({focus:true}));
 disciplineForm.addEventListener('input',()=>reviewDiscipline());
 disciplineForm.addEventListener('change',()=>reviewDiscipline());
 reviewDiscipline();

 const assignedSafetyName=disciplineForm.elements.namedItem('jha_safety_name');
 if(assignedSafetyName&&!assignedSafetyName.value.trim())assignedSafetyName.value=String(state.profile?.name||'').trim();
 disciplineForm.onsubmit=async ev=>{ev.preventDefault();const form=ev.target,b=form.querySelector('button[type="submit"]');if(form.dataset.submitting==='true'||stickerLookupBusy)return;form.dataset.submitting='true';b.disabled=true;try{const d=new FormData(form),customAction=d.get('action_level')==='custom'?String(d.get('custom_action')||'').trim():null,violation=disciplineViolationForSave(d),files=await draftFilesFor(form,'disciplinary_action','default','evidence');if(d.get('action_level')==='custom'&&!customAction)throw new Error(tr('Enter the custom disciplinary action before saving.','Escriba la acción disciplinaria personalizada antes de guardar.'));if(!violation)throw new Error(tr('Enter the custom safety violation before saving.','Escriba la falta personalizada antes de guardar.'));for(const file of files){if(!file.size)return error(tr('Every evidence photo must be a supported image of 10 MB or less.','Cada foto de evidencia debe ser una imagen compatible de 10 MB o menos.'))}b.disabled=true;let recordId=null;const uploaded=[];try{const selectedOption=orientationOptions.find(o=>o.optionId===String(d.get('employee_orientation_id')||'')),selectedOrientation=selectedOption?.kind==='standard'?selectedOption.record:null,selectedQuickOrientation=selectedOption?.kind==='quick'?selectedOption.record:null;
 if(d.get('employee_orientation_id')&&!selectedOption)throw new Error(tr('The selected sticker is no longer available. Verify the sticker again.','El sticker seleccionado ya no está disponible. Verifíquelo de nuevo.'));
 if(selectedOption){
  const registered=selectedOption.record;
  const registeredTrade=selectedOption.kind==='quick'?registered.employee_trade:registered.employee_position;
  const matchesIdentity=normalizeSticker(stickerLookupInput.value)===normalizeSticker(registered.sticker_number)&&
   String(d.get('employee_name')||'').trim().toUpperCase()===String(registered.employee_name||'').trim().toUpperCase()&&
   String(d.get('employee_position')||'').trim().toUpperCase()===String(registeredTrade||'').trim().toUpperCase();
  if(!matchesIdentity)throw new Error(tr('Employee details no longer match the verified sticker. Use Find Sticker again before saving.','Los datos del trabajador no coinciden con el sticker verificado. Utilice Find Sticker nuevamente antes de guardar.'));
 }
 const worker=String(selectedOption?.record?.employee_name||d.get('employee_name')||'').trim();
 const jobName=state.projects.find(p=>p.id===formProjectId)?.name||tr('Current jobsite','Proyecto actual');
 const actionName=d.get('action_level')==='custom'?customAction:(actions.find(a=>a[0]===d.get('action_level'))?.[1]||String(d.get('action_level')||''));
 const review=[tr('Review disciplinary record before saving:','Revise el registro disciplinario antes de guardar:'),'',tr('Project','Proyecto')+': '+jobName,tr('Employee','Trabajador')+': '+worker,(selectedOption?tr('Sticker','Sticker')+': #'+selectedOption.record.sticker_number:''),tr('Violation','Violación')+': '+violation,tr('Disciplinary action','Acción disciplinaria')+': '+actionName,'',tr('Save this final disciplinary record?','¿Guardar este registro disciplinario definitivo?')].filter(Boolean).join('\n');
 if(typeof confirm==='function'&&!confirm(review))return;
 const r=await db.from('safety_discipline').insert({project_id:formProjectId,employee_id:selectedOrientation?.employee_profile_id||String(d.get('employee_id')||'')||null,employee_orientation_id:selectedOrientation?.id||null,employee_quick_orientation_id:selectedQuickOrientation?.id||null,employee_sticker_number:selectedOrientation?.sticker_number||selectedQuickOrientation?.sticker_number||null,employee_name:selectedOrientation?.employee_name||selectedQuickOrientation?.employee_name||String(d.get('employee_name')).trim(),employee_position:selectedOrientation?.employee_position||selectedQuickOrientation?.employee_trade||String(d.get('employee_position')).trim(),employee_age:d.get('employee_age')?Number(d.get('employee_age')):null,created_by:formUserId,violation_type:violation,incident_location:d.get('incident_location')||null,company_rule:d.get('company_rule')||null,osha_reference:d.get('osha_reference')||null,hazard_observed:d.get('hazard_observed')||null,description:d.get('description'),immediate_action:d.get('immediate_action')||null,supervisor_name:d.get('supervisor_name')||null,action_level:d.get('action_level'),custom_action:customAction,retraining_required:d.get('retraining_required')==='on',retraining_topic:d.get('retraining_topic')||null,follow_up_required:d.get('follow_up_required')==='on',follow_up_notes:d.get('follow_up_notes')||null,employee_comments:d.get('employee_comments')||null,employee_acknowledged:d.get('employee_acknowledged')==='on',approvals:reportApprovals('discipline',d),incident_date:new Date().toISOString()}).select('id').single();if(r.error)throw r.error;recordId=r.data.id;for(const file of files){const normalized=await normalizeReportImage(file),ext=(normalized.name.split('.').pop()||'jpg').toLowerCase(),path=recordId+'/'+crypto.randomUUID()+'.'+ext,up=await db.storage.from('discipline-evidence').upload(path,normalized,{contentType:normalized.type||'image/jpeg'});if(up.error)throw up.error;uploaded.push(path);const meta=await db.from('discipline_photos').insert({discipline_id:recordId,path,uploaded_by:formUserId});if(meta.error)throw meta.error}await clearDraft('disciplinary_action','default',form).catch(err=>console.warn('Saved disciplinary_action draft cleanup failed',err));savedAction('Disciplinary action saved.','Acción disciplinaria guardada.');viewCurrent()&&navigate('disciplineReport',recordId)}catch(err){if(uploaded.length)await db.storage.from('discipline-evidence').remove(uploaded);if(recordId)await db.from('safety_discipline').delete().eq('id',recordId);error(err)}finally{b.disabled=false}}catch(err){error(err)}finally{delete form.dataset.submitting;b.disabled=false}};
}

async function disciplineReport(){const viewCurrent=captureView();const id=state.detail;if(!id){navigate('discipline',null,{replace:true});return}const {data:r,error:err}=await db.from('safety_discipline').select('*, issuer:profiles!safety_discipline_created_by_fkey(name,position), photos:discipline_photos(id,path)').eq('id',id).eq('project_id',state.project).single();if(!viewCurrent())return;if(err)return error(err);const project=state.projects.find(p=>p.id===r.project_id)||{},urls=await Promise.all((r.photos||[]).map(async p=>{const url=await signedDisplayImage('discipline-evidence',p.path,3600);if(!url)throw Error(tr('An evidence photo could not be loaded. Please reopen the report to retry.','No se pudo cargar una foto de evidencia. Vuelva a abrir el reporte para reintentar.'));return url}));const when=new Date(r.incident_date),dateText=new Intl.DateTimeFormat(state.lang==='es'?'es-US':'en-US',{weekday:'long',year:'numeric',month:'long',day:'numeric'}).format(when),timeText=new Intl.DateTimeFormat(state.lang==='es'?'es-US':'en-US',{hour:'numeric',minute:'2-digit'}).format(when),reportNo='DA-'+localDateKey(when).replaceAll('-','')+'-'+String(r.id).slice(0,6).toUpperCase(),actionLabels={coaching:tr('Safety Coaching / Counseling','Orientación / Consejería de Seguridad'),verbal_warning:tr('Verbal Warning','Advertencia Verbal'),written_warning:tr('Written Warning','Advertencia Escrita'),final_warning:tr('Final Written Warning','Advertencia Escrita Final'),removal_suspension:tr('Removal from Task / Suspension','Retiro de Tarea / Suspensión'),removed_from_jobsite:tr('Removed From The Jobsite','Retirado del proyecto')},action=r.action_level==='custom'?(String(r.custom_action||'').trim()||tr('Other / Custom Action','Otra / Acción personalizada')):(actionLabels[r.action_level]||String(r.action_level||'').replaceAll('_',' '));if(!viewCurrent())return;frame(`<div class="no-print report-actions"><button class="secondary" id="back">← ${tr('Back','Atrás')}</button></div><article data-ge-report-date="${esc(r.incident_date||r.created_at)}" class="report professional-report discipline-report discipline-report-pro"><div class="dr-watermark" aria-hidden="true"><img src="/ge-logo.png" alt=""></div><header class="dr-header"><div class="dr-brand"><img src="/ge-logo.png" alt="G&E"><div><strong>G&E FLORIDA CONTRACTORS</strong><span>SAFETY DEPARTMENT</span></div></div><div class="dr-doc"><small>${tr('CONTROLLED SAFETY DOCUMENT','DOCUMENTO CONTROLADO DE SAFETY')}</small><h1>${tr('Employee Safety Disciplinary Action','Acción Disciplinaria de Seguridad')}</h1><p>${esc(reportNo)} · ${esc(localDateKey(when))}</p></div></header><div class="dr-status"><div><small>${tr('ACTION LEVEL','NIVEL DE ACCIÓN')}</small><strong>${esc(action)}</strong></div><div><small>${tr('RETRAINING','REENTRENAMIENTO')}</small><strong>${r.retraining_required?tr('Required','Requerido'):tr('Not required','No requerido')}</strong></div><div><small>${tr('FOLLOW-UP','SEGUIMIENTO')}</small><strong>${r.follow_up_required?tr('Required','Requerido'):tr('Not required','No requerido')}</strong></div><div><small>${tr('PHOTO EVIDENCE','EVIDENCIA')}</small><strong>${urls.length} ${tr('photo(s)','foto(s)')}</strong></div></div><section class="dr-section"><div class="dr-section-title"><span>01</span><h2>${tr('Employee & Jobsite Information','Información del Trabajador y Jobsite')}</h2></div><div class="dr-grid"><div><small>${tr('EMPLOYEE','TRABAJADOR')}</small><strong>${esc(r.employee_name||'—')}</strong></div><div><small>${tr('POSITION / TRADE','POSICIÓN / OFICIO')}</small><strong>${esc(r.employee_position||'—')}</strong></div><div><small>${tr('STICKER NUMBER','NÚMERO DE STICKER')}</small><strong>${esc(r.employee_sticker_number||tr('Not linked to a sticker','Sin vincular a un sticker'))}</strong></div><div><small>${tr('PROJECT / JOBSITE','PROYECTO / JOBSITE')}</small><strong>${esc(project.name||'—')}</strong></div><div><small>${tr('EXACT LOCATION','UBICACIÓN EXACTA')}</small><strong>${esc(r.incident_location||'—')}</strong></div><div><small>${tr('DATE & TIME','FECHA Y HORA')}</small><strong>${esc(dateText)} · ${esc(timeText)}</strong></div><div><small>${tr('SUPERVISOR / FOREMAN','SUPERVISOR / FOREMAN')}</small><strong>${esc(r.supervisor_name||'—')}</strong></div><div><small>${tr('DOCUMENTED BY','DOCUMENTADO POR')}</small><strong>${esc(r.issuer?.name||'—')}${r.issuer?.position?' · '+esc(r.issuer.position):''}</strong></div>${r.employee_age?`<div><small>${tr('EMPLOYEE AGE','EDAD DEL TRABAJADOR')}</small><strong>${esc(r.employee_age)}</strong></div>`:''} </div></section><section class="dr-section"><div class="dr-section-title"><span>02</span><h2>${tr('Safety Rule & Documented Facts','Regla de Seguridad y Hechos Documentados')}</h2></div><div class="dr-callout"><small>${tr('SAFETY CATEGORY','CATEGORÍA DE SEGURIDAD')}</small><strong>${esc(r.violation_type||'—')}</strong></div><div class="dr-two"><div><small>${tr('COMPANY SAFETY RULE','REGLA DE SEGURIDAD DE LA COMPAÑÍA')}</small><p>${esc(r.company_rule||tr('Not documented','No documentada'))}</p></div><div><small>${tr('APPLICABLE OSHA REFERENCE','REFERENCIA OSHA APLICABLE')}</small><p>${esc(r.osha_reference||tr('Not selected / requires review','No seleccionada / requiere revisión'))}</p></div></div><div class="dr-narrative"><small>${tr('HAZARD OBSERVED','PELIGRO OBSERVADO')}</small><p>${esc(r.hazard_observed||'—')}</p></div><div class="dr-narrative"><small>${tr('OBJECTIVE FACTS OBSERVED','HECHOS OBJETIVOS OBSERVADOS')}</small><p>${esc(r.description||'—')}</p></div></section><section class="dr-section"><div class="dr-section-title"><span>03</span><h2>${tr('Corrective & Disciplinary Action','Acción Correctiva y Disciplinaria')}</h2></div><div class="dr-narrative"><small>${tr('IMMEDIATE CORRECTIVE ACTION','ACCIÓN CORRECTIVA INMEDIATA')}</small><p>${esc(r.immediate_action||'—')}</p></div><div class="dr-two"><div><small>${tr('DISCIPLINARY ACTION','ACCIÓN DISCIPLINARIA')}</small><p><strong>${esc(action)}</strong></p></div><div><small>${tr('RETRAINING / TOPIC','REENTRENAMIENTO / TEMA')}</small><p>${r.retraining_required?esc(r.retraining_topic||tr('Required — topic pending','Requerido — tema pendiente')):tr('Not required','No requerido')}</p></div></div>${r.follow_up_required?`<div class="dr-narrative"><small>${tr('FOLLOW-UP / VERIFICATION','SEGUIMIENTO / VERIFICACIÓN')}</small><p>${esc(r.follow_up_notes||tr('Follow-up required; details pending.','Seguimiento requerido; detalles pendientes.'))}</p></div>`:''}</section>${urls.length?`<section class="dr-section dr-evidence-section"><div class="dr-section-title"><span>04</span><h2>${tr('Photographic Evidence','Evidencia Fotográfica')}</h2></div><div class="dr-photo-grid">${urls.map((u,i)=>`<figure><img src="${esc(u)}" alt="Disciplinary evidence ${i+1}"><figcaption><strong>${tr('Evidence Photo','Foto de Evidencia')} ${i+1}</strong><span>${esc(r.violation_type||'Safety')}</span></figcaption></figure>`).join('')}</div></section>`:''}<section class="dr-section"><div class="dr-section-title"><span>${urls.length?'05':'04'}</span><h2>${tr('Employee Acknowledgment & Closeout','Reconocimiento del Trabajador y Cierre')}</h2></div>${r.employee_comments?`<div class="dr-narrative"><small>${tr('EMPLOYEE COMMENTS','COMENTARIOS DEL TRABAJADOR')}</small><p>${esc(r.employee_comments)}</p></div>`:''}<div class="dr-ack"><strong>${r.employee_acknowledged?'☑':'☐'} ${tr('Employee received / acknowledged this disciplinary notice.','El trabajador recibió / reconoció este aviso disciplinario.')}</strong><p>${tr('Acknowledgment documents receipt of the notice and does not necessarily indicate agreement with its contents.','El reconocimiento documenta la recepción del aviso y no necesariamente indica conformidad con su contenido.')}</p></div>${reportSignaturesReport('discipline',r.approvals||{safety:{name:r.issuer?.name},employee:{name:r.employee_name},foreman:{name:r.supervisor_name}},tr)}<div class="dr-compliance-note"><strong>${tr('Documentation safeguard','Protección de documentación')}</strong><p>${tr('This record documents an alleged violation of an established safety rule based on the facts recorded above. OSHA references are provided for safety documentation and must be reviewed for applicability to the specific work and conditions. Discipline must not be used because an employee reported an injury, illness, hazard, or safety concern.','Este registro documenta una presunta violación de una regla de seguridad establecida según los hechos registrados arriba. Las referencias OSHA se incluyen para documentación de seguridad y deben revisarse para determinar su aplicabilidad al trabajo y condiciones específicas. La disciplina no debe utilizarse porque un trabajador haya reportado una lesión, enfermedad, peligro o preocupación de seguridad.')}</p></div></section><footer class="dr-footer"><div><img src="/ge-logo.png" alt=""><span><strong>G&E Safety Department</strong><br>${tr('Safety Today. A Safer Tomorrow.','Seguridad hoy. Un mañana más seguro.')}</span></div><div><strong>${esc(reportNo)}</strong><br>${tr('Employee Safety Disciplinary Action Record','Registro de Acción Disciplinaria de Seguridad')}</div></footer></article>`);document.querySelector('#back').onclick=back;}
async function newObservation(){const formProjectId=state.project,formUserId=state.profile.id;const viewCurrent=captureView();const members=await db.from('project_members').select('user_id, profile:profiles(name)').eq('project_id',formProjectId);if(!viewCurrent())return;if(members.error)return error(members.error);if(!viewCurrent())return;frame(`<button class="secondary" id="back">← ${tr('Back','Atrás')}</button><section class="card"><h1>${tr('New observation','Nueva observación')}</h1><form id="observation"><label>${tr('Area','Área')}<input name="area" maxlength="120" required></label><label>${tr('Category','Categoría')}<select name="category"><option value="Fall Protection">${tr('Fall Protection','Protección contra caídas')}</option><option value="Guardrails / Floor Openings">${tr('Guardrails / Floor Openings','Barandas / Aberturas de piso')}</option><option value="Ladders / Stairways">${tr('Ladders / Stairways','Escaleras / Escalinatas')}</option><option value="Scaffolds / Swing Stage">${tr('Scaffolds / Swing Stage','Andamios / Swing Stage')}</option><option value="Electrical">${tr('Electrical','Eléctrico')}</option><option value="Struck-By / Falling Objects">${tr('Struck-By / Falling Objects','Golpeado por / Objetos que caen')}</option><option value="Caught-In / Between">${tr('Caught-In / Between','Atrapado entre / dentro')}</option><option value="PPE">${tr('PPE','EPP / Equipo de protección personal')}</option><option value="Housekeeping">${tr('Housekeeping','Limpieza y orden')}</option><option value="Tools / Power Tools">${tr('Tools / Power Tools','Herramientas / Herramientas eléctricas')}</option><option value="Cranes / Hoisting">${tr('Cranes / Hoisting','Grúas / Izaje')}</option><option value="Rigging / Material Handling">${tr('Rigging / Material Handling','Rigging / Manejo de materiales')}</option><option value="Forklift / Telehandler">${tr('Forklift / Telehandler','Montacargas / Telehandler')}</option><option value="Aerial Lift / MEWP">${tr('Aerial Lift / MEWP','Plataforma aérea / MEWP')}</option><option value="Motor Vehicles / Heavy Equipment">${tr('Motor Vehicles / Heavy Equipment','Vehículos / Equipo pesado')}</option><option value="Excavation / Trenching">${tr('Excavation / Trenching','Excavación / Zanjas')}</option><option value="Concrete / Masonry">${tr('Concrete / Masonry','Concreto / Mampostería')}</option><option value="Steel Erection">${tr('Steel Erection','Erección de acero')}</option><option value="Welding / Cutting / Hot Work">${tr('Welding / Cutting / Hot Work','Soldadura / Corte / Trabajo en caliente')}</option><option value="Fire Prevention / Flammables">${tr('Fire Prevention / Flammables','Prevención de incendios / Inflamables')}</option><option value="Hazard Communication / Chemicals">${tr('Hazard Communication / Chemicals','Comunicación de peligros / Químicos')}</option><option value="Silica / Dust / Respiratory">${tr('Silica / Dust / Respiratory','Sílice / Polvo / Respiratorio')}</option><option value="Noise / Hearing">${tr('Noise / Hearing','Ruido / Protección auditiva')}</option><option value="Heat Stress / Weather">${tr('Heat Stress / Weather','Estrés por calor / Clima')}</option><option value="Barricades / Signs / Access">${tr('Barricades / Signs / Access','Barricadas / Señales / Acceso')}</option><option value="Traffic Control / MOT">${tr('Traffic Control / MOT','Control de tráfico / MOT')}</option><option value="Emergency / First Aid">${tr('Emergency / First Aid','Emergencia / Primeros auxilios')}</option><option value="Sanitation / Drinking Water">${tr('Sanitation / Drinking Water','Saneamiento / Agua potable')}</option><option value="Other">${tr('Other','Otro')}</option></select></label><label>${tr('Description','Descripción')}<textarea name="description" maxlength="2000" required></textarea></label><label>${tr('Proposed corrective action (optional)','Acción correctiva propuesta (opcional)')}<textarea name="proposed_corrective_action" data-ai-skip maxlength="2000"></textarea></label><div class="ai-writing-tools"><button type="button" class="secondary" id="observation-suggest-correction">${tr('Suggest corrective action','Sugerir acción correctiva')}</button></div><label>${tr('Priority','Prioridad')}<select name="priority"><option value="low">${tr('Low','Baja')}</option><option value="medium">${tr('Medium','Media')}</option><option value="high">${tr('High','Alta')}</option></select></label><label>${tr('Due date','Fecha límite')}<input name="due_date" type="date"><small>${tr('Required when an action owner is assigned.','Requerida cuando se asigna un responsable.')}</small></label><label>${tr('Assign to','Asignar a')}<select name="assigned_to"><option value="">${tr('Unassigned','Sin asignar')}</option>${members.data.map(m=>`<option value="${m.user_id}">${esc(m.profile?.name||m.user_id)}</option>`).join('')}</select></label><label>${tr('Foreman in Charge','Foreman encargado')}<select name="foreman_id"><option value="">${tr('Select foreman','Seleccione foreman')}</option>${members.data.map(m=>`<option value="${m.user_id}">${esc(m.profile?.name||m.user_id)}</option>`).join('')}</select></label><label>${tr('Jobsite Safety','Safety del jobsite')}<select name="jobsite_safety_id"><option value="">${tr('Select Safety','Seleccione Safety')}</option>${members.data.map(m=>`<option value="${m.user_id}">${esc(m.profile?.name||m.user_id)}</option>`).join('')}</select></label><label>${tr('Initial photo','Foto inicial')}<input name="photo" type="file" multiple accept="image/*,.heic,.heif,.tif,.tiff"></label><button type="submit">${tr('Submit observation','Enviar observación')}</button></form></section>`);document.querySelector('#back').onclick=back;document.querySelector('#observation-suggest-correction').onclick=()=>{if(!aiWritingEnabled())return error(tr('Enable the writing assistant in Settings.','Activa el asistente de redacción en Configuración.'));const form=document.querySelector('#observation');return openAiWritingReview(form.elements.proposed_corrective_action,{action:'suggest_observation_correction',sourceField:form.elements.description})};const observationForm=document.querySelector('#observation');observationForm.elements.due_date.min=localDateKey();mountReportSignatures(observationForm,'observation',tr);observationForm.onsubmit=async e=>{e.preventDefault();const button=e.target.querySelector('button[type="submit"]');if(e.target.dataset.submitting==='true')return;e.target.dataset.submitting='true';button.disabled=true;try{const f=new FormData(e.target),draftPhotos=await draftFilesFor(e.target,'observation','default','photo'),area=String(f.get('area')||'').trim(),description=String(f.get('description')||'').trim();if(!area||!description)throw Error(tr('Area and description are required.','El área y la descripción son obligatorias.'));if(!draftPhotos.length)throw Error(tr('Add at least one photo of the hazard before submitting.','Agrega al menos una foto del peligro antes de enviar.'));if(f.get('assigned_to')&&!f.get('due_date'))throw Error(tr('Choose a due date for the assigned action.','Selecciona la fecha límite para la acción asignada.'));const {data:o,error:err}=await db.from('observations').insert({project_id:formProjectId,area,category:f.get('category'),description,due_date:f.get('due_date')||null,priority:f.get('priority'),assigned_to:f.get('assigned_to')||null,foreman_id:f.get('foreman_id')||null,jobsite_safety_id:f.get('jobsite_safety_id')||null,created_by:formUserId,approvals:Object.assign(reportApprovals('observation',f),String(f.get('proposed_corrective_action')||'').trim()?{proposed_corrective_action:String(f.get('proposed_corrective_action')).trim()}: {})}).select().single();if(err)throw err;const uploaded=[];try{for(const photo of draftPhotos){if(photo instanceof File&&photo.size)uploaded.push(await upload(o.id,'before',photo,{project:formProjectId,user:formUserId}))}}catch(photoErr){await db.from('observations').delete().eq('id',o.id);if(uploaded.length)await db.storage.from('observation-photos').remove(uploaded.map(photo=>photo.path));throw photoErr}await clearDraft('observation','default',e.target).catch(err=>console.warn('Saved observation draft cleanup failed',err));confirmAction(tr('Observation submitted successfully.','Observación enviada correctamente.')+(f.get('assigned_to')?tr(' Assigned to: ',' Asignada a: ')+e.target.elements.assigned_to.selectedOptions[0].textContent:''));await load();if(viewCurrent()){state.page='home';render()}}catch(err){error(err)}finally{delete e.target.dataset.submitting;button.disabled=false}}}
async function upload(id,kind,file,owner={project:state.project,user:state.profile.id}){if(!(file instanceof File)||!file.size)throw Error(tr('Photo required','Se requiere una foto'));file=await normalizeReportImage(file);if(!file.type.startsWith('image/'))throw Error(tr('Use a supported image format','Use un formato de imagen compatible'));if(file.size>10*1024*1024)throw Error(tr('Use an image smaller than 10 MB','Use una imagen menor de 10 MB'));const path=`${id}/${crypto.randomUUID()}.${file.type.split('/')[1]?.replace(/[^a-z0-9]/gi,'')||'jpg'}`;const up=await db.storage.from('observation-photos').upload(path,file,{contentType:file.type});if(up.error)throw up.error;const meta=await db.from('observation_photos').insert({observation_id:id,kind,path,uploaded_by:owner.user}).select('id').single();if(meta.error){await db.storage.from('observation-photos').remove([path]);throw meta.error}return {id:meta.data.id,path}}
function openObservation(id){
 const receipt={id,projectId:state.project,userId:state.profile.id};
 receipt.promise=markViewed(id).catch(err=>console.warn('Observation view receipt failed',err));
 state.observationViewReceipt=receipt;
 navigate('detail',id);
 void receipt.promise.finally(()=>{if(state.observationViewReceipt===receipt)delete state.observationViewReceipt});
}
async function markViewed(id){await db.from('observation_views').upsert({observation_id:id,user_id:state.profile.id,last_viewed_at:new Date().toISOString()},{onConflict:'observation_id,user_id'})}
async function photoUrl(path){return {data:{signedUrl:await signedDisplayImage('observation-photos',path,3600)}}}
async function detail(viewReceipt=null){const formProjectId=state.project,formUserId=state.profile.id;const viewCurrent=captureView();const o=state.observations.find(x=>x.id===state.detail&&x.project_id===state.project);if(!o){state.page='home';return render()}const [photos,views,actions,members]=await Promise.all([db.from('observation_photos').select('*').eq('observation_id',o.id),Promise.resolve(viewReceipt?.id===o.id&&viewReceipt.projectId===formProjectId&&viewReceipt.userId===formUserId?viewReceipt.promise:null).then(()=>db.from('observation_views').select('*, profile:profiles(name)').eq('observation_id',o.id)),db.from('corrective_actions').select('*,author:profiles!corrective_actions_created_by_fkey(name),assignee:profiles!corrective_actions_assigned_to_fkey(name)').eq('observation_id',o.id).order('created_at'),o.status==='open'?db.from('project_members').select('user_id,profile:profiles(name)').eq('project_id',o.project_id):Promise.resolve({data:[],error:null})]);if(!viewCurrent())return;if(photos.error||views.error||actions.error||members.error)return error(photos.error||views.error||actions.error||members.error);const signed=await Promise.all(photos.data.map(async p=>({...p,url:(await photoUrl(p.path)).data?.signedUrl})));if(!viewCurrent())return;frame(`<button class="secondary" id="back">← ${tr('Observations','Observaciones')}</button><section class="card"><div class="row"><h1>${esc(o.area)}</h1><span class="badge ${o.priority}">${esc(o.priority)}</span><span class="badge">${esc(o.status)}</span></div><p>${esc(o.description)}</p><p>${esc(o.category)} · ${fmt(o.created_at)} · ${esc(o.creator?.name)}</p><div class="assignment-summary"><span><b>${tr('Assigned Person','Persona asignada')}:</b> ${esc(o.assignee?.name||tr('Unassigned','Sin asignar'))}</span><span><b>${tr('Foreman in Charge','Foreman encargado')}:</b> ${esc(o.foreman?.name||'—')}</span><span><b>${tr('Jobsite Safety','Safety del jobsite')}:</b> ${esc(o.jobsite_safety?.name||'—')}</span></div><div class="photos">${signed.map(p=>`<figure><img src="${esc(p.url)}" alt="${esc(p.kind)}"><figcaption>${p.kind==='before'?tr('Before','Antes'):tr('After','Después')}</figcaption></figure>`).join('')}</div><h2>${tr('Corrective actions','Acciones correctivas')}</h2>${o.approvals?.proposed_corrective_action?`<p class="note"><b>${tr('Proposed corrective action','Acción correctiva propuesta')}</b><br>${esc(o.approvals.proposed_corrective_action)}</p>`:''}${actions.data.map(a=>`<p class="note">${esc(a.comment)}<br><small>${esc(a.author?.name)} · ${fmt(a.created_at)} · ${esc(a.assignee?.name||tr('Unassigned','Sin asignar'))} · ${tr('Due','Vence')} ${esc(a.due_date||'—')} · ${esc(a.status||'pending_review')}${a.due_date&&a.status==='pending_review'&&new Date(a.due_date+'T23:59:59')<new Date()?' · '+tr('OVERDUE','ATRASADA'):''}</small>${a.review_note?`<br><small>${tr('Review note','Nota de revisión')}: ${esc(a.review_note)}</small>`:''}</p>`).join('')}<h2>${tr('Viewed by','Visto por')}</h2>${views.data.map(v=>`<p>${esc(v.profile?.name)} · ${fmt(v.last_viewed_at)}</p>`).join('')||'<p>—</p>'}${o.status==='open'?`<form id="correction"><label>${tr('Correction comment','Comentario de corrección')}<textarea name="comment" required></textarea></label><label>${tr('Action owner','Responsable de la acción')}<select name="assigned_to" required><option value="">${tr('Select a responsible person','Seleccione un responsable')}</option>${members.data.map(m=>`<option value="${m.user_id}" ${m.user_id===o.assigned_to?'selected':''}>${esc(m.profile?.name||m.user_id)}</option>`).join('')}</select></label><label>${tr('Due date','Fecha límite')}<input name="due_date" type="date" min="${localDateKey()}" required></label><label>${tr('After photo','Foto después')}<input name="photo" type="file" accept="image/*,.heic,.heif,.tif,.tiff" required></label><button type="submit">${tr('Send for Safety review','Enviar a revisión de Safety')}</button></form>`:''}${o.status==='pending_verification'&&['admin','safety_director','safety'].includes(state.profile.role)?actions.data.filter(a=>a.status==='pending_review').map(a=>`<div class="correction-review-actions"><button type="button" data-review-action="${a.id}">${tr('Approve & Close','Aprobar y cerrar')}</button><button type="button" class="secondary" data-return-action="${a.id}">${tr('Return for more work','Devolver para corregir')}</button></div>`).join(''):''}</section>`);document.querySelector('#back').onclick=back;const f=document.querySelector('#correction');if(f)mountReportSignatures(f,'correction',tr);if(f)f.onsubmit=async e=>{e.preventDefault();if(f.dataset.submitting==='true')return;f.dataset.submitting='true';const b=f.querySelector('button[type="submit"]');b.disabled=true;try{const d=new FormData(f),draftPhoto=(await draftFilesFor(f,'correction',o.id,'photo'))[0],photoFile=draftPhoto||d.get('photo'),validPhoto=photoFile instanceof File&&photoFile.size;if(!validPhoto)throw Error(tr('Add an after photo before sending this correction.','Agrega una foto del después antes de enviar esta corrección.'));const photo=await upload(o.id,'after',photoFile,{project:formProjectId,user:formUserId});const r=await db.from('corrective_actions').insert({observation_id:o.id,comment:d.get('comment'),created_by:formUserId,assigned_to:d.get('assigned_to'),due_date:d.get('due_date'),approvals:reportApprovals('correction',d)}).select('id').single();if(r.error){if(photo){await db.from('observation_photos').delete().eq('id',photo.id);await db.storage.from('observation-photos').remove([photo.path]);}throw r.error}const u=await db.from('observations').update({status:'pending_verification'}).eq('id',o.id);if(u.error){await db.from('corrective_actions').delete().eq('id',r.data.id);if(photo){await db.from('observation_photos').delete().eq('id',photo.id);await db.storage.from('observation-photos').remove([photo.path]);}throw u.error}await clearDraft('correction',o.id,f).catch(err=>console.warn('Saved correction draft cleanup failed',err));savedAction('Correction submitted for Safety review.','Corrección enviada a revisión de Safety.');await load();if(viewCurrent())detail()}catch(err){error(err)}finally{delete f.dataset.submitting;b.disabled=false}};document.querySelectorAll('[data-review-action]').forEach(button=>button.onclick=async()=>{button.disabled=true;const r=await db.rpc('review_corrective_action',{p_action_id:button.dataset.reviewAction,p_decision:'approved',p_review_note:null});if(r.error){button.disabled=false;return error(r.error)}savedAction('Corrective action approved and closed.','Acción correctiva aprobada y cerrada.');await load();if(viewCurrent())detail()});document.querySelectorAll('[data-return-action]').forEach(button=>button.onclick=async()=>{const note=window.prompt(tr('Explain what must be corrected before review.','Explique qué debe corregirse antes de revisar.'));if(note===null)return;if(!note.trim())return confirmAction(tr('A return note is required.','Se requiere una nota para devolver la acción.'));button.disabled=true;const r=await db.rpc('review_corrective_action',{p_action_id:button.dataset.returnAction,p_decision:'returned',p_review_note:note.trim()});if(r.error){button.disabled=false;return error(r.error)}savedAction('Correction returned with review notes.','Corrección devuelta con notas de revisión.');await load();if(viewCurrent())detail()})}

async function reportCenter(){
 const viewCurrent=captureView(),project=state.projects.find(p=>p.id===state.project)||{};
 const [walks,disc,corrections,docs,incidents,equipment,inventory,trashQuery]=await Promise.all([
  db.from('daily_safety_walks').select('id,created_at,overall_status,created_by,notes,creator:profiles!daily_safety_walks_created_by_fkey(name),items:daily_safety_walk_items!daily_safety_walk_items_walk_id_fkey(status,correction)').eq('project_id',state.project).order('created_at',{ascending:false}),
  db.from('safety_discipline').select('id,employee_name,violation_type,action_level,incident_date,created_by,issuer:profiles!safety_discipline_created_by_fkey(name)').eq('project_id',state.project).order('incident_date',{ascending:false}),
  db.from('corrective_actions').select('id,observation_id,comment,created_at,created_by,author:profiles!corrective_actions_created_by_fkey(name),observation:observations!inner(id,project_id,area,category,status,priority,description)').eq('observation.project_id',state.project).order('created_at',{ascending:false}),
  db.from('report_documents').select('id,project_id,report_type,source_id,report_number,title,document_status,version,pdf_path,created_at,finalized_at,snapshot').eq('project_id',state.project).order('created_at',{ascending:false}),
  db.from('incident_reports').select('id,report_number,incident_type,incident_at,employee_name,exact_location,severity,status,created_at,created_by,creator:profiles!incident_reports_created_by_fkey(name)').eq('project_id',state.project).order('incident_at',{ascending:false}),
  db.from('equipment_inspections').select('id,report_number,equipment_name,equipment_type,inspector_name,inspection_at,overall_status,created_at,created_by,creator:profiles!equipment_inspections_created_by_fkey(name)').eq('project_id',state.project).order('inspection_at',{ascending:false}),
  db.from('inventory_items').select('id,item_name,quantity').eq('project_id',state.project),
  db.from('report_center_trash').select('project_id,report_kind,report_id,report_title,state,deleted_at,deleted_by,restored_at,permanently_removed_at').eq('project_id',state.project)
 ]);
 if(!viewCurrent())return;
 const failed=[walks,disc,corrections,docs,incidents,equipment,inventory,trashQuery].find(x=>x.error);if(failed)return error(failed.error);
 const trashEntries=trashQuery.data||[],isAdmin=state.profile?.role==='admin',
  todayReportId='daily-'+localDateKey(),inventoryReportId='inventory-'+localDateKey(),
  hidden=(kind,id)=>reportCenterHidden(trashEntries,kind,id),
  visible=(kind,records)=>reportCenterVisible(trashEntries,kind,records);
 const obs=state.observations.filter(o=>o.project_id===state.project).sort((a,b)=>new Date(b.created_at)-new Date(a.created_at)),todayObs=obs.filter(o=>localDateKey(o.created_at)===localDateKey()),incidentRows=incidents.data||[],incidentReports=incidentRows.filter(x=>!String(x.report_number||'').startsWith('NM-')),nearMissReports=incidentRows.filter(x=>String(x.report_number||'').startsWith('NM-')),equipmentRows=equipment.data||[],inventoryRows=inventory.data||[];
 const cats=[
  {key:'daily',icon:'▤',title:tr('Daily Safety Reports','Reportes Diarios de Safety'),desc:tr('Professional daily project summary generated from recorded activity.','Resumen profesional diario del proyecto generado desde la actividad registrada.'),count:todayObs.length&&!hidden('daily',todayReportId)?1:0,cls:'reports-daily'},
  {key:'walks',icon:'☑',title:tr('Daily Safety Walks','Daily Safety Walks'),desc:tr('Field inspection checklists with findings, corrections and photographic evidence.','Checklists de inspección con hallazgos, correcciones y evidencia fotográfica.'),count:visible('walk',walks.data).length,cls:'reports-walks'},
  {key:'observations',icon:'◉',title:tr('Safety Observations','Observaciones de Safety'),desc:tr('Individual hazard observations with priority, responsibility and evidence.','Observaciones individuales con prioridad, responsables y evidencia.'),count:visible('observation',obs).length,cls:'reports-observations'},
  {key:'corrections',icon:'✓',title:tr('Corrective Actions','Acciones Correctivas'),desc:tr('Documented corrections linked to the original safety observation.','Correcciones documentadas vinculadas a la observación original.'),count:visible('correction',corrections.data).length,cls:'reports-corrections'},
  {key:'discipline',icon:'⚠',title:tr('Disciplinary Actions','Acciones de Disciplina'),desc:tr('Employee disciplinary records and formal printable notices.','Registros disciplinarios y avisos formales imprimibles.'),count:visible('discipline',disc.data).length,cls:'reports-discipline'},
  {key:'incidents',icon:'✚',title:tr('Incidents / Accidents','Incidentes / Accidentes'),desc:tr('Incident and accident investigations, outcomes and evidence.','Investigaciones de incidentes y accidentes, resultados y evidencia.'),count:visible('incident',incidentReports).length,cls:'reports-incidents'},
  {key:'near-misses',icon:'↗',title:tr('Near Miss Reports','Reportes Near Miss'),desc:tr('Close calls documented before they result in an injury or loss.','Casi accidentes documentados antes de causar lesiones o pérdidas.'),count:visible('incident',nearMissReports).length,cls:'reports-near-misses'},
  {key:'equipment',icon:'⚙',title:tr('Equipment Inspections','Inspecciones de Equipo'),desc:tr('Equipment checklists, inspection results and corrective status.','Listas de verificación, resultados y estado correctivo del equipo.'),count:visible('equipment',equipmentRows).length,cls:'reports-equipment'},
  {key:'inventory',icon:'▦',title:tr('Inventory Reports','Reportes de Inventario'),desc:tr('Current project inventory with quantities and item condition.','Inventario actual del proyecto con cantidades y condición de artículos.'),count:inventoryRows.length&&!hidden('inventory',inventoryReportId)?inventoryRows.length:0,cls:'reports-inventory'}
 ];
 // An old PDF's archive creation time is not necessarily its report date.
 // Prefer original source-record dates, then the immutable document snapshot.
 const sourceDates=new Map();
 for(const row of walks.data||[])sourceDates.set('daily_safety_walk:'+row.id,row.created_at);
 for(const row of disc.data||[])sourceDates.set('disciplinary_action:'+row.id,row.incident_date||row.created_at);
 for(const row of incidentRows){
  sourceDates.set('incident:'+row.id,row.incident_at||row.created_at);
  sourceDates.set('near_miss:'+row.id,row.incident_at||row.created_at);
 }
 for(const row of equipmentRows)sourceDates.set('equipment_inspection:'+row.id,row.inspection_at||row.created_at);
 for(const row of obs)sourceDates.set('observation:'+row.id,row.created_at);
 const registered=(docs.data||[]).map(d=>({...d,original_report_date:
  sourceDates.get(d.report_type+':'+d.source_id)||d.snapshot?.original_report_date||d.created_at})),
  archivedPdfs=indexFinalPdfDocuments(registered.filter(doc=>{
   if(doc.report_type!=='equipment_inspection')return true;
   const kind=equipmentRows.find(row=>row.id===doc.source_id)?.equipment_type;
   if(kind===COMPETENT_PERSON_TYPE)return doc.snapshot?.competent_person_layout===COMPETENT_PERSON_PDF_LAYOUT;
   return kind!==RESHORING_TYPE||doc.snapshot?.source_page==='equipmentInspectionReport';
  }),state.project),
  finalCount=registered.filter(d=>d.document_status==='final').length,
  reviewCount=registered.filter(d=>['submitted','under_review'].includes(d.document_status)).length;
 if(!viewCurrent())return;
 frame('<section class="observations-shell report-center"><div class="report-center-hero"><div><small>'+tr('G&E SAFETY DOCUMENT CONTROL','CONTROL DOCUMENTAL G&E SAFETY')+'</small><h1>'+tr('Report Center','Centro de Reportes')+'</h1><p>'+esc(project.name||'—')+' · '+tr('Select a category, choose a record and open its professional PDF-ready report.','Seleccione una categoría, elija un registro y abra su reporte profesional listo para PDF.')+'</p></div><div class="report-center-project"><span>'+tr('CURRENT PROJECT','PROYECTO ACTUAL')+'</span><strong>'+esc(project.name||'—')+'</strong><small>'+esc(project.general_contractor||'')+'</small></div></div><div class="document-control-strip"><div><strong>'+registered.length+'</strong><span>'+tr('Registered Documents','Documentos Registrados')+'</span></div><div><strong>'+finalCount+'</strong><span>'+tr('Final / Locked','Finales / Bloqueados')+'</span></div><div><strong>'+reviewCount+'</strong><span>'+tr('Under Review','En Revisión')+'</span></div><div><strong>v1+</strong><span>'+tr('Version Controlled','Control de Versiones')+'</span></div></div><div id="report-center-training-stats"></div><div class="report-category-grid report-category-nine">'+cats.map(x=>'<button class="report-category '+x.cls+'" data-category="'+x.key+'"><span class="report-category-icon">'+x.icon+'</span><div><h2>'+esc(x.title)+'</h2><p>'+esc(x.desc)+'</p></div><strong>'+x.count+'</strong><small>'+tr('OPEN CATEGORY','ABRIR CATEGORÍA')+' →</small></button>').join('')+'</div><section class="report-library card"><div class="report-library-head"><div><small>'+tr('REPORT LIBRARY','BIBLIOTECA DE REPORTES')+'</small><h2 id="report-library-title"></h2></div></div><div class="report-filter-bar"><input id="report-search" type="search" placeholder="'+tr('Search report, area, employee, category…','Buscar reporte, área, empleado, categoría…')+'"><select id="report-date-filter"><option value="all">'+tr('All dates','Todas las fechas')+'</option><option value="today">'+tr('Today','Hoy')+'</option><option value="week">'+tr('Last 7 days','Últimos 7 días')+'</option><option value="month">'+tr('Last 30 days','Últimos 30 días')+'</option></select></div><div id="report-library-list"></div></section></section>');
 // Independent, read-only statistics panel. Existing report categories remain unchanged.
 if(typeof mountReportCenterTrainingStatistics==='function')mountReportCenterTrainingStatistics({
  db,root:document.getElementById('report-center-training-stats'),
  projects:state.projects,currentProjectId:state.project,tr,isCurrent:viewCurrent,
  onOpen:row=>{
   if(!viewCurrent()||row.project_id!==state.project)return;
   if(row.kind==='quick')navigate('quickOrientationReport',row.id);
   else if(row.kind==='registered')navigate('safetyOrientationReport',row.id);
   else if(row.kind==='toolbox'||row.kind==='training')navigate('safetyToolReport',row.id);
  }
 });
 if(nativeReportArchiveAvailable()){
  const localRecords=listLocalReports({userId:state.profile.id,projectId:state.project});
  const localSection=document.createElement('section');
  localSection.className='card';localSection.setAttribute('aria-label',tr('My local reports','Mis reportes locales'));
  const heading=document.createElement('h2');heading.textContent=tr('My Local Reports — iPad Files','Mis reportes locales — Archivos del iPad');
  const note=document.createElement('p');note.textContent=tr('PDF originals are stored on this iPad. G&E ONE displays shortcuts only.','Los PDF originales están guardados en este iPad. G&E ONE solo muestra accesos.');
  localSection.append(heading,note);
  if(!localRecords.length){
    const empty=document.createElement('p');empty.textContent=tr('No PDF files saved on this iPad for the selected project yet.','Todavía no hay PDFs guardados en este iPad para el proyecto seleccionado.');
    localSection.append(empty);
  }
  for(const record of localRecords){
    const button=document.createElement('button');button.type='button';button.className='secondary';
    button.style.cssText='display:block;width:100%;text-align:left;margin:7px 0;min-height:46px;overflow-wrap:anywhere';
    button.textContent='▤ '+record.filename+' · '+record.path.split('/').slice(-3,-1).join(' / ');
    button.onclick=async()=>{
      button.disabled=true;
      try{await openLocalReport(record)}
      catch(err){error(new Error(tr('Cannot open this local PDF. It may have been moved, deleted or its file-sharing plugin is missing.','No se puede abrir el PDF local. Quizás fue movido, eliminado o falta el complemento para compartir archivos.')))}
      finally{button.disabled=false}
    };
    localSection.append(button);
  }
  document.querySelector('.report-library').before(localSection);
 }
 if(['admin','safety_director','safety','superintendent','supervisor'].includes(state.profile.role)) {
  mountSafetyIntelligence({db,profile:state.profile,projectId:state.project,tr});
 }

  const title=document.querySelector('#report-library-title'),list=document.querySelector('#report-library-list'),search=document.querySelector('#report-search'),dateFilter=document.querySelector('#report-date-filter'),library=title.closest('.report-library'),libraryHead=title.closest('.report-library-head'),filterBar=search.closest('.report-filter-bar');let currentCategory='daily',archivedDropboxIds=new Set();
 function paintArchivedBadges(){
  for(const actions of document.querySelectorAll('.report-compact-actions[data-archive-report-id]')){
   const archived=archivedDropboxIds.has(actions.dataset.archiveReportId);
   actions.closest('.report-compact-row')?.querySelectorAll('.report-dropbox-archived').forEach(node=>node.remove());
   if(!archived)continue;
   const badge=document.createElement('small');badge.className='report-dropbox-archived';
   badge.textContent=tr('Archived in Dropbox','Archivado en Dropbox');
   badge.style.cssText='font-size:10px;color:#526773;white-space:nowrap;margin-right:8px';
   actions.prepend(badge);
  }
 }
 async function refreshDropboxArchiveStatus(){
  try{
   const result=await db.functions.invoke('dropbox-archive-cleanup',{
    body:{action:'archive_status',project_id:state.project}
   });
   if(!viewCurrent()||result.error||!Array.isArray(result.data?.archived))return;
   archivedDropboxIds=new Set(result.data.archived.map(row=>row.id));
   paintArchivedBadges();
  }catch{} // The report library remains usable even if the archive service is offline.
 }
 void refreshDropboxArchiveStatus();
 function empty(){return '<div class="report-empty">'+tr('No reports in this category yet.','Aún no hay reportes en esta categoría.')+'</div>'}
 function docMeta(type,source){const d=registered.find(x=>x.report_type===type&&x.source_id===source);return d?'<span class="document-id">'+esc(d.report_number)+' · v'+d.version+' · '+esc(d.document_status.toUpperCase())+'</span>':''}
 function row(kind,id,name,meta,status='',type='',timestamp=new Date().toISOString(),creator=''){
  return compactReportRow({kind,id,title:name,creator,createdAt:timestamp,language:state.lang},tr,esc);
 }
 function bind(){list.querySelectorAll('.report-record').forEach(el=>el.onclick=()=>{const k=el.dataset.kind,id=el.dataset.id;if(k==='daily')navigate('report');else if(k==='walk')navigate('safetyWalkReport',id);else if(k==='discipline')navigate('disciplineReport',id);else if(k==='incident')navigate('incidentReport',id);else if(k==='equipment')navigate('equipmentInspectionReport',id);else if(k==='inventory')navigate('inventoryReport');else if(k==='correction'){const c=corrections.data.find(x=>x.id===id);if(c)navigate('observationReport',c.observation_id)}else navigate('observationReport',id)})}
 // The report library has exactly two compact PDF actions per record.
 // Saved files are streamed directly without rebuilding or editing the report.
 function decorateFinalPdfShortcuts(){
  for(const record of list.querySelectorAll('.report-record')){
   if(record.closest('.report-compact-row'))continue;
   const kind=record.dataset.kind,sourceId=record.dataset.id;
   const reportType=kind==='walk'?'daily_safety_walk':kind==='discipline'?'disciplinary_action':
    kind==='equipment'?'equipment_inspection':kind==='observation'?'observation':
    kind==='incident'?(currentCategory==='near-misses'?'near_miss':'incident'):null;
   const entry=reportType&&sourceId?archivedPdfs.get(reportType+':'+sourceId):null;
   const line=document.createElement('div');line.className='report-compact-row';
   record.parentNode.insertBefore(line,record);line.appendChild(record);
   const actions=document.createElement('div');actions.className='report-compact-actions';
   if(entry)actions.dataset.archiveReportId=entry.id;
   actions.setAttribute('role','group');
   actions.setAttribute('aria-label',tr('PDF actions','Acciones de PDF'));
   const add=mode=>{
    const button=document.createElement('button');button.type='button';
    button.className='report-compact-action report-compact-action--'+mode;
    button.dataset.pdfAction=mode;
    const icon=document.createElement('span');icon.className='report-compact-action-icon';
    icon.setAttribute('aria-hidden','true');icon.textContent=mode==='view'?'◉':'↓';
    const label=document.createElement('span');label.textContent=mode==='view'?tr('View PDF','Ver PDF'):tr('Download PDF','Bajar PDF');
    button.append(icon,label);
    button.setAttribute('aria-label',mode==='view'?tr('View PDF','Ver PDF'):tr('Download PDF','Bajar PDF'));
    if(!entry&&mode==='download'&&reportType!=='daily_safety_walk'){
     button.disabled=true;
     button.title=tr('No saved final PDF yet. Open the report to generate it.','Aún no hay PDF final guardado. Abra el reporte para generarlo.');
    }
    if(!entry&&reportType==='daily_safety_walk'){
     button.title=tr('Open the original JHA to generate the professional PDF.','Abra el JHA original para generar el PDF profesional.');
    }
    button.onclick=async()=>{
     if(button.disabled||!viewCurrent())return;
     if(!entry){
      if(reportType==='daily_safety_walk'&&mode==='download')
       confirmAction(tr('Open the original JHA and press Download PDF to generate its approved layout.','Abra el JHA original y pulse Descargar PDF para generar el documento con el diseño aprobado.'));
      if(mode==='view'||reportType==='daily_safety_walk')record.click();
      return;
     }
     if(state.project!==entry.project_id)return;
     button.disabled=true;
     try{
      if(mode==='view')await openArchivedPdf(db.storage,entry,{win:window,isCurrent:viewCurrent,fallback:dropboxPdfLink});
      else await downloadArchivedPdf(db.storage,entry,{doc:document,isCurrent:viewCurrent,fallback:dropboxPdfLink});
     }catch(err){
      if(viewCurrent())error(new Error(tr('Unable to access saved PDF: ','No se pudo acceder al PDF guardado: ')+(err?.message||String(err))));
     }finally{if(button.isConnected)button.disabled=false}
    };
    return button;
   };
   actions.append(add('view'),add('download'));
   if(isAdmin){
    const remove=document.createElement('button');remove.type='button';
    remove.className='report-compact-action report-compact-action--delete';
    remove.dataset.reportAction='permanent';
    remove.textContent=tr('Delete permanently','Borrar definitivamente');
    remove.setAttribute('aria-label',tr('Permanently delete PDF and report: ','Borrar definitivamente PDF y reporte: ')+(record.querySelector('strong')?.textContent||''));
    remove.onclick=async()=>{
     if(!viewCurrent()||remove.disabled)return;
     const title=record.querySelector('strong')?.textContent?.trim()||tr('Safety report','Reporte de Safety');
     const projectId=state.project;
     remove.disabled=true;remove.textContent=tr('Deleting…','Borrando…');
     let staged=false;
     try{
      const row=await changeReportCenterTrash(db,{projectId,kind,id:sourceId,title,action:'trash'});
      staged=true;
      if(viewCurrent())setTrashRow(row);
      const result=await permanentlyPurgeReportFromSupabase(db,{projectId,kind,id:sourceId});
      if(!viewCurrent())return;
      setTrashRow(result.entry);
      draw(currentCategory);
      deletionReceipt(result,title);
     }catch(err){
      if(!viewCurrent())return;
      if(staged){draw(currentCategory);toggleAdminTrash(true)}
      error(new Error(tr('Permanent deletion could not be completed. ','No se pudo completar la eliminación definitiva. ')+(err?.message||String(err))));
     }finally{if(remove.isConnected){remove.disabled=false;remove.textContent=tr('Delete permanently','Borrar definitivamente')}}
    };
    actions.append(remove);
   }
   line.appendChild(actions);
  }
  if(typeof paintArchivedBadges==='function')paintArchivedBadges();
 }

 let trashOpen=false,trashToggle=null,trashPanel=null;
 function updateCenterCounts(){
  const values={
   daily:todayObs.length&&!hidden('daily',todayReportId)?1:0,
   walks:visible('walk',walks.data).length,
   observations:visible('observation',obs).length,
   corrections:visible('correction',corrections.data).length,
   discipline:visible('discipline',disc.data).length,
   incidents:visible('incident',incidentReports).length,
   'near-misses':visible('incident',nearMissReports).length,
   equipment:visible('equipment',equipmentRows).length,
   inventory:inventoryRows.length&&!hidden('inventory',inventoryReportId)?inventoryRows.length:0
  };
  document.querySelectorAll('.report-category').forEach(button=>{
   const counter=button.querySelector('strong');
   if(counter&&Object.hasOwn(values,button.dataset.category))counter.textContent=values[button.dataset.category]
  });
  if(trashToggle)trashToggle.textContent=tr('Admin Trash','Papelera Admin')+' ('+reportCenterTrashRows(trashEntries).length+')';
 }
 function setTrashRow(row){
  const index=trashEntries.findIndex(x=>x.report_kind===row.report_kind&&x.report_id===row.report_id);
  if(index>=0)trashEntries[index]={...trashEntries[index],...row};
  else trashEntries.push(row);
  updateCenterCounts();
 }
 function deletionReceipt(response,title){
  const count=value=>Number.isSafeInteger(value)&&value>=0?String(value):tr('Not reported','No informado');
  const lines=[
   tr('Permanent deletion verified by Supabase.','Eliminación permanente confirmada por Supabase.'),
   tr('Report: ','Reporte: ')+String(title||''),
   tr('Archived PDF records removed: ','Registros PDF archivados eliminados: ')+count(response.deleted_pdfs),
   tr('Storage files removed: ','Archivos de almacenamiento eliminados: ')+count(response.removed_storage_files),
   tr('Source records removed: ','Registros principales eliminados: ')+count(response.deleted_source_records),
   tr('Independent Dropbox backups and downloaded copies are not included.','Los respaldos independientes de Dropbox y copias descargadas no están incluidos.')
  ];
  const panel=document.createElement('section');panel.className='card';panel.setAttribute('role','status');panel.style.cssText='margin:12px 0;padding:16px;border-left:4px solid #25634b';
  const heading=document.createElement('strong');heading.textContent=tr('Verified deletion receipt','Comprobante de eliminación verificada');panel.append(heading);
  for(const line of lines){const p=document.createElement('p');p.textContent=line;p.style.margin='6px 0';panel.append(p)}
  const copy=document.createElement('button');copy.type='button';copy.className='secondary';copy.textContent=tr('Copy receipt','Copiar comprobante');copy.onclick=()=>navigator.clipboard?.writeText(lines.join('\\n')).catch(err=>error(err));panel.append(copy);
  const host=trashPanel||list;host.prepend(panel);
 }
 function decorateDeleteButtons(){
  if(!isAdmin)return;
  for(const record of list.querySelectorAll('.report-record')){
   if(record.closest('.report-center-admin-entry'))continue;
   const kind=record.dataset.kind,id=record.dataset.id;
   if(!kind||!id)continue;
   const title=record.querySelector('strong')?.textContent?.trim()||tr('Safety report','Reporte de Safety');
   const wrapper=document.createElement('div');wrapper.className='report-center-admin-entry';
   record.parentNode.insertBefore(wrapper,record);wrapper.append(record);
   const button=document.createElement('button');button.type='button';
   button.className='report-center-admin-delete';
   button.textContent='⌫ '+tr('Move to Trash','Enviar a papelera');
   button.setAttribute('aria-label',tr('Delete from Report Center: ','Eliminar del Centro de Reportes: ')+title);
   button.onclick=async()=>{
    button.disabled=true;
    try{
     const updated=await changeReportCenterTrash(db,{projectId:state.project,kind,id,title,action:'trash'});
     if(!viewCurrent())return;
     setTrashRow(updated);
     confirmAction(tr('Moved to Admin Trash. Original evidence and report data are preserved.','Movido a la Papelera Admin. Los datos y evidencias originales se conservaron.'));
     draw(currentCategory);
    }catch(err){if(viewCurrent())error(err)}
    finally{if(button.isConnected)button.disabled=false}
   };
   const permanent=document.createElement('button');permanent.type='button';
   permanent.className='report-center-admin-delete report-center-direct-permanent';
   permanent.dataset.reportAction='permanent';
   permanent.textContent=tr('Delete permanently','Eliminar definitivamente');
   permanent.setAttribute('aria-label',tr('Permanently delete from Supabase: ','Eliminar definitivamente de Supabase: ')+title);
   permanent.onclick=async()=>{
    const projectId=state.project;
    button.disabled=true;permanent.disabled=true;
    permanent.textContent=tr('Deleting…','Eliminando…');
    let movedToTrash=false;
    try{
     // Stage only this report, then invoke the admin-protected server purge.
     // If the purge is interrupted, the report stays recoverable in Admin Trash.
     const staged=await changeReportCenterTrash(db,{projectId,kind,id,title,action:'trash'});
     movedToTrash=true;
     if(!viewCurrent())return;
     setTrashRow(staged);
     const purged=await permanentlyPurgeReportFromSupabase(db,{projectId,kind,id});
     if(!viewCurrent())return;
     setTrashRow(purged.entry);
     draw(currentCategory);
     deletionReceipt(purged,title);
     confirmAction(tr('The report, its stored PDF and associated Supabase records were permanently deleted.','Se eliminaron definitivamente de Supabase el reporte, su PDF y los registros asociados.'));
    }catch(err){
     if(!viewCurrent())return;
     if(movedToTrash)toggleAdminTrash(true);
     const detail=err instanceof Error?err.message:String(err);
     error(new Error(movedToTrash?tr('Permanent deletion did not finish. The report remains in Admin Trash for a safe retry. ','La eliminación definitiva no se completó. El reporte sigue en la Papelera Admin para volver a intentarlo. ')+detail:detail));
    }finally{
     if(button.isConnected)button.disabled=false;
     if(permanent.isConnected){permanent.disabled=false;permanent.textContent=tr('Delete permanently','Eliminar definitivamente')}
    }
   };
   const actions=document.createElement('div');actions.className='report-center-admin-actions';
   button.textContent=tr('Delete','Borrar');
   button.setAttribute('aria-label',tr('Remove report from active list: ','Quitar reporte de lista activa: ')+title);
   const trashShortcut=document.createElement('button');trashShortcut.type='button';trashShortcut.className='secondary';
   trashShortcut.textContent=tr('Trash','Papelera');
   trashShortcut.setAttribute('aria-label',tr('Open Admin Trash','Abrir Papelera Admin'));
   trashShortcut.onclick=()=>toggleAdminTrash(true);
   actions.append(button,trashShortcut,permanent);
   wrapper.append(actions);
  }
 }
 function renderAdminTrash(){
  if(!trashPanel)return;
  trashPanel.replaceChildren();
  const headline=document.createElement('h3');headline.textContent=tr('Administrative Recycle Bin','Papelera de reportes administrativos');
  const note=document.createElement('p');note.textContent=tr('Restore a report, or permanently delete it from Supabase. Deletion cannot be undone; protected linked records and independent backups may remain.','Restaura el reporte o elimínalo de Supabase. No se puede deshacer; los registros vinculados protegidos y respaldos independientes pueden permanecer.');
  trashPanel.append(headline,note);
  const active=reportCenterTrashRows(trashEntries);
  if(!active.length){const emptyMessage=document.createElement('p');emptyMessage.textContent=tr('The administrative trash is empty.','La papelera administrativa está vacía.');trashPanel.append(emptyMessage)}
  for(const entry of active){
   const box=document.createElement('div');box.className='report-center-trash-item';
   const detail=document.createElement('div'),caption=document.createElement('strong'),info=document.createElement('small');
   caption.textContent=entry.report_title||tr('Safety report','Reporte de Safety');
   info.textContent=entry.report_kind+' · '+(entry.deleted_at?fmt(entry.deleted_at):'')+' · '+tr('Removed by administrator','Retirado por administrador');
   detail.append(caption,info);box.append(detail);
   const controls=document.createElement('div');controls.className='report-center-trash-controls';
   const restore=document.createElement('button');restore.type='button';restore.className='secondary';restore.textContent=tr('Restore','Restaurar');
   restore.onclick=async()=>{
    restore.disabled=true;permanent.disabled=true;
    try{
     const updated=await changeReportCenterTrash(db,{projectId:state.project,kind:entry.report_kind,id:entry.report_id,title:entry.report_title,action:'restore'});
     if(!viewCurrent())return;
     setTrashRow(updated);renderAdminTrash();
     confirmAction(tr('Report restored to Report Center.','Reporte restaurado al Centro de Reportes.'));
    }catch(err){if(viewCurrent())error(err)}
    finally{if(restore.isConnected)restore.disabled=false;if(permanent.isConnected)permanent.disabled=false}
   };
   const permanent=document.createElement('button');permanent.type='button';permanent.className='report-center-admin-delete';
   permanent.textContent=tr('Remove permanently','Eliminar definitivamente');
   permanent.onclick=async()=>{
    if(!viewCurrent()||permanent.disabled)return;
    permanent.disabled=true;restore.disabled=true;
    try{
     const response=await permanentlyPurgeReportFromSupabase(db,{projectId:state.project,kind:entry.report_kind,id:entry.report_id});
     const updated=response.entry;
     if(!viewCurrent())return;
     setTrashRow(updated);renderAdminTrash();
     deletionReceipt(response,entry.report_title);
     confirmAction(tr('Report permanently removed from Supabase Storage and the database.','Reporte eliminado definitivamente de Supabase Storage y la base de datos.'));
    }catch(err){if(viewCurrent())error(err)}
    finally{if(permanent.isConnected)permanent.disabled=false;if(restore.isConnected)restore.disabled=false}
   };
   controls.append(restore,permanent);box.append(controls);trashPanel.append(box);
  }
  const permanentCount=trashEntries.filter(x=>x.state==='permanent').length;
  if(permanentCount){
   const foot=document.createElement('small');
   foot.textContent=permanentCount+' '+tr('report(s) previously removed permanently from the Center; audit history retained.','reporte(s) eliminados definitivamente del Centro; historial de auditoría conservado.');
   trashPanel.append(foot);
  }
 }
 function toggleAdminTrash(open){
  if(!isAdmin||!trashPanel)return;
  trashOpen=Boolean(open);
  trashPanel.hidden=!trashOpen;list.hidden=trashOpen;filterBar.hidden=trashOpen;
  trashToggle.setAttribute('aria-pressed',String(trashOpen));
  if(trashOpen){title.textContent=tr('Admin Trash','Papelera Admin');renderAdminTrash()}
  else draw(currentCategory);
 }
 function applyFilters(){
  const q=(search.value||'').toLowerCase(),range=dateFilter.value,now=Date.now();
  const groups=[...list.querySelectorAll('.report-person-group')];
  if(groups.length){
   groups.forEach(group=>{
    const creatorMatches=(group.querySelector('summary')?.textContent||'').toLowerCase().includes(q);
    let visible=false;
    group.querySelectorAll('.report-record').forEach(el=>{
     const text=el.textContent.toLowerCase(),t=Number(el.dataset.time||0),days=t?(now-t)/86400000:0;
     const queryOk=!q||creatorMatches||text.includes(q);
     const dateOk=range==='all'||(range==='today'&&t&&localDateKey(new Date(t).toISOString())===localDateKey())||(range==='week'&&t&&days<=7)||(range==='month'&&t&&days<=30);
     const match=queryOk&&dateOk;
     el.style.display=match?'':'none';visible=visible||match;
    });
    group.hidden=!visible;
    if(q&&creatorMatches&&visible)group.open=true;
   });
   return;
  }
  list.querySelectorAll('.report-record').forEach(el=>{
   const text=el.textContent.toLowerCase(),t=Number(el.dataset.time||0),days=t?(now-t)/86400000:0;
   const dateOk=range==='all'||(range==='today'&&t&&localDateKey(new Date(t).toISOString())===localDateKey())||(range==='week'&&t&&days<=7)||(range==='month'&&t&&days<=30);
   const show=text.includes(q)&&dateOk;
   el.style.display=show?'':'none';
   const line=el.closest('.report-compact-row');if(line)line.style.display=show?'':'none';
   const adminLine=el.closest('.report-center-admin-entry');if(adminLine)adminLine.style.display=show?'':'none';
  });
 }
 function walkRecordStatus(x){const d=registered.find(item=>item.report_type==='daily_safety_walk'&&item.source_id===x.id);if(d?.document_status!=='final')return tr('NOT FINALIZED','NO FINALIZADO');const status=effectiveWalkStatus(x.overall_status,x.items);return status==='unsafe'?tr('Unsafe','No seguro'):status==='needs_attention'?tr('Needs Attention','Necesita atención'):tr('Safe','Seguro')}
 function draw(key){
  if(trashOpen&&trashPanel){trashOpen=false;trashPanel.hidden=true;list.hidden=false;filterBar.hidden=false;if(trashToggle)trashToggle.setAttribute('aria-pressed','false')}
  currentCategory=key;document.querySelectorAll('.report-category').forEach(x=>x.classList.toggle('selected',x.dataset.category===key));const cat=cats.find(x=>x.key===key);title.textContent=cat?.title||'';if(key==='walks'){library.classList.add('report-creator-mode');libraryHead.append(filterBar)}else{library.classList.remove('report-creator-mode');library.insertBefore(filterBar,list)}
  if(key==='daily')list.innerHTML=todayObs.length&&!hidden('daily',todayReportId)?row('daily',todayReportId,tr("Today's Daily Safety Report",'Reporte Diario de Safety'),'','','',new Date().toISOString(),tr('Generated by GE ONE','Generado por GE ONE')):empty();
  else if(key==='walks'){
   const groups=groupFinalWalkReportsByCreator(visible('walk',walks.data),registered,tr('Unknown creator','Creador desconocido'));
   const reports=groups.flatMap(group=>group.reports.map(report=>({report,creator:report.creator?.name||group.name})))
    .sort((a,b)=>new Date(b.report.created_at)-new Date(a.report.created_at));
   title.textContent=tr('Daily Reports (JHA)','Reportes Diarios (JHA)');
   list.innerHTML=reports.length?reports.map(({report,creator})=>
    row('walk',report.id,tr('Daily Report (JHA)','Reporte Diario (JHA)'),'','','daily_safety_walk',report.created_at,creator)
   ).join(''):empty();
  }
  else if(key==='discipline')list.innerHTML=visible('discipline',disc.data).length?visible('discipline',disc.data).map(x=>row('discipline',x.id,tr('Disciplinary Action','Acción Disciplinaria')+(x.employee_name?' · '+x.employee_name:''),'','','disciplinary_action',x.incident_date,x.issuer?.name)).join(''):empty();
  else if(key==='corrections')list.innerHTML=visible('correction',corrections.data).length?visible('correction',corrections.data).map(x=>row('correction',x.id,tr('Corrective Action','Acción Correctiva')+(x.observation?.area?' · '+x.observation.area:''),'','','correction',x.created_at,x.author?.name)).join(''):empty();
  else if(key==='observations')list.innerHTML=visible('observation',obs).length?visible('observation',obs).map(x=>row('observation',x.id,tr('Safety Observation','Observación de Safety')+(x.area?' · '+x.area:''),'','','observation',x.created_at,x.creator?.name)).join(''):empty();
  else if(key==='incidents')list.innerHTML=visible('incident',incidentReports).length?visible('incident',incidentReports).map(x=>row('incident',x.id,(isMedicalAttentionDecline(x)?MEDICAL_DECLINE:tr('Incident / Accident','Incidente / Accidente'))+(x.report_number?' · '+x.report_number:''),'','','incident',x.incident_at||x.created_at,x.creator?.name)).join(''):empty();
  else if(key==='near-misses')list.innerHTML=visible('incident',nearMissReports).length?visible('incident',nearMissReports).map(x=>row('incident',x.id,tr('Near Miss Report','Reporte Near Miss')+(x.report_number?' · '+x.report_number:''),'','','near_miss',x.incident_at||x.created_at,x.creator?.name)).join(''):empty();
  else if(key==='equipment')list.innerHTML=visible('equipment',equipmentRows).length?visible('equipment',equipmentRows).map(x=>row('equipment',x.id,tr('Equipment Inspection','Inspección de Equipo')+(x.equipment_name||x.equipment_type?' · '+(x.equipment_name||x.equipment_type):''),'','','equipment_inspection',x.inspection_at||x.created_at,x.creator?.name)).join(''):empty();
  else if(key==='inventory'){const total=inventoryRows.reduce((n,x)=>n+(Number(x.quantity)||0),0);list.innerHTML=inventoryRows.length&&!hidden('inventory',inventoryReportId)?row('inventory',inventoryReportId,tr('Project Inventory Summary','Resumen de Inventario del Proyecto'),'','','',new Date().toISOString(),tr('Generated by GE ONE','Generado por GE ONE')):empty()}
  bind();decorateFinalPdfShortcuts();applyFilters();updateCenterCounts()
 }
 if(isAdmin){
  trashToggle=document.createElement('button');trashToggle.type='button';trashToggle.className='secondary report-center-trash-toggle';
  trashToggle.setAttribute('aria-pressed','false');trashToggle.onclick=()=>toggleAdminTrash(!trashOpen);
  libraryHead.append(trashToggle);
  trashPanel=document.createElement('section');trashPanel.className='report-center-admin-trash';trashPanel.hidden=true;
  library.insertBefore(trashPanel,list);
 }
 search.oninput=applyFilters;dateFilter.onchange=applyFilters;document.querySelectorAll('.report-category').forEach(x=>x.onclick=()=>draw(x.dataset.category));draw('daily');const tools=document.createElement('section');tools.innerHTML=toolsHomeMarkup(state.profile.role,tr);document.querySelector('.report-center').append(tools);safetyTools.bindHome()
}
async function observationReport(){const viewCurrent=captureView();const id=state.detail;const [oq,pq,aq]=await Promise.all([db.from('observations').select('*,creator:profiles!observations_created_by_fkey(name,email),assignee:profiles!observations_assigned_to_fkey(name,email),foreman:profiles!observations_foreman_id_fkey(name,email),jobsite_safety:profiles!observations_jobsite_safety_id_fkey(name,email)').eq('id',id).eq('project_id',state.project).single(),db.from('observation_photos').select('*').eq('observation_id',id).order('created_at'),db.from('corrective_actions').select('*,author:profiles!corrective_actions_created_by_fkey(name)').eq('observation_id',id).order('created_at')]);if(!viewCurrent())return;if(oq.error||pq.error||aq.error)return error(oq.error||pq.error||aq.error);const o=oq.data,project=state.projects.find(p=>p.id===o.project_id)||{},photos=await Promise.all((pq.data||[]).map(async p=>{const url=await signedDisplayImage('observation-photos',p.path,3600);if(!url)throw Error(tr('An evidence photo could not be loaded. Please reopen the report to retry.','No se pudo cargar una foto de evidencia. Vuelva a abrir el reporte para reintentar.'));return {...p,url}}));const before=photos.filter(p=>p.kind==='before'),after=photos.filter(p=>p.kind==='after'),actions=aq.data||[],num='GES-OBS-'+String(o.id).slice(0,8).toUpperCase();if(!viewCurrent())return;frame(`<article data-ge-report-date="${esc(o.created_at)}" class="report professional-report print-report observation-print-report"><div class="print-report-watermark"><img src="/ge-logo.png"></div><header class="print-report-header"><img src="/ge-logo.png" alt="G&E"><div><small>G&E FLORIDA CONTRACTORS</small><h1>${tr('SAFETY OBSERVATION REPORT','REPORTE DE OBSERVACIÓN DE SAFETY')}</h1><p>G&E Safety Department</p></div><div class="print-report-number"><b>${num}</b><span>${esc(fmt(o.created_at))}</span></div></header><div class="print-report-meta"><div><span>${tr('PROJECT / JOBSITE','PROYECTO / JOBSITE')}</span><b>${esc(project.name||'—')}</b></div><div><span>${tr('GENERAL CONTRACTOR','CONTRATISTA GENERAL')}</span><b>${esc(project.general_contractor||'—')}</b></div><div><span>${tr('AREA / FLOOR','ÁREA / PISO')}</span><b>${esc(o.area||'—')}</b></div><div><span>${tr('CATEGORY','CATEGORÍA')}</span><b>${esc(o.category||'—')}</b></div><div><span>${tr('PRIORITY','PRIORIDAD')}</span><b class="report-priority ${esc(o.priority)}">${esc(o.priority.toUpperCase())}</b></div><div><span>${tr('DUE DATE','FECHA LÍMITE')}</span><b>${esc(o.due_date||'—')}</b></div><div><span>${tr('STATUS','ESTADO')}</span><b>${esc(o.status.replaceAll('_',' ').toUpperCase())}</b></div></div><section class="print-report-block"><h2>${tr('OBSERVATION / HAZARD DESCRIPTION','OBSERVACIÓN / DESCRIPCIÓN DEL PELIGRO')}</h2><p>${esc(o.description)}</p></section><section class="print-report-people"><div><span>${tr('REPORTED BY','REPORTADO POR')}</span><b>${esc(o.creator?.name||o.creator?.email||'—')}</b></div><div><span>${tr('ASSIGNED PERSON','PERSONA ASIGNADA')}</span><b>${esc(o.assignee?.name||o.assignee?.email||'—')}</b></div><div><span>FOREMAN</span><b>${esc(o.foreman?.name||o.foreman?.email||'—')}</b></div><div><span>JOBSITE SAFETY</span><b>${esc(o.jobsite_safety?.name||o.jobsite_safety?.email||'—')}</b></div></section><section class="print-report-block"><h2>${tr('CORRECTIVE ACTION HISTORY','HISTORIAL DE ACCIONES CORRECTIVAS')}</h2>${o.approvals?.proposed_corrective_action?`<p><b>${tr('PROPOSED CORRECTIVE ACTION','ACCIÓN CORRECTIVA PROPUESTA')}</b><br>${esc(o.approvals.proposed_corrective_action)}</p>`:''}${actions.length?actions.map((a,i)=>`<div class="report-action-line"><b>#${i+1}</b><div><p>${esc(a.comment)}</p><small>${esc(a.author?.name||'—')} · ${esc(fmt(a.created_at))}</small>${reportSignaturesReport('correction',a.approvals,tr)}</div></div>`).join(''):`<p>${tr('No corrective action documented yet.','Aún no hay acción correctiva documentada.')}</p>`}</section><section class="print-report-block"><h2>${tr('PHOTO EVIDENCE','EVIDENCIA FOTOGRÁFICA')}</h2><div class="report-photo-columns"><div><h3>${tr('BEFORE / HAZARD','ANTES / PELIGRO')}</h3><div class="report-photo-grid">${before.length?before.map(p=>`<figure><img src="${p.url}"><figcaption>${esc(fmt(p.created_at))}</figcaption></figure>`).join(''):`<p>—</p>`}</div></div><div><h3>${tr('AFTER / CORRECTION','DESPUÉS / CORRECCIÓN')}</h3><div class="report-photo-grid">${after.length?after.map(p=>`<figure><img src="${p.url}"><figcaption>${esc(fmt(p.created_at))}</figcaption></figure>`).join(''):`<p>—</p>`}</div></div></div></section><div class="print-report-closeout"><div><span>${tr('FINAL STATUS','ESTADO FINAL')}</span><strong>${esc(o.status.replaceAll('_',' ').toUpperCase())}</strong></div><div><span>${tr('CLOSED','CERRADO')}</span><strong>${o.closed_at?esc(fmt(o.closed_at)):tr('Pending','Pendiente')}</strong></div></div>${reportSignaturesReport('observation',o.approvals||{safety:{name:o.jobsite_safety?.name||o.creator?.name},foreman:{name:o.foreman?.name}},tr)}<footer class="print-report-footer"><span>G&E SAFETY DEPARTMENT</span><b>Safety Today · A Safer Tomorrow</b><span>${num}</span></footer><div class="no-print report-print-actions"><button class="secondary" id="report-back">← ${tr('Back to Reports','Volver a Reportes')}</button></div></article>`);document.querySelector('#report-back').onclick=()=>navigate('reportCenter')}

async function openDailyReport(){
 const current=captureView(),id='daily-'+localDateKey();
 const removal=await db.from('report_center_trash').select('state')
  .eq('project_id',state.project).eq('report_kind','daily').eq('report_id',id).maybeSingle();
 if(!current())return;
 if(removal.error)throw removal.error;
 if(['trashed','permanent'].includes(removal.data?.state)){
  frame(`<section class="card"><p>${tr('This daily report was removed.','Este reporte diario fue eliminado.')}</p><button type="button" id="back-to-reports">${tr('Report Center','Centro de Reportes')}</button></section>`);
  document.querySelector('#back-to-reports').onclick=()=>navigate('reportCenter');
  return;
 }
 return report();
}

async function report(){const viewCurrent=captureView();const now=new Date(),dayKey=localDateKey(now),rows=state.observations.filter(o=>o.project_id===state.project&&localDateKey(o.created_at)===dayKey),project=state.projects.find(p=>p.id===state.project)||{},dateText=new Intl.DateTimeFormat(state.lang==='es'?'es-US':'en-US',{weekday:'long',year:'numeric',month:'long',day:'numeric'}).format(now),timeText=new Intl.DateTimeFormat(state.lang==='es'?'es-US':'en-US',{hour:'numeric',minute:'2-digit',second:'2-digit',timeZoneName:'short'}).format(now),high=rows.filter(o=>o.priority==='high').length,medium=rows.filter(o=>o.priority==='medium').length,low=rows.filter(o=>o.priority==='low').length,open=rows.filter(o=>o.status==='open').length,pending=rows.filter(o=>o.status==='pending_verification').length,closed=rows.filter(o=>o.status==='closed').length;frame(`<div class="no-print report-actions"><button class="secondary" id="back">← ${tr('Back','Atrás')}</button></div><article data-ge-report-date="${esc(dayKey)}" class="report professional-report"><header class="report-header"><img src="/ge-logo.png" alt="G&E Florida Contractors"><div class="report-title"><span>G&E FLORIDA CONTRACTORS</span><h1>${tr('Daily Safety Report','Reporte diario de seguridad')}</h1><p>G&E Safety Department</p></div><div class="report-number"><small>${tr('REPORT DATE','FECHA DEL REPORTE')}</small><strong>${esc(dayKey)}</strong></div></header><section class="report-info"><div><small>${tr('PROJECT / JOBSITE','PROYECTO / JOBSITE')}</small><strong>${esc(project.name||'—')}</strong></div><div><small>${tr('GENERAL CONTRACTOR','CONTRATISTA GENERAL')}</small><strong>${esc(project.general_contractor||'—')}</strong></div><div><small>${tr('JOBSITE ADDRESS','DIRECCIÓN DEL JOBSITE')}</small><strong>${esc(project.address||'—')}</strong></div><div><small>${tr('PREPARED BY','PREPARADO POR')}</small><strong>${esc(state.profile.name||state.profile.email||'—')}</strong></div><div><small>${tr('DATE','FECHA')}</small><strong>${esc(dateText)}</strong></div><div><small>${tr('TIME','HORA')}</small><strong>${esc(timeText)}</strong></div></section><section class="report-summary"><div><strong>${rows.length}</strong><span>${tr('Total Observations','Observaciones totales')}</span></div><div><strong>${open}</strong><span>${tr('Open','Abiertas')}</span></div><div><strong>${pending}</strong><span>${tr('In Progress','En proceso')}</span></div><div><strong>${closed}</strong><span>${tr('Closed','Cerradas')}</span></div></section><section class="priority-summary"><span class="priority-high">${tr('High','Alta')}: <strong>${high}</strong></span><span class="priority-medium">${tr('Medium','Media')}: <strong>${medium}</strong></span><span class="priority-low">${tr('Low','Baja')}: <strong>${low}</strong></span></section><div id="report-rows" class="professional-report-rows"></div><section data-aggregate-signatures>${reportSignaturesReport('daily',null,tr)}</section><footer class="report-footer"><div><strong>G&E Safety Department</strong><br><span>${tr('Safety Today. A Safer Tomorrow.','Seguridad hoy. Un mañana más seguro.')}</span></div><div>${tr('Generated','Generado')}: ${esc(dateText)} · ${esc(timeText)}</div></footer></article>`);document.querySelector('#back').onclick=back;const box=document.querySelector('#report-rows'),reportDocument=document.querySelector('article.report');reportDocument.dataset.loading='true';if(!rows.length){box.innerHTML=`<div class="report-empty">${tr('No safety observations were recorded for this project today.','No se registraron observaciones de seguridad para este proyecto hoy.')}</div>`;reportDocument.dataset.loading='false';await attachAggregateSignatures({report:reportDocument,kind:'daily',snapshot:{dayKey,rows},db,state,tr,isCurrent:viewCurrent,enableAutoDraft,clearDraft,confirmAction,error});return}try{const ids=rows.map(o=>o.id),allPhotos=[],allActions=[];for(let offset=0;offset<ids.length;offset+=200){const batch=ids.slice(offset,offset+200);const [photos,actions]=await Promise.all([db.from('observation_photos').select('*').in('observation_id',batch),db.from('corrective_actions').select('*, author:profiles!corrective_actions_created_by_fkey(name)').in('observation_id',batch).order('created_at')]);if(photos.error||actions.error)throw photos.error||actions.error;allPhotos.push(...(photos.data||[]));allActions.push(...(actions.data||[]))}const photosByObservation=new Map(),actionsByObservation=new Map();for(const photo of allPhotos){const group=photosByObservation.get(photo.observation_id)||[];group.push(photo);photosByObservation.set(photo.observation_id,group)}for(const action of allActions){const group=actionsByObservation.get(action.observation_id)||[];group.push(action);actionsByObservation.set(action.observation_id,group)}const signedByObservation=new Map();await Promise.all(allPhotos.map(async photo=>{const signed={...photo,url:(await photoUrl(photo.path)).data?.signedUrl},group=signedByObservation.get(photo.observation_id)||[];group.push(signed);signedByObservation.set(photo.observation_id,group)}));if(!viewCurrent())return;let i=0;for(const o of rows){i++;if(!viewCurrent())return;const p={data:photosByObservation.get(o.id)||[]},a={data:actionsByObservation.get(o.id)||[]},signed=signedByObservation.get(o.id)||[];const el=document.createElement('section');el.className='report-observation';el.innerHTML=`<div class="report-observation-head"><div><small>${tr('OBSERVATION','OBSERVACIÓN')} #${i}</small><h2>${esc(o.area)}</h2></div><div><span class="badge ${esc(o.priority)}">${esc(o.priority)}</span><span class="report-status">${esc(o.status.replaceAll('_',' '))}</span></div></div><div class="report-detail-grid"><p><small>${tr('CATEGORY','CATEGORÍA')}</small><strong>${esc(o.category)}</strong></p><p><small>${tr('REPORTED BY','REPORTADO POR')}</small><strong>${esc(o.creator?.name||'—')}</strong></p><p><small>${tr('ASSIGNED PERSON','PERSONA ASIGNADA')}</small><strong>${esc(o.assignee?.name||tr('Unassigned','Sin asignar'))}</strong></p><p><small>${tr('FOREMAN IN CHARGE','FOREMAN ENCARGADO')}</small><strong>${esc(o.foreman?.name||'—')}</strong></p><p><small>${tr('JOBSITE SAFETY','SAFETY DEL JOBSITE')}</small><strong>${esc(o.jobsite_safety?.name||'—')}</strong></p><p><small>${tr('DATE & TIME','FECHA Y HORA')}</small><strong>${esc(fmt(o.created_at))}</strong></p></div><div class="report-description"><small>${tr('OBSERVATION DETAILS','DETALLES DE LA OBSERVACIÓN')}</small><p>${esc(o.description)}</p></div>${signed.length?`<div class="report-photos">${signed.map(x=>`<figure><img src="${esc(x.url)}" alt="${esc(x.kind)}"><figcaption>${x.kind==='before'?tr('BEFORE / HAZARD','ANTES / PELIGRO'):tr('AFTER / CORRECTION','DESPUÉS / CORRECCIÓN')}</figcaption></figure>`).join('')}</div>`:''}${(a.data||[]).length?`<div class="report-corrections"><small>${tr('CORRECTIVE ACTION','ACCIÓN CORRECTIVA')}</small>${a.data.map(x=>`<p>${esc(x.comment)}<br><span>${esc(x.author?.name||'')} · ${esc(fmt(x.created_at))}</span></p>`).join('')}</div>`:''}`;if(!viewCurrent())return;box.append(el)}reportDocument.dataset.loading='false';await attachAggregateSignatures({report:reportDocument,kind:'daily',snapshot:{dayKey,rows,photos:allPhotos,actions:allActions},db,state,tr,isCurrent:viewCurrent,enableAutoDraft,clearDraft,confirmAction,error})}catch(err){reportDocument.dataset.loading='error';throw err}if(!viewCurrent())return;}
const safetyTools=createSafetyTools({db,state,tr,frame,navigate,captureView,error,confirmAction,enableAutoDraft,draftFilesFor,safetyNotesDraftPhotos,clearDraft,normalizeReportImage,signedDisplayImage,toolboxDraftEvidence,toolboxDraftPhotos,saveToolboxCloud,toolboxWeather:()=>captureToolboxWeather(state.projects.find(p=>p.id===state.project)),onAdminRestricted:()=>confirmAction(adminOnlyAccessMessage(tr),'error')});
window.addEventListener('popstate',e=>restoreProjectHistory(e.state));

// The compact flow is deliberately separate from the existing Safety Orientation registry.
async function quickSafetyOrientation(){
 const viewCurrent=captureView(),projectId=state.project,userId=state.profile.id,project=state.projects.find(p=>p.id===projectId)||{},canRegister=['admin','safety_director','safety','supervisor'].includes(state.profile.role)&&!!projectId;
 if(!canRegister){frame(`<section class="card"><h1>${tr('Quick Safety Orientation','Rápida Safety Orientación')}</h1><p>${tr('This registration is available to Admin, Safety Director, Safety and Supervisors. Select a jobsite first.','Este registro está disponible para Admin, Safety Director, Safety y Supervisores. Seleccione un jobsite primero.')}</p><button type="button" class="secondary" id="quick-orientation-back">← ${tr('Team Field','Team Field')}</button></section>`);document.querySelector('#quick-orientation-back').onclick=()=>navigate('team');return}
 frame(quickSafetyOrientationForm({tr,esc,project,profile:state.profile}));
 document.querySelector('#quick-orientation-back').onclick=()=>navigate('team');
 const form=document.querySelector('#quick-orientation-form'),facePreview=document.querySelector('#quick-face-preview');let facePhoto=null;
 mountReportSignatures(form,'orientation',tr);
 const syncEmployeeSignatureName=attachQuickEmployeeSignatureName(form);
 attachQuickCustomTrade(form);
 const safetyName=quickSafetyAccountName(state.profile,state.session?.user?.email||''),safetyNameField=form.elements.namedItem('jha_safety_name'),safetyNameLabel=safetyNameField?.closest('label');
 if(safetyNameField&&safetyNameLabel){const identity=document.createElement('div'),caption=document.createElement('span'),name=document.createElement('strong'),hidden=document.createElement('input');identity.className='quick-safety-signer';caption.textContent=tr('Safety signing as','Safety firma como');name.textContent=safetyName||tr('Account name unavailable','Nombre de cuenta no disponible');hidden.type='hidden';hidden.name='jha_safety_name';hidden.value=safetyName;identity.append(caption,name,hidden);safetyNameLabel.replaceWith(identity)}
 const employeeNameField=form.elements.namedItem('jha_employee_name'),employeeNameLabel=employeeNameField?.closest('label');if(employeeNameLabel&&employeeNameLabel.firstChild?.nodeType===3)employeeNameLabel.firstChild.textContent=tr('Employee','Empleado')
 const paintFacePhoto=()=>{facePreview.innerHTML=facePhoto?`<div class="quick-face-photo"><img src="${esc(facePhoto.preview)}" alt="${esc(tr('Employee Face ID','Foto del rostro del empleado'))}"><button type="button" class="secondary" id="quick-face-remove">${tr('Remove photo','Quitar foto')}</button></div>`:`<span>${tr('Employee Face ID photo required','Se requiere foto del rostro del empleado')}</span>`;const remove=facePreview.querySelector('#quick-face-remove');if(remove)remove.onclick=()=>{if(facePhoto)URL.revokeObjectURL(facePhoto.preview);facePhoto=null;paintFacePhoto()};};
 const selectFacePhoto=event=>{
  const file=event.target.files?.[0];event.target.value='';if(!file)return;
  if(!file.size)return error(tr('Choose a supported employee face photo of 10 MB or less.','Seleccione una foto del rostro compatible de 10 MB o menos.'));
  if(facePhoto)URL.revokeObjectURL(facePhoto.preview);facePhoto={file,preview:URL.createObjectURL(file)};paintFacePhoto();
 };
 for(const selector of ['#quick-face-camera','#quick-face-gallery']){const input=form.querySelector(selector);if(input)input.onchange=selectFacePhoto}
 paintFacePhoto();
 attachQuickHazardSelection(form,tr);
 const recent=document.querySelector('#quick-orientation-recent'),history=await db.from('quick_safety_orientations').select('id,employee_name,sticker_number,employee_trade,created_at').eq('project_id',projectId).eq('status','final').order('created_at',{ascending:false}).limit(20);
 if(!viewCurrent())return;
 recent.innerHTML=history.error?`<p>${tr('Recent reports could not be loaded.','No se pudieron cargar los reportes recientes.')}</p>`:(history.data||[]).length?(history.data||[]).map(row=>`<button type="button" class="quick-recent-record" data-quick-record="${esc(row.id)}"><b>${esc(row.employee_name)}</b><span>${esc(row.sticker_number)} · ${esc(row.employee_trade)}</span><small>${esc(fmt(row.created_at))}</small></button>`).join(''):`<p>${tr('No quick orientations have been saved for this project yet.','Todavía no hay orientaciones rápidas guardadas para este proyecto.')}</p>`;
 recent.querySelectorAll('[data-quick-record]').forEach(button=>button.onclick=()=>navigate('quickOrientationReport',button.dataset.quickRecord));
 form.onsubmit=async event=>{
  event.preventDefault();if(form.dataset.submitting==='true')return;syncEmployeeSignatureName();const button=form.querySelector('[type="submit"]'),data=new FormData(form),approvals=reportApprovals('orientation',data),selected=QUICK_ORIENTATION_HAZARDS.filter(h=>data.getAll('hazards').includes(h.key));
  if(!selected.length)return error(tr('Select at least one jobsite hazard discussed with the employee.','Seleccione al menos un riesgo del jobsite que revisó con el empleado.'));
  if(!data.get('acknowledged'))return error(tr('The employee acknowledgment is required before saving.','Se requiere el reconocimiento del empleado antes de guardar.'));
  if(!approvals.safety.name.trim()||!approvals.safety.strokes.length||!approvals.employee.name.trim()||!approvals.employee.strokes.length)return error(tr('Enter both names and collect both signatures before saving.','Ingrese ambos nombres y registre ambas firmas antes de guardar.'));
  if(!facePhoto)return error(tr('Take or select the employee face photo before saving the orientation.','Tome o seleccione la foto del rostro del empleado antes de guardar la orientación.'));
  const employeeName=String(data.get('employee_name')||'').trim(),sticker=String(data.get('sticker_number')||'').trim().toUpperCase(),trade=String(data.get('employee_trade')||'').trim()==='__custom__'?String(data.get('employee_custom_trade')||'').trim():String(data.get('employee_trade')||'').trim(),company=String(data.get('employee_company')||'').trim(),employeePhone=String(data.get('employee_phone')||'').trim(),emergencyContact=String(data.get('emergency_contact')||'').trim();if(!employeeName||!sticker||!trade||!company)return error(tr('Complete all employee information before saving.','Complete toda la información del empleado antes de guardar.'));
  form.dataset.submitting='true';button.disabled=true;let recordId=null;const uploaded=[];
  try{
   // Detect existing issued stickers before creating a new record. Keep both
   // registries intact and never silently assign a sticker to another employee.
   const [existingQuick,existingTraditional]=await Promise.all([
    db.from('quick_safety_orientations').select('id').eq('project_id',projectId).eq('sticker_number',sticker).eq('status','final').limit(1),
    db.from('safety_orientations').select('id').eq('project_id',projectId).eq('sticker_number',sticker).limit(1)
   ]);
   if(existingQuick.error||existingTraditional.error)throw existingQuick.error||existingTraditional.error;
   if(existingQuick.data?.length||existingTraditional.data?.length)throw new Error(tr('This sticker is already registered for this jobsite. Open Sticker Number Verify to view the existing orientation.','Este sticker ya está registrado en este jobsite. Abra Sticker Number Verify para consultar la orientación existente.'));
   const inserted=await db.from('quick_safety_orientations').insert({project_id:projectId,created_by:userId,employee_name:employeeName,sticker_number:sticker,employee_trade:trade,employee_company:company,employee_phone:employeePhone||null,emergency_contact:emergencyContact||null,orientation_at:new Date().toISOString(),hazards:selected.map(h=>({key:h.key,label:tr(h.en,h.es),control:tr(h.controlEn,h.controlEs)})),acknowledged:true,acknowledgment_text:tr(QUICK_ORIENTATION_ACK.en,QUICK_ORIENTATION_ACK.es),approvals,status:'draft'}).select('id').single();if(inserted.error)throw inserted.error;recordId=inserted.data.id;
   const normalizedFace=await normalizeReportImage(facePhoto.file);
   if(!normalizedFace?.size||normalizedFace.size>10485760)throw Error(tr('The employee face photo must be 10 MB or less after processing.','La foto del rostro debe pesar 10 MB o menos después del procesamiento.'));
   const faceExt=(normalizedFace.name.split('.').pop()||'jpg').toLowerCase().replace(/[^a-z0-9]/g,'')||'jpg';
   const facePath=`${projectId}/${userId}/${recordId}/face-${crypto.randomUUID()}.${faceExt}`;
   const faceUpload=await db.storage.from('quick-orientation-photos').upload(facePath,normalizedFace,{contentType:normalizedFace.type||'image/jpeg',upsert:false});
   if(faceUpload.error)throw faceUpload.error;uploaded.push(facePath);
   const completed=await db.from('quick_safety_orientations').update({photo_paths:[],face_photo_path:facePath,status:'final',updated_at:new Date().toISOString()}).eq('id',recordId).eq('status','draft').select('id').single();if(completed.error)throw completed.error;
   await clearDraft('quick_orientation',recordId,form).catch(()=>{});savedAction(tr('Quick Safety Orientation saved. Final report created.','Rápida Safety Orientación guardada. Reporte final creado.'));if(facePhoto){URL.revokeObjectURL(facePhoto.preview);facePhoto=null}navigate('quickOrientationReport',recordId)
  }catch(err){if(uploaded.length)await db.storage.from('quick-orientation-photos').remove(uploaded).catch(()=>{});if(recordId)await db.from('quick_safety_orientations').delete().eq('id',recordId).eq('status','draft');error(err)}finally{delete form.dataset.submitting;if(button.isConnected)button.disabled=false}
 };
}

async function quickSafetyOrientationReportView(id){
 const viewCurrent=captureView(),projectId=state.project;if(!id){navigate('quickOrientation');return}
 const query=await db.from('quick_safety_orientations').select('*').eq('id',id).eq('project_id',projectId).eq('status','final').single();if(!viewCurrent())return;if(query.error)return error(query.error);
 const record=query.data,project=state.projects.find(p=>p.id===projectId)||{};
 try{const photos=await Promise.all((record.photo_paths||[]).slice(0,4).map(async path=>{const url=await signedDisplayImage('quick-orientation-photos',path,3600);if(!url)throw Error(tr('A report photo could not be loaded. Reopen the report to try again.','No se pudo cargar una foto del reporte. Vuelva a abrirlo para intentar otra vez.'));return {path,url}}));if(!viewCurrent())return;
  // Face ID for new records; first saved photo for historical quick orientations.
  // Reuse an existing signed photo URL when the same image is already in evidence.
  const facePhotoPath=quickOrientationPrimaryPhotoPath(record);
  const facePhotoUrl=facePhotoPath?(photos.find(photo=>photo.path===facePhotoPath)?.url||await signedDisplayImage('quick-orientation-photos',facePhotoPath,3600)):'';
  if(!viewCurrent())return;
  if(facePhotoPath&&!facePhotoUrl)throw Error(tr('The employee photo could not be loaded. Please reopen the report to retry.','No se pudo cargar la foto del empleado. Vuelva a abrir el reporte para intentarlo otra vez.'));
  const approvalsMarkup=reportSignaturesReport('orientation',record.approvals,tr).replace('Assigned Safety','Safety Representative').replace('Safety asignado','Representante de Safety').replace('Employee / involved person','Employee').replace('Trabajador / persona involucrada','Empleado');const markup=quickSafetyOrientationReport(record,{tr,esc,fmt,project,photos,facePhotoUrl,signatureMarkup:approvalsMarkup});frame(`<div class="no-print report-actions"><button type="button" class="secondary" id="quick-report-back-top">← ${tr('Back','Atrás')}</button></div>${markup}`);const exported=document.querySelector('article.report');if(exported)exported.dataset.geReportDate=record.orientation_date||record.created_at;document.querySelector('#quick-report-back-top').onclick=()=>navigate('quickOrientation');document.querySelector('#quick-report-back').onclick=()=>navigate('quickOrientation')
 }catch(err){if(viewCurrent())error(err)}
}


db?.auth.onAuthStateChange((event,session)=>{
  // Startup already calls refresh. Token renewal and returning to the tab must
  // not fetch the dashboard again or replace a form the user is completing.
  if(event==='INITIAL_SESSION')return;
  if((event==='TOKEN_REFRESHED'||event==='SIGNED_IN')&&session?.user?.id===state.session?.user?.id){
    state.session=session;return;
  }
  if(event==='PASSWORD_RECOVERY')state.page='setPassword';
  setTimeout(()=>{
    if(state.session&&!history.state?.geSafety)history.replaceState({geSafety:true,page:state.page,detail:state.detail,projectId:state.project},'',location.href);
    refresh();
  },0);
});if(!geOnePhoneDevice())refresh();
