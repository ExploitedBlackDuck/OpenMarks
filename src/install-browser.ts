import {FileSystemAdapter,Modal,Notice,Platform} from 'obsidian';
import type {App} from 'obsidian';
import type {OpenMarksSettingsHost} from './settings.ts';
import {assets} from './browser-assets.ts';

const steps = {
  Safari: 'In Safari → Settings → Developer, choose Add Temporary Extension and select the prepared folder. If Developer is hidden, check Advanced → Show features for web developers.',
  Chromium: 'Open your browser’s extensions manager. In developer mode, select Load unpacked and choose the prepared folder. Keep the folder in place.',
  Firefox: 'Open about:debugging#/runtime/this-firefox in Firefox. Choose Load Temporary Add-on and select manifest.json inside the prepared folder. Repeat after restarting Firefox.',
};
type BrowserName = keyof typeof steps;
interface ExtensionManifest { version:string; browser_specific_settings?:{gecko:{id:string;strict_min_version:string}} }
export async function prepareExtension(name: BrowserName, app: App) {
  const { vault } = app;
  if (!(vault.adapter instanceof FileSystemAdapter)) throw Error('Local vault required');
  if (!Object.hasOwn(steps, name)) throw Error('Unknown browser');
  const manifest = JSON.parse(atob(assets['manifest.json'])) as ExtensionManifest;
  if(name==='Firefox') manifest.browser_specific_settings={gecko:{id:'openmarks-obsidian@offbydefault.local',strict_min_version:'128.0'}};
  const folder = 'OpenMarks-' + name + '-' + crypto.randomUUID();
  await vault.createFolder(folder);
  // Write the manifest last so a partial export cannot be loaded.
  const files = Object.keys(assets).filter(file => file !== 'manifest.json');
  for (const filename of [...files, 'manifest.json']) {
    if (!/^(?:manifest[.]json|popup[.](?:html|css|mjs)|wire[.]mjs|[0-9]+[.]png)$/.test(filename)) throw Error('Invalid asset');
    const bytes = filename === 'manifest.json'
      ? new TextEncoder().encode(JSON.stringify(manifest, null, 2))
      : Uint8Array.from(atob(assets[filename]), c => c.charCodeAt(0));
    await vault.createBinary(folder + '/' + filename, bytes.buffer);
  }
  return vault.adapter.getFullPath(folder);
}
export function showInstall(app: App, name: BrowserName, host: OpenMarksSettingsHost): void {
  const modal = new Modal(app);
  modal.onOpen = () => {
    const body=modal.contentEl;
    modal.titleEl.setText('Install for '+name);
    if(name==='Safari'&&!Platform.isMacOS){body.createEl('p',{text:'Safari preview requires macOS.'});return;}
    body.createEl('p',{text:'Prepare extension creates a new folder in this vault. These files may sync. Move the folder outside the vault before loading it in your browser.'});
    body.createEl('p',{text:steps[name]});
    const create=body.createEl('button',{text:'Prepare extension',cls:'mod-cta openmarks-prepare'});
    create.onclick=async()=>{
      create.disabled=true;
      try{
        const folder = await prepareExtension(name, app);
        if(!create.isConnected)return;
        create.remove();
        body.createEl('code',{text:folder,cls:'openmarks-install-path'});
        body.createEl('button',{text:'Copy folder path'}).onclick=()=>{void navigator.clipboard.writeText(folder).then(()=>new Notice('Folder path copied.')).catch(()=>new Notice('Select and copy the path above.'));};
        body.createEl('p',{text:'After installation, pair this browser with '+app.vault.getName()+'.'});
        body.createEl('button',{text:'Pair browser',cls:'mod-cta'}).onclick=()=>{modal.close();void host.manageBrowserExtensions().catch(()=>new Notice('Couldn’t open pairing.'));};
      }catch{create.disabled=false;new Notice('Couldn’t prepare the extension. Check vault permissions and remove any incomplete export.');}
    };
  };
  modal.open();
}
