import {test} from 'node:test';
import assert from 'node:assert/strict';
import {DOMParser} from 'linkedom';
import {parseXbel, previewImport, importDifferences} from '../.test-build/import-export.mjs';
import {makeBookmark} from '../.test-build/model.mjs';
globalThis.DOMParser = DOMParser;

test('Importing a second snapshot adds ten and preserves all existing notes and metadata', () => {
  const create = n => ({url:'https://example.org/'+n+'?a=1&b=2#section', title:'Article '+n, collection:'Research', tags:['one','two']});
  const saved = Array.from({length:100},(_,n)=>makeBookmark({...create(n), notes:n<5?'Personal '+n:''}));
  const before = structuredClone(saved);
  const rows = Array.from({length:110},(_,n)=>({draft:create(n),sourceLine:n+1}));
  assert.equal(previewImport(rows.slice(0,100),saved).rows.length,0);
  rows.splice(99,1);
  rows[0].draft.title='Changed'; rows[1].draft.title='Changed too'; rows[2].draft.collection='Moved';
  rows[3].draft.tags.reverse();
  const result=previewImport([...rows,rows.at(-1)],saved);
  assert.equal(result.rows.length,10);
  assert.equal(result.duplicates.length,100);
  assert.deepEqual(result.duplicates.filter(x=>x.existing).map(x=>importDifferences(x.existing,x.incoming)).filter(x=>x.length),[['title'],['title'],['collection']]);
  assert.deepEqual(saved,before);
  assert.equal(result.rows[0].draft.url,create(100).url);
});
test('Plain XBEL preserves nested folders, fragments, titles, descriptions and duplicate detection',()=>{
  const rows=parseXbel('<xbel><folder><title>Research</title><folder><title>Über</title><bookmark href="https://example.org/a?q=1&amp;b=2#part"><title>A &amp; B</title><desc>Guide</desc></bookmark><bookmark href="file:///private"/><bookmark/></folder></folder></xbel>');
  const first=previewImport(rows,[]);
  assert.equal(first.invalid.length,2);
  assert.deepEqual(first.rows[0].draft,{url:'https://example.org/a?q=1&b=2#part',title:'A & B',description:'Guide',collection:'Research/Über'});
  assert.equal(previewImport(rows,[makeBookmark(first.rows[0].draft)]).rows.length,0);
});
test('Unsupported, empty, DTD and deeply nested XBEL fail before writes',()=>{
  for (const source of ['encrypted','<rss/>','<xbel/>','<!DOCTYPE xbel><xbel/>','<xbel>'+'<folder>'.repeat(66)+'</folder>'.repeat(66)+'</xbel>']) assert.throws(()=>parseXbel(source));
});
test('Exact hosts exclude sibling and subdomains and combine with tags',async()=>{
 const {searchBookmarks}=await import('../.test-build/model.mjs');
 const items=['example.org','docs.example.org','example.org.uk','other.org'].map(url=>makeBookmark({url,tags:['Research']}));
 assert.deepEqual(searchBookmarks(items,{domain:'EXAMPLE.ORG',tag:'research'}),[items[0]]);
 assert.equal(searchBookmarks(items,{domain:'example.org',tag:'other'}).length,0);
});
test('Clean copy keeps original query encoding, fragment and repeated keys and skips signed URLs',async()=>{
 const {cleanTrackingLink}=await import('../.test-build/model.mjs');
 const raw='https://example.org/a?utm_source=mail&k=a%20b&k=c+d&fbclid=test#anchor';
 assert.equal(cleanTrackingLink(raw),'https://example.org/a?k=a%20b&k=c+d#anchor');
 for(const key of ['signature','sig','X-Amz-Signature','token','%73ig','Expires','X-Goog-Algorithm'])
  assert.equal(cleanTrackingLink(raw.replace('k=a',key+'=a')),null);
 assert.equal(cleanTrackingLink('https://example.org/a?utm_campaign=sample#part'),'https://example.org/a#part');
 assert.equal(cleanTrackingLink('https://example.org/a?ref=meaningful'),null);
});
test('Web Clipper drafts take only the public web address and title from properties',async()=>{
 const {clippingDraft}=await import('../.test-build/model.mjs');
 assert.deepEqual(clippingDraft({source:'https://example.org/#clip',title:'Article',notes:'private'},'file'),{url:'https://example.org/#clip',title:'Article',collection:'Clippings'});
 assert.equal(clippingDraft({url:'https://example.org'},'filename').title,'filename');
 for(const source of [null,'file:///tmp/test','https://a:b@example.org/',{x:1}])assert.throws(()=>clippingDraft({source},'file'));
});

test('ambiguous URLs never select an arbitrary saved note for comparison', () => {
 const url='https://example.org/multi#one';
 const saved=['A','B','C'].map(title=>makeBookmark({url,title,notes:'private'}));
 for(const items of [saved,[...saved].reverse()]){
  const result=previewImport([{draft:{url},sourceLine:1}],items);
  assert.equal(result.rows.length,0);
  assert.equal(result.duplicates[0].savedCount,3);
  assert.equal(result.duplicates[0].existing,undefined);
  assert.ok(!JSON.stringify(result).includes('private'));
 }
});
test('saved, repeated in selection and distinct fragments stay separate',()=>{
 const url='https://example.org/test#one';
 const rows=[url,url+'2',url+'2'].map((url,i)=>({sourceLine:i+1,draft:{url}}));
 const result=previewImport(rows,[makeBookmark({url})]);
 assert.deepEqual(result.duplicates.map(d=>d.savedCount),[1,0]);
 assert.equal(result.rows[0].draft.url,url+'2');
});
