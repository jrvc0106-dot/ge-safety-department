import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {parseAst} from 'rollup/parseAst';
const source=readFileSync(new URL('../src/main.js',import.meta.url),'utf8');
const ast=parseAst(source);
const method=ast.body.find(n=>n.type==='FunctionDeclaration'&&n.id.name==='installReportDocumentActions');
test('final report action bar contains only Download PDF and Share PDF in that order',()=>{
 const snippet=source.slice(method.start,method.end);
 assert.doesNotMatch(snippet,/pdf-view|View PDF/);
 assert.match(snippet,/class="pdf-download"/);
 assert.match(snippet,/class="secondary pdf-share"/);
 assert.ok(snippet.indexOf('pdf-download')<snippet.indexOf('pdf-share'));
 assert.doesNotMatch(snippet,/class="pdf-save"/);
 assert.match(snippet,/attachJhaPdfActions\(actions,report/);
});
test('final report actions do not modify Report Center or PDF rendering',()=>{
 assert.match(source,/const reportActionObserver=new MutationObserver/);
 assert.match(source,/if\(report\)\{installReportDocumentActions\(\)/);
 assert.match(source,/async function buildReportPdf\(highQuality=false\)/);
});

test('Safety Intelligence uses the same two export options on the final analysis',()=>{
 const analytics=readFileSync(new URL('../src/safety-intelligence.js',import.meta.url),'utf8');
 assert.deepEqual([...analytics.matchAll(/addAction\(t\('([^']+)'/g)].map(match=>match[1]),['Download PDF','Share PDF']);
});
