import { Modal, Notice } from 'obsidian';
import { startBridge } from './bridge.mjs';
import type OpenMarksPlugin from './main.ts';

export class BrowserSession {
  private current?: Awaited<ReturnType<typeof startBridge>>;
  private pending = false;
  private closed = false;
  private dialog?: Modal;
  stop(): void {
    this.closed = true;
    this.dialog?.close();
    this.current?.stop();
    this.current = undefined;
  }
  async show(host: OpenMarksPlugin): Promise<void> {
    if (this.pending || this.closed) return;
    this.dialog?.close();
    const modal = this.dialog = new Modal(host.app);
    modal.titleEl.setText('Browser extensions · ' + host.app.vault.getName());
    const body = modal.contentEl;
    let timer: number | undefined;
    const render = () => {
      window.clearInterval(timer);
      body.empty();
      body.createEl('p', {text:'Paired extensions can read bookmark titles, URLs and collections and add bookmarks to this vault. Keep the code private. Closing the vault or stopping access disconnects all paired browsers.'});
      const session = this.current;
      if (session) {
        body.createEl('p', {text:'2. Copy the code. Open OpenMarks for Obsidian in your browser, paste the code and choose Connect.'});
        const status = body.createEl('p', {cls:'openmarks-pair-status',attr:{role:'status'}});
        const update = () => {
          const text = session.connected ? 'Connection verified for this session. Try searching for a bookmark or choose Save tab.' : 'Waiting for the first browser connection…';
          if (status.textContent !== text) status.setText(text);
        };
        update();
        timer = window.setInterval(update, 500);
        const code = body.createEl('input', {cls:'openmarks-pair-code',attr:{type:'password',readonly:'', 'aria-label':'Session pairing code'}});
        code.value = session.code;
        code.addEventListener('click', () => code.select());
        body.createEl('button',{text:'Copy pairing code',cls:'mod-cta'}).onclick = () => {
          void navigator.clipboard.writeText(session.code).then(()=>new Notice('Code copied. Paste it into OpenMarks in your browser.')).catch(()=>code.select());
        };
        body.createEl('button',{text:'Stop access',cls:'openmarks-stop'}).onclick = () => {
          session.stop(); this.current = undefined; render();
        };
      } else {
        body.createEl('p',{text:'1. Install the extension from Settings → OpenMarks → Browser Extensions. Start local access here when you’re ready to pair.'});
        const start = body.createEl('button',{text:'Start local access',cls:'mod-cta openmarks-start'});
        start.onclick = async () => {
          if (this.pending) return;
          this.pending = true; start.disabled = true;
          try {
            const runtime = window as Window & {require?: (id:string)=>unknown};
            if (!runtime.require) throw Error();
            const session = await startBridge(runtime.require('http'),host);
            if(this.closed || !start.isConnected) { session.stop(); return; }
            this.current = session; render();
          } catch {new Notice('Couldn’t start local browser access.');}
          finally {this.pending = false; start.disabled = false;}
        };
      }
      body.createEl('button',{text:'Done',cls:'openmarks-pair-done'}).onclick = () => modal.close();
    };
    modal.onClose = () => {window.clearInterval(timer); body.empty(); this.dialog = undefined;};
    modal.onOpen = render;
    modal.open();
  }
}
