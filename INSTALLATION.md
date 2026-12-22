# OpenMarks 0.3.1 installation

By LanternSquid.

Requires Obsidian 1.7.2 or newer. Saved searches require 1.8.7 or newer.

## Choose a download

[Download the plugin](https://github.com/ExploitedBlackDuck/OpenMarks/releases/download/0.3.1/openmarks-0.3.1.zip) · [Try the demo vault](https://github.com/ExploitedBlackDuck/OpenMarks/releases/download/0.3.1/openmarks-demo-vault-0.3.1.zip) · [macOS installer](https://github.com/ExploitedBlackDuck/OpenMarks/releases/download/0.3.1/openmarks-macos-installer-0.3.1.zip)

**Optional browser extension previews** · [Safari preview](https://github.com/ExploitedBlackDuck/OpenMarks/releases/download/0.3.1/openmarks-safari-0.3.1.zip) · [Chromium preview](https://github.com/ExploitedBlackDuck/OpenMarks/releases/download/0.3.1/openmarks-chromium-0.3.1.zip) · [Firefox preview](https://github.com/ExploitedBlackDuck/OpenMarks/releases/download/0.3.1/openmarks-firefox-0.3.1.zip)

[Install and pair a browser](docs/Browser-Extensions.md) after enabling the desktop plugin.

Start in a separate vault. This build is distributed as a ZIP. Keep a backup before upgrading. Browser previews are optional and require desktop Obsidian.

## Try the isolated demo vault

1. Unzip `openmarks-demo-vault-0.3.1.zip`.
2. In Obsidian, choose **Open another vault** and then **Open folder as vault**.
3. Select the `OpenMarks Demo Vault` folder.
4. Trust and enable the included OpenMarks community plugin when Obsidian asks.
5. Open OpenMarks from the ribbon or run **Open bookmark manager**.

The demo vault contains 100 sample records across eight top-level collections. It is a separate vault and does not alter another vault's bookmarks.

## Advanced installation into an existing vault

### macOS installer

1. Unzip `openmarks-macos-installer-0.3.1.zip`.
2. Run `install-openmarks.command` and select the target vault.
3. In Obsidian, open **Settings → Community plugins** and enable OpenMarks.

The installer copies `main.js`, `manifest.json`, and `styles.css`. Compressed sample data is bundled inside `main.js` and decoded only after you choose the sample library. It does not install demo bookmarks at startup.

### Manual install

1. Unzip `openmarks-0.3.1.zip`.
2. Copy the `openmarks` folder into `<vault>/.obsidian/plugins/`.
3. Enable OpenMarks under **Settings → Community plugins**.

## First launch

Choose **Start with an empty library**, **Explore 100 sample bookmarks**, or **Import existing bookmarks**. OpenMarks does not add samples unless you select that option. If the vault already contains OpenMarks bookmarks, the sample-library choice is skipped. OpenMarks still asks before automatic favicon requests if no prior network preference exists.

## Keep bookmarks available across devices

Use one sync method for the vault. Check [Obsidian’s guide](https://obsidian.md/help/sync-notes) for platform support. Let the first sync finish before editing bookmarks on a second device.

Open the same vault on each device and enable OpenMarks. Make sure your sync settings include `_openmarks/bookmarks/`. Keep that folder downloaded so you can search your saved links and read notes offline.

To check the setup, save a bookmark in OpenMarks and look for it on the other device after sync. You don’t need to import your browser bookmarks again. Vault sync only copies files in your vault.

## Storage and uninstall

Bookmark notes are stored in `_openmarks/bookmarks/`. Cached favicons, optional previews, and exported files are stored under `_openmarks/`. They are ordinary vault files. Exports are saved in `_openmarks/exports/`. Disable OpenMarks and remove `.obsidian/plugins/openmarks/` to uninstall the plugin. The macOS uninstaller moves the plugin folder to Trash and leaves bookmark data in place.

## Troubleshooting

- If OpenMarks does not appear, check that `.obsidian/plugins/openmarks/` contains `main.js` and `manifest.json`.
- If the plugin is disabled, enable it in Community plugins.
- Unsupported or unavailable favicons use the built-in fallback. Webpage preview downloads are disabled because Obsidian does not expose controls to restrict redirect destinations. Existing local preview files remain usable.
- OpenMarks asks whether it may retrieve favicons automatically. This contacts bookmarked websites and may disclose your IP address and access timing. Change the choice under **Settings → OpenMarks → Automatically retrieve favicons**. Cached icons remain available when automatic requests are disabled.
- Closing the favicon privacy prompt keeps automatic retrieval disabled and records that choice. You can enable retrieval later in Settings.
- Manage generated exports under **Settings → OpenMarks → Exports**. Cleanup requires confirmation and moves the export files to the vault trash.
- HTTP and HTTPS are the only accepted bookmark schemes.

## Upgrade and rollback

1. Stop browser access. Close this vault and back up the entire vault including hidden settings, custom bookmark folders and the old plugin. Test the backup on a copy.
2. Replace only `main.js`, `manifest.json` and `styles.css` in the existing plugin directory. Keep `data.json` and your Markdown files. Reopen the vault and compare counts, collections and several notes.
3. To roll back, close the vault and restore the three original plugin files together. Preserve new notes. If settings or content need recovery, restore the full backup into a separate folder and compare changes before merging. Never overwrite the only copy.
4. Remove old browser previews, prepare the matching version and pair again.

## Bookmarklet

 Copy the vault-specific bookmarklet from Browser capture in settings. Assign the optional Open bookmark shortcut in Hotkeys.

Copy the bookmarklet again after installing this release to pick up browser-side title and passage handling. The destination check reads Obsidian’s desktop vault registry asynchronously. If that registry changes format or identifies multiple matching vaults, capture stops. Mobile capture and Windows and Linux handoff remain unverified.

If OpenMarks cannot identify a unique destination, check whether previously registered vaults are on a disconnected share or locked volume. Reconnect the volume or remove the stale vault registration using Obsidian’s vault switcher, then try Copy bookmarklet again. Existing unversioned 0.2.14 bookmarklets still work. New copies include capture format version 1.
