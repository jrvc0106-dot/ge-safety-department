import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {PDFDocument} from 'pdf-lib';
import {JSDOM} from 'jsdom';
import {competentPersonForm,competentPersonPayload,renderCompetentPerson} from '../src/competent-person.js';
import {fillCompetentPersonPdf} from '../src/competent-person-pdf.js';

const strokes=JSON.stringify([[[.1,.65],[.45,.3],[.85,.5]]]);
const values={scope_excavation:'on',employee_name:'Ana María Ruiz',job_title:'Foreperson',authorized_area:'Area B',effective_date:'2026-12-11',
 training:'on',field_evaluation:'on',employer_verified:'on',limitations:'Trenching only.',
 jha_director_name:'Employer Representative',jha_director_signature:strokes,jha_employee_signature:strokes,jha_employee_name:'Old Name'};
const context={project:{id:'project',name:'Miramar Cove'},userId:'safety',reportNumber:'CP-20261211-12345678',now:'2026-12-11T18:00:00Z'};
const build=(override={})=>competentPersonPayload(new Map(Object.entries({...values,...override})),context);

test('designation requires verified competency and both signatures',()=>{
 assert.throws(()=>build({training:null,field_evaluation:null}),/competency verification/);
 assert.throws(()=>build({employer_verified:null}),/employer authorization/);
 assert.throws(()=>build({jha_employee_signature:'[]'}),/both sign/);
 assert.throws(()=>build({jha_director_signature:'[]'}),/both sign/);
 assert.throws(()=>build({employee_name:'  '}),/Complete the employee/);
 assert.equal(build().approvals.employee.name,values.employee_name);
});

test('the equipment record and its original template produce a signed single-page Letter PDF',async()=>{
 const record=build();
 assert.equal(record.project_id,'project');
 assert.equal(record.status,'final');
 assert.equal(record.report_number,context.reportNumber);
 assert.equal(record.approvals.competent_person.verification.training,true);
 assert.match(renderCompetentPerson(record,String),/data-competent-person-pdf/);
 const template=await readFile(new URL('../src/assets/competent-person-designation.pdf',import.meta.url));
 const bytes=await fillCompetentPersonPdf(template,record);
 const doc=await PDFDocument.load(bytes);
 assert.equal(doc.getPageCount(),1);
 assert.deepEqual(doc.getPage(0).getSize(),{width:612,height:792});
 assert.equal(doc.getTitle(),'G&E | Competent Person Designation');
});

test('the designation form uses its own equipment draft key and the certificate fields',()=>{
 const dom=new JSDOM(competentPersonForm(context.project,String));
 const form=dom.window.document.querySelector('form');
 assert.equal(form.dataset.draftKey,'competent_person_jobside');
 for(const name of ['employee_name','job_title','authorized_area','effective_date','employer_verified'])assert.equal(form.elements[name].required,true);
 assert.equal(form.querySelectorAll('input[type=checkbox]').length,31);
 dom.window.close();
});

test('long designation fields stay on one Letter page and keep the certificate filename',async()=>{
 const {reportExportFilename}=await import('../src/report-export-filename.js');
 const record=build({
  employee_name:'María Guadalupe Hernández de la Cruz y Santiago de los Ángeles',
  job_title:'Lead Construction Safety and Excavation Operations Coordinator',
  authorized_area:'North Deck, East Excavation and all designated pedestrian access routes',
  limitations:'Temporary designation limited to construction safety and excavation oversight in the designated work areas during normal hours under approved site plans.',
 });
 const template=await readFile(new URL('../src/assets/competent-person-designation.pdf',import.meta.url));
 const result=await PDFDocument.load(await fillCompetentPersonPdf(template,record));
 assert.equal(result.getPageCount(),1);
 assert.equal(reportExportFilename({title:'Competent Person Designation',originalDate:'2026-12-11',reportType:'equipment_inspection'}),
  'Competent Person Designation 12.11.2026 By G&E.pdf');
});

test('custom scope, combined activities and historical certificates',async()=>{
 const template=await readFile('src/assets/competent-person-designation.pdf');
 assert.throws(()=>build({scope_excavation:null,custom_work:' '}),/Select a work/);
 const custom=build({scope_excavation:null,custom_work:'Deck layout'});
 assert.doesNotMatch(custom.osha_reference,/651/);
 assert.equal(custom.approvals.competent_person.activities[0].title,'Deck layout');
 const six={scope_wood:'on',scope_space:'on',scope_ladder:'on',scope_crane:'on',custom_work:'Deck layout'};
 assert.throws(()=>build({...six,scope_forms:'on'}),/six/);
 const legacy=build();
 delete legacy.approvals.competent_person.activities;
 for(const record of [custom,build(six),legacy]){
  const doc=await PDFDocument.load(await fillCompetentPersonPdf(template,record));
  assert.equal(doc.getPageCount(),1);
 }
});
