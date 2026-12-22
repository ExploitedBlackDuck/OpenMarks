import { compareBookmark } from './comparison.ts';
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
    addText('URL',draft.url,v=>{draft.url=v.trim(); duplicate();});
    addText('Collection',collection,v=>collection=v);
    const passage = contentEl.createEl('label',{text:'Captured excerpt',cls:'openmarks-capture-excerpt'}).createEl('textarea');
    passage.value=draft.excerpt; passage.rows=5;
    contentEl.createEl('button',{text:'Remove excerpt'}).onclick=()=>{passage.value='';draft.excerpt='';duplicate();};
    new Setting(contentEl).setName('Notes').addTextArea(t=>t.onChange(v=>notes=v));
    const feedback=contentEl.createDiv({attr:{role:'status'}});
    const existing=contentEl.createEl('button',{text:'Open existing bookmark note'});
    const compare=contentEl.createEl('button',{text:'Compare bookmarks', attr:{'aria-expanded':'false'}});
    const comparison=contentEl.createDiv();
    const hideComparison=()=>{
      comparison.empty();
      compare.setText('Compare bookmarks');
      compare.setAttribute('aria-expanded','false');
    };
    const actions=new Setting(contentEl).setName(this.app.vault.getName());
    const save=actions.controlEl.createEl('button',{text:'Save bookmark',cls:'mod-cta'});
    const preview=contentEl.createEl('button',{text:'Preview additional passage'});
    const review=contentEl.createDiv();
    const duplicate=()=>{
      hideComparison();
      review.empty();
      const mark=this.host.store.findByUrl(draft.url);
      existing.hidden = !mark;
      compare.hidden = !mark;
      preview.hidden = !mark || !passage.value.trim();
      preview.disabled = saving;
      save.disabled = saving || Boolean(mark);
      feedback.setText(mark ? `Already saved as “${mark.title}”.` : '');
      return mark;
    };
    contentEl.addEventListener('input',hideComparison);
    passage.addEventListener('input',duplicate);
    compare.addEventListener('click',()=>{
      if (compare.getAttribute('aria-expanded')==='true') { hideComparison(); return; }
      const mark=duplicate();
      if (!mark || saving) return;
      const matches=this.host.store.findAllByUrl(draft.url);
      if (matches.length>1) comparison.createEl('p',{text:'Multiple saved bookmarks match. Showing '+mark.path+'. Appending is unavailable.'});
      compareBookmark(comparison,mark,{title:draft.title,url:draft.url,collection,tags:[],notes,description:''},passage.value);
      compare.setText('Close comparison');
      compare.setAttribute('aria-expanded','true');
    });
    preview.addEventListener('click',()=>{
      const mark=duplicate();
      if(!mark || saving || !passage.value.trim())return;
      try {
        const excerpt=passage.value;
        const url=validateCapture({...draft,excerpt});
        if(mark.url!==url || this.host.store.findAllByUrl(url).length!==1) throw Error('Choose a single existing bookmark before appending.');
        if(notes.trim()) throw Error('Move the new notes elsewhere first. Append only adds the passage.');
        const addition=captureBody(excerpt,'');
        review.createEl('p',{text:'Append to '+mark.title+' ('+url+'). Existing passages and personal notes stay in place. Title and collection won’t change.'});
        review.createEl('pre',{text:excerpt});
        const apply=review.createEl('button',{text:'Append passage'});
        const appendPassage = async () => {
          if(saving)return;
          if(this.host.store.findAllByUrl(draft.url).length!==1 || notes.trim() || passage.value!==excerpt || this.host.store.findByUrl(draft.url)?.id!==mark.id){
            review.empty();feedback.setText('The capture changed. Review it again.');return;
          }
          saving=true;apply.disabled=true;preview.disabled=true;
          try{
            await this.host.store.appendPassage(mark,addition);
            this.close();new Notice('Passage appended.');
          }catch(error){saving=false;duplicate();feedback.setText(String(error));return;}
          void this.host.refresh().catch(()=>new Notice('Passage saved. Reopen the manager to refresh.'));
        };
        apply.addEventListener('click', () => { void appendPassage(); });
      }catch(error){feedback.setText(String(error));}
    });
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
