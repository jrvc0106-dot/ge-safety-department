import {test} from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {collectReshoring,renderWoodReshoring,reshoringForm,reshoringItems} from '../src/wood-reshoring.js';

const tr=english=>english;
const esc=value=>String(value??'').replace(/[&<>"]/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[char]));
const project={name:'Miramar Cove – MF-2'};
const signatures=Object.fromEntries(['safety','superintendent'].map(role=>[role,{name:role,strokes:[[[.1,.1],[.5,.5]]]}]));
const values={wr_frame:'A-1',wr_employer:'G&E',wr_engineering:'RC 2610506',wr_level:'B2',wr_revision:'Rev 2',wr_stage:'Before Additional Loading',wr_capacity:'Plan 10',inspector_name:'Safety',overall_status:'approved'};
const checks=reshoringItems(true).map(item=>({item,result:'pass'}));
const formData=overrides=>new Map(Object.entries({...values,...overrides}));

test('MF-2 drawings and hold do not carry over to unrelated jobsites',()=>{
 assert.match(reshoringForm(project,esc),/Condition 5 utilization = 1.02/);
 assert.doesNotMatch(reshoringForm({name:'Rivage'},esc),/RC 2610506|Condition 5/);
 assert.match(reshoringItems(true)[2],/Southern Pine/);
 assert.doesNotMatch(reshoringItems(false).join(' '),/Southern Pine|six 30d/);
});

test('an unresolved engineering hold requires stop work, N/A requires an explanation, and both signatures are mandatory',()=>{
 assert.throws(()=>collectReshoring(formData(),checks,signatures,project),/HOLD \/ STOP WORK/);
 assert.equal(collectReshoring(formData({overall_status:'remove_from_service'}),checks,signatures,project).mf2,true);
 assert.throws(()=>collectReshoring(formData(),[{result:'na'}],signatures,project),/Explain each N\/A/);
 assert.throws(()=>collectReshoring(formData(),checks,{},project),/must each enter a name and sign/);
 assert.throws(()=>collectReshoring(formData({overall_status:'corrective_action'}),checks,signatures,{}),/reinspection date/);
 const verified=formData({wr_response:'Engineer letter 01',wr_verified_on:'2026-12-11',wr_verified_by:'Inspector'});
 assert.equal(collectReshoring(verified,checks,signatures,project).response,'Engineer letter 01');
});

test('the report has two base sheets, all twenty-six checks, two signatures and optional separate photo sheets',()=>{
 const data={project,inspection_at:'2026-12-11T14:00:00Z',checklist:checks,overall_status:'remove_from_service',
  approvals:{...signatures,reshoring:collectReshoring(formData({overall_status:'remove_from_service'}),checks,signatures,project)}};
 const dom=new JSDOM(renderWoodReshoring(data,[],esc,tr));
 const doc=dom.window.document;
 assert.equal(doc.querySelectorAll('.wr-sheet').length,2);
 assert.equal(doc.querySelectorAll('tbody tr').length,26);
 assert.equal(doc.querySelectorAll('img[data-signature-strokes]').length,2);
 assert.equal(doc.querySelectorAll('header img[src="/ge-logo.png"]').length,2);
 assert.match(doc.body.textContent,/HOLD \/ STOP WORK/);
 assert.match(doc.body.textContent,/G&E \| 2 \/ 2/);
 assert.equal(new JSDOM(renderWoodReshoring(data,Array(5).fill('blob:photo'),esc,tr)).window.document.querySelectorAll('.wr-sheet').length,4);
 dom.window.close();
});

import {stages,woodEvidence,bindWoodControls} from '../src/wood-controls.js';

test('all eight stages require a complete record and removal cannot bypass strength verification',()=>{
 assert.equal(stages.length,8);
 for(const wr_stage of stages){
  const form=formData({wr_stage,wr_release:'Letter 1',wr_strength:'Test 3',wr_prior:'EI-001',wr_items:'2, 3'});
  assert.equal(collectReshoring(form,checks,signatures,{}).stage,wr_stage);
 }
 assert.throws(()=>collectReshoring(formData({wr_stage:stages[6]}),checks,signatures,{}),/concrete strength/);
 assert.throws(()=>collectReshoring(formData({wr_stage:stages[2]}),checks.map((row,i)=>i===15?{...row,result:'na',note:'N/A'}:row),signatures,{}),/Item 16/);
 assert.throws(()=>collectReshoring(formData({wr_stage:'Reinspection'}),checks,signatures,{}),/prior inspection/);
});

test('structural failures require a hold, individual follow-up and safe photo or reason',async()=>{
 const rows=structuredClone(checks);
 rows[18]={...rows[18],result:'fail',note:'Gap'};
 for(const overall_status of ['approved','corrective_action']){
  assert.throws(()=>collectReshoring(formData({overall_status,wr_reinspection:'pending'}),rows,signatures,{}),/STOP WORK/);
 }
 const data=formData({inspection_at:'2026-01-01',overall_status:'remove_from_service',wr_18_location:'Grid D',wr_18_owner:'Supervisor',wr_18_due:'2026-01-02',wr_18_action:'Correct per plan'});
 const details=collectReshoring(data,rows,signatures,{});
 await assert.rejects(woodEvidence(data,rows,details,async()=>[]),/attach a photo/);
 data.set('wr_18_reason','Unsafe access');
 await woodEvidence(data,rows,details,async()=>[]);
 data.set('wr_18_corrected','2026-01-01');
 const images=await woodEvidence(data,rows,details,async key=>key.startsWith('wr_18_')?[key]:[]);
 assert.deepEqual(images.tags,['wr-19-before-0001-','wr-19-after-0001-']);
 const r={approvals:{reshoring:details,...signatures},checklist:rows,photos:images.tags.map(path=>({path})),overall_status:'remove_from_service'};
 const html=renderWoodReshoring(r,images.files,esc,tr);
 assert.match(html,/Item 19 · After correction/);
 assert.match(html,/Unsafe access/);
 assert.match(html,/Grid D/);
});

test('engineering release requires an attachment, explicit decision and dated verification',async()=>{
 const data=formData({inspection_at:'2026-12-11',wr_response:'Letter A',wr_verified_on:'2026-12-11',wr_verified_by:'Test',wr_decision:'released'});
 const details=collectReshoring(data,checks,signatures,project);
 await assert.rejects(woodEvidence(data,checks,details,async()=>[]),/attach the written release/);
 const file=async key=>key==='wr_engineer'?['page']:[];
 for(const decision of ['pending','denied','']){
  await assert.rejects(woodEvidence(data,checks,{...details,decision},file),/STOP WORK/);
 }
 await assert.rejects(woodEvidence(data,checks,{...details,verified_on:'2026-12-12'},file),/STOP WORK/);
 await woodEvidence(data,checks,details,file);
 assert.equal(details.reviewStatus,'Written release verified');
});

test('reinspection accepts prior correction dates and requires item-linked after evidence',async()=>{
 const data=formData({inspection_at:'2026-01-02',wr_stage:'Reinspection',wr_prior:'EI-1',wr_items:'2',wr_1_location:'B',wr_1_action:'Verified',wr_1_owner:'Supervisor',wr_1_due:'2026-01-01',wr_1_corrected:'2026-01-01'});
 const rows=structuredClone(checks);
 rows[1].note='Reinspected';
 const details=collectReshoring(data,rows,signatures,{});
 await assert.rejects(woodEvidence(data,rows,details,async()=>[]),/after evidence/);
 const result=await woodEvidence(data,rows,details,async k=>k==='wr_1_after'?['image']:[]);
 assert.deepEqual(result.tags,['wr-2-after-0001-']);
});

test('changing the checklist to fail automatically locks disposition on hold',()=>{
 const dom=new JSDOM(`<form><input name="equipment_type" value="wood_reshoring">${reshoringForm({},esc)}<section class="equipment-card"><div id="equipment-checklist"><input name="check_0" value="fail"></div></section><div class="equipment-status">${['approved','corrective_action','remove_from_service'].map(v=>`<input type="radio" name="overall_status" value="${v}">`).join('')}</div></form>`);
 const form=dom.window.document.querySelector('form');
 form.querySelector('fieldset').disabled=false;
 bindWoodControls(form,reshoringItems(false),false,esc)();
 assert.equal(form.elements.overall_status.value,'remove_from_service');
 assert.equal(form.elements.overall_status[0].disabled,true);
 assert.equal(form.querySelector('#wr-findings').hidden,false);
 dom.window.close();
});

import {mf2ReshoringProject,woodDefaults} from '../src/wood-reshoring.js';
import {saveRules,projectRuleFields} from '../src/wood-project.js';

test('project identity survives a rename and same-name projects inherit no specifications',()=>{
 const original={id:'8e75c9ec-3df5-4764-9731-0ee953df9536',name:'Renamed'};
 const duplicate={id:'other',name:'Miramar Cove MF-2'};
 assert.equal(mf2ReshoringProject(original),true);
 assert.match(woodDefaults(original).hold,/Condition 5/);
 assert.equal(mf2ReshoringProject(duplicate),false);
 assert.doesNotMatch(reshoringForm(duplicate,esc),/Condition 5|2610506/);
 assert.equal(reshoringItems(false,duplicate).length,26);
});

test('saved engineering rules stay with their project and do not alter old reports',async()=>{
 const rules={version:'v1',drawing:'Drawing Z',revision:'04',restriction:'Zone 4 pending',timber:'Grade X',connections:'Schedule C',capacity:'Calc 44'};
 const a={id:'a',name:'Project A',wood_reshoring:rules};
 const b={id:'b',name:'Project B',wood_reshoring:{}};
 const doc=new JSDOM(reshoringForm(a,esc)).window.document;
 assert.equal(doc.querySelector('[name=wr_revision]').value,'04');
 assert.equal(doc.querySelector('[name=wr_engineering]').readOnly,true);
 assert.match(reshoringItems(false,a)[2],/Grade X/);
 assert.doesNotMatch(reshoringItems(false,b).join(' ')+reshoringForm(b,esc),/Grade X|Schedule C|Zone 4|Drawing Z|Calc 44/);
 const rows=reshoringItems(false,a).map(item=>({item,result:'pass'}));
 const data=formData({wr_version:'v1',overall_status:'remove_from_service',inspection_at:'2026-12-10'});
 assert.throws(()=>collectReshoring(formData(),rows,signatures,a),/latest engineering/);
 assert.throws(()=>collectReshoring(formData({wr_version:'v1'}),rows,signatures,a),/STOP WORK/);
 const saved=collectReshoring(data,rows,signatures,a);
 await woodEvidence(data,rows,saved,async()=>[]);
 assert.equal(saved.reviewStatus,'Engineering review required');
 a.wood_reshoring.restriction='Revised hold';
 const html=renderWoodReshoring({project:b,approvals:{...signatures,reshoring:saved},checklist:rows,overall_status:'remove_from_service'},[],esc,tr);
 assert.match(html,/Zone 4 pending/);
 assert.match(html,/Project A/);
 assert.doesNotMatch(html,/Revised hold|Project B/);
 assert.match(html,/Drawing Z/);
});

test('settings editor guards concurrent saves and scopes the update to the selected ID',async()=>{
 const project={id:'job-2',wood_reshoring:{version:'earlier',drawing:'Drawing',revision:'R2'}};
 const form=new JSDOM('<form>'+projectRuleFields(project.wood_reshoring,esc)+'<input type="checkbox" name="verified" checked></form>').window.document.querySelector('form');
 const filters=[];
 const db={from(table){assert.equal(table,'projects');return this},update(data){this.data=data;return this},eq(key,v){filters.push([key,v]);return this},select(){return this},maybeSingle(){return {data:null}}};
 await assert.rejects(saveRules(db,project,form),/Reload/);
 assert.deepEqual(filters,[['id','job-2'],['wood_reshoring->>version','earlier']]);
 assert.equal(project.wood_reshoring.version,'earlier');
 db.maybeSingle=function(){return {data:{id:'job-2',...this.data}}};
 const next=await saveRules(db,project,form);
 assert.equal(project.wood_reshoring.version,next.version);
 assert.notEqual(next.version,'earlier');
});
