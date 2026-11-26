import assert from 'node:assert/strict';
import test from 'node:test';
import vm from 'node:vm';
import {makeBookmarklet, readCapture, validateCapture, captureLimits, captureBody} from '../.test-build/capture.mjs';
import {pickerMatches} from '../.test-build/picker.mjs';
const id=`Paul's "vault" & + # 雪`;
const source={url:'https://example.org/a?q=x+y&sort=1#snow',title:`Paul's "research" & + # 雪`,excerpt:'A + B & C\n雪 [[wiki]]'};
function invoke(draft, target=id) {
  const location={href:draft.url}; const alerts=[];
  vm.runInNewContext(decodeURIComponent(makeBookmarklet(target).slice('javascript:'.length)),{location,document:{title:draft.title},window:{getSelection:()=>draft.excerpt},URLSearchParams,alert:x=>alerts.push(x)});
  return {uri:location.href,alerts};
}
const raw=(capture)=>({action:'openmarks-capture',vault:id,['capture.'+capture]:'1'});
const payload=new URLSearchParams({target:id,...source}).toString();
test('bookmarklet round-trips punctuation, target, query, fragment and multiline Unicode',()=>{
 const {uri,alerts}=invoke(source);assert.deepEqual(alerts,[]);assert.deepEqual(readCapture(Object.fromEntries(new URL(uri).searchParams),id),source);
});
test('capture rejects wrong, missing, repeated, unknown and malformed fields',()=>{
 for(const data of [raw(''),raw(payload+'&target=other'),raw(payload+'&%75rl=x'),raw(payload+'&junk=%ZZ'),raw('url=%C3%28'),{...raw(payload),...raw(payload.replace('target=', 'target=other'))},{...raw(payload),save:'true'},{...raw(payload),vault:'other'}])assert.throws(()=>readCapture(data,id));
 assert.throws(()=>readCapture(raw(payload),null));assert.throws(()=>readCapture(raw(payload),'other'));
});
test('capture validates explicit URLs and controls without blocking private bookmarks',()=>{
 for(const url of ['other','ftp://a','file:///tmp/a','https:///a','https://user:pass@example.org','https://a/\nx','https://a\\b'])assert.throws(()=>validateCapture({...source,url}));
 for(const title of ['hi\u0000','\n'])assert.throws(()=>validateCapture({...source,title}));
 assert.throws(()=>validateCapture({...source,excerpt:'hi\u001b'}));assert.equal(validateCapture({...source,url:'http://10.0.0.1/page'}),'http://10.0.0.1/page');
});
test('capture limits reject overflow and preserve complete values at the boundary',()=>{
 for(const [field,max] of Object.entries(captureLimits).filter(([k])=>k!=='uri')){
  const start=field==='url'?'https://example.org/':'';const val=start+'x'.repeat(max-start.length);const d={...source,[field]:val};
  assert.equal(invoke(d).alerts.length,0);assert.doesNotThrow(()=>validateCapture(d));assert.equal(invoke({...d,[field]:val+'x'}).alerts.length,field==='title'?0:1);assert.throws(()=>validateCapture({...d,[field]:val+'x'}));
 }
 let d={...source,excerpt:'雪'.repeat(4096)};assert.equal(invoke(d).alerts.length,1);assert.throws(()=>readCapture(raw(new URLSearchParams({target:id,...d}).toString()),id));
});
test('excerpt fence exceeds embedded fences and keeps authored notes outside',()=>{
 const text='[[wiki]] ![[embed]] ![image](url)\n%%comment%%\n---\n# heading\n````js\ncode\n````';assert.equal(captureBody(text,'notes'),`## Captured excerpt\n\n\`\`\`\`\`\n${text}\n\`\`\`\`\`\n\nnotes`);assert.equal(captureBody('','notes'),'notes');
});
test('picker applies all-term eligibility before ranking and gives body context',()=>{
 const item=(id,title,notes,collection='')=>({id,title,notes,collection,domain:'example.org',url:'https://example.org/',description:'',tags:[]});
 const rows=[item('3','Misc','quiet polar bear passage'),item('2','Polar bear census',''),item('4','Polar',''),item('1','Polar bear',''),item('5','Polar','', 'Bear')];
 const hits=pickerMatches(rows,'polar bear');assert.deepEqual(hits.map(m=>m.item.id),['1','2','5','3']);assert.match(hits.at(-1).context,/quiet polar bear/);
});
test('complete URI accepts exactly its maximum encoded length',()=>{
 // Each snow character occupies 15 characters in the doubly encoded payload.
 let excerpt='雪'.repeat(2100);
 let uri=invoke({...source,excerpt}).uri;
 excerpt+='a'.repeat(captureLimits.uri-uri.length);
 const atLimit=invoke({...source,excerpt});assert.equal(atLimit.uri.length,captureLimits.uri);assert.equal(atLimit.alerts.length,0);
 assert.equal(readCapture(Object.fromEntries(new URL(atLimit.uri).searchParams),id).excerpt,excerpt);
 assert.equal(invoke({...source,excerpt:excerpt+'a'}).alerts.length,1);
});

test('bookmarklet preserves bare percent and prepares editable titles and page breaks',()=>{
 const d={url:'https://example.org/100%?rate=50%#%',title:'A\nB'+'x'.repeat(300),excerpt:'a\fb\vc'};
 const {uri,alerts}=invoke(d);assert.deepEqual(alerts,[]);
 assert.deepEqual(readCapture(Object.fromEntries(new URL(uri).searchParams),id),{url:d.url,title:'A B'+'x'.repeat(237),excerpt:'a\nb\nc'});
 assert.throws(()=>readCapture(raw('target='+encodeURIComponent(id)+'&url=%ZZ'),id));
});

test('new bookmarklets carry version 1 and legacy bookmarklets remain readable',()=>{
 const data=Object.fromEntries(new URL(invoke(source).uri).searchParams);
 assert.ok(Object.keys(data).some(k=>k.startsWith('capture.v=1&')));
 assert.deepEqual(readCapture(raw(payload),id),source);
 assert.throws(()=>readCapture(raw(payload+'&v=2&future=x'),id),/copy your bookmarklet/i);
 assert.throws(()=>readCapture(raw(payload+'&v=1&v=1'),id));
});

test('picker snippets preserve original offsets after lowercase expansion',()=>{
 const notes='İ'.repeat(180)+'🧪'.repeat(30)+'needle '+'🧪'.repeat(100);
 const item={title:'Test',id:'a',notes,domain:'example.org',url:'https://example.org',collection:'',description:'',tags:[]};
 const [match]=pickerMatches([item],'needle');
 assert.match(match.context,/needle/);assert.equal(Array.from(match.context).some(c=>c.length===1&&c.charCodeAt(0)>=0xd800&&c.charCodeAt(0)<=0xdfff),false);
});
