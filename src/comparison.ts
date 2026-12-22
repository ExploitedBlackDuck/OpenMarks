import { bookmarkBodyParts } from './details.ts';
import type { Bookmark } from './model.ts';

type Source = Pick<Bookmark, 'title' | 'url' | 'collection' | 'tags' | 'notes' | 'description'> & Partial<Pick<Bookmark, 'openmarks_review_date'>>;

// Keep saved passages and annotations out of the DOM until requested.
export function compareBookmark(parent: HTMLElement, saved: Bookmark, incoming: Source, excerpt?: string): void {
  const panel = parent.createDiv({ cls: 'openmarks-comparison' });
  panel.createEl('p', { text: 'Read-only comparison. Your saved bookmark stays unchanged.' });
  const table = panel.createEl('table', { attr: { 'aria-label': 'Bookmark comparison' } });
  const header = table.createEl('thead').createEl('tr');
  for (const text of ['Field', 'Saved', 'Incoming']) header.createEl('th', { text, attr: { scope: 'col' } });
  const body = table.createEl('tbody');
  const row = (label: string, left: string, right: string) => {
    const tr = body.createEl('tr');
    tr.createEl('th', { text: label, attr: { scope: 'row' } });
    for (const text of [left, right]) tr.createEl('td', { text: text || '—' });
    return tr;
  };
  row('Title', saved.title, incoming.title);
  row('URL', saved.url, incoming.url);
  row('Collection', saved.collection, incoming.collection);
  row('Tags', saved.tags.join(', '), incoming.tags.join(', '));
  if (saved.openmarks_review_date || incoming.openmarks_review_date)
    row('Review date', saved.openmarks_review_date, incoming.openmarks_review_date ?? '');
  row('Description', saved.description, incoming.description);
  const toggle = panel.createEl('button', { text: 'Show excerpts and notes', attr: { type: 'button', 'aria-expanded': 'false' } });
  const privateRows: HTMLElement[] = [];
  toggle.addEventListener('click', () => {
    if (privateRows.length) {
      for (const tr of privateRows.splice(0)) tr.remove();
    } else {
      const left = bookmarkBodyParts(saved.notes);
      const right = excerpt === undefined ? bookmarkBodyParts(incoming.notes) : { passage: excerpt, notes: incoming.notes };
      privateRows.push(row('Excerpt', left.passage, right.passage), row('Notes', left.notes, right.notes));
    }
    toggle.setText(privateRows.length ? 'Hide excerpts and notes' : 'Show excerpts and notes');
    toggle.setAttribute('aria-expanded', String(Boolean(privateRows.length)));
  });
}
