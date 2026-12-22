import { cleanTrackingLink } from './model.ts';
import { Modal, Notice, TFile } from 'obsidian';
import type { App } from 'obsidian';
import type { Bookmark } from './model.ts';

// Only the leading section written by captureBody is a passage. Other body text is personal.
export function bookmarkBodyParts(body: string) {
  const text = body.replace(/\r\n/g, '\n');
  const start = /^## Captured excerpt\n\n(`{3,})\n/.exec(text);
  if (start) {
    const lines = text.slice(start[0].length).split('\n');
    const end = lines.findIndex(line => {
      const closing = /^ {0,3}(`+)[ \t]*$/.exec(line);
      return closing !== null && closing[1].length >= start[1].length;
    });
    if (end >= 0) {
      return { passage: lines.slice(0, end).join('\n'), fence: start[1], notes: lines.slice(end + 1).join('\n').replace(/^\n/, '') };
    }
  }
  return { passage: '', fence: '', notes: text };
}

export function markdownSource(item: Pick<Bookmark, 'title' | 'url'>): string {
  // Escape Markdown punctuation so the label renders literally, including embedded links.
  const label = (item.title || item.url).replace(/[\r\n]+/g, ' ').replace(/[!"#$%&'()*+,./:;<=>?@[\\\]^_`{|}~*-]/g, '\\$&');
  const url = item.url.replace(/&/g, '&amp;').replace(/</g, '%3C').replace(/>/g, '%3E');
  return `[${label}](<${url}>)`;
}

export class BookmarkDetailsModal extends Modal {
  constructor(app: App, private item: Bookmark, private showSite?: (domain: string) => void) { super(app); }

  onOpen(): void {
    this.contentEl.empty();
    this.modalEl.addClass('openmarks-modal');
    const item = this.item;
    this.titleEl.setText(item.title);
    this.contentEl.createEl('p', { text: item.url, cls: 'openmarks-detail-url' });
    for (const [label, value] of [['Collection', item.collection], ['Tags', item.tags.join(', ')], ['Status', item.status], ['Review date', item.openmarks_review_date], ['Description', item.description]]) {
      if (value) this.contentEl.createEl('p', { text: `${label}: ${value}` });
    }
    const { passage, fence, notes } = bookmarkBodyParts(item.notes);
    for (const [label, value] of [['Captured excerpt', passage], ['Personal notes', notes]]) {
      if (!value.trim()) continue;
      this.contentEl.createEl('h3', { text: label });
      this.contentEl.createDiv({ text: value, cls: 'openmarks-detail-text' });
    }
    const actions = this.contentEl.createDiv({ cls: 'openmarks-detail-actions' });
    if (this.showSite && item.domain) {
      const site = actions.createEl('button', { text: 'More from this site', cls: 'openmarks-more-site',
        attr: { title: 'Show all bookmarks on ' + item.domain + ' and clear other filters' } });
      site.addEventListener('click', () => {
        this.close();
        this.showSite?.(item.domain);
      });
    }
    const copy = (label: string, content: () => string) => {
      actions.createEl('button', { text: label }).addEventListener('click', () => {
        void (async () => {
          await navigator.clipboard.writeText(content());
          new Notice('Copied to clipboard.');
        })().catch(error => new Notice(`Could not copy: ${String(error)}`));
      });
    };
    const clean = cleanTrackingLink(item.url);
    if (clean) {
      const preview = this.contentEl.createEl('details');
      preview.createEl('summary', { text: 'Preview without common tracking parameters' });
      preview.createEl('p', { text: clean, cls: 'openmarks-detail-url' });
      preview.createEl('p', { text: 'Check the link before sharing. Your saved URL stays unchanged.' });
      const button = preview.createEl('button', { text: 'Copy cleaned URL' });
      const copyClean = async () => {
        try { await navigator.clipboard.writeText(clean); new Notice('Cleaned URL copied.'); }
        catch { new Notice('Couldn’t copy the link.'); }
      };
      button.addEventListener('click', () => { void copyClean(); });
    }
    copy('Copy as Markdown link', () => markdownSource(item));
    if (passage) copy('Copy passage with source', () => [fence, passage, fence, '', markdownSource(item)].join('\n'));
    copy('Copy link to bookmark note', () => {
      const file = this.app.vault.getAbstractFileByPath(item.path);
      if (!(file instanceof TFile)) throw new Error('The bookmark note could not be found.');
      return this.app.fileManager.generateMarkdownLink(file, '', undefined, item.title);
    });
    this.renderReferences();
  }

  private renderReferences(): void {
    const target = this.item.path;
    const links = this.app.metadataCache?.resolvedLinks;
    const section = this.contentEl.createEl('details', { cls: 'openmarks-references' });
    const summary = section.createEl('summary', { text: 'Notes linking here' });
    if (!links || !(this.app.vault.getAbstractFileByPath(target) instanceof TFile)) {
      section.createEl('p', { text: 'The bookmark note or its link index is unavailable.' });
      return;
    }
    const paths = Object.keys(links).filter(path =>
      path !== target && /\.md$/i.test(path) && links[path]?.[target] > 0 &&
      this.app.vault.getAbstractFileByPath(path) instanceof TFile
    ).sort((a, b) => a.localeCompare(b));
    summary.setText('Notes linking here (' + paths.length + ')');
    if (!paths.length) {
      section.createEl('p', { text: 'No other Markdown notes link here in the current index.' });
      return;
    }
    let shown = 0;
    const more = section.createEl('button', { text: 'Show more notes' });
    const append = () => {
      for (const path of paths.slice(shown, shown + 25)) {
        const link = section.createEl('button', { text: path, cls: 'openmarks-reference' });
        section.insertBefore(link, more);
        const openReference = async () => {
          const file = this.app.vault.getAbstractFileByPath(path);
          if (!(file instanceof TFile)) return void new Notice('This note moved or was removed. Reopen Bookmark details.');
          try {
            await this.app.workspace.getLeaf('tab').openFile(file);
            this.close();
          } catch { new Notice('Could not open the referring note.'); }
        };
        link.addEventListener('click', () => { void openReference(); });
        shown++;
      }
      if (shown >= paths.length) more.remove();
    };
    more.addEventListener('click', append);
    append();
  }
}
