import { normalizeUrl } from './model.ts';

export const captureLimits = { url: 4096, title: 240, excerpt: 4096, uri: 32768 } as const;
export interface Capture { title: string; url: string; excerpt: string }
const prefix = 'obsidian://openmarks-capture?';

export function makeBookmarklet(target: string): string {
  if (!target || target.length > 256) throw new Error('The destination identifier is unavailable or too long.');
  // Encode the complete script for the javascript: URL, including literal percent signs.
  const script = `(()=>{try{const target=${JSON.stringify(target)},url=location.href,title=document.title.replace(/[\\t\\n\\r\\f\\v]+/g,' ').slice(0,${captureLimits.title}).replace(/[\\uD800-\\uDBFF]$/u,''),excerpt=String(window.getSelection()||'').replace(/[\\f\\v]/g,'\\n');
if(!/^https?:\\/\\//i.test(url))throw Error('Choose an HTTP or HTTPS page.');
if(url.length>${captureLimits.url})throw Error('The page URL exceeds the capture limit.');
if(excerpt.length>${captureLimits.excerpt})throw Error('Select a shorter passage before capturing.');
const payload=new URLSearchParams({v:'1',target,url,title,excerpt}).toString();
const uri=${JSON.stringify(prefix)}+'vault='+encodeURIComponent(target)+'&'+encodeURIComponent('capture.'+payload)+'=1';
if(uri.length>${captureLimits.uri})throw Error('The encoded capture is too long. Select a shorter passage.');
location.href=uri;}catch(e){alert('OpenMarks: '+e.message);}})()`;
  return 'javascript:' + encodeURIComponent(script);
}

function hasControl(value: string, multiline = false): boolean {
  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i);
    if (multiline && (code === 9 || code === 10 || code === 13)) continue;
    if (code < 32 || code === 127) return true;
  }
  return false;
}

export function validateCapture(draft: Capture): string {
  const {url, title, excerpt} = draft;
  if (url.length > captureLimits.url || title.length > captureLimits.title || excerpt.length > captureLimits.excerpt)
    throw new Error('The capture exceeds the URL, title, or excerpt limit.');
  if (!/^https?:\/\/[^/?#\\\s]/i.test(url) || /[\s\\]/u.test(url) || hasControl(url) || /@/.test(url.split('://')[1]?.split(/[/?#]/)[0] ?? ''))
    throw new Error('Enter an explicit HTTP or HTTPS URL without credentials.');
  if (hasControl(title) || hasControl(excerpt, true)) throw new Error('The capture contains unsupported control characters.');
  return normalizeUrl(url);
}

export function readCapture(data: Record<string,string>, receiver: string | null): Capture {
  // Obsidian converts the outer query to an object before dispatch. Including
  // the payload in the key keeps distinct captures distinct after that conversion.
  const keys = Object.keys(data).filter(key => key !== 'action' && key !== 'vault');
  const key = keys[0];
  if (!receiver || (data.vault !== undefined && data.vault !== receiver) ||
      keys.length !== 1 || !key.startsWith('capture.') || data[key] !== '1') {
    throw new Error('The capture destination is missing, ambiguous, or belongs to another vault.');
  }
  const payload = key.slice('capture.'.length);
  if (key.length > captureLimits.uri || (prefix + 'vault=' + encodeURIComponent(receiver) + '&' + encodeURIComponent(key) + '=1').length > captureLimits.uri)
    throw new Error('The encoded capture exceeds the URI limit.');
  const fields = new Map<string,string>();
  for (const pair of payload.split('&')) {
    const eq = pair.indexOf('=');
    if (eq < 1) throw new Error('Malformed capture parameter.');
    const decode = (v: string) => decodeURIComponent(v.replace(/\+/g, ' '));
    const key = decode(pair.slice(0,eq));
    if (fields.has(key)) throw new Error('The capture contains an unknown or repeated field.');
    fields.set(key,decode(pair.slice(eq+1)));
  }
  if (fields.get('target') !== receiver) throw new Error('This capture belongs to another vault or has no destination.');
  if (fields.has('v') && fields.get('v') !== '1') throw new Error('Unsupported capture version. Update OpenMarks and copy your bookmarklet again in Settings.');
  for (const name of fields.keys()) {
    if (!['v','target','url','title','excerpt'].includes(name)) throw new Error('The capture contains an unknown field.');
  }
  const draft = {url:fields.get('url') ?? '', title:fields.get('title') ?? '', excerpt:fields.get('excerpt') ?? ''};
  validateCapture(draft);
  return draft;
}

export function captureBody(excerpt: string, notes: string): string {
  if (!excerpt) return notes;
  let length = 3;
  for (const run of excerpt.matchAll(/`+/g)) length = Math.max(length, run[0].length + 1);
  const fence = '`'.repeat(length);
  return `## Captured excerpt\n\n${fence}\n${excerpt}\n${fence}` + (notes ? `\n\n${notes}` : '');
}
