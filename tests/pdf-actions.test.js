import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {isValidPdfBlob,protectPdfReportLogos,validatePdfEvidenceImages} from '../src/report-pdf-quality.js';
import {reservePdfDestination,savePdfToDevice,fileShareSupported} from '../src/pdf-save-location.js';
const mockValidPdf=body=>new Blob(['%PDF-1.4\n',String(body||'test').padEnd(48,' '),'\n%%EOF\n'],{type:'application/pdf'});
const source=readFileSync(new URL('../src/main.js',import.meta.url),'utf8');
function setup({archiveFails=false,canShare=false,userAgent='test-browser'}={}){
 const messages=[],downloads=[],shares=[],metrics=[],report={innerHTML:'JHA with photos',querySelector:()=>({textContent:'JHA'}),querySelectorAll:()=>[]};
 const button={innerHTML:'Share PDF',textContent:'Share PDF',disabled:false};
 const blob=mockValidPdf('JHA');
 const canvas={width:800,height:9000};
 const worker={set(){return this},from(){return this},toContainer(){return this},toCanvas(){return this},get(key){return Promise.resolve(key==='container'?{scrollWidth:800,scrollHeight:9000}:key==='overlay'?{remove(){}}:canvas)},outputPdf(){return Promise.resolve(blob)}};
 const context=vm.createContext({nativeReportArchiveAvailable:()=>false,isValidPdfBlob,protectPdfReportLogos,validatePdfEvidenceImages,Blob,File,reservePdfDestination,savePdfToDevice,fileShareSupported,openLocalReport:async()=>true,console:{warn(){}},URL:{createObjectURL:()=> 'blob:pdf',revokeObjectURL(){}},setTimeout(){},window:{open:()=>null},navigator:{userAgent,canShare:()=>canShare,share:input=>{shares.push(input);return Promise.resolve()}},document:{querySelector:selector=>selector==='article.report'?report:selector==='.pdf-save'?null:button,createElement:()=>({click(){downloads.push(true)},remove(){}}),body:{appendChild(){}}},tr:en=>en,db:{functions:{invoke:async()=>({data:{enabled:false}})}},recordPerformanceMetric:(_db,event)=>{metrics.push(event);return Promise.resolve()},performance:{now:()=>100},confirmAction:(...args)=>messages.push(args),error:err=>messages.push([err.message,'error']),currentReportIdentity:()=>({projectId:'original'}),reportPdfFilename:()=> 'JHA.pdf',waitForReportImages:async()=>{},mockRenderPdf:async()=>blob,registerFinalReport:async()=>{if(archiveFails)throw Error('Cloud offline')}});
 const helpers=source.slice(source.indexOf('const preparedReportPdfs='),source.indexOf('async function normalizeReportImage'));
 const actions=source.slice(source.indexOf('async function buildReportPdf('),source.indexOf('function installReportDocumentActions()')).replace("await import('./pdf-export.js')",'({renderPaginatedPdf:mockRenderPdf})');
 vm.runInContext(helpers+'\n'+actions,context);
 context.ensurePdfExporter=async()=>()=>worker;
 context.renderPaginatedPdf=async()=>blob;
 context.rasterizePdfSignatures=async()=>{};
 context.state={page:'safetyWalkReport',project:'project-1',profile:{id:'user-1'}};
 return {context,report,button,messages,downloads,shares,metrics};
}

test('installed iPad keeps local PDF and does not upload unless Dropbox is authorized',async()=>{
 const t=setup(),localWrites=[];
 t.context.nativeReportArchiveAvailable=()=>true;
 t.context.state.projects=[{id:'original',name:'Rivage Bal Harbour'}];
 t.context.saveLocalReport=async args=>{localWrites.push(args);return {path:'G&E Reports/Rivage/Disciplinary Actions/test.pdf'}};
 t.context.registerFinalReport=()=>{throw new Error('Native device must not upload duplicate cloud PDF')};
 const result=await t.context.buildReportPdf(true);
 assert.equal(localWrites.length,1);
 assert.strictEqual(localWrites[0].blob,result.blob);
 assert.equal(localWrites[0].userId,'user-1');
 assert.equal(result.localArchive.path,'G&E Reports/Rivage/Disciplinary Actions/test.pdf');
 assert.equal(t.downloads.length,0);
 assert.equal(t.messages.length,0);
});

test('installed iPad keeps its original PDF and queues a separate cloud copy only after Dropbox opt-in',async()=>{
 const t=setup(),localWrites=[],cloudWrites=[];
 t.context.nativeReportArchiveAvailable=()=>true;
 t.context.state.projects=[{id:'original',name:'Miramar Cove'}];
 t.context.saveLocalReport=async args=>{localWrites.push(args);return {path:'G&E Reports/Miramar Cove/Report.pdf'}};
 t.context.db.functions.invoke=async(_name,params)=>{
  assert.equal(params.body.action,'enabled');return {data:{enabled:true}};
 };
 t.context.registerFinalReport=async(blob,_report,meta)=>cloudWrites.push({blob,meta});
 const result=await t.context.buildReportPdf(true);
 await Promise.resolve();await Promise.resolve();
 assert.equal(localWrites.length,1);
 assert.equal(cloudWrites.length,1);
 assert.strictEqual(localWrites[0].blob,result.blob);
 assert.strictEqual(cloudWrites[0].blob,result.blob);
 assert.equal(t.messages.length,0);
});

test('cloud archive failure still downloads and repeated exports reuse the PDF',async()=>{
 const t=setup({archiveFails:true});await t.context.runPdfAction('download',t.button);await Promise.resolve();
 assert.equal(t.downloads.length,1);assert.ok(t.messages.some(m=>m[0].includes('cloud copy')));
 await t.context.runPdfAction('download',t.button);assert.equal(t.downloads.length,2);assert.equal(t.button.disabled,false);
});

test('download rasterizes saved signatures in the PDF clone before page rendering',async()=>{
 const t=setup();let rasterized=false,rendered=false;
 t.context.rasterizePdfSignatures=async container=>{assert.ok(container);rasterized=true};
 t.context.renderPaginatedPdf=async()=>{assert.equal(rasterized,true);rendered=true;return mockValidPdf('signed')};
 const snapshot=t.report.innerHTML;await t.context.runPdfAction('download',t.button);assert.equal(rendered,true);assert.equal(t.downloads.length,1);assert.equal(t.report.innerHTML,snapshot);
});
test('a malformed newly generated PDF is never downloaded, cached, or archived',async()=>{
 const t=setup(),attempts=[];
 t.context.renderPaginatedPdf=async()=>new Blob(['bad data'.repeat(24)],{type:'application/pdf'});
 t.context.registerFinalReport=async()=>attempts.push('registered');
 await t.context.runPdfAction('download',t.button);
 assert.equal(t.downloads.length,0);
 assert.equal(t.context.preparedReportPdf(t.report),null);
 assert.equal(attempts.length,0);
 assert.ok(t.messages.some(message=>message[0].includes('integrity check')));
});

test('a signature rendering failure stops download and restores its control for retry',async()=>{
 const t=setup();t.context.rasterizePdfSignatures=async()=>{throw Error('Unable to render the saved digital signature.')};
 await t.context.runPdfAction('download',t.button);assert.equal(t.downloads.length,0);assert.equal(t.button.disabled,false);assert.ok(t.messages.some(m=>m[0].includes('saved digital signature')));assert.equal(t.context.preparedReportPdf(t.report),null);
});
test('sharing prepares once, then invokes native sharing directly from the next click',async()=>{
 const t=setup({canShare:true});await t.context.runPdfAction('share',t.button);assert.equal(t.shares.length,0);assert.match(t.button.textContent,/Share PDF now/);
 const pending=t.context.runPdfAction('share',t.button);assert.equal(t.shares.length,1);await pending;
 assert.equal(t.shares[0].files[0].type,'application/pdf');assert.equal(t.shares[0].files[0].name,'JHA.pdf');
});
test('unsupported file sharing downloads the attachment instead',async()=>{
 const t=setup();await t.context.runPdfAction('share',t.button);assert.equal(t.downloads.length,1);assert.equal(t.shares.length,0);
});
test('blocked PDF preview falls back to download',async()=>{
 const t=setup();await t.context.runPdfAction('view',t.button);assert.equal(t.downloads.length,1);
});
test('changed reports invalidate prepared PDFs',async()=>{
 const t=setup();await t.context.buildReportPdf();assert.ok(t.context.preparedReportPdf(t.report));t.report.innerHTML+=' updated';assert.equal(t.context.preparedReportPdf(t.report),null);
});
test('long mobile reports respect canvas dimensions and memory limits',()=>{
 const t=setup();for(const [w,h] of [[768,2000],[768,20000],[900,100000]]){const scale=t.context.pdfCanvasScale(w,h);assert.ok(scale>0&&scale<=3);assert.ok(w*h*scale*scale<=4000000.01);assert.ok(Math.max(w,h)*scale<=8192.01)}
});
test('canceled sharing restores controls and does not download',async()=>{
 const t=setup({canShare:true});await t.context.buildReportPdf(true);t.context.navigator.share=()=>Promise.reject(Object.assign(Error('Canceled'),{name:'AbortError'}));await t.context.runPdfAction('share',t.button);assert.equal(t.downloads.length,0);assert.equal(t.button.disabled,false);assert.ok(t.messages.some(m=>m[0]==='Sharing canceled.'));
});

test('JHA prepared sharing falls back to the PDF attachment when native sharing is denied',async()=>{
 const t=setup({canShare:true});t.report.dataset={pdfViewMode:'single-click'};await t.context.buildReportPdf(true);
 t.context.navigator.share=()=>Promise.reject(Object.assign(Error('file sharing denied'),{name:'NotAllowedError'}));
 await t.context.runPdfAction('share',t.button);
 assert.equal(t.downloads.length,1);assert.equal(t.button.disabled,false);assert.ok(t.messages.some(m=>m[0].includes('Attach this file')));
 assert.ok(t.context.preparedReportPdf(t.report,true));
});

test('native sharing denial in other modules falls back to the PDF attachment',async()=>{
 const t=setup({canShare:true});t.context.state.page='inventoryReport';t.report.dataset={pdfViewMode:'single-click'};await t.context.buildReportPdf(true);
 t.context.navigator.share=()=>Promise.reject(Object.assign(Error('file sharing denied'),{name:'NotAllowedError'}));
 await t.context.runPdfAction('share',t.button);
 assert.equal(t.downloads.length,1);assert.equal(t.button.disabled,false);assert.ok(t.messages.some(m=>m[0].includes('Attach this file')));
 assert.ok(t.context.preparedReportPdf(t.report,true));
});

test('preview PDF cannot satisfy a high quality download or share',async()=>{
 const t=setup();await t.context.buildReportPdf();assert.equal(t.context.preparedReportPdf(t.report,true),null);await t.context.buildReportPdf(true);assert.equal(t.context.preparedReportPdf(t.report,true).highQuality,true);
});

test('view, download and share all reuse the same final high resolution PDF',async()=>{
 const t=setup({canShare:true});await t.context.runPdfAction('view',t.button);
 const final=t.context.preparedReportPdf(t.report,true);assert.ok(final);assert.equal(final.highQuality,true);
 await t.context.runPdfAction('download',t.button);assert.equal(t.context.preparedReportPdf(t.report,true).blob,final.blob);
 await t.context.runPdfAction('share',t.button);assert.equal(t.shares.length,1);assert.equal(t.shares[0].files[0].size,final.blob.size);
});

test('an unfinished or failed report cannot export an incomplete PDF',async()=>{
 const t=setup();t.report.dataset={loading:'true'};await assert.rejects(t.context.buildReportPdf(),/still loading/);assert.equal(t.context.preparedReportPdf(t.report),null);
 t.report.dataset.loading='error';await assert.rejects(t.context.buildReportPdf(),/finish loading/);t.report.dataset.loading='false';assert.ok(await t.context.buildReportPdf());
});
test('recovering an expired image does not falsely invalidate the finished PDF',async()=>{
 const t=setup();t.context.waitForReportImages=async report=>{report.innerHTML+=' recovered image source'};
 const prepared=await t.context.buildReportPdf(true);assert.ok(prepared.blob.size);assert.equal(prepared.snapshot,t.report.innerHTML);
});
test('JHA first preview prepares in the app without opening about:blank, then opens the ready PDF synchronously',async()=>{
 const t=setup(),opened=[];t.report.dataset={pdfViewMode:'ready-first'};const query=t.context.document.querySelector;t.context.document.querySelector=selector=>['.pdf-share','.pdf-document-actions .pdf-download'].includes(selector)?{textContent:''}:query(selector);t.context.window.open=url=>{opened.push(url);return {opener:{},closed:false}};
 await t.context.runPdfAction('view',t.button);assert.deepEqual(opened,[]);assert.match(t.button.textContent,/View PDF now/);assert.ok(t.context.preparedReportPdf(t.report,true));
 const pending=t.context.runPdfAction('view',t.button);assert.deepEqual(opened,['blob:pdf']);await pending;assert.equal(t.button.disabled,false);
});
test('JHA preview after download opens the existing PDF immediately and a blocked preview falls back to download',async()=>{
 const t=setup(),opened=[];t.report.dataset={pdfViewMode:'ready-first'};await t.context.runPdfAction('download',t.button);t.context.window.open=url=>{opened.push(url);return null};
 const pending=t.context.runPdfAction('view',t.button);assert.deepEqual(opened,['blob:pdf']);assert.equal(t.downloads.length,2);await pending;assert.ok(!opened.includes('about:blank'));
});

for(const action of ['view','download']){
 test(`prepared single-click JHA ${action} executes before returning to the event loop`,async()=>{
  const t=setup();t.report.dataset={pdfViewMode:'single-click'};await t.context.buildReportPdf(true);
  const opened=[];t.context.window.open=url=>{opened.push(url);return {closed:false}};
  t.context.buildReportPdf=()=>{throw Error('must reuse the ready PDF')};
  const pending=t.context.runPdfAction(action,t.button);
  if(action==='view')assert.deepEqual(opened,['blob:pdf']);else assert.equal(t.downloads.length,1);
  await pending;
 });
}
test('single-click JHA falls back to download when opening a cached preview throws',async()=>{
 const t=setup();t.report.dataset={pdfViewMode:'single-click'};await t.context.buildReportPdf(true);
 t.context.window.open=()=>{throw Error('Safari blocked popup')};await t.context.runPdfAction('view',t.button);
 assert.equal(t.downloads.length,1);assert.equal(t.button.disabled,false);
});
test('single-click JHA falls back if Safari refuses to navigate the reserved window',async()=>{
 const t=setup();t.report.dataset={pdfViewMode:'single-click'};let closed=false;
 t.context.window.open=()=>({closed:false,close(){closed=true},location:{set href(value){throw Error('navigation blocked')}}});
 await t.context.runPdfAction('view',t.button);assert.equal(t.downloads.length,1);assert.ok(closed);
});
test('leaving JHA releases its cached PDF and recovered image URLs without revoking an open preview',async()=>{
 const t=setup(),revoked=[];t.report.dataset={pdfViewMode:'single-click'};await t.context.buildReportPdf(true);
 t.context.URL.revokeObjectURL=url=>revoked.push(url);
 t.context.reportForCleanup=t.report;
 vm.runInContext("jhaReportImageUrls.set(reportForCleanup,new Set(['blob:recovered-photo']))",t.context);
 t.context.releaseJhaPdfResources(t.report);assert.equal(t.context.preparedReportPdf(t.report,true),null);
 assert.deepEqual(revoked,['blob:recovered-photo']);
 t.context.releaseJhaPdfResources(t.report);assert.equal(revoked.length,1);
});
test('first JHA share uses native sharing if activation survives rendering',async()=>{
 const t=setup({canShare:true});t.report.dataset={pdfViewMode:'single-click'};t.context.navigator.userActivation={isActive:true};
 await t.context.runPdfAction('share',t.button);assert.equal(t.shares.length,1);assert.equal(t.downloads.length,0);
});
test('expired Safari activation keeps JHA PDF ready for a second sharing tap',async()=>{
 const t=setup({canShare:true});t.report.dataset={pdfViewMode:'single-click'};t.context.navigator.userActivation={isActive:true};
 t.context.navigator.share=()=>Promise.reject(Object.assign(Error('activation expired'),{name:'NotAllowedError'}));
 await t.context.runPdfAction('share',t.button);assert.match(t.button.textContent,/Share PDF now/);assert.equal(t.downloads.length,0);assert.ok(t.context.preparedReportPdf(t.report,true));assert.equal(t.button.disabled,false);
});


test('first share tap uses native file sharing in other report modules when activation survives rendering',async()=>{
 const t=setup({canShare:true});t.context.state.page='inventoryReport';t.context.navigator.userActivation={isActive:true};
 await t.context.runPdfAction('share',t.button);assert.equal(t.shares.length,1);assert.equal(t.downloads.length,0);
});

test('expired activation in other modules leaves the prepared PDF ready for a second sharing tap',async()=>{
 const t=setup({canShare:true});t.context.state.page='inventoryReport';t.context.navigator.userActivation={isActive:true};
 t.context.navigator.share=()=>Promise.reject(Object.assign(Error('activation expired'),{name:'NotAllowedError'}));
 await t.context.runPdfAction('share',t.button);assert.equal(t.shares.length,0);assert.equal(t.downloads.length,0);
 assert.ok(t.messages.some(m=>m[0].includes('Tap “Share PDF now”')));assert.ok(t.context.preparedReportPdf(t.report,true));
 assert.equal(t.button.disabled,false);
});
test('report navigation observer releases JHA resources when the report is replaced',async()=>{
 const t=setup();t.report.dataset={pdfViewMode:'single-click'};await t.context.buildReportPdf(true);
 t.context.reportForCleanup=t.report;t.context.installReportDocumentActions=()=>{};
 t.context.MutationObserver=class{constructor(callback){this.callback=callback}};
 const observerSource=source.slice(source.indexOf('const reportActionObserver='),source.indexOf('reportActionObserver.observe('));
 vm.runInContext('activeJhaPdfReport=reportForCleanup;'+observerSource,t.context);
 t.context.document.querySelector=()=>null;
 vm.runInContext('reportActionObserver.callback()',t.context);
 assert.equal(t.context.preparedReportPdf(t.report,true),null);
 assert.equal(vm.runInContext('activeJhaPdfReport',t.context),null);
});

for(const page of ['report','observationReport','disciplineReport','incidentReport','equipmentInspectionReport','inventoryReport','safetyToolReport'])test(`${page} installs the final PDF actions and tracks resources for release`,()=>{
 const buttons=Object.fromEntries(['download','share'].map(action=>['.pdf-'+action,{}]));
 const actions={querySelector:selector=>buttons[selector]},report={},bar={dataset:{},appendChild(){}};let attached=false;
 const context=vm.createContext({state:{page},document:{querySelector:selector=>selector==='article.report'?report:bar,createElement:()=>actions},tr:x=>x,runPdfAction(){},attachJhaPdfActions:(installed,tracked,options)=>{assert.equal(installed,actions);assert.equal(tracked,report);assert.equal(options.isCurrent(),true);attached=true},window:{},setTimeout});
 const start=source.indexOf('function installReportDocumentActions()'),end=source.indexOf('const reportActionObserver=');
 vm.runInContext('let activeJhaPdfReport=null;'+source.slice(start,end),context);context.installReportDocumentActions();
 assert.doesNotMatch(actions.innerHTML,/pdf-view/);
 assert.equal(attached,true);assert.equal(vm.runInContext('activeJhaPdfReport',context),report);
});


test('Employee Medical Follow-up exposes Download PDF and Share PDF actions',()=>{
 const report={dataset:{toolKind:'medical_followup'},before(){}};
 const bar={dataset:{},appendChild(){}};
 const buttons={'.pdf-view':{},'.pdf-download':{},'.pdf-share':{}};
 const actions={innerHTML:'',className:'',querySelector:selector=>actions.innerHTML.includes(selector.slice(1))?buttons[selector]:null};
 const attached=[];
 const context=vm.createContext({state:{page:'safetyToolReport'},document:{querySelector:selector=>selector==='article.report'?report:selector==='.report-actions'?bar:null,createElement:()=>actions},tr:x=>x,runPdfAction(){},attachJhaPdfActions:(installed,tracked,options)=>{for(const action of ['download','share']){const b=installed.querySelector('.pdf-'+action);b.onclick=()=>options.run(action,b)}attached.push({installed,tracked})},window:{},setTimeout});
 const start=source.indexOf('function installReportDocumentActions()'),end=source.indexOf('const reportActionObserver=');
 vm.runInContext('let activeJhaPdfReport=null;'+source.slice(start,end),context);
 context.installReportDocumentActions();
 assert.match(actions.innerHTML,/pdf-download/);assert.match(actions.innerHTML,/pdf-share/);
 assert.ok(buttons['.pdf-download'].onclick);assert.ok(buttons['.pdf-share'].onclick);
 assert.equal(attached[0].tracked,report);
});

test('Employee Medical Follow-up PDF is not archived to shared cloud reports',()=>{
 const report={dataset:{toolKind:'medical_followup'}};
 const context=vm.createContext({state:{page:'safetyToolReport',project:'project-1',profile:{id:'user-1'}}});
 const start=source.indexOf('function currentReportIdentity('),end=source.indexOf('async function registerFinalReport(');
 vm.runInContext(source.slice(start,end),context);
 assert.equal(context.currentReportIdentity(report),null);
});


test('PDF actions do not send performance telemetry',async()=>{
 const success=setup();await success.context.runPdfAction('download',success.button);assert.equal(success.metrics.length,0);
 const failed=setup();failed.context.rasterizePdfSignatures=async()=>{throw Error('render failed')};await failed.context.runPdfAction('download',failed.button);assert.equal(failed.metrics.length,0);
 const canceled=setup({canShare:true});await canceled.context.buildReportPdf(true);canceled.context.navigator.share=()=>Promise.reject(Object.assign(Error('Canceled'),{name:'AbortError'}));
 await canceled.context.runPdfAction('share',canceled.button);assert.equal(canceled.metrics.length,0);
});test('iPad Safari Web Share API shares a finished PDF when file sharing is available',async()=>{
 const t=setup({canShare:true,userAgent:'Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1'});
 t.context.navigator.userActivation={isActive:true};
 await t.context.runPdfAction('share',t.button);
 assert.equal(t.shares.length,1);
 assert.equal(t.shares[0].files[0].type,'application/pdf');
 assert.equal(t.downloads.length,0);
});

test('Samsung Android browser downloads the PDF when file sharing is unavailable',async()=>{
 const t=setup({canShare:false,userAgent:'Mozilla/5.0 (Linux; Android 15; SM-S928B) AppleWebKit/537.36 Chrome/132.0.0.0 Mobile Safari/537.36'});
 await t.context.runPdfAction('share',t.button);
 assert.equal(t.shares.length,0);
 assert.equal(t.downloads.length,1);
 assert.ok(t.messages.some(m=>m[0].includes('Attach this file')));
});


test('Save PDF on iPad prepares once then opens the native share sheet on a fresh tap',async()=>{
 const t=setup({canShare:true});
 await t.context.runPdfAction('save',t.button);
 assert.equal(t.shares.length,0,'sharing must not use expired activation after PDF generation');
 assert.ok(t.messages.some(x=>/Save PDF now/.test(x[0])));
 assert.equal(t.downloads.length,0,'do not silently download without asking for a location');
 const task=t.context.runPdfAction('save',t.button);
 assert.equal(t.shares.length,1,'native file share starts immediately during the second click');
 await task;
 assert.equal(t.shares[0].files[0].type,'application/pdf');
 assert.equal(t.shares[0].files[0].name,'JHA.pdf');
});
test('Save PDF offers desktop save picker before generating the final report',async()=>{
 const t=setup({canShare:false}),writes=[];
 t.context.window.showSaveFilePicker=options=>{
  writes.push(['picker',options.suggestedName]);
  return Promise.resolve({createWritable:async()=>({write:async b=>writes.push(['write',b.size]),close:async()=>writes.push(['close'])})});
 };
 await t.context.runPdfAction('save',t.button);
 assert.equal(writes[0][0],'picker');
 assert.equal(writes[1][0],'write');
 assert.equal(writes[2][0],'close');
 assert.equal(t.downloads.length,0);
});
test('a previously archived iPad PDF uses the native Files action to choose a different folder',async()=>{
 const t=setup(),called=[];
 t.context.nativeReportArchiveAvailable=()=>true;
 t.context.state.projects=[{id:'original',name:'Rivage'}];
 t.context.saveLocalReport=async()=>({path:'G&E Reports/2026/report.pdf',filename:'report.pdf'});
 t.context.openLocalReport=async record=>{called.push(record);return true};
 await t.context.runPdfAction('save',t.button);
 assert.equal(called.length,1);
 assert.equal(called[0].filename,'report.pdf');
 assert.equal(t.downloads.length,0);
});

test('PDF libraries load while existing report photos are checked, without lowering resolution',async()=>{
 const t=setup();
 const originalExporter=await t.context.ensurePdfExporter();
 let releaseLoader,imageChecks=0;
 t.context.ensurePdfExporter=()=>new Promise(resolve=>{releaseLoader=resolve});
 t.context.waitForReportImages=async()=>{imageChecks++};
 const rendering=t.context.buildReportPdf(true);
 assert.equal(imageChecks,1,'photos are checked before exporter download finishes');
 assert.equal(typeof releaseLoader,'function');
 releaseLoader(originalExporter);
 const prepared=await rendering;
 assert.equal(prepared.highQuality,true);
 assert.ok(prepared.blob.size>32);
 assert.equal(imageChecks,1);
});

for(const action of ['download','share'])test(`cold PDF ${action} downloads on the original click while activation remains`,async()=>{
 const t=setup();
 t.context.navigator.userActivation={isActive:true};
 await t.context.runPdfAction(action,t.button);
 assert.equal(t.downloads.length,1);
 assert.equal(t.shares.length,0);
 assert.equal(t.button.disabled,false);
});

test('a PDF prepared after navigating away cannot open a stale preview',async()=>{
 const t=setup(),preview={closed:false,location:{href:'about:blank'},close(){this.closed=true}};
 t.report.dataset={pdfViewMode:'single-click'};
 t.context.window.open=()=>preview;
 t.context.buildReportPdf=async()=>{
  t.context.document.querySelector=()=>null;
  return {blob:mockValidPdf('Previous report'),filename:'Previous.pdf'};
 };
 await t.context.runPdfAction('view',t.button);
 assert.equal(preview.closed,true);
 assert.equal(preview.location.href,'about:blank');
 assert.equal(t.downloads.length,0);
});


test('newly finalized JHA preflight is scoped to matching project, user and report in every jobsite',()=>{
 const t=setup();
 t.report.dataset={};
 t.context.state.detail='walk-1';
 for(const project of ['domus2','crossings','rivage']){
  t.context.state.project=project;
  t.context.state.newWalkPdf={id:'walk-1',projectId:project,userId:'user-1'};
  assert.equal(t.context.shouldPrepareNewDomusJha(t.report),true);
  assert.equal(t.context.state.newWalkPdf,undefined);
  assert.equal(t.context.shouldPrepareNewDomusJha(t.report),false);
 }
 t.context.state.newWalkPdf={id:'walk-1',projectId:'another-project',userId:'user-1'};
 assert.equal(t.context.shouldPrepareNewDomusJha(t.report),false);
 t.context.state.newWalkPdf={id:'walk-1',projectId:'rivage',userId:'another-user'};
 assert.equal(t.context.shouldPrepareNewDomusJha(t.report),false);
 t.context.state.newWalkPdf={id:'walk-1',projectId:'rivage',userId:'user-1'};
 t.report.dataset.jhaEvidenceMissing='true';
 assert.equal(t.context.shouldPrepareNewDomusJha(t.report),false);
});
for(const action of ['download','share'])test(`explicitly expired activation defers cold PDF ${action} fallback until next tap`,async()=>{
 const t=setup({canShare:false});
 t.context.navigator.userActivation={isActive:false};
 await t.context.runPdfAction(action,t.button);
 assert.equal(t.downloads.length,0);
 assert.ok(t.context.preparedReportPdf(t.report,true));
 t.context.navigator.userActivation={isActive:true};
 await t.context.runPdfAction(action,t.button);
 assert.equal(t.downloads.length,1);
 assert.equal(t.button.disabled,false);
});
