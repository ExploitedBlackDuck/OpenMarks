import {App, Modal, Notice, Setting, SuggestModal, TFile} from 'obsidian';
import {captureBody, validateCapture} from './capture.ts';
import type {Capture} from './capture.ts';
import type {OpenMarksHost} from './ui.ts';
import {pickerMatches} from './picker.ts';

export class CaptureModal extends Modal {
  constructor(app: App, private host: OpenMarksHost, private draft: Capture) { super(app); }
  onOpen(): void {
    this.modalEl.addClass('openmarks-modal');
    this.contentEl.empty();
    this.titleEl.setText('Capture bookmark');
    const {contentEl, draft} = this;
    let collection = this.host.defaultCollection;
    let notes = '';
    let saving = false;
    const addText = (label: string, value: string, change: (value:string)=>void) => new Setting(contentEl).setName(label).addText(t=>t.setValue(value).onChange(change));
    addText('Title',draft.title,v=>draft.title=v);
    addText('URL',draft.url,v=>{draft.url=v.replace(/^ +| +$/g, ''); duplicate();});
    addText('Collection',collection,v=>collection=v);
    const passage = contentEl.createEl('label',{text:'Captured excerpt',cls:'openmarks-capture-excerpt'}).createEl('textarea');
    passage.value=draft.excerpt; passage.rows=5;
    contentEl.createEl('button',{text:'Remove excerpt'}).onclick=()=>{passage.value='';draft.excerpt='';};
    new Setting(contentEl).setName('Notes').addTextArea(t=>t.onChange(v=>notes=v));
    const feedback=contentEl.createDiv({attr:{role:'status'}});
    const existing=contentEl.createEl('button',{text:'Open existing bookmark note'});
    const actions=new Setting(contentEl).setName(this.app.vault.getName());
    const save=actions.controlEl.createEl('button',{text:'Save bookmark',cls:'mod-cta'});
    const duplicate=()=>{
      const mark=this.host.store.findByUrl(draft.url);
      existing.hidden = !mark;
      save.disabled = saving || Boolean(mark);
      feedback.setText(mark ? `Already saved as “${mark.title}”.` : '');
      return mark;
    };
    const openExisting = async () => {
      const mark=duplicate(); if (!mark) throw new Error('The existing bookmark was moved or removed.');
      const file=this.app.vault.getAbstractFileByPath(mark.path);
      if (!(file instanceof TFile)) throw new Error('The existing bookmark note was moved or removed.');
      await this.app.workspace.getLeaf('tab').openFile(file);
    };
    const confirm = async () => {
      if (saving || duplicate()) return;
      saving = true;
      save.disabled = true;
      try {
        draft.excerpt=passage.value;
        const url=validateCapture(draft);
        const saved = await this.host.store.create({url,title:draft.title,collection,notes:captureBody(draft.excerpt,notes)});
        this.close(); new Notice('Bookmark saved.');
        void this.host.afterCapture(saved).catch(error => new Notice('Bookmark saved. '+String(error)));
      } catch(error) {
        saving = false;
        if (!duplicate()) feedback.setText(String(error));
      }
    };
    existing.addEventListener('click', () => { void openExisting().catch(error => feedback.setText(String(error))); });
    save.addEventListener('click', () => { void confirm().catch(error => feedback.setText(String(error))); });
    actions.controlEl.createEl('button', {text:'Cancel'}).addEventListener('click', () => this.close());
    duplicate();
  }
}

type Match=ReturnType<typeof pickerMatches>[number];
export class BookmarkPicker extends SuggestModal<Match> {
  private opened=false;
  constructor(app:App, private host:OpenMarksHost){super(app);this.setPlaceholder('Search bookmarks and passages');}
  getSuggestions(query:string){return pickerMatches(this.host.store.all(),query).slice(0,100);}
  renderSuggestion(m:Match,el:HTMLElement){el.createDiv({text:m.item.title});el.createDiv({text:m.item.domain,cls:'openmarks-picker-domain'});if(m.context)el.createDiv({text:m.context,cls:'openmarks-picker-context'});}
  onChooseSuggestion(m:Match){if(this.opened)return;this.opened=true;void this.host.openBookmark(m.item).catch(e=>new Notice(String(e)));}
}
