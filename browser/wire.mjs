const encoder = new TextEncoder();
export const random = n => Array.from(crypto.getRandomValues(new Uint8Array(n)), b => b.toString(16).padStart(2,'0')).join('');
const bytes = hex => Uint8Array.from(hex.match(/../g), x => parseInt(x,16));
export async function sessionKey(secret) {
  if (!/^[0-9a-f]{64}$/.test(secret)) throw Error('Invalid pairing code');
  return crypto.subtle.importKey('raw', bytes(secret), 'AES-GCM', false, ['encrypt','decrypt']);
}
export async function seal(key, purpose, value) {
  const iv = random(12);
  const encrypted = await crypto.subtle.encrypt({name:'AES-GCM',iv:bytes(iv),additionalData:encoder.encode(purpose)},key,encoder.encode(JSON.stringify(value)));
  const view = new Uint8Array(encrypted);
  let data = '';
  for(let i=0;i<view.length;i+=8192) data+=String.fromCharCode(...view.subarray(i,i+8192));
  return iv+btoa(data);
}
export async function unseal(key, purpose, packet) {
  if(!/^[a-f0-9]{24}/.test(packet)) throw Error('Invalid message');
  const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes(packet.slice(0,24)),additionalData:encoder.encode(purpose)},key,Uint8Array.from(atob(packet.slice(24)),c=>c.charCodeAt(0)));
  return JSON.parse(new TextDecoder().decode(plain));
}
export async function request(code, payload) {
  const match=/^OM1-([0-9]{4,5})-([a-f0-9]{64})$/.exec(code);
  if(!match || +match[1]<1024 || +match[1]>65535) throw Error('Invalid pairing code');
  const key=await sessionKey(match[2]);
  const id=random(16);
  const body=await seal(key,'request',{...payload,id,time:Date.now()});
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),8000);
  try {
    const response=await fetch('http://127.0.0.1:'+match[1]+'/openmarks/v1',{method:'POST',credentials:'omit',cache:'no-store',redirect:'error',signal:controller.signal,body});
    if(!response.ok) throw Error('Unavailable');
    return await unseal(key,'reply:'+id,await response.text());
  } finally { clearTimeout(timeout); }
}
