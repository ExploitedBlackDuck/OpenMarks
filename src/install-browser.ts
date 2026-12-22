import {Modal,Notice,Platform} from 'obsidian';
import type {App} from 'obsidian';
import type {OpenMarksSettingsHost} from './settings.ts';
import {assets} from './browser-assets.ts';

const steps = {
  Safari: 'In Safari → Settings → Developer, choose Add Temporary Extension and select the folder below. If Developer is hidden, check Advanced → Show features for web developers.',
  Chromium: 'Open your browser’s extensions manager. In developer mode, select Load unpacked and choose the folder below. Keep the folder in place.',
  Firefox: 'Open about:debugging#/runtime/this-firefox in Firefox. Choose Load Temporary Add-on and select manifest.json inside the folder below. Repeat after restarting Firefox.',
};
type BrowserName = keyof typeof steps;
type LoadModule = (key:string)=>unknown;
interface ExtensionFiles {
  mkdtemp(prefix:string):Promise<string>;
  writeFile(path:string,data:Uint8Array,options:{flag:'wx'}):Promise<void>;
}
interface ExtensionManifest { version:string; browser_specific_settings?:{gecko:{id:string;strict_min_version:string}} }
export async function prepareExtension(name: BrowserName, load: LoadModule) {
  const fs = load('fs/promises') as ExtensionFiles;
  const path = load('path') as {join(...parts:string[]):string};
  const home = (load('os') as {homedir():string}).homedir();
  const manifest = JSON.parse(atob(assets['manifest.json'])) as ExtensionManifest;
  if(name==='Firefox') manifest.browser_specific_settings={gecko:{id:'openmarks-obsidian@offbydefault.local',strict_min_version:'128.0'}};
  const folder:string = await fs.mkdtemp(path.join(home,'OpenMarks-Obsidian-'+name+'-'+manifest.version+'-'));
  for(const [filename,data] of Object.entries(assets)){
    const bytes = filename==='manifest.json' ? new TextEncoder().encode(JSON.stringify(manifest,null,2)) : Uint8Array.from(atob(data),c=>c.charCodeAt(0));
    await fs.writeFile(path.join(folder,filename),bytes,{flag:'wx'});
  }
  return folder;
}
export function showInstall(app: App, name: BrowserName, host: OpenMarksSettingsHost): void {
  const modal = new Modal(app);
  modal.onOpen = () => {
    const body=modal.contentEl;
    modal.titleEl.setText('Install for '+name);
    if(name==='Safari'&&!Platform.isMacOS){body.createEl('p',{text:'Safari preview requires macOS.'});return;}
    body.createEl('p',{text:'This development build is bundled with OpenMarks. Create a new folder in your home directory, then confirm installation in your browser.'});
    body.createEl('p',{text:steps[name]});
    const create=body.createEl('button',{text:'Prepare extension',cls:'mod-cta openmarks-prepare'});
    create.onclick=async()=>{
      create.disabled=true;
      try{
        const runtime=window as Window & {require?:LoadModule};
        if(!runtime.require) throw Error();
        const folder=await prepareExtension(name,runtime.require);
        if(!create.isConnected)return;
        create.remove();
        body.createEl('code',{text:folder,cls:'openmarks-install-path'});
        body.createEl('button',{text:'Copy folder path'}).onclick=()=>{void navigator.clipboard.writeText(folder).then(()=>new Notice('Folder path copied.')).catch(()=>new Notice('Select and copy the path above.'));};
        body.createEl('button',{text:'Show folder'}).onclick=async()=>{
          try{if(await (runtime.require!('electron') as {shell:{openPath(path:string):Promise<string>}}).shell.openPath(folder))throw Error();}
          catch{new Notice('Use the folder path above.');}
        };
        body.createEl('p',{text:'After installation, pair this browser with '+app.vault.getName()+'.'});
        body.createEl('button',{text:'Pair browser',cls:'mod-cta'}).onclick=()=>{modal.close();void host.manageBrowserExtensions().catch(()=>new Notice('Couldn’t open pairing.'));};
      }catch{create.disabled=false;new Notice('Couldn’t prepare the extension. Check your home folder permissions.');}
    };
  };
  modal.open();
}
