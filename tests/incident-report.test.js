import {JSDOM} from 'jsdom';
import {MEDICAL_DECLINE,MEDICAL_DECLINE_MODE,MEDICAL_DECLINE_STATEMENT,medicalAttentionDeclineFields,medicalAttentionDeclinePayload} from '../src/medical-attention-decline.js';
import {reportApprovals,reportSignaturesReport} from '../src/report-signatures.js';
import {test} from 'node:test';import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';import vm from 'node:vm';import {parseAst} from 'rollup/parseAst';
import {ACCIDENT_MECHANISMS,attachIncidentOptions} from '../src/incident-options.js';
import {orientationSnapshot} from '../src/incident-employee.js';
import {renderIncidentReport} from '../src/incident-report-template.js';
const tr=(en,es)=>en,esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
test('accident mechanisms have unique stable values and bilingual labels',()=>{assert.equal(ACCIDENT_MECHANISMS.length,24);assert.equal(new Set(ACCIDENT_MECHANISMS.map(x=>x[0])).size,24);assert.ok(ACCIDENT_MECHANISMS.every(x=>x.every(Boolean)))});
test('Near Miss controls follow restored classification without clearing fields',()=>{
 const type={value:'near_miss'},potential={hidden:true},label={},buttons=['injury','near_miss'].map(value=>({dataset:{eventMode:value},setAttribute(k,v){this[k]=v}}));let update;
 const form={elements:{namedItem:()=>type},querySelectorAll:()=>buttons,querySelector:s=>s==='[data-near-miss]'?potential:label,addEventListener(_,f){update=f}};
 attachIncidentOptions(form,tr);assert.equal(potential.hidden,false);assert.equal(label.textContent,'Potential severity');assert.equal(buttons[1]['aria-pressed'],'true');type.value='injury';update();assert.equal(potential.hidden,true);assert.equal(label.textContent,'Severity');type.value='near_miss';update();assert.equal(potential.hidden,false);
});
test('Near Miss report preserves mechanism, captions and retained investigation fields without retired consequences',()=>{
 const html=renderIncidentReport({incident_type:'near_miss',employee_name:'Ana Ruiz',employee_job_title:'Foreperson',accident_mechanism:'falling_object',potential_outcome:'Could strike a worker',severity:'serious',report_number:'NM-42',project:{name:'Job',address:'Miami'},witnesses:[{name:'Witness',statement:'Saw the object'}],corrective_actions:'Secure materials',supervisor_name:'Foreman'},[{url:'blob:photo',caption:'<unsafe & object>'}],{tr,esc,fmt:x=>x||''});
 for(const text of ['Near Miss Report By G&amp;E','Falling object','Saw the object','Secure materials','Foreman','&lt;unsafe &amp; object&gt;'])assert.ok(html.includes(text),text);
 assert.match(html,/<strong class="ir-person-name">Ana Ruiz<\/strong>/);
 assert.match(html,/Job Title \/ Trade · Foreperson/);
 assert.ok(html.includes('data-incident-type="near_miss"'));assert.ok(!html.includes('<unsafe'));assert.ok(!html.includes('Could strike a worker'));
 const headings=[...html.matchAll(/<h2><span>(\d+)<\/span>/g)].map(x=>Number(x[1]));assert.deepEqual(headings,Array.from({length:headings.length},(_,i)=>i+1));
});
test('legacy accident records render in Spanish without new fields',()=>{
 const html=renderIncidentReport({incident_type:'injury',report_number:'IR-old',witnesses:[]},[],{tr:(_,es)=>es,esc,fmt:()=>''});assert.ok(html.includes('Reporte de Incidente / Accidente By G&amp;E'));assert.ok(html.includes('Sin especificar'));assert.ok(!html.includes('undefined'));
});
const source=readFileSync(new URL('../src/main.js',import.meta.url),'utf8'),ast=parseAst(source),node=ast.body.find(n=>n.type==='FunctionDeclaration'&&n.id.name==='incidentReportForm'),formSource=source.slice(node.start,node.end);
function setup(extra={},cleanupFails=false,{photos={},normalize=async file=>file,detail=null,finalResult={data:{id:'new-report',status:'final'}},savedStatus='draft'}={}){
 let markup;const writes=[],errors=[],button={disabled:false},form={dataset:{},querySelector:()=>button},warning={};
 const values={incident_type:'near_miss',accident_mechanism:'falling_object',potential_outcome:'Could strike someone',severity:'serious',incident_at:'2026-12-07T14:00',exact_location:'Level 2',what_happened:'Fell onto a barricaded area',...extra};
 const db={from(table){
  let operation;
  const q={
   insert(payload){operation='insert';writes.push({table,payload});return q},
   update(payload){operation='update';writes.push({table,update:payload});return q},
   eq(){return q},
   delete(){operation='delete';writes.push({table,delete:true});return q},
   select(){return q},
   single:async()=>({data:{id:'new-report'},error:null}),
   maybeSingle:async()=>operation==='update'?finalResult:
    operation==='delete'?{data:savedStatus==='draft'?{id:'new-report'}:null}:{data:{status:savedStatus}},
   then(resolve,reject){return Promise.resolve({error:null}).then(resolve,reject)}
  };
  return q;
 },storage:{from:bucket=>({upload:async(path,file)=>{writes.push({bucket,path,file});return {}},
  remove:async paths=>{writes.push({bucket,removed:paths});return {}}})}};
 const context=vm.createContext({url:'https://example.supabase.co',key:'test-key',reportApprovals,reportSignaturesReport,mountReportSignatures(){},attachAggregateSignatures:async()=>{},enableAutoDraft(){},clearDraft(){},confirmAction(){},MEDICAL_DECLINE,MEDICAL_DECLINE_MODE,medicalAttentionDeclineFields,medicalAttentionDeclinePayload,state:{detail,project:'job',profile:{id:'owner',name:'Safety'},projects:[{id:'job'}]},captureView:()=>()=>true,frame(html){markup=html},tr,esc,db,document:{querySelector:s=>s==='#severe-warning'?warning:form},attachIncidentOptions(){},attachIncidentEmployee(){},attachIncidentAI(){},signedDisplayImage(){},orientationSnapshot,ACCIDENT_MECHANISMS,FormData:class{get(name){return values[name]||''}},draftFilesFor:async(_form,_type,_key,name)=>photos[name]||[],normalizeIncidentPhoto:normalize,localDateKey:()=> '20260930',crypto:{randomUUID:()=> 'abc123'},clearDraft:async()=>{if(cleanupFails)throw Error('Cleanup offline')},savedAction(){writes.push({saved:true})},navigate(){},error:err=>errors.push(err.message),console:{warn(){}}});
 vm.runInContext(formSource,context);context.incidentReportForm();return {writes,errors,form,markup,submit:()=>form.onsubmit({preventDefault(){}})};
}
test('Near Miss saves its mechanism with a separate report number and omits retired consequences',async()=>{const t=setup({near_miss_person_name:'  Ana Ruiz  ',near_miss_person_job_title:'  Foreperson  '});await t.submit();assert.deepEqual(t.errors,[]);const p=t.writes.find(x=>x.payload)?.payload;assert.equal(p.employee_name,'Ana Ruiz');assert.equal(p.employee_job_title,'Foreperson');assert.equal(p.incident_type,'near_miss');assert.equal(p.accident_mechanism,'falling_object');assert.equal(p.potential_outcome,null);assert.match(p.report_number,/^NM-/);assert.ok(t.writes.some(x=>x.update?.status==='final'))});
test('Near Miss with documented injury outcomes preserves draft and refuses conflicting classification',async()=>{const t=setup({amputation:'on'});await t.submit();assert.equal(t.writes.length,0);assert.equal(t.errors.length,1);assert.equal(t.form.dataset.submitting,undefined)});
test('saved final incident survives a later draft cleanup failure',async()=>{const t=setup({incident_type:'injury'},true);await t.submit();assert.deepEqual(t.errors,[]);assert.ok(t.writes.some(x=>x.update?.status==='final'));assert.ok(!t.writes.some(x=>x.delete))});

test('incident save retains the selected employee orientation snapshot',async()=>{const t=setup({employee_orientation_snapshot:JSON.stringify({sticker_number:'GE42',employee_name:'Worker',employee_position:'Carpenter',certificate_photo_paths:['certificate']})});await t.submit();assert.deepEqual(t.errors,[]);const snapshot=t.writes.find(x=>x.payload).payload.employee_orientation_snapshot;assert.equal(snapshot.sticker_number,'GE42');assert.deepEqual(snapshot.certificate_photo_paths,['certificate'])});


test('custom accident classification is offered without replacing historical event options',()=>{
 assert.ok(ACCIDENT_MECHANISMS.some(([value])=>value==='custom'));
 assert.ok(ACCIDENT_MECHANISMS.some(([value])=>value==='other'));
 assert.ok(formSource.includes('name="incident_type_custom"'));
 assert.ok(formSource.includes('name="medical_treatment_choice"'));
 assert.ok(!formSource.includes('name="date_hired"'));
 assert.ok(!formSource.includes('name="employee_statement"'));
});

for(const incidentType of ['injury','near_miss'])test(`incident evidence processes camera and gallery before finalizing ${incidentType}`,async()=>{
 const camera={name:'ipad.HEIC'},gallery={name:'gallery.png'};
 const jpeg={name:'ipad.jpg',type:'image/jpeg',size:20};
 const t=setup({incident_type:incidentType},false,{
  photos:{evidence:[gallery],camera_evidence:[camera]},
  normalize:async file=>file===camera?jpeg:gallery
 });
 await t.submit();
 assert.deepEqual(t.errors,[]);
 assert.deepEqual(t.writes.filter(write=>write.bucket==='incident-evidence').map(write=>write.file),[gallery,jpeg]);
 assert.equal(t.writes.filter(write=>write.table==='incident_report_photos').length,2);
 assert.equal(t.writes.findLast(write=>write.update)?.update.status,'final');
});

test('incident evidence processing failure leaves report uncreated and form retryable',async()=>{
 const t=setup({},false,{
  photos:{camera_evidence:[{name:'bad.heic'}]},
  normalize:async()=>{throw Error('Photo cannot be decoded')}
 });
 await t.submit();
 assert.deepEqual(t.errors,['Photo cannot be decoded']);
 assert.deepEqual(t.writes,[]);
 assert.equal(t.form.dataset.submitting,undefined);
});

test('incident evidence prefers local HEIC decoding and checks size after processing',async()=>{
 const normalizer=ast.body.find(node=>node.id?.name==='normalizeIncidentPhoto');
 const nativeCalls=[];
 const jpeg=new File(['converted'],'camera.jpg',{type:'image/jpeg'});
 const context=vm.createContext({
  tr,File,normalizeEvidencePhoto:async file=>file,
  async nativeJhaHeicToJpeg(file){nativeCalls.push(file.name);return jpeg},
  normalizeJhaPhoto:async(file,{normalize})=>normalize(file),
  ensureHeicConverter:async()=>{throw Error('External converter unavailable')}
 });
 const shared=ast.body.find(node=>node.id?.name==='normalizeReportImage');
 vm.runInContext(source.slice(shared.start,shared.end),context);
 vm.runInContext(source.slice(normalizer.start,normalizer.end),context);
 const camera=new File([new Uint8Array(11*1024*1024)],'camera.HEIC');
 assert.equal(await context.normalizeIncidentPhoto(camera),jpeg);
 assert.deepEqual(nativeCalls,['camera.HEIC']);
});

const declineInput={
 incident_at:'2026-12-07T14:00',exact_location:'Level 2',what_happened:'Reported wrist pain',
 medical_treatment_custom:'Evaluation at the clinic',decline_confirmed:'on',
 jha_employee_name:'Test Employee',jha_employee_signature:'[[[0.1,0.2],[0.3,0.5]]]',
 jha_safety_name:'Test Safety',jha_safety_signature:'[[[0.2,0.3],[0.4,0.6]]]',
};
const portrait=new File(['photo'],'worker.jpg',{type:'image/jpeg'});

test('medical decline saves its own classification, exactly two signatures and the photo, and renders a dedicated report',async()=>{
 const t=setup(declineInput,false,{detail:MEDICAL_DECLINE_MODE,photos:{camera_evidence:[portrait]}});
 await t.submit();
 assert.deepEqual(t.errors,[]);
 const record=t.writes.find(x=>x.table==='incident_reports'&&x.payload).payload;
 assert.equal(record.incident_type,'custom');
 assert.equal(record.incident_type_custom,MEDICAL_DECLINE);
 assert.match(record.report_number,/^DMA-/);
 assert.equal(record.employee_name,'Test Employee');
 assert.deepEqual(Object.keys(record.approvals),['employee','safety']);
 assert.equal(record.employee_statement,MEDICAL_DECLINE_STATEMENT);
 assert.deepEqual(t.writes.filter(x=>x.bucket==='incident-evidence').map(x=>x.file),[portrait]);
 assert.ok(t.writes.findIndex(x=>x.table==='incident_report_photos')<t.writes.findIndex(x=>x.update?.status==='final'));

 const html=renderIncidentReport({...record,project:{name:'GE Test'}},[{url:'blob:portrait'}],{tr,esc});
 const {document}=new JSDOM(html).window;
 assert.equal(document.querySelector('header img').getAttribute('src'),'/ge-logo.png');
 assert.equal(document.querySelector('h1').textContent,MEDICAL_DECLINE);
 assert.equal(document.querySelector('.ir-photos img').getAttribute('src'),'blob:portrait');
 const signatures=[...document.querySelectorAll('.jha-report-signature[data-signature-strokes]')];
 assert.deepEqual(signatures.map(img=>img.parentElement.querySelector('strong').textContent),['Test Employee','Test Safety']);
 assert.match(document.body.textContent,/Evaluation at the clinic/);
 assert.doesNotMatch(document.body.textContent,/Investigation closeout|Severity/);
});

test('medical decline blocks finalization without a photo, acknowledgment or either required signature',async()=>{
 for(const [fields,photos,expected] of [
  [declineInput,{},/photo/],
  [{...declineInput,decline_confirmed:''},{evidence:[portrait]},/confirm/],
  [{...declineInput,jha_employee_signature:'[]'},{evidence:[portrait]},/signature/],
  [{...declineInput,jha_safety_signature:'[]'},{evidence:[portrait]},/Safety representative/],
  [{...declineInput,jha_safety_name:' '},{evidence:[portrait]},/Safety representative/],
 ]){
  const t=setup(fields,false,{detail:MEDICAL_DECLINE_MODE,photos});
  await t.submit();
  assert.equal(t.writes.length,0);
  assert.match(t.errors[0],expected);
 }
});

test('Near Miss shows only essential fields and excludes accident-only draft values from submission',()=>{
 const t=setup();
 const dom=new JSDOM(t.markup);
 try{
  const {document,FormData,Event}=dom.window;
  const form=document.querySelector('form');
  attachIncidentOptions(form,tr);
  form.elements.employee_name.value='Incident draft employee';
  form.elements.medical_treatment_choice.value='custom';
  form.elements.medical_treatment_custom.required=true;
  form.elements.incident_type.value='near_miss';
  form.elements.incident_type.dispatchEvent(new Event('change',{bubbles:true}));
  assert.equal(document.querySelector('h1').textContent,'Near Miss / Close Call');
  assert.equal(form.querySelector('details[data-incident-witnesses]').open,false);
  assert.ok(form.elements.exact_location.required);
  assert.ok(form.elements.what_happened.required);
  assert.equal(form.elements.medical_treatment_custom.willValidate,false);
  form.elements.near_miss_person_name.value='Ana Ruiz';
  form.elements.near_miss_person_job_title.value='Foreperson';
  const data=new FormData(form);
  assert.equal(data.get('near_miss_person_name'),'Ana Ruiz');
  assert.equal(data.get('near_miss_person_job_title'),'Foreperson');
  assert.equal(data.get('incident_type'),'near_miss');
  assert.equal(data.get('employee_name'),null);
  assert.equal(data.get('medical_treatment_choice'),null);
  assert.equal(data.get('w2_name'),'');
  form.elements.incident_type.value='injury';
  form.elements.incident_type.dispatchEvent(new Event('change',{bubbles:true}));
  assert.equal(document.querySelector('h1').textContent,'Create Incident / Accident Report');
  assert.equal(new FormData(form).get('employee_name'),'Incident draft employee');
  assert.equal(new FormData(form).get('near_miss_person_name'),null);
  assert.equal(form.querySelector('details[data-incident-witnesses]').open,true);
 }finally{dom.window.close()}
});

test('Near Miss with no optional information produces a compact PDF with logo and signatures',()=>{
 const html=renderIncidentReport({incident_type:'near_miss',project:{name:'Rivage'},report_number:'NM-25',
  incident_at:'2026-12-07T19:00:00Z',exact_location:'Level 2',what_happened:'A tool fell into a barricaded area.',
  approvals:{safety:{name:'Safety',strokes:[[[0.1,0.2],[0.3,0.4]]]},superintendent:{name:'Superintendent',strokes:[[[0.2,0.3],[0.4,0.5]]]}}},[],{tr,esc});
 const dom=new JSDOM(html);
 try{
  const {document}=dom.window;
  assert.equal(document.querySelector('header img').getAttribute('src'),'/ge-logo.png');
  assert.deepEqual([...document.querySelectorAll('section h2')].map(h=>h.textContent),['01Event details','02Signatures']);
  assert.equal(document.querySelectorAll('img[data-signature-strokes]').length,2);
  assert.match(document.body.textContent,/December 07, 2026 · 2:00 PM ET/);
 }finally{dom.window.close()}
});

test('Near Miss rejects missing event details before writing the report',async()=>{
 const t=setup({exact_location:'  '});
 await t.submit();
 assert.equal(t.writes.length,0);
 assert.match(t.errors[0],/exact location/);
});

test('a denied or empty final update never reports success and removes evidence after draft deletion',async()=>{
 for(const kind of ['injury','near_miss']){
  const t=setup({incident_type:kind},false,{photos:{evidence:[portrait]},finalResult:{data:null,error:null}});
  await t.submit();
  assert.match(t.errors[0],/could not be finalized/);
  assert.ok(!t.writes.some(write=>write.saved));
  const deleted=t.writes.findIndex(write=>write.delete);
  const removed=t.writes.findIndex(write=>write.removed);
  assert.ok(deleted>=0&&removed>deleted);
 }
});

test('an ambiguous response preserves evidence when the incident is confirmed finalized',async()=>{
 const t=setup({},false,{photos:{evidence:[portrait]},finalResult:{error:new Error('Network response lost')},savedStatus:'final'});
 await t.submit();
 assert.deepEqual(t.errors,[]);
 assert.ok(t.writes.some(write=>write.saved));
 assert.ok(!t.writes.some(write=>write.removed));
});

test('Incident / Accident records at most two witnesses even when given a third value',async()=>{
 const t=setup({incident_type:'injury',w1_name:'Alpha',w1_statement:'First statement',w2_name:'Beta',
  w2_statement:'Second statement',w3_name:'Third'});
 await t.submit();
 assert.deepEqual(t.errors,[]);
 const record=t.writes.find(x=>x.payload?.incident_type==='injury').payload;
 assert.deepEqual(Array.from(record.witnesses,x=>x.name),['Alpha','Beta']);
 const html=renderIncidentReport(record,[],{esc,tr});
 assert.match(html,/First statement/);
 assert.match(html,/Second statement/);
 assert.doesNotMatch(html,/>Third</);
});

test('Incident / Accident groups the inputs under exactly two witness headings',()=>{
 const dom=new JSDOM(setup({incident_type:'injury'}).markup);
 try{
  const groups=[...dom.window.document.querySelectorAll('.incident-witness')];
  assert.deepEqual(groups.map(group=>group.querySelector('legend').textContent),['Witness 1','Witness 2']);
  assert.deepEqual(groups.map(group=>[...group.querySelectorAll('input,textarea')].map(field=>field.name)),
   [['w1_name','w1_statement'],['w2_name','w2_statement']]);
 }finally{dom.window.close()}
});

test('Incident / Accident PDF renders at most two witness entries',()=>{
 const witnesses=Array.from({length:4},(_,i)=>({name:'Witness '+(i+1),statement:'Statement '+(i+1)}));
 const html=renderIncidentReport({incident_type:'injury',witnesses},[],{esc,tr});
 assert.match(html,/>Statement 2</);
 assert.doesNotMatch(html,/>Statement [34]</);
 assert.equal(witnesses.length,4);
});
