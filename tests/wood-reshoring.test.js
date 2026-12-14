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
