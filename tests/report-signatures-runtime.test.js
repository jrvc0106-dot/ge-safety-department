import {bindWoodControls,woodEvidence} from '../src/wood-controls.js';
import {COMPETENT_PERSON_TYPE,COMPETENT_PERSON_NAME} from '../src/competent-person.js';
import {RESHORING_TYPE,RESHORING_DEFINITION,reshoringChecklistHeading,reshoringForm,mf2ReshoringProject,renderWoodReshoring,reshoringItems,collectReshoring} from '../src/wood-reshoring.js';
import {HOTWORK_TYPE,hotworkFormMarkup,attachHotworkQuickReview,setHotworkPresentation,collectHotworkDetails,validateHotwork,renderHotworkReport} from '../src/hotwork-jobsite.js';
import {equipmentDateTimeInput,equipmentInspectionUtc,equipmentDay,equipmentReportDate} from '../src/equipment-datetime.js';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {readFileSync} from 'node:fs';
import {parseAst} from 'rollup/parseAst';
import vm from 'node:vm';
import {mountReportSignatures,reportApprovals,restoreReportSignatures,reportSignaturesReport} from '../src/report-signatures.js';
import {simplifyDisciplineForm,markDisciplineMissingFields} from '../src/discipline-ui.js';
import {attachDisciplineViolationControls,disciplineViolationForSave} from '../src/discipline-osha-reference.js';
const source=readFileSync(new URL('../src/main.js',import.meta.url),'utf8'),ast=parseAst(source);
const fn=name=>{const node=ast.body.find(n=>n.type==='FunctionDeclaration'&&n.id.name===name);return source.slice(node.start,node.end)};
for(const [name,kind,table] of [['equipmentInspection','equipment','equipment_inspections'],['equipmentInspection','wood_reshoring','equipment_inspections'],['discipline','discipline','safety_discipline'],['newObservation','observation','observations']])for(const cleanupFails of [false,true])test(`${kind}: saves names and signatures${cleanupFails?' despite draft cleanup failure':''}`,async()=>{
 const dom=new JSDOM('<main></main>');for(const key of ['document','Event','FormData'])globalThis[key]=key==='document'?dom.window.document:dom.window[key];
 dom.window.HTMLCanvasElement.prototype.getContext=()=>({clearRect(){},beginPath(){},moveTo(){},lineTo(){},stroke(){},arc(){},fill(){}});
 const writes=[],errors=[];const db={from(table){let payload;const q={select(){return q},eq(){return q},order(){return q},insert(p){payload=p;writes.push({table,payload});return q},update(){return q},delete(){writes.push({table,deleted:true});return q},single:async()=>({data:{id:'new-id'}}),maybeSingle:async()=>({data:{id:'new-id',status:'final'}}),then(resolve,reject){return Promise.resolve({data:payload?{id:'new-id'}:[],error:null}).then(resolve,reject)}};return q},storage:{from:()=>({remove:async()=>({})})}};
 const context=vm.createContext({bindWoodControls,woodEvidence,COMPETENT_PERSON_TYPE,COMPETENT_PERSON_NAME,reshoringChecklistHeading,reshoringForm,mf2ReshoringProject,renderWoodReshoring,reshoringItems,collectReshoring,RESHORING_TYPE,HOTWORK_TYPE,hotworkFormMarkup,attachHotworkQuickReview,setHotworkPresentation,collectHotworkDetails,validateHotwork,renderHotworkReport,captureJobsiteWeather:async()=>null,captureToolboxWeather:async()=>null,state:{project:'job-a',profile:{id:'owner',name:'Safety',role:'admin'},projects:[{id:'job-a',name:'Job A'}]},db,document,Event,FormData,File:dom.window.File,mountReportSignatures,reportApprovals,simplifyDisciplineForm,markDisciplineMissingFields,attachDisciplineViolationControls,disciplineViolationForSave,captureView:()=>()=>true,frame:html=>{document.querySelector('main').innerHTML=html;for(const f of document.forms)for(const el of f.elements)if(el.name&&!(el.name in f))Object.defineProperty(f,el.name,{value:f.elements.namedItem(el.name),configurable:true})},tr:x=>x,esc:x=>String(x??''),fmt:()=>'',error:e=>errors.push(e.message),equipmentDateTimeInput,equipmentInspectionUtc,equipmentDay,equipmentReportDate,equipmentInspectionTypes:{forklift:{name:'Forklift',ref:'Reference',items:['Pre-use check']},[RESHORING_TYPE]:RESHORING_DEFINITION},draftFilesFor:async(_form,type)=>type==='observation'?[new dom.window.File(['photo'],'photo.jpg',{type:'image/jpeg'})]:[],upload:async()=>({id:'photo',path:'photo.jpg'}),clearDraft:async()=>{if(cleanupFails)throw Error('Draft cleanup offline')},confirmAction(){},savedAction(){},navigate(){},back(){},load:async()=>{},render(){},localDateKey:()=> '2026-10-02',crypto:{randomUUID:()=> 'abc123'},console});
 vm.runInContext(fn(name),context);await context[name]();const form=document.querySelector('form');
 if(kind==='wood_reshoring'){
  form.elements.equipment_type.value=RESHORING_TYPE;
  form.elements.equipment_type.dispatchEvent(new Event('change',{bubbles:true}));
  for(const [name,value] of Object.entries({wr_frame:'A-1',wr_employer:'G&E',wr_engineering:'Approved Rev 1',wr_stage:'Before Additional Loading',wr_capacity:'Plan 1',wr_revision:'1',wr_level:'2',location:'Level 2'}))form.elements[name].value=value;
  for(let i=0;i<26;i++)form.elements.namedItem('check_'+i)[0].checked=true;
  form.elements.namedItem('overall_status')[0].checked=true;
  assert.equal(form.elements.jha_foreman_name.disabled,true);
  assert.equal(form.elements.jha_superintendent_name.disabled,false);
 }
 const roles=kind==='wood_reshoring'?['safety','superintendent']:kind==='discipline'?['safety','employee']:['safety','foreman'];const approvals=Object.fromEntries(roles.map(r=>[r,{name:'Edited '+r,strokes:[[[.1,.2],[.4,.5]]]}]));restoreReportSignatures(form,kind,approvals);
 if(form.elements.employee_name)form.elements.employee_name.value='Worker';if(form.elements.area)form.elements.area.value='Area';if(form.elements.description)form.elements.description.value='Unprotected opening';
 if(kind==='equipment'){form.elements.namedItem('check_0')[0].checked=true;form.elements.namedItem('overall_status')[0].checked=true;form.elements.namedItem('location').value='Area';form.elements.namedItem('equipment_name').value='Forklift'}
 await form.onsubmit({preventDefault(){},target:form});assert.deepEqual(errors,[]);const saved=writes.find(w=>w.table===table&&w.payload)?.payload;assert.ok(saved);assert.equal(saved.project_id,'job-a');if(kind==='wood_reshoring')assert.equal(saved.approvals.reshoring.frame,'A-1');assert.deepEqual(Object.fromEntries(roles.map(role=>[role,saved.approvals[role]])),approvals);assert.equal(writes.some(w=>w.deleted),false);dom.window.close();
});
for(const [name,kind,table] of [['equipmentInspectionReport','equipment','equipment_inspections'],['disciplineReport','discipline','safety_discipline'],['observationReport','observation','observations']])test(`${kind}: saved signatures appear in the actual PDF-ready report template`,async()=>{
 const roles=kind==='discipline'?['safety','employee']:['safety','foreman'];const approvals=Object.fromEntries(roles.map(role=>[role,{name:'Saved '+role,strokes:[[[.1,.2],[.3,.4]]]}]));
 const record={id:'record',project_id:'job',approvals,checklist:[],photos:[],created_at:'2026-10-02T12:00:00Z',incident_date:'2026-10-02T12:00:00Z',priority:'low',status:'open',description:'Description',overall_status:'approved',action_level:'coaching',employee_name:'Worker'};
 const dom=new JSDOM('<main></main>');let html='';const db={from(name){const q={select(){return q},eq(){return q},order(){return q},single:async()=>({data:record}),then(resolve,reject){return Promise.resolve({data:name===table?record:[]}).then(resolve,reject)}};return q}};
 const context=vm.createContext({bindWoodControls,woodEvidence,COMPETENT_PERSON_TYPE,reshoringForm,mf2ReshoringProject,renderWoodReshoring,reshoringItems,collectReshoring,RESHORING_TYPE,HOTWORK_TYPE,renderHotworkReport,db,state:{detail:'record',projects:[{id:'job',name:'Job'}],lang:'en'},document:dom.window.document,captureView:()=>()=>true,frame:value=>{html=value;dom.window.document.querySelector('main').innerHTML=value},reportSignaturesReport,tr:x=>x,esc:x=>String(x??''),fmt:x=>x,localDateKey:()=> '2026-10-02',equipmentReportDate,equipmentInspectionTypes:{},back(){},error:e=>{throw e},Intl});
 vm.runInContext(fn(name),context);await context[name]();for(const role of roles)assert.ok(html.includes('Saved '+role));assert.equal(dom.window.document.querySelectorAll('.report-signatures img').length,roles.length);dom.window.close();
});
