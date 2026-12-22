import {request} from './wire.mjs';
const api=globalThis.browser??globalThis.chrome;
const memory=api.storage.session;
const el=id=>document.getElementById(id);
const main=document.querySelector('main');
const say=text=>{el('notice').textContent=text;};
let code='',offset=0,version=0,timer,session=0;
function address(value){
  const u=new URL(value);
  if(!['http:','https:'].includes(u.protocol)||u.username||u.password)throw Error();
  return u;
}
function mode(save){
  el('save').hidden=!save;
  el('library').hidden=save;
  el('browse').setAttribute('aria-pressed',String(!save));
  el('add').setAttribute('aria-pressed',String(save));
  say('');
}
function pairing(){
  ++session; ++version; clearTimeout(timer);
  main.hidden=true; el('pair').hidden=false; el('disconnect').hidden=true;
  el('results').replaceChildren();el('query').value='';el('code').value='';
  el('save').reset();code='';offset=0;
}
function display(data){
  const list=el('results');list.replaceChildren();list.scrollTop=0;
  for(const item of data.items){
    let u;
    try{u=address(item.url);}catch{continue;}
    const button=document.createElement('button');
    button.className='entry';button.title=u.href;
    const title=document.createElement('span'),detail=document.createElement('small');
    title.textContent=item.title||u.hostname;
    detail.textContent=u.host+' · '+item.collection;
    button.append(title,detail);
    button.onclick=async()=>{try{await api.tabs.create({url:u.href});window.close();}catch{say('Couldn’t open this address.');}};
    list.append(button);
  }
  el('previous').disabled=offset===0;
  el('next').disabled=offset+25>=data.total;
  el('count').textContent=data.total?(offset+1)+'–'+(offset+data.items.length)+' of '+data.total:'No bookmarks found';
}
async function search(start=0,connect=false){
  const ticket=++version;
  try{
    const data=await request(code,{action:'search',query:el('query').value,offset:start});
    if(ticket!==version)return;
    if(connect){
      await memory?.set({code});
      if(ticket!==version)return;
      el('code').value='';el('pair').hidden=true;main.hidden=false;el('disconnect').hidden=false;
      el('vault').textContent='Vault · '+data.vault;
      mode(false);el('query').focus();
    }
    offset=start;display(data);
  }catch{
    if(ticket!==version)return;
    pairing();
    say('Can’t connect. Check that the vault is open and paste its current code. Allow access to 127.0.0.1 if prompted.');
  }
}
el('pair').onsubmit=async e=>{
  e.preventDefault();code=el('code').value.trim();say('Connecting…');await search(0,true);
};
el('disconnect').onclick=async()=>{pairing();try{await memory?.remove('code');say('Disconnected here. Stop access in Obsidian to revoke all browsers.');}catch{say('Couldn’t clear the session. Stop access in Obsidian now.');}};
el('query').oninput=()=>{
  ++version;clearTimeout(timer);say('');el('results').replaceChildren();
  el('previous').disabled=el('next').disabled=true;
  timer=setTimeout(()=>search(),160);
};
el('next').onclick=()=>search(offset+25);
el('previous').onclick=()=>search(Math.max(0,offset-25));
el('browse').onclick=()=>{mode(false);search();};
el('add').onclick=async()=>{
  ++version;clearTimeout(timer);mode(true);el('save').reset();
  const current=session, ticket=version;
  try{
    const [tab]=await api.tabs.query({active:true,currentWindow:true});
    if(current!==session||ticket!==version||el('url').value||el('title').value)return;
    el('url').value=address(tab.url).href;
    el('title').value=(tab.title||'').slice(0,500);
  }catch{if(current===session&&ticket===version)say('Enter an HTTP or HTTPS address to save.');}
};
el('save').onsubmit=async e=>{
  e.preventDefault();
  const current=session;
  let url;
  try{url=address(el('url').value).href;}catch{say('Enter an HTTP or HTTPS address without credentials.');return;}
  el('submit').disabled=true;say('Saving…');
  try{
    const data=await request(code,{action:'save',url,title:el('title').value,collection:el('collection').value});
    if(current!==session)return;
    if(data.error){say(data.error);return;}
    el('query').value='';mode(false);say(data.status);await search();
  }catch{if(current===session)say('Save wasn’t confirmed. Check Obsidian before retrying.');}
  finally{el('submit').disabled=false;}
};
try{
  await api.storage.local.remove('code');
  code=(await memory?.get('code'))?.code;
  if(code)await search(0,true);else pairing();
}catch{pairing();say('Browser storage unavailable.');}
