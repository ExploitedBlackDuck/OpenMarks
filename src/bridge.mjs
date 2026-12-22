import {random,sessionKey,seal,unseal} from '../browser/wire.mjs';
import {normalizeUrl} from './model.ts';

export async function startBridge(http, host) {
  const secret=random(32);
  const key=await sessionKey(secret);
  let active=true, port=0, connected=false;
  const seen=new Map();
  async function handle(message) {
    if(message.action==='search' && typeof message.query==='string' && message.query.length<=500) {
      const q=message.query.trim().toLowerCase();
      const offset=Number.isSafeInteger(message.offset)&&message.offset>=0?message.offset:0;
      const matches=host.store.all().filter(b=>!q||[b.title,b.url,b.collection,...b.tags].some(s=>s.toLowerCase().includes(q)));
      const items=matches.slice(offset,offset+25).map(({title,url,collection})=>({title,url,collection}));
      return {vault:host.app.vault.getName(),items,total:matches.length};
    }
    if(message.action!=='save'||host.isImporting) return {error:'Unavailable during import or invalid action.'};
    const {url,title,collection}=message;
    if(typeof url!=='string'||!/^https?:\/\//i.test(url)||url.length>8192||
       typeof title!=='string'||title.length>500||typeof collection!=='string'||collection.length>200||
       /[\x00-\x1f]/.test(url+title+collection)) return {error:'Check the title, address and collection.'};
    let clean;
    try { clean=normalizeUrl(url); } catch {return {error:'Invalid web address.'};}
    if(host.store.findByUrl(clean)) return {status:'Already saved'};
    try { await host.store.create({url:clean,title:title.trim(),collection:collection.trim()}); }
    catch {return host.store.findByUrl(clean)?{status:'Already saved'}:{error:'Save failed. Check the vault before retrying.'};}
    if(active) await host.refresh();
    return {status:'Saved to Obsidian'};
  }
  const server=http.createServer({requestTimeout:10000,headersTimeout:5000},async(req,res)=>{
    const reject=()=>{res.writeHead(403);res.end();};
    const origin=req.headers.origin;
    res.setHeader('Cache-Control','no-store');
    if(!active || req.headers.host!=='127.0.0.1:'+port || req.url!=='/openmarks/v1' ||
       (origin && !/^(chrome|moz|safari-web)-extension:\/\/[\w-]+$/i.test(origin))) return reject();
    if(origin) res.setHeader('Access-Control-Allow-Origin',origin);
    if(req.method==='OPTIONS'&&origin) {
      res.setHeader('Access-Control-Allow-Methods','POST');
      res.setHeader('Access-Control-Allow-Private-Network','true');
      res.writeHead(204);res.end();return;
    }
    if(req.method!=='POST')return reject();
    try {
      let body='';
      for await(const chunk of req){body+=chunk.toString();if(body.length>65536)return reject();}
      const msg=await unseal(key,'request',body);
      const now=Date.now();
      for(const [id,expires] of seen)if(expires<now)seen.delete(id);
      if(!active||!Number.isSafeInteger(msg.time)||Math.abs(now-msg.time)>30000||
         !/^[a-f0-9]{32}$/.test(msg.id)||seen.has(msg.id)||seen.size>=2000)return reject();
      seen.set(msg.id,msg.time+30000);
      const result=await handle(msg);
      if (result.items) connected=true;
      if(active)res.end(await seal(key,'reply:'+msg.id,result));
      else res.destroy();
    }catch{if(!res.headersSent)reject();else res.destroy();}
  });
  server.maxConnections=16;
  server.setTimeout(10000);
  await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',()=>resolve());});
  port=server.address().port;
  return {get connected(){return connected;},code:'OM1-'+port+'-'+secret,stop(){active=false;server.close();server.closeAllConnections?.();seen.clear();}};
}
