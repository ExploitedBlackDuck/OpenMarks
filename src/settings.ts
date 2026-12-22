import { showInstall } from './install-browser.ts';
import { BookmarkHelpModal } from './help.ts';
import { registeredVaultId } from './vault-id.ts';
import { makeBookmarklet } from './capture.ts';
import { Notice, Platform, PluginSettingTab, Setting } from 'obsidian';
import type { App, Plugin } from 'obsidian';
import { ExportCleanupModal } from './ui.ts';

export interface OpenMarksSettingsHost {
  defaultCollection: string;
  displayMode: 'compact' | 'comfortable' | 'gallery' | 'list';
  automaticFavicons: boolean;
  faviconsDuringImport: boolean;
  faviconRefreshDays: number;
  setDefaultCollection(value: string): Promise<void>;
  setDisplayMode(value: 'compact' | 'comfortable' | 'gallery' | 'list'): Promise<void>;
  setAutomaticFavicons(value: boolean): Promise<void>;
  setFaviconsDuringImport(value: boolean): Promise<void>;
  setFaviconRefreshDays(value: number): Promise<void>;
  clearFaviconCache(): Promise<void>;
  manualRefreshFavicons(): void;
  manageBrowserExtensions(): Promise<void>;
}

export class OpenMarksSettingTab extends PluginSettingTab {
  constructor(app: App, plugin: Plugin, private host: OpenMarksSettingsHost) { super(app, plugin); this.appInstance = app; }
  private appInstance: App;

  getSettingDefinitions() {
    return [
      { type: 'group' as const, heading: 'Help', items: [
        { name: 'Five-minute quick start', desc: 'Save a passage, find it again, and cite it in a note.',
          render: (setting: Setting) => { setting.addButton(b => b.setButtonText('Quick start').onClick(() => new BookmarkHelpModal(this.appInstance, true).open())); } },
        { name: 'What’s new', desc: 'Read the changes in this installed version offline.',
          render: (setting: Setting) => { setting.addButton(b => b.setButtonText('What’s new').onClick(() => new BookmarkHelpModal(this.appInstance, false).open())); } },
        { name: 'Help & feedback', desc: 'Open the public issue tracker on GitHub.',
          render: (setting: Setting) => { setting.controlEl.createEl('a', { text: 'GitHub Issues', attr: { href: 'https://github.com/ExploitedBlackDuck/OpenMarks/issues', target: '_blank', rel: 'noopener noreferrer' } }); } },
      ] },
      { type: 'group' as const, heading: 'Bookmarks', items: [
        { name: 'Bookmark folder', desc: 'Bookmark notes are stored in _openmarks/bookmarks in this vault. Moving the folder requires a verified migration, so its location is fixed for now.',
          render: () => { } },
        { name: 'Default collection', desc: 'Collection assigned to new bookmarks when you leave the collection field blank.',
          render: (setting: Setting) => { setting.addText((text) => text.setValue(this.host.defaultCollection).setPlaceholder('Unsorted').onChange((value) => void this.host.setDefaultCollection(value).catch(showSettingsError))); } },
        { name: 'Default display', desc: 'Choose the layout used when the bookmark manager opens.',
          render: (setting: Setting) => { setting.addDropdown((dropdown) => dropdown
        .addOption('comfortable', 'Comfortable')
        .addOption('compact', 'Compact')
        .addOption('gallery', 'Gallery')
        .addOption('list', 'List')
        .setValue(this.host.displayMode)
        .onChange((value) => {
          if (['compact', 'comfortable', 'gallery', 'list'].includes(value)) void this.host.setDisplayMode(value as OpenMarksSettingsHost['displayMode']).catch(showSettingsError);
        })); } },
        { name: 'Gallery previews', desc: 'OpenMarks does not download webpage preview images because Obsidian does not expose controls to restrict redirect destinations. Previews cached in this vault remain available.',
          render: () => { } },
      ] },
      ...(Platform.isDesktopApp ? [{ type: 'group' as const, heading: 'Browser Extensions', items: [
        ...(['Safari', 'Chromium', 'Firefox'] as const).map(name => ({
          name: name === 'Chromium' ? 'Chrome, Edge and other Chromium browsers' : name,
          desc: name === 'Safari' ? 'Temporary preview for macOS.' : 'Local preview. Your browser will ask you to finish installation.',
          render: (setting: Setting) => {
            setting.addButton(b => b.setButtonText('Install for ' + name).onClick(() => showInstall(this.appInstance, name, this.host)));
          },
        })),
        { name: 'Connect this vault', desc: 'Pair a browser, check its connection or stop all browser access.',
          render: (setting: Setting) => { setting.addButton(b => b.setButtonText('Pair browser').onClick(() => void this.host.manageBrowserExtensions().catch(showSettingsError))); } },
      ] }] : []),
      ...(Platform.isDesktopApp ? [{ type: 'group' as const, heading: 'Browser capture', items: [
        { name: 'Destination vault', desc: this.appInstance.vault.getName?.() ?? '',
          render: (setting: Setting) => { setting.addButton(button => button.setButtonText('Copy bookmarklet').onClick(async () => {
            try {
              const id = await registeredVaultId(this.appInstance);
              if (!id) throw new Error('This installation could not identify a unique destination vault.');
              await navigator.clipboard.writeText(makeBookmarklet(id));
              new Notice('Bookmarklet copied. Paste it into the URL field of a browser bookmark.');
            } catch (error) { new Notice(String(error)); }
          })); } },
        { name: 'Install in your browser', desc: 'Create a bookmark named OpenMarks. Paste the copied bookmarklet into its URL field. Select a passage on a page and click the bookmark.', render: () => {} }
      ] }] : []),
      { type: 'group' as const, heading: 'Favicons', items: [
        { name: 'Automatically retrieve favicons', desc: 'When enabled, OpenMarks contacts bookmarked websites to find and cache their icons. This may disclose your IP address and access timing. Disabling automatic retrieval does not remove cached icons.',
          render: (setting: Setting) => { setting.addToggle((toggle) => toggle.setValue(this.host.automaticFavicons).onChange((value) => void this.host.setAutomaticFavicons(value).catch(showSettingsError))); } },
        { name: 'Refresh cached favicons', desc: 'Refresh cached icons after this interval. Fresh local icons remain available offline.',
          render: (setting: Setting) => { setting.addDropdown((dropdown) => dropdown.addOption('7', '7 days').addOption('30', '30 days').addOption('60', '60 days').addOption('90', '90 days').setValue(String(this.host.faviconRefreshDays)).onChange((value) => void this.host.setFaviconRefreshDays(Number(value)).catch(showSettingsError))); } },
        { name: 'Download favicons during imports', desc: 'When disabled, imports use fallback icons. Automatic retrieval resumes after OpenMarks restarts, or you can request it with Refresh all favicons.',
          render: (setting: Setting) => { setting.addToggle((toggle) => toggle.setValue(this.host.faviconsDuringImport).onChange((value) => void this.host.setFaviconsDuringImport(value).catch(showSettingsError))); } },
        { name: 'Refresh all favicons', desc: '',
          render: (setting: Setting) => { setting.addButton(button => button.setButtonText('Refresh all favicons').onClick(() => this.host.manualRefreshFavicons())); } },
        { name: 'Clear favicon cache', desc: '',
          render: (setting: Setting) => { setting.addButton(button => button.setButtonText('Clear favicon cache').onClick(() => void this.host.clearFaviconCache().catch(showSettingsError))); } },
      ] },
      { type: 'group' as const, heading: 'Exports', items: [
        { name: 'Manage saved exports', desc: 'Review the number of OpenMarks exports in this vault and move them to the vault trash after confirmation.',
          render: (setting: Setting) => { setting.addButton((button) => button.setButtonText('Manage exports').onClick(() => new ExportCleanupModal(this.appInstance).open())); } },
      ] },
    ];
  }

  display(): void {
    this.containerEl.empty();
    for (const group of this.getSettingDefinitions()) {
      new Setting(this.containerEl).setName(group.heading).setHeading();
      for (const row of group.items) {
        row.render(new Setting(this.containerEl).setName(row.name).setDesc(row.desc));
      }
    }
  }
}

function showSettingsError(error: unknown): void {
  new Notice(`OpenMarks could not complete the settings change: ${String(error)}`);
}
