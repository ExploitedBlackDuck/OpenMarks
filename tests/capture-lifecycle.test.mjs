import test from 'node:test';
import assert from 'node:assert/strict';
import {parseHTML} from 'linkedom';
import {Plugin,DashboardView,CaptureModal,registeredVaultId} from '../.test-build/application.mjs';
import {fakeApp} from './vault-fixture.mjs';
import {Modal,Setting,TFile,Platform,FileSystemAdapter,setRequestUrlHandler} from './obsidian-mock.mjs';

const {document,HTMLElement,HTMLSelectElement}=parseHTML('<html><body></body></html>');
globalThis.window=globalThis;
Object.assign(HTMLElement.prototype,{
  createEl(tag,opts={}){const e=document.createElement(tag);if(opts.cls)e.className=opts.cls;if(opts.text)e.textContent=opts.text;if(opts.value)e.value=opts.value;for(const [k,v] of Object.entries(opts.attr??{}))e.setAttribute(k,v);this.append(e);return e;},
  createDiv(opts){return this.createEl('div',opts);},createSpan(opts){return this.createEl('span',opts);},
  empty(){this.replaceChildren();},addClass(cls){this.classList.add(cls);},setText(text){this.textContent=text;}
});
Object.defineProperty(HTMLSelectElement.prototype,'value',{configurable:true,get(){return this.getAttribute('value');},set(v){this.setAttribute('value',v);}});
Setting.prototype.setName=function(label){this.controlEl=this.container.createDiv();this.label=label;return this;};
Setting.prototype.addTextArea=function(fn){const control={setValue(){return this;},onChange(){return this;}};fn(control);return this;};
Setting.prototype.addText=function(fn){
 const input=this.controlEl.createEl('input',{attr:{'aria-label':this.label}});
 fn({setValue(value){input.value=value;return this;},onChange(change){input.addEventListener('input',()=>change(input.value));return this;}});
 return this;
};
Modal.prototype.close=function(){this.closed=true;};
const wait=()=>new Promise(r=>setTimeout(r,2));
async function until(check){for(let i=0;i<1500;i++){if(check())return;await wait();}assert.fail('Fixture timed out');}

test('startup gates the picker and capture; creation and real card redraw share one consent-controlled job',async(t)=>{
 const {app,files}=fakeApp();const handlers={},commands={};let layout,view;
 const plugin=new Plugin();t.after(()=>plugin.onunload());plugin.app=app;plugin.loadData=async()=>({onboardingCompleted:true,automaticFavicons:false,faviconPrivacyChoice:true});plugin.saveData=async()=>{};
 Object.assign(plugin,{addSettingTab(){},registerView(){},addRibbonIcon(){},registerEvent(){},addCommand(cmd){commands[cmd.id]=cmd;},registerObsidianProtocolHandler(_,handler){handlers.uri=handler;}});
 app.workspace={onLayoutReady(fn){layout=fn;},getLeavesOfType(type){return view && type===view.getViewType()?[{view}]:[];}};
 app.vault.getName=()=> 'Test';app.vault.on=(key,fn)=>{handlers[key]=fn;};
 const create=app.vault.create;
 app.vault.create=async(...args)=>{const f=await create(...args);handlers.create(f);return f;};
 app.vault.adapter={writeBinary:async(path)=>files.set(path,new TFile(path))};app.vault.getResourcePath=f=>f.path;
 await plugin.onload();
 let ready=false;plugin.initialization.then(()=>ready=true);await wait();assert.equal(ready,false);
 layout();await plugin.initialization;assert.equal(ready,true);assert.ok(commands['open-bookmark']);assert.equal(commands['open-bookmark'].hotkeys,undefined);
 const calls=[];let releaseMetadata;
 setRequestUrlHandler(async({url})=>{
   calls.push(url);
   if(url.endsWith('icon.png'))return {status:200,headers:{'content-type':'image/png'},arrayBuffer:Uint8Array.of(137,80,78,71,13,10,26,10).buffer};
   await new Promise(r=>releaseMetadata=r);
   return {status:200,headers:{'content-type':'text/html'},text:'<link rel="icon" href="/icon.png">'};
 });
 view=new DashboardView({},plugin);view.app=app;view.contentEl=document.createElement('div');
 const open=(url,excerpt='kept')=>{
   const m=new CaptureModal(app,plugin,{url,title:'---',excerpt});m.modalEl=document.createElement('div');m.titleEl=document.createElement('h2');m.contentEl=document.createElement('div');m.onOpen();return m;
 };
 const save=async m=>{m.contentEl.querySelector('.mod-cta').click();await until(()=>m.closed || !m.contentEl.querySelector('.mod-cta').disabled);};
 const cancel=open('https://example.org/cancel');cancel.close();assert.equal(files.size,0);assert.deepEqual(calls,[]);
 const off=open('https://example.org/before-edit');
 const edited=off.contentEl.querySelector('input[aria-label="URL"]');
 edited.value='\t https://example.org/off\u00a0';edited.dispatchEvent(new document.defaultView.Event('input'));
 await save(off);await view.render();assert.equal(off.closed,true);assert.deepEqual(calls,[]);
 await plugin.store.delete(plugin.store.findByUrl('https://example.org/off').id);
 plugin.automaticFavicons=true;
 const duplicate=open('https://example.org/dup');
 const other=open('https://example.org/dup','pending excerpt');
 plugin.automaticFavicons=false;
 await save(duplicate);
 other.contentEl.querySelector('.mod-cta').click();
 assert.equal(other.contentEl.querySelector('.mod-cta').disabled,true);
 assert.match(other.contentEl.textContent,/Already saved/);
 assert.equal(other.contentEl.querySelector('textarea').value,'pending excerpt');
 plugin.automaticFavicons=true;
 const priv=open('http://10.1.2.3/path');await save(priv);
 const pending=open('https://www.python.org/guide#topic');
 const failedCreate=app.vault.create;app.vault.create=async()=>{throw Error('disk full');};await save(pending);assert.ok(!pending.closed);assert.match(pending.contentEl.textContent,/disk full/);assert.equal(pending.contentEl.querySelector('textarea').value,'kept');app.vault.create=failedCreate;
 view.filters={query:'www.python.org'};
 plugin.beginImport();await save(pending);plugin.endImport();await until(()=>Boolean(releaseMetadata));await view.render();
 assert.equal(view.contentEl.querySelectorAll('.openmarks-card').length,1);assert.deepEqual(calls,['https://www.python.org/guide#topic']);releaseMetadata();
 await until(()=>plugin.faviconQueue.state.completed===1);assert.deepEqual(calls,['https://www.python.org/guide#topic','https://www.python.org/icon.png']);
 await view.render();assert.equal(plugin.faviconQueue.state.completed,1);assert.equal(calls.length,2);
 const cached=open('https://www.python.org/other');await save(cached);await until(()=>Boolean(plugin.store.findByUrl('https://www.python.org/other').favicon));await view.render();assert.equal(calls.length,2);
 plugin.onunload();
});

test('a URI received before preferences and layout waits for the loaded index',async(t)=>{
 const {app}=fakeApp();
 const plugin=new Plugin(); plugin.app=app;let receive,layout,loadPrefs;const shown=[];
 const originalOpen=Modal.prototype.open;
 Modal.prototype.open=function(){shown.push(this);};
 t.after(()=>{Modal.prototype.open=originalOpen;Platform.isDesktopApp=false;delete window.require;plugin.onunload();});
 Platform.isDesktopApp=true;
 const id='0123456789abcdef';
 window.require=name=>({
   'fs/promises':{readFile:()=>JSON.stringify({vaults:{[id]:{path:'/vault'}}}),realpath:async p=>p},
   os:{homedir:()=>'/test'},process:{platform:'darwin'},path:{join:(...parts)=>parts.join('/')}
 }[name]);
 app.vault.getName=()=> 'Same name';app.vault.adapter=Object.assign(new FileSystemAdapter(),{getBasePath:()=>'/vault'});
 app.vault.on=()=>{};app.workspace={onLayoutReady(fn){layout=fn;},getLeavesOfType(){return [];}};
 plugin.loadData=()=>new Promise(r=>loadPrefs=r);plugin.saveData=()=>assert.fail('capture changed preferences');
 Object.assign(plugin,{registerObsidianProtocolHandler(_,fn){receive=fn;},registerView(){},addCommand(){},addRibbonIcon(){},addSettingTab(){},registerEvent(){}});
 const startup=plugin.onload();
 const capture=receive({action:'openmarks-capture',vault:id,['capture.'+new URLSearchParams({target:id,url:'https://example.org/',title:'test',excerpt:'text'}).toString()]:'1'});
 assert.equal(shown.length,0);loadPrefs(null);await startup;assert.equal(shown.length,0);layout();await capture;
 assert.equal(shown.length,2);assert.ok(shown[1] instanceof CaptureModal);assert.equal(plugin.faviconPrivacyChoice,false);assert.equal(plugin.store.all().length,0);
 plugin.saveData=async()=>{};
 const saved=await plugin.store.create({url:'https://example.org/'});
 await plugin.afterCapture(saved);
 assert.equal(shown[0].closed,true);assert.equal(plugin.onboardingCompleted,true);
 assert.equal(plugin.automaticFavicons,false);assert.equal(plugin.faviconPrivacyChoice,false);
});

test('three bookmarks on one failing origin record one backoff and one timer',async t=>{
 const plugin=new Plugin();plugin.automaticFavicons=true;
 const items=['a','b','c'].map(id=>({id,url:'https://example.org/'+id,favicon:''}));
 plugin.store={get:id=>items.find(item=>item.id===id)};
 plugin.app={vault:{getAbstractFileByPath:()=>null}};
 let attempts=0,timers=0;
 plugin.scheduleFaviconRetry=()=>timers++;
 plugin.resolveOriginFavicon=async()=>{attempts++;await wait();throw Error('offline');};
 t.after(()=>plugin.onunload());
 await Promise.all(items.map(item=>assert.rejects(plugin.retrieveFavicon(item,new AbortController().signal,false))));
 assert.equal(attempts,1);assert.equal(timers,1);assert.equal(plugin.faviconRecord(items[0]).failures,1);
});

test('manual refresh only forces jobs from that invocation',async t=>{
 const plugin=new Plugin();const file={id:'manual',url:'https://one.example.org/'};
 const later={id:'later',url:'https://two.example.org/'};
 plugin.app={workspace:{getLeavesOfType:()=>[]},vault:{getAbstractFileByPath:()=>null}};
 plugin.store={all:()=>[file],get:id=>id===file.id?file:later};
 plugin.automaticFavicons=true;
 const seen=[];plugin.retrieveFavicon=async(item,signal,manual)=>{seen.push([item.id,manual]);};
 plugin.createFaviconQueue();t.after(()=>plugin.onunload());
 await plugin.refreshAllFavicons();await until(()=>seen.length===1);
 plugin.enqueueFavicons([later]);await until(()=>seen.length===2);
 assert.deepEqual(seen,[['manual',true],['later',false]]);
});

test('queued waves share one origin backoff and retry surviving sibling bookmarks',async t=>{
 const plugin=new Plugin();plugin.automaticFavicons=true;
 const items=Array.from({length:7},(_,i)=>({id:String(i),url:'https://example.org/'+i,favicon:''}));
 const origin='https://example.org';
 plugin.store={all:()=>items,get:id=>items.find(item=>item.id===id)};
 plugin.app={workspace:{getLeavesOfType:()=>[]},vault:{getAbstractFileByPath:()=>null}};
 let attempts=0,retry;
 const originalTimer=window.setTimeout;
 t.mock.method(window,'setTimeout',(fn,ms,...args)=>{
   if(ms>3500000){retry=fn;return 42;}
   return originalTimer(fn,ms,...args);
 });
 plugin.resolveOriginFavicon=async()=>{attempts++;await wait();throw Error('offline');};
 plugin.createFaviconQueue();t.after(()=>plugin.onunload());
 plugin.enqueueFavicons(items);
 await until(()=>plugin.faviconQueue.state.completed+plugin.faviconQueue.state.failed===7);
 assert.equal(attempts,1);assert.equal(plugin.faviconCacheIndex[origin].failures,1);
 assert.equal(plugin.faviconRetryTimers.size,1);
 items.shift();plugin.faviconCacheIndex[origin].retryAt=new Date(0).toISOString();
 let retried;plugin.enqueueFavicons=marks=>{retried=marks.map(m=>m.id);};
 retry();assert.deepEqual(retried,['1','2','3','4','5','6']);
});

test('a hanging or unreadable registry alias cannot authorize capture',async t=>{
 t.mock.method(window,'setTimeout',fn=>setImmediate(fn));
 const id='0123456789abcdef'; const other='123456789abcdef0';
 const adapter=Object.assign(new FileSystemAdapter(),{getBasePath:()=>'/vault'});
 const {app}=fakeApp();app.vault.adapter=adapter;Platform.isDesktopApp=true;
 let alias=()=>new Promise(()=>{});
 window.require=name=>({
  'fs/promises':{readFile:async()=>JSON.stringify({vaults:{[id]:{path:'/vault'},[other]:{path:'/alias'}}}),realpath:p=>p==='/alias'?alias():Promise.resolve(p)},
  os:{homedir:()=>'/test'},process:{platform:'darwin'},path:{join:(...parts)=>parts.join('/')}
 }[name]);
 t.after(()=>{Platform.isDesktopApp=false;delete window.require;});
 assert.equal(await registeredVaultId(app),null);
 alias=async()=>{throw Object.assign(Error('unreadable'),{code:'EACCES'});};
 assert.equal(await registeredVaultId(app),null);
 alias=async()=>'/vault';assert.equal(await registeredVaultId(app),null);
 alias=async()=>{throw Object.assign(Error('missing'),{code:'ENOENT'});};
 assert.equal(await registeredVaultId(app),id);
});

test('manual refresh attempts a failing origin once per command, including with consent off',async t=>{
 const plugin=new Plugin();plugin.automaticFavicons=false;
 const items=Array.from({length:7},(_,i)=>({id:String(i),url:'https://example.org/'+i,favicon:''}));
 plugin.store={all:()=>items,get:id=>items.find(item=>item.id===id)};
 plugin.app={workspace:{getLeavesOfType:()=>[]},vault:{getAbstractFileByPath:()=>null}};
 let attempts=0;
 plugin.resolveOriginFavicon=async()=>{attempts++;await wait();throw Error('offline');};
 plugin.createFaviconQueue();t.after(()=>plugin.onunload());
 for(const expected of [1,2]){
   await plugin.refreshAllFavicons();
   await until(()=>plugin.faviconQueue.state.failed===items.length);
   assert.equal(attempts,expected);assert.equal(plugin.faviconRecord(items[0]).failures,expected);
   assert.equal(plugin.faviconRetryTimers.size,0);
 }
});

test('an external-open rejection leaves last_opened alone',async t=>{
 const plugin=new Plugin();let calls=0;
 Platform.isDesktopApp=true;window.require=()=>({shell:{openExternal:async()=>{calls++;throw Error('failed');}}});
 plugin.store={update:()=>assert.fail('failed opens cannot update last_opened')};
 t.after(()=>{Platform.isDesktopApp=false;delete window.require;});
 await plugin.openBookmark({id:'abc',url:'https://example.org'});assert.equal(calls,1);
});

test('disabling retrieval and clearing the cache release retry timers',async t=>{
 const plugin=new Plugin();plugin.app={workspace:{getLeavesOfType:()=>[]}};plugin.store={all:()=>[]};
 plugin.savePreferences=plugin.refresh=async()=>{};plugin.createFaviconQueue();t.after(()=>plugin.onunload());
 for(const action of [()=>plugin.setAutomaticFavicons(false),()=>plugin.clearFaviconCacheConfirmed()]){
   plugin.faviconRetryTimers.set('https://example.org',setTimeout(()=>{},60000));
   await action();assert.equal(plugin.faviconRetryTimers.size,0);
 }
});
