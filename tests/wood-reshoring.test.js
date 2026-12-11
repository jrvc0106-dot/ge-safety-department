import {test} from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {collectReshoring,renderWoodReshoring,reshoringForm,reshoringItems} from '../src/wood-reshoring.js';

const tr=english=>english;
const esc=value=>String(value??'').replace(/[&<>"]/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[char]));
const project={name:'Miramar Cove – MF-2'};
const signatures=Object.fromEntries(['safety','superintendent'].map(role=>[role,{name:role,strokes:[[[.1,.1],[.5,.5]]]}]));
const values={wr_frame:'A-1',wr_employer:'G&E',wr_engineering:'RC 2610506',wr_stage:'Before loading',inspector_name:'Safety',overall_status:'approved'};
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

test('the report has two base sheets, all eighteen checks, two signatures and optional separate photo sheets',()=>{
 const data={project,inspection_at:'2026-12-11T14:00:00Z',checklist:checks,overall_status:'remove_from_service',
  approvals:{...signatures,reshoring:collectReshoring(formData({overall_status:'remove_from_service'}),checks,signatures,project)}};
 const dom=new JSDOM(renderWoodReshoring(data,[],esc,tr));
 const doc=dom.window.document;
 assert.equal(doc.querySelectorAll('.wr-sheet').length,2);
 assert.equal(doc.querySelectorAll('tbody tr').length,18);
 assert.equal(doc.querySelectorAll('img[data-signature-strokes]').length,2);
 assert.equal(doc.querySelectorAll('header img[src="/ge-logo.png"]').length,2);
 assert.match(doc.body.textContent,/HOLD \/ STOP WORK/);
 assert.match(doc.body.textContent,/G&E \| 2 \/ 2/);
 assert.equal(new JSDOM(renderWoodReshoring(data,Array(5).fill('blob:photo'),esc,tr)).window.document.querySelectorAll('.wr-sheet').length,4);
 dom.window.close();
});
