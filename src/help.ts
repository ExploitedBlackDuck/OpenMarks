import { Modal } from 'obsidian';
import type { App } from 'obsidian';

export class BookmarkHelpModal extends Modal {
  constructor(app: App, private quickStart: boolean) { super(app); }
  onOpen(): void {
    this.contentEl.empty();
    this.titleEl.setText(this.quickStart ? 'Five-minute quick start' : 'What’s new in OpenMarks 0.3.2');
    if (!this.quickStart) {
      this.contentEl.createEl('p', { text: 'On desktop, open Settings → OpenMarks → Browser Extensions to prepare a local extension and pair it with this vault.' });
      this.contentEl.createEl('p', { text: 'Import previews put ambiguous URLs and changed metadata first. When several saved bookmarks share a URL, OpenMarks shows the match count and skips that URL. Only new URLs are added.' });
      this.contentEl.createEl('p', { text: 'Choose Clippings and search by title, path or URL to review notes in the Clippings folder and its subfolders. Check the URL and path before saving. The original note stays intact.' });
      this.contentEl.createEl('p', { text: 'Set a Review date in Add or Edit bookmark. Due for review shows today and overdue dates. Clear the date and save to remove the reminder.' });
      this.contentEl.createEl('p', { text: 'Choose Compare bookmarks when a capture or import matches a saved URL. Show excerpts and notes reveals private text. Close the comparison to hide it.' });
      this.contentEl.createEl('p', { text: 'Bookmark details lists the notes that link here. More from this site shows all saved pages on that exact hostname and clears other filters.' });
      this.contentEl.createEl('p',{text:'Select bookmarks and choose Copy reading list. For a URL you’ve saved before, review the additional passage in the browser capture dialog before appending it.'});
      this.contentEl.createEl('p', { text: 'Save searches on this device with Obsidian 1.8.7 or later. Run Bookmark current clipping from a note with a source or url property. Bookmark details can preview a copy without common tracking parameters.' });
      this.contentEl.createEl('p', { text: 'Filter by tag and exact domain. Import plain XBEL files and compare saved metadata before adding new URLs. Existing notes stay unchanged.' });
      this.contentEl.createEl('p', { text: 'Open Bookmark details from a bookmark’s actions menu to read its passage and personal notes. Copy a website citation, copy the passage with its source, or copy a link to the local bookmark note.' });
      return;
    }
    const steps = this.contentEl.createEl('ol');
    for (const text of [
      'On desktop, open Settings → OpenMarks → Browser capture. Copy the bookmarklet and follow the installation instructions there.',
      'Highlight a passage on a web page and invoke the bookmarklet. Check the excerpt and vault name, then choose Save bookmark.',
      'From a note, run Open bookmark in the command palette. Type a few words from the passage. Press Escape to return to your note or Enter to visit the website.',
      'To cite it, open the OpenMarks manager. Find the bookmark, open its actions menu (…), and choose Bookmark details.',
      'Choose Copy passage with source and paste into your note. Choose Copy as Markdown link for the website alone, or Copy link to bookmark note to refer to your local annotations.',
    ]) steps.createEl('li', { text });
    this.contentEl.createEl('p', { text: 'On iPad, start with Add bookmark in the manager. You can also try the details and link actions on an existing bookmark.' });
  }
}
