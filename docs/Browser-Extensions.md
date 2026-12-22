# Browser extension previews for OpenMarks 0.3.2

Keep the destination vault open in desktop Obsidian on the same computer. You can use the plugin without installing an extension. These are local previews distributed through GitHub.

[Safari preview](https://github.com/ExploitedBlackDuck/OpenMarks/releases/download/0.3.2/openmarks-safari-0.3.2.zip) · [Chromium preview](https://github.com/ExploitedBlackDuck/OpenMarks/releases/download/0.3.2/openmarks-chromium-0.3.2.zip) · [Firefox preview](https://github.com/ExploitedBlackDuck/OpenMarks/releases/download/0.3.2/openmarks-firefox-0.3.2.zip)

## Install from OpenMarks

Open **Settings → OpenMarks → Browser Extensions**. Choose **Install for Safari**, **Install for Chromium** or **Install for Firefox**, then **Prepare extension**.

**Prepare extension** writes a new folder at the top of the current vault. Files may sync. Use the ZIP download instead if you prefer to keep these files out of the vault. Use **Copy folder path** to locate the export. Move the folder to a permanent location outside the vault before loading it. If preparation fails, remove the incomplete folder and retry. The browser needs the completed folder to stay in place.

## Finish installation in your browser

Use the folder you prepared in OpenMarks or extract the matching ZIP first.

| Browser | Steps |
| --- | --- |
| Safari on macOS | In Safari settings, open **Developer → Add Temporary Extension** and select the folder. If Developer is hidden, enable **Show features for web developers** under Advanced. Safari may require authentication and permission for unsigned extensions. This preview has no signed Mac app. [Apple’s testing guide](https://developer.apple.com/documentation/safariservices/running-your-safari-web-extension) |
| Chrome and other Chromium browsers | Open the extensions manager. In Chrome, use `chrome://extensions`. Enable **Developer mode**, choose **Load unpacked** and select the folder containing `manifest.json`. We tested Google Chrome. |
| Firefox | Open `about:debugging`, choose **This Firefox → Load Temporary Add-on** and select `manifest.json`. Repeat after restarting Firefox. |

## Connect

1. Open the intended vault. Choose **Pair browser** in the installer or in Browser Extensions settings. The **OpenMarks: Manage browser extensions** command also opens this guide.
2. Select **Start local access**, then **Copy pairing code**. Treat this as a password. Replace it on the clipboard after pairing.
3. Open the extension, paste the code and select **Connect**. Allow loopback access if prompted. Check the vault name. Check that Obsidian shows a verified connection. This confirms the first successful search in the session. Repeat for other trusted browsers.

In Safari, if the connection fails, open **Settings → Extensions → OpenMarks for Obsidian → Edit Websites**. Check that access to `127.0.0.1` is allowed. You don’t need to grant access to every website.

## From first connection to first bookmark

These screenshots show the preview popup with sample data. Your vault name and results will differ.

| 1. Paste your code and choose Connect | 2. Check the vault name above Bookmarks |
| --- | --- |
| ![Empty pairing field in Connect a vault](screenshots/pair.png) | ![Reading Room vault with three example bookmarks](screenshots/browse.png) |

| 3. Search by title, address, collection or tag | 4. Open a page and choose Save tab |
| --- | --- |
| ![Python finds the documentation. Click a result to open it in a new tab.](screenshots/search.png) | ![Review the page address and enter a collection](screenshots/save.png) |

Click a result to open it in a new tab. When saving, review the address for sensitive query parameters. Leave Collection blank to use the vault default. Choose **Save to Obsidian** once.

| 5. Confirm the new Markdown bookmark | 6. Recognize a duplicate |
| --- | --- |
| ![Saved to Obsidian appears below the bookmark list](screenshots/saved.png) | ![Already saved appears without a second copy](screenshots/duplicate.png) |

If the save isn’t confirmed, search for the address before trying again. For Safari, we’d especially like reports on custom collections and whether the selected result opens the exact address. [See the test checklist](Beta-Testing.md).

## Access and privacy

Local access starts off. The plugin listens on a random IPv4 loopback port only while enabled. The code grants access to all bookmark titles, URLs and collections, tag searches and new bookmark creation. It cannot edit or delete through this interface. The popup uses activeTab on request and keeps the code in browser session storage when available. Otherwise, pair again each time the popup opens. Updating from an older preview clears its saved local code on first popup launch. It does not mirror bookmarks, transfer note bodies or read the browser’s bookmarks database. Anyone with the code can use these permissions while the session lasts. The code is shared across paired browsers.

Disconnect clears that browser’s saved code. **Stop access** in Obsidian revokes the session everywhere. Close the vault or reload the plugin and you’ll need a new code. A save already underway may finish. This preview requires an open vault and has no offline queue. Mobile and remote vault access are outside this preview.

## Remove the preview

Choose **Stop access** in the vault. Remove OpenMarks in your browser’s extensions manager, then delete the prepared folder if you no longer need it. Restore any developer or unsigned extension settings you changed for the test. Your saved notes stay in the vault.
