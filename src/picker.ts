import type { Bookmark } from './model.ts';

function contextSnippet(notes: string, folded: string, position: number): string {
  let offset = position;
  if (notes.length !== folded.length) {
    offset = 0;
    let foldedOffset = 0;
    for (const character of notes) {
      foldedOffset += character.toLowerCase().length;
      if (foldedOffset > position) break;
      offset += character.length;
    }
  }
  let start = Math.max(0, offset - 40);
  let end = Math.min(notes.length, offset + 90);
  const lowSurrogate = (index: number) => notes.charCodeAt(index) >= 0xdc00 && notes.charCodeAt(index) <= 0xdfff;
  if (start > 0 && lowSurrogate(start)) start--;
  if (end < notes.length && lowSurrogate(end)) end++;
  return notes.slice(start, end).replace(/\s+/g, ' ').trim();
}

export function pickerMatches(items: Bookmark[], query: string) {
  const phrase = query.trim().toLowerCase();
  const terms = phrase.split(/\s+/).filter(Boolean);
  const matches: {item: Bookmark; rank: number; context: string}[] = [];
  const compare = (a: Bookmark, b: Bookmark) => a.title.localeCompare(b.title) || a.id.localeCompare(b.id);
  if (!terms.length) return items.slice().sort(compare).map(item => ({item, rank: 5, context: ''}));
  for (const item of items) {
    const title = item.title.toLowerCase();
    const domain = item.domain.toLowerCase();
    const metadata = [title,domain,item.url,item.collection,item.description,...item.tags].join('\n').toLowerCase();
    const body = item.notes.toLowerCase();
    if (!terms.every(t => metadata.includes(t) || body.includes(t))) continue;
    const bodyTerm = terms.find(t => !metadata.includes(t)) ?? terms.find(t => body.includes(t));
    const pos = bodyTerm ? body.indexOf(bodyTerm) : -1;
    const context = pos < 0 ? '' : contextSnippet(item.notes,body,pos);
    let rank = 5;
    if (phrase && title === phrase) rank = 0;
    else if (phrase && title.startsWith(phrase)) rank = 1;
    else if (terms.some(t => title.includes(t))) rank = 2;
    else if (terms.some(t => domain.includes(t))) rank = 3;
    else if (terms.some(t => metadata.includes(t))) rank = 4;
    matches.push({item,rank,context});
  }
  return matches.sort((a,b) => a.rank-b.rank || compare(a.item,b.item));
}
