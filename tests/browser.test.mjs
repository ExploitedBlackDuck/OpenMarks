import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import {parseHTML} from 'linkedom';
import {startBridge} from '../.test-build/bridge.mjs';
import {request,seal,random,sessionKey} from '../browser/wire.mjs';

function transport(t){
 if(process.env.OPENMARKS_REAL_HTTP==='1')return http;
 const original=globalThis.fetch;
 t.after(()=>{globalThis.fetch=original;});
 return {createServer(options,handler){
   const port=51234;
   globalThis.fetch=async (address,{method,body,headers={}})=>{
     const url=new URL(address);
     const req={headers:{...headers,host:url.host},url:url.pathname,method,async *[Symbol.asyncIterator](){yield body;}};
     let status=200,content;
     await handler(req,{setHeader(){},writeHead(n){status=n;},end(s){content=s;},destroy(){status=500;}});
     return {status,ok:status===200,text:async()=>content};
   };
   return {once(){},listen(n,ip,ready){assert.equal(ip,'127.0.0.1');ready();},address:()=>({port}),setTimeout(){},close(){}};
 }};
}
function setup(t){
 const items=Array.from({length:28},(_,i)=>({title:'Title '+i,url:'https://example.org/'+i,collection:'Research',tags:['tag'],notes:'private',path:'secret'}));
 const host={store:{all:()=>items,findByUrl:url=>items.find(i=>i.url===url),create:async draft=>items.push({...draft,tags:[]})},app:{vault:{getName:()=> 'QA'}},refresh:async()=>{}};
 return startBridge(transport(t),host).then(session=>{t.after(()=>session.stop());return {...session,items,host};});
}
test('browser searches all pages and never returns note bodies or paths',async t=>{
 const {code}=await setup(t);
 const data=await request(code,{action:'search',query:'TAG',offset:25});
 assert.equal(data.items.length,3);
 assert.deepEqual(Object.keys(data.items[0]),['title','url','collection']);
 assert.equal((await request(code,{action:'search',query:'private'})).total,0);
});
test('browser creates once, preserves fragments and limits writable fields',async t=>{
 const {code,items,host}=await setup(t);
 const save={action:'save',title:'Test',url:'https://example.com/?q=1#here',collection:'Test',notes:'blocked'};
 assert.equal((await request(code,save)).status,'Saved to Obsidian');
 assert.equal(items.at(-1).url,save.url);assert.equal(items.at(-1).notes,undefined);
 assert.equal((await request(code,save)).status,'Already saved');
 for(const url of ['file:///a','javascript:alert(1)','https://user:pass@example.com'])assert.ok((await request(code,{...save,url})).error);
 host.isImporting=true;assert.ok((await request(code,save)).error);
 assert.equal(items.length,29);
});
test('unpaired, replayed, stale and website requests fail',async t=>{
 const {code}=await setup(t);
 const [,port,secret]=code.split('-');
 const key=await sessionKey(secret);
 const msg={action:'search',query:'',time:Date.now(),id:random(16)};
 const send=(body,origin='moz-extension://abc')=>fetch('http://127.0.0.1:'+port+'/openmarks/v1',{method:'POST',headers:{origin},body}).then(r=>r.status);
 const packet=await seal(key,'request',msg);
 assert.equal(await send(packet,'https://example.org'),403);
 assert.equal(await send('invalid'),403);
 assert.equal(await send(packet),200);assert.equal(await send(packet),403);
 assert.equal(await send(await seal(key,'request',{...msg,id:random(16),time:0})),403);
 await assert.rejects(request('OM1-'+port+'-'+random(32),msg));
});
test('popup pairs, opens a result, saves the active tab and disconnects',async t=>{
 const {code,items}=await setup(t);
 const {document}=parseHTML(fs.readFileSync('browser/popup.html','utf8'));
 const opened=[],storage={},legacy={code:'old'};
 globalThis.document=document;
 globalThis.window={close(){}};
 globalThis.browser={storage:{local:{remove:async k=>delete legacy[k]},session:{get:async()=>storage,set:async data=>Object.assign(storage,data),remove:async k=>delete storage[k]}},tabs:{query:async()=>[{title:'Example',url:'https://example.net/#clip'}],create:async arg=>opened.push(arg.url)}};
 const el=id=>document.getElementById(id);
 el('save').reset=()=>{el('collection').value='';};
 el('query').value='';
 await import('../browser/popup.mjs');
 const e={preventDefault(){}};
 el('code').value=code;await el('pair').onsubmit(e);
 assert.equal(storage.code,code);assert.deepEqual(legacy,{});
 await document.querySelector('.entry').onclick();assert.deepEqual(opened,[items[0].url]);
 await el('add').onclick();await el('save').onsubmit(e);
 assert.equal(items.at(-1).url,'https://example.net/#clip');
 let resolveTab;
 globalThis.browser.tabs.query=()=>new Promise(resolve=>{resolveTab=resolve;});
 const pending=el('add').onclick();
 el('url').value='https://example.net/manual';
 resolveTab([{url:'https://example.net/late'}]);await pending;
 assert.equal(el('url').value,'https://example.net/manual');
 await el('disconnect').onclick();assert.equal(storage.code,undefined);
});

test('pairing reports a successful search only after a valid session request',async t=>{
 const {host}=await setup(t);
 const bridge=await startBridge(transport(t),host);
 t.after(()=>bridge.stop());
 assert.equal(bridge.connected,false);
 await request(bridge.code,{action:'search',query:'no-matching-result'});
 assert.equal(bridge.connected,true);
});
test('embedded browser assets match source and plugin version',()=>{
 const source=fs.readFileSync('src/browser-assets.ts','utf8');
 const assets=JSON.parse(source.slice(source.indexOf('= ')+2,source.lastIndexOf(';')));
 for(const name of ['manifest.json','popup.mjs','wire.mjs','popup.css','popup.html','16.png','32.png','48.png','128.png','512.png']){
   assert.deepEqual(Buffer.from(assets[name],'base64'),fs.readFileSync('browser/'+name));
 }
 assert.equal(JSON.parse(fs.readFileSync('browser/manifest.json')).version,JSON.parse(fs.readFileSync('manifest.json')).version);
});

test('without session storage pairing stays in the popup and never writes a local code',async t=>{
 const {code}=await setup(t);
 const {document}=parseHTML(fs.readFileSync('browser/popup.html','utf8'));
 globalThis.document=document;
 let writes=0;
 globalThis.browser={storage:{local:{remove:async()=>{},set:async()=>{writes++;}}}};
 const el=id=>document.getElementById(id);
 el('save').reset=()=>{};
 el('query').value='';
 await import('../browser/popup.mjs?no-session');
 el('code').value=code;
 await el('pair').onsubmit({preventDefault(){}});
 assert.equal(el('pair').hidden,true);
 assert.equal(writes,0);
 await el('disconnect').onclick();
 assert.equal(el('pair').hidden,false);
 assert.equal(el('code').value,'');
});
