import test from 'node:test';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {parseHTML} from 'linkedom';
import {Plugin,DashboardView,CaptureModal,prepareExtension,registeredVaultId,BookmarkDetailsModal,BookmarkHelpModal} from '../.test-build/application.mjs';
import {fakeApp} from './vault-fixture.mjs';
import {Modal,Setting,TFile,Platform,FileSystemAdapter,setRequestUrlHandler,setApiVersion} from './obsidian-mock.mjs';

const {document,HTMLElement,HTMLSelectElement}=parseHTML('<html><body></body></html>');
globalThis.window=globalThis;
globalThis.createDiv=()=>document.createElement('div');
document.adoptNode ??= node=>node;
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
 assert.equal(Platform.isDesktopApp,false);
 assert.equal(commands['browser-extensions'],undefined);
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
 app.appId=id;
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

test('desktop capture uses only the current app ID and fails closed',t=>{
 const {app}=fakeApp();
 app.vault.adapter=new FileSystemAdapter();
 Platform.isDesktopApp=true;
 t.after(()=>{Platform.isDesktopApp=false;});
 for(const id of [undefined,null,123,'','Same name','0123456789abcdeZ', ['0123456789abcdef']]){
   app.appId=id;assert.equal(registeredVaultId(app),null);
 }
 app.appId='0123456789abcdef';
 assert.equal(registeredVaultId(app),app.appId);
 Platform.isDesktopApp=false;
 assert.equal(registeredVaultId(app),null);
 Platform.isDesktopApp=true;
 Object.defineProperty(app,'appId',{get(){throw Error('unavailable')}});
 assert.equal(registeredVaultId(app),null);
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

test('bookmark details separates the saved passage from private notes and copies three distinct links', async t => {
  const { captureBody } = await import('../.test-build/capture.mjs');
  const passage = 'First 🧪 line\n\n```\n![private](image)\nLast line';
  const item = { title: 'A [source]', url: 'https://example.org/a(b)?q=a+b&v=2#part',
    collection: 'Lab', tags: ['test'], path: 'Bookmarks/source.md', notes: captureBody(passage, 'PRIVATE notes') };
  const file = new TFile(item.path);
  const app = { vault: { getAbstractFileByPath: () => file }, fileManager: {
    generateMarkdownLink(target, from, subpath, alias) {
      assert.equal(target, file); assert.equal(alias, item.title); return '[[Bookmarks/source|A source]]';
    }
  }};
  const copied = [];
  const old = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  Object.defineProperty(globalThis, 'navigator', { configurable: true, value: { clipboard: { writeText: async value => copied.push(value) } } });
  t.after(() => { if (old) Object.defineProperty(globalThis, 'navigator', old); else delete globalThis.navigator; });
  const modal = new BookmarkDetailsModal(app, item);
  const render = () => {
    for (const key of ['contentEl', 'modalEl', 'titleEl']) modal[key] = document.createElement('div');
    modal.onOpen();
    return [...modal.contentEl.querySelectorAll('button')];
  };
  const buttons = render();
  assert.match(modal.contentEl.textContent, /PRIVATE notes/);
  assert.equal(modal.contentEl.querySelector('img'), null);
  assert.deepEqual(buttons.map(b => b.textContent), ['Copy as Markdown link','Copy passage with source','Copy link to bookmark note']);
  for (const button of buttons) button.click();
  const link = '[A \\[source\\]](<https://example.org/a(b)?q=a+b&amp;v=2#part>)';
  assert.deepEqual(copied, [link, ['````', passage, '````', '', link].join('\n'), '[[Bookmarks/source|A source]]']);
  item.notes = captureBody('One line', 'PRIVATE notes').replace('One line\n```', 'One line\n  ```` ');
  render()[1].click();
  assert.equal(copied.at(-1), ['```', 'One line', '```', '', link].join('\n'));
  item.notes = '## Captured excerpt\n\n```\nunclosed\nPRIVATE';
  assert.equal(render().length, 2);
  assert.match(modal.contentEl.textContent, /Personal notes/);
});

test('quick start and version notes render offline from bundled content', () => {
  for (const quick of [true,false]) {
    const modal = new BookmarkHelpModal({},quick);
    modal.titleEl = document.createElement('h2'); modal.contentEl = document.createElement('div');
    modal.onOpen();
    if (quick) assert.match(modal.titleEl.textContent, /quick start/);
    else assert.equal(modal.titleEl.textContent, 'What’s new in OpenMarks '+JSON.parse(readFileSync('manifest.json','utf8')).version);
    assert.match(modal.contentEl.textContent, /Bookmark details|bookmark’s actions menu/);
    assert.equal(modal.contentEl.querySelectorAll('li').length, quick ? 5 : 0);
  }
});

test('The dashboard limits initial rendering and combines exact site and tag filters',async()=>{
 const {makeBookmark}=await import('../.test-build/model.mjs');
 const items=Array.from({length:105},(_,n)=>makeBookmark({url:'https://'+(n===1?'docs.':'')+'example.org/'+n,tags:n<4?['Guide']:[]}));
 const view=new DashboardView({}, {store:{all:()=>items, issues:[]}, displayMode:'comfortable', faviconProgressText:''});
 view.app=fakeApp().app;
 const root=view.contentEl=document.createElement('div');
 await view.render();
 const count=()=>root.querySelectorAll('.openmarks-favicon').length;
 assert.equal(count(),100);
 root.querySelector('.openmarks-grid > button').click();
 assert.equal(count(),105);
 const choose=(field,value)=>{
   const select=root.querySelector('[aria-label="Filter by '+field+'"]');
   select.value=value;
   select.dispatchEvent(new document.defaultView.Event('change'));
 };
 choose('tag','guide');assert.equal(count(),4);
 choose('domain','example.org');assert.equal(count(),3);
 root.querySelector('[data-filter="All bookmarks"]').click();
 assert.equal(count(),100);
});

test('XBEL preview displays differences and commits only new bookmarks after confirmation',async()=>{
 globalThis.DOMParser=document.defaultView.DOMParser;
 const {ImportModal}=await import('../.test-build/ui.mjs');
 const {makeBookmark}=await import('../.test-build/model.mjs');
 const saved=makeBookmark({title:'Original',url:'https://example.org/1',notes:'private annotation'});
 const creates=[];
 let locked=false;
 const modal=new ImportModal({},{
   beginImport:()=>locked=true,endImport:()=>locked=false,
   store:{all:()=>[saved],create:async draft=>{creates.push(draft);return makeBookmark(draft);}},
   deferFavicons(){},async refresh(){}
 });
 modal.titleEl=document.createElement('h2');modal.modalEl=document.createElement('div');
 const body=modal.contentEl=document.createElement('div');
 modal.onOpen();
 const input=body.querySelector('input');
 const xml='<xbel><bookmark href="https://example.org/1"><title>Renamed</title></bookmark><bookmark href="https://example.org/2"><title>New</title></bookmark></xbel>';
 input.files=[{name:'sample.xbel',size:xml.length,text:async()=>xml}];
 input.dispatchEvent(new document.defaultView.Event('change'));
 await wait();
 assert.equal(creates.length,0);
 assert.match(body.textContent,/Saved · Original/);
 assert.match(body.textContent,/Incoming · Renamed/);
 assert.doesNotMatch(body.textContent,/private annotation/);
 body.querySelector('.mod-cta').click();
 await wait();
 assert.deepEqual(creates.map(x=>x.url),['https://example.org/2']);
 assert.equal(saved.notes,'private annotation');
 assert.equal(locked,false);
});
test('Dashboard avoids vault storage before Obsidian 1.8.7',async t=>{
 t.after(()=>setApiVersion('1.8.7'));
 for(const version of ['1.7.2','1.8.6','1.8.7','1.15.1']){
  setApiVersion(version);
  let reads=0;
  const view=new DashboardView({}, {store:{all:()=>[],issues:[]},displayMode:'list',faviconProgressText:''});
  view.app={loadLocalStorage:()=>{reads++;return []},saveLocalStorage(){}};
  view.contentEl=document.createElement('div');
  await view.render();
  const supported=['1.8.7','1.15.1'].includes(version);
  assert.equal(Boolean(view.contentEl.querySelector('.openmarks-saved')),supported,version);
  assert.equal(reads>0,supported,version);
  assert.ok(view.contentEl.querySelector('.openmarks-grid'));
 }
});

test('Saved searches restore filters across dashboard sessions and handle missing tags',async()=>{
 const {makeBookmark}=await import('../.test-build/model.mjs');
 const items=[makeBookmark({url:'https://example.org/a',tags:['Guide']}),makeBookmark({url:'https://example.org/b'})];
 let stored;
 const open=async()=>{
 const view=new DashboardView({}, {store:{all:()=>items, issues:[]},displayMode:'list',faviconProgressText:''});
 view.app={loadLocalStorage:()=>structuredClone(stored),saveLocalStorage:(k,v)=>stored=structuredClone(v)};
 view.contentEl=document.createElement('div');await view.render();return view.contentEl;
 };
 let root=await open();
 const select=root.querySelector('[aria-label="Filter by tag"]');select.value='guide';select.dispatchEvent(new document.defaultView.Event('change'));
 root.querySelector('[aria-label="Search name"]').value='Saved guides';
 root.querySelector('.openmarks-saved button').click();
 assert.equal(stored.length,1);
 root=await open();
 const apply=()=>[...root.querySelectorAll('.openmarks-saved button')].find(b=>b.textContent==='Saved guides').click();
 apply();assert.equal(root.querySelectorAll('.openmarks-favicon').length,1);
 items.shift();apply();assert.equal(root.querySelectorAll('.openmarks-favicon').length,0);
 root.querySelector('[aria-label="Clear saved search"]').click();assert.equal(root.querySelectorAll('.openmarks-favicon').length,1);
 root.querySelector('[aria-label="Remove saved search Saved guides"]').click();assert.deepEqual(stored,[]);
});

test('Reading lists keep page two, follow the current order and omit annotations',async t=>{
 const {makeBookmark}=await import('../.test-build/model.mjs');
 const items=Array.from({length:105},(_,n)=>makeBookmark({url:'https://example.org/'+n+'#page',title:'Link '+n,notes:'private annotation'}));
 const view=new DashboardView({}, {store:{all:()=>items, issues:[]},displayMode:'list',faviconProgressText:''});
 view.app=fakeApp().app;
 const root=view.contentEl=document.createElement('div');
 const copied=[];
 const prior=Object.getOwnPropertyDescriptor(globalThis,'navigator');
 Object.defineProperty(globalThis,'navigator',{configurable:true,value:{clipboard:{writeText:async text=>copied.push(text)}}});
 t.after(()=>prior?Object.defineProperty(globalThis,'navigator',prior):delete globalThis.navigator);
 await view.render();
 root.querySelector('.openmarks-grid > button').click();
 root.querySelector('.openmarks-select-button').click();
 const select=n=>{const c=root.querySelector('[aria-label="Select Link '+n+'"]');c.checked=true;c.dispatchEvent(new document.defaultView.Event('change'));};
 select(104);select(0);
 await view.render();
 assert.equal(root.querySelectorAll('.openmarks-favicon').length,105);
 assert.equal(root.querySelector('[aria-label="Select Link 104"]').checked,true);
 const copy=()=>[...root.querySelectorAll('button')].find(b=>b.textContent==='Copy reading list').click();
 copy();await wait();
 assert.deepEqual(copied,['- [Link 0](<https://example.org/0#page>)\n- [Link 104](<https://example.org/104#page>)']);
 const search=root.querySelector('.openmarks-search');search.value='Link 104';search.dispatchEvent(new document.defaultView.Event('input'));copy();await wait();
 assert.equal(copied.length,1);
});

test('Duplicate capture requires an explicit preview and confirmation before append',async()=>{
 const {makeBookmark}=await import('../.test-build/model.mjs');
 const saved=makeBookmark({url:'https://example.org/demo',notes:'private notes'});
 const calls=[];
 const host={defaultCollection:'Research',store:{findByUrl:()=>saved,findAllByUrl:()=>[saved],appendPassage:async(...args)=>calls.push(args)},refresh:async()=>{}};
 const m=new CaptureModal({vault:{getName:()=> 'Test'}},host,{url:saved.url,title:'New title',excerpt:'a \n```\nb'});
 for (const k of ['modalEl','contentEl','titleEl'])m[k]=document.createElement('div');
 m.onOpen();
 const click=text=>[...m.contentEl.querySelectorAll('button')].find(b=>b.textContent===text).click();
 click('Preview additional passage');assert.equal(calls.length,0);
 assert.doesNotMatch(m.contentEl.textContent,/private notes/);
 click('Append passage');await wait();
 assert.equal(calls.length,1);assert.equal(calls[0][0],saved);
 assert.match(calls[0][1],/````\na \n```\nb\n````/);
});

function referenceFixture(paths) {
  const item = { path:'Bookmarks/source.md', title:'Paper', domain:'www.example.org',
    url:'https://www.example.org/article', notes:'', tags:[] };
  const files = new Map([item.path,...paths].map(path => [path,new TFile(path)]));
  const resolvedLinks = Object.fromEntries([...files.keys(),'gone.md'].map(path => [path,{[item.path]:2}]));
  const opened = [];
  const app = { vault:{getAbstractFileByPath:path=>files.get(path)}, metadataCache:{resolvedLinks},
    workspace:{getLeaf:kind=>({openFile:async file=>opened.push([kind,file.path])})} };
  const modal = new BookmarkDetailsModal(app,item,domain=>opened.push(domain));
  modal.close = () => {};
  for (const key of ['contentEl','modalEl','titleEl']) modal[key]=document.createElement('div');
  return {modal,files,opened,app,root:modal.contentEl};
}

test('References count distinct Markdown sources, exclude self and missing files, and open the exact path',async()=>{
  const {modal,files,opened,root}=referenceFixture(['B/Note.md','A/Note.md','Other.canvas']);
  modal.onOpen();
  const buttons=[...root.querySelectorAll('.openmarks-reference')];
  assert.deepEqual(buttons.map(b=>b.textContent),['A/Note.md','B/Note.md']);
  files.delete('A/Note.md');
  buttons[0].click();
  buttons[1].click();
  await Promise.resolve();
  assert.deepEqual(opened,[['tab','B/Note.md']]);
});

test('References paginate in groups of 25 without losing entries or parsing note names as HTML',()=>{
  const {modal,root}=referenceFixture([...Array.from({length:50},(_,i)=>i+'.md'),'<img>.md']);
  modal.onOpen();
  const list=root.querySelector('.openmarks-references');
  assert.equal(list.querySelectorAll('.openmarks-reference').length,25);
  for(const n of [50,51]){
    [...list.querySelectorAll('button')].find(b=>b.textContent==='Show more notes').click();
    assert.equal(list.querySelectorAll('.openmarks-reference').length,n);
  }
  assert.equal(list.querySelector('img'),null);
  assert.equal(list.querySelectorAll('button').length,51);
});

test('More from this site passes the exact hostname even when the link index is unavailable',()=>{
  const {modal,root,app,opened}=referenceFixture([]);
  delete app.metadataCache;
  modal.onOpen();
  assert.match(root.textContent,/index is unavailable/);
  root.querySelector('.openmarks-more-site').click();
  assert.deepEqual(opened,['www.example.org']);
});

async function duplicateCaptureFixture() {
  const {makeBookmark}=await import('../.test-build/model.mjs');
  const {captureBody}=await import('../.test-build/capture.mjs');
  const saved=makeBookmark({url:'https://example.org/item#p',title:'Saved title',tags:['alpha'],
    notes:captureBody('Saved excerpt','Private annotation')});
  const matches=[saved],calls=[];
  const host={defaultCollection:'Lab',store:{findByUrl:url=>url===saved.url?saved:undefined,
    findAllByUrl:()=>matches,appendPassage:async(...args)=>calls.push(args)},refresh:async()=>{}};
  const m=new CaptureModal({vault:{getName:()=> 'Test'}},host,{url:saved.url,title:'<img src=x>',excerpt:'New excerpt'});
  for(const k of ['modalEl','contentEl','titleEl'])m[k]=document.createElement('div');
  m.onOpen();
  const root=m.contentEl;
  const click=text=>[...root.querySelectorAll('button')].find(b=>b.textContent===text).click();
  return {root,click,matches,calls};
}

test('Compare capture renders untrusted titles as text and removes private text on hide and close',async()=>{
  const {root,click,calls}=await duplicateCaptureFixture();
  click('Compare bookmarks');
  assert.equal(root.querySelectorAll('img').length,0);
  const table=root.querySelector('table');
  for(const s of ['Saved title','<img src=x>','alpha','#p'])assert.ok(table.textContent.includes(s));
  assert.doesNotMatch(table.textContent,/Private annotation|Saved excerpt|New excerpt/);
  click('Show excerpts and notes');
  for(const s of ['Private annotation','Saved excerpt','New excerpt'])assert.ok(table.textContent.includes(s));
  click('Hide excerpts and notes');
  assert.doesNotMatch(root.textContent,/Private annotation/);
  click('Show excerpts and notes');click('Close comparison');
  assert.equal(root.querySelector('table'),null);
  assert.equal(calls.length,0);
});

test('Changing a capture invalidates its comparison and blocks a stale append after a second match',async()=>{
  const {root,click,matches,calls}=await duplicateCaptureFixture();
  click('Compare bookmarks');click('Show excerpts and notes');
  const title=root.querySelector('input');
  title.value='Edited';
  title.dispatchEvent(new document.defaultView.Event('input',{bubbles:true}));
  assert.equal(root.querySelector('table'),null);
  click('Preview additional passage');
  matches.push({...matches[0],id:'second'});
  click('Append passage');await wait();
  assert.equal(calls.length,0);
  assert.match(root.textContent,/Review it again/);
});

test('dashboard reuses unchanged cards but replaces edited and removed results',async()=>{
 const {makeBookmark}=await import('../.test-build/model.mjs');
 const items=['One','Two'].map(title=>makeBookmark({title,url:'https://example.org/'+title}));
 const view=new DashboardView({}, {store:{all:()=>items,issues:[]},displayMode:'list',faviconProgressText:''});
 view.app=fakeApp().app;
 const root=view.contentEl=document.createElement('div');
 await view.render();
 const input=root.querySelector('.openmarks-search');
 const filter=value=>{input.value=value;input.dispatchEvent(new document.defaultView.Event('input'));};
 const first=root.querySelector('.openmarks-title');
 filter('missing');assert.equal(root.querySelector('.openmarks-title'),null);
 filter('');assert.equal(root.querySelector('.openmarks-title'),first);
 items[0]={...items[0],title:'Updated'};items.pop();filter('');
 assert.equal(root.querySelectorAll('.openmarks-title').length,1);
 assert.equal(root.querySelector('.openmarks-title').textContent,'Updated');
 assert.notEqual(root.querySelector('.openmarks-title'),first);
});
test('dashboard drops cards across collection changes and resets selection controls',async()=>{
 const {makeBookmark}=await import('../.test-build/model.mjs');
 const items=[makeBookmark({title:'One',url:'https://example.org/',collection:'Reading'})];
 const view=new DashboardView({}, {store:{all:()=>items,issues:[]},displayMode:'list',faviconProgressText:''});
 view.app=fakeApp().app;
 const root=view.contentEl=document.createElement('div');
 await view.render();
 const label=()=>root.querySelector('.openmarks-grid .openmarks-collection');
 assert.ok(label());
 root.querySelector('[data-filter="Reading"]').click();assert.equal(label(),null);
 root.querySelector('[data-filter="All bookmarks"]').click();assert.ok(label());
 root.querySelector('.openmarks-select-button').click();assert.ok(root.querySelector('.openmarks-selection'));
 root.querySelector('.openmarks-select-button').click();assert.equal(root.querySelector('.openmarks-selection'),null);
});

test('paged bookmarks keep unique controls, actions and favorite state',async()=>{
 const {makeBookmark}=await import('../.test-build/model.mjs');
 const items=Array.from({length:101},(_,i)=>makeBookmark({title:'Page '+i,url:'https://example.org/'+i,favorite:i%2===0}));
 const calls=[];
 const view=new DashboardView({}, {store:{all:()=>items,issues:[],update:async(id,patch)=>calls.push([id,patch])},refresh:()=>{},displayMode:'list',faviconProgressText:''});
 view.app=fakeApp().app;
 const root=view.contentEl=document.createElement('div');
 await view.render();
 const more=root.querySelector('.openmarks-grid > button');
 more.click();more.click();
 const buttons=[...root.querySelectorAll('.openmarks-grid [aria-pressed]')];
 assert.equal(buttons.length,101);
 assert.equal(root.querySelector('.openmarks-grid > button'),null);
 for(const button of buttons){
   const item=items.find(x=>button.dataset.focusKey==='bookmark:'+x.id+':favorite');
   assert.ok(button.title.includes(item.title));
   assert.equal(button.getAttribute('aria-pressed'),String(item.favorite));
   assert.equal(button.classList.contains('is-favorite'),item.favorite);
   button.click();
   assert.deepEqual(calls.at(-1),[item.id,{favorite:!item.favorite}]);
 }
 assert.equal(calls.length,101);
});

test('preview exports stay inside a fresh vault folder and write the manifest last',async()=>{
 const folders=new Set();
 const files=new Map();
 const vault={
  adapter:Object.assign(new FileSystemAdapter(),{getFullPath:path=>'/test/'+path}),
  async createFolder(name){assert.match(name,/^OpenMarks-(Firefox|Chromium|Safari)-[a-f0-9-]+$/);assert.ok(!folders.has(name));folders.add(name);},
  async createBinary(path,data){
    const [folder,file,...rest]=path.split('/');
    assert.ok(folders.has(folder)&&file&&rest.length===0&&!files.has(path));
    files.set(path,Buffer.from(data));
  }
 };
 for(const name of ['Chromium','Safari','Firefox','Firefox']){
   files.clear();
   const folder=(await prepareExtension(name,{vault})).slice('/test/'.length);
   assert.equal(files.size,10);
   assert.equal([...files.keys()].at(-1),folder+'/manifest.json');
   const manifest=JSON.parse(files.get(folder+'/manifest.json'));
   assert.equal(Boolean(manifest.browser_specific_settings),name==='Firefox');
   assert.deepEqual(files.get(folder+'/popup.mjs'),readFileSync('browser/popup.mjs'));
 }
 await assert.rejects(prepareExtension('../invalid',{vault}),/Unknown browser/);
 assert.equal(folders.size,4);
});

test('a failed preview export never finishes a loadable manifest',async()=>{
 const writes=[];
 const vault={adapter:new FileSystemAdapter(),async createFolder(){},
  async createBinary(path){writes.push(path);throw Error('full');}};
 await assert.rejects(prepareExtension('Firefox',{vault}),/full/);
 assert.equal(writes.length,1);
 assert.ok(!writes[0].endsWith('manifest.json'));
});
