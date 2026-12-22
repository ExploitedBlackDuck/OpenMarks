# OpenMarks for Obsidian

Save a web page as a Markdown note. Find it later by title, collection, tag or a passage you remember. Each bookmark lives in your vault and stays readable without the plugin.

**0.3.2** · [Download the plugin](https://github.com/ExploitedBlackDuck/OpenMarks/releases/download/0.3.2/openmarks-0.3.2.zip) · [Try the demo vault](https://github.com/ExploitedBlackDuck/OpenMarks/releases/download/0.3.2/openmarks-demo-vault-0.3.2.zip) · [Installation and rollback](INSTALLATION.md)

Requires Obsidian 1.7.2 or newer. Back up your vault before upgrading. The demo vault lets you try OpenMarks with 100 sample bookmarks.

Found a bug? [Open a GitHub issue](https://github.com/ExploitedBlackDuck/OpenMarks/issues/new) or reply to an OpenMarks post on Reddit. Include the steps, expected result, actual result, operating system and Obsidian version. For browser issues, include the browser and version. Leave out private URLs, notes and pairing codes.

![OpenMarks gallery with collections and 100 sample bookmarks](docs/screenshots/gallery.png)

## Browser extension previews

Search your vault from the browser and open a result in a new tab. Choose **Save tab** to send the current page to desktop Obsidian. These optional previews run on the same computer as your open vault.

[Safari preview](https://github.com/ExploitedBlackDuck/OpenMarks/releases/download/0.3.2/openmarks-safari-0.3.2.zip) · [Chromium preview](https://github.com/ExploitedBlackDuck/OpenMarks/releases/download/0.3.2/openmarks-chromium-0.3.2.zip) · [Firefox preview](https://github.com/ExploitedBlackDuck/OpenMarks/releases/download/0.3.2/openmarks-firefox-0.3.2.zip)

In **Settings → OpenMarks → Browser Extensions**, choose your browser and **Prepare extension**. This creates a folder in your vault that may sync. Move it outside the vault before loading it. Use the ZIP instead to keep extension files out of your vault. Finish installation in the browser, then choose **Pair browser** in Obsidian. [Follow the illustrated setup guide](docs/Browser-Extensions.md).

| Find a saved bookmark | Save the current page |
| --- | --- |
| ![Search for Python in the demo vault](docs/screenshots/search.png) | ![Review the title, address and collection before saving](docs/screenshots/save.png) |

The popup screenshots use sample data. We tested Chrome and Firefox on macOS. Safari is an unsigned temporary preview. We’re still checking custom collections and opening the exact saved result in Safari. We welcome [test results](docs/Beta-Testing.md) from Windows, Linux and mobile users. Mobile testing covers the plugin only.

## What’s new in 0.3.2

Bookmarklet capture now checks the receiving window’s vault ID without reading the desktop registry. Browser previews now export to the current vault. Move the folder outside the vault before loading it. The dashboard renders bookmark cards in batches.

## Bookmark workflows

**Copy a reading list.** Choose Select, check the bookmarks you want, then choose Copy reading list. Paste into a note to get Markdown links in the current sort order. Your descriptions and annotations stay out of the list. If a filter hides a selected bookmark, clear the filter before copying. Show more loads the next 100 results. Selecting an item keeps your current page open.

**Append a passage.** Use browser capture on an address you’ve already saved. Choose Preview additional passage, check the title, URL and quoted text, then select Append passage. The original note stays in place. New passages appear at the end as fenced text. The original passage is still the one used for Copy passage with source. Open the note to work with later passages. The append action accepts only the excerpt. If you’ve typed personal notes, save them separately first. Cancel leaves the bookmark alone.

**Saved searches** stores up to 50 named searches per vault on this device. Set filters and sort order, expand Saved searches and enter a name. Select that name to run it against your current bookmarks. Clear the search with ×. Removing a search leaves the bookmarks alone. Avoid saving sensitive search terms on shared devices.

**Web Clipper** can save a page as a Markdown note in a folder such as Clippings. Set a text property named `source` to `{{url}}` and a text property named `title` to `{{title}}` in your [clipper template](https://obsidian.md/help/web-clipper/templates). Open the note and run **OpenMarks: Bookmark current clipping**. Review the address, title and destination collection before saving. OpenMarks also accepts a `url` property. The original note stays intact. Its body and private annotations aren’t copied. Each capture requires confirmation.

**Copy cleaned URL** appears in Bookmark details for recognized tracking parameters. Expand the preview to inspect the result. Common signed URLs are excluded. The original link stays unchanged. A cleaned copy may still contain sensitive information.

Open **Import** and select a browser export or a plain, unencrypted XBEL file. Expand a duplicate to compare the title, collection, description and tags. OpenMarks adds only new URLs. It leaves your existing notes and the original export alone. Cancelling during import stops after the current bookmark. Already saved notes remain.

XBEL import reads HTTP and HTTPS links, titles, descriptions and nested folder paths. It skips aliases and extension metadata. It rejects DTDs and encrypted content. Keep your original files and encryption settings. This preview hasn’t been verified against a live Floccus profile. There’s no write-back or background sync.

Use **All tags** and **All domains** to narrow your results together. Counts cover the full library. A domain matches only that hostname. Choose **All bookmarks** to reset both filters. **Show more** loads another 100 results.

## Our philosophy

I built OpenMarks because I wanted to switch browsers without moving my bookmarks every time. If I save a reference on my Mac, I want to find it on my phone later, whichever browser I’m using.

**Your bookmarks belong to you.** Once you’ve brought your bookmarks into OpenMarks, switching browsers takes no extra export or import. Your collection lives in your vault. You can still read the files in a text editor if you stop using OpenMarks.

**You choose how to sync.** Use the vault sync method that works for your devices. Options include Obsidian Sync, iCloud Drive, Google Drive, Dropbox, and Syncthing. Platform support varies. OpenMarks doesn’t require an account or collect telemetry. It doesn’t mirror your browser’s bookmarks bar.

**You can use your library offline.** Keep the notes downloaded on each device to search your bookmarks and read your annotations without a connection. Opening a live website still requires internet access.

[Set up a second device](#use-the-same-library-on-another-device) · [See how a bookmark is stored](#inside-a-bookmark)

Have a question, found a bug, or have an idea for LanternSquid? [Ask a question or give feedback on OpenMarks](https://github.com/ExploitedBlackDuck/OpenMarks/issues). Reports are public. If you’re reporting a problem, include your OpenMarks version and what you expected to happen. Keep private notes and bookmark URLs out of your report.

## Capture and search shortcuts

- **Capture a passage from your browser.** In OpenMarks settings, choose **Browser capture → Copy bookmarklet**. Add it to Brave as a bookmark. Select text on a page and invoke the bookmarklet. Review the excerpt and destination vault before choosing **Save bookmark**. This workflow was tested with Brave and Obsidian on macOS.
- **Find a source by a phrase you remember.** From any note, run **OpenMarks: Open bookmark** in the Command Palette. Type a few words from the saved passage, use the arrow keys to choose a result, and press Enter to open the website.

[Full browser setup and keyboard instructions](#browser-capture-and-keyboard-search) · [Release history](CHANGELOG.md)

## Review dates

OpenMarks stores an optional `openmarks_review_date` property as YYYY-MM-DD. Clearing it removes that property. Existing notes need no migration. The dashboard checks for a change of day every minute while open. A saved Due for review search follows the current day. CSV and JSON carry dates between libraries. Browser HTML omits them. No notifications are sent.

## Features at a glance

| What would you like to do? | How OpenMarks helps |
| --- | --- |
| Save a source | Add a bookmark, save a URL from the clipboard, or capture a selected passage from your browser. |
| Use a source in a note | From a bookmark’s actions menu, choose **Bookmark details**. Copy a website link, the captured passage with its source, or a link to the local bookmark note. |
| Revisit a source | Set **Review date** in Add or Edit bookmark. **Due for review** includes today and earlier dates in your local time zone, regardless of reading status. Clear the date and save to remove the reminder. |
| Compare duplicates | In a duplicate capture or an import row for an existing URL, choose **Compare bookmarks**. Choose **Show excerpts and notes** to reveal private text. Import skips existing URLs. The comparison never merges notes. |
| See where you cited a bookmark | Open **Bookmark details → Notes linking here**. Each Markdown note appears once, with its vault path. Obsidian’s local index can take a moment to catch up after edits. Reopen details to refresh it. |
| Explore the same site | Choose **More from this site** in Bookmark details. This clears the current search and filters. Choose **All domains** to clear the hostname. |
| Find it again | Search titles, URLs, descriptions, tags, collections, and your own notes. The keyboard picker also searches captured passages. |
| Organize a project | Group bookmarks into nested collections, mark favorites, and track unread items. |
| Choose a layout | Switch between Compact, Comfortable, Gallery, and List. |
| Bring bookmarks in or take them out | Preview imports and duplicates before saving. Export your library as browser HTML, CSV, or JSON. |
| Keep control of your data | Bookmark notes are Markdown files in your vault. You choose whether OpenMarks can contact sites for favicons. |
| Try it with examples | Open the separate demo vault, or explicitly install 100 sample bookmarks during first-run setup. |

Open **Settings → OpenMarks → Help** for the five-minute quick start, offline version notes, or the public feedback link.

## Start OpenMarks

On first launch, choose one of three options:

- **Start with an empty library** to create your own collection.
- **Explore 100 sample bookmarks** to add the demonstration library to the current vault.
- **Import existing bookmarks** from a browser export or another supported file.

The sample library is never added automatically. Choosing the empty library keeps sample content out of your vault. The demo-vault archive is an isolated sample vault for evaluation.

## Choose a layout

Use the layout menu beside the sort order to change how you browse the same collection. **Gallery** shows descriptions and tags, as in the screenshot above. **Compact** fits more bookmarks on screen when you’re scanning titles and domains.

![OpenMarks in Compact view showing six rows of bookmarks with titles, domains, and tags](docs/screenshots/compact.png)

## Inside a bookmark

The first card in both views is **Python Documentation**. Here’s the Markdown source of that same bookmark in the demo vault. Its URL, tags, and collection are stored together in one file. The text below the second `---` is the body of the note.

![Markdown source of the Python Documentation demo bookmark showing its URL, collection, tags, reading status, and note text](docs/screenshots/bookmark-note.png)

## Use the same library on another device

1. Choose one sync method for your vault. Check [Obsidian’s sync guide](https://obsidian.md/help/sync-notes) for device compatibility.
2. Sync the vault, including `_openmarks/bookmarks/`. Keep the files downloaded for offline use.
3. Open the synced vault on the second device. Enable OpenMarks there if needed.
4. Save a bookmark in OpenMarks on the first device. Once sync finishes, search for its title on the second device.

If the bookmark is missing, check whether its Markdown file reached the second device before repeating an import. A link saved only in your browser stays there until you capture or import it into OpenMarks.

## Advanced installation

The easiest way to evaluate OpenMarks is to open `openmarks-demo-vault-0.3.2.zip` as a separate Obsidian vault. To install the plugin into another vault, use the macOS installer or copy `main.js`, `manifest.json`, and `styles.css` from `openmarks-0.3.2.zip` into `<vault>/.obsidian/plugins/openmarks/`.

The installer and Community plugin package contain only `main.js`, `manifest.json`, and `styles.css`. Compressed sample data is bundled inside `main.js` and decoded only when you choose the sample library. It does not add sample notes at startup.

## Library features

- Search titles, URLs, domains, descriptions, collections, tags, and notes.
- Navigate nested collections and built-in Favorites, Unread, Recently added, and Recently opened views.
- Use Compact, Comfortable, Gallery, or List mode.
- Import browser HTML, CSV, JSON, Markdown notes, or text URL lists with a preview of new, duplicate, and invalid entries.
- Export browser HTML, JSON, or CSV into `_openmarks/exports` for access on desktop and mobile.
- Cache favicons locally in the vault. Gallery mode can display preview images already cached in the vault. OpenMarks does not download webpage previews because Obsidian's network API does not let the plugin enforce redirect and final-destination restrictions. Missing favicons use a local fallback.
- Retrieve favicons in the background after choosing the network preference. OpenMarks prioritizes visible bookmarks, limits concurrency, shares work for bookmarks on the same origin, reuses fresh cache entries, and retries failures with backoff. Automatic retrieval can be disabled in Settings.
- Edit and move bookmarks without changing the portable Markdown storage format.
- Review malformed or duplicate bookmark notes in the manager. OpenMarks leaves invalid notes intact and reports their file locations.
- Configure the default collection, display mode, favicon privacy choice, and cache behavior in the OpenMarks Settings tab. Manage exports there and move them to the vault trash after confirmation.
- Refresh all favicons with bounded concurrency, per-host pacing, progress, and cancellation. Cancellation stops queued work. A request already in flight can finish or time out.

OpenMarks accepts lawful HTTP and HTTPS bookmarks. The neutral sample content does not limit what users can save.

## Privacy and network behavior

Bookmarks, notes, cached icons, and any existing cached previews remain in the Obsidian vault. Search and import processing run locally. OpenMarks asks before making automatic favicon requests. Retrieving icons contacts bookmarked websites and may disclose the user's IP address and access timing. You can disable automatic requests in Settings. Webpage preview downloads are disabled until a network path can reliably restrict redirects and verify destination addresses. Obsidian's `requestUrl` API makes HTTP/HTTPS requests without CORS restrictions but does not expose the redirect and DNS controls OpenMarks would need for that policy. This release does not claim complete SSRF protection for metadata or favicon requests. Avoid network metadata retrieval for untrusted URLs in security-sensitive environments. Favicon operational metadata is stored in plugin data and may sync according to your Obsidian sync setup.

[Developer build instructions](DEVELOPMENT.md)

## Browser capture and keyboard search

In OpenMarks settings, find **Browser capture** and choose **Copy bookmarklet**. Create a bookmark in Brave and paste the copied text into its URL field. Select a passage on an HTTP or HTTPS page and click the bookmark. Allow Brave to open Obsidian. Check the vault name beside **Save bookmark**. Edit the title, URL, collection, passage or notes before saving. Each invocation opens a separate draft.

On macOS with Obsidian 1.15.1, targeting a registered vault by ID reached that vault while another vault was active. OpenMarks checks the destination against the ID of the active Obsidian vault window. An unidentified vault or a mismatched destination stops capture. Set up a new bookmarklet if the vault registration changes. Browser capture currently requires a desktop filesystem vault. Mobile capture is untested.

URL and selection limits are 4,096 UTF-16 code units each. The bookmarklet collapses title line breaks and limits the editable title to 240 UTF-16 code units. Form feeds and vertical tabs in selections become line breaks. The encoded handoff allows 32,768 characters. Oversized URLs, selections and handoffs are rejected. Select less text if the passage is too long. Captured passages go in an unlabelled code fence under **Captured excerpt**. Remove the passage to omit the section. Your notes go outside the fence. A duplicate offers to open the existing local note and keeps your draft available.

Run **OpenMarks: Open bookmark** from an ordinary note. You can assign it a shortcut in Settings → Hotkeys. Every search term must match. Matches can span bookmark properties and the note body. Use the arrows to choose a result. Escape dismisses the picker. Enter opens the page and updates Recently Opened.

Capture and search work locally. Only saving a new bookmark can trigger automatic favicon retrieval, subject to your existing preference and cache. When enabled, OpenMarks may request the page and its icon. Opening a result asks the system browser to navigate.

## Clippings inbox

Save Markdown notes in the vault’s Clippings folder or its subfolders. Set the source or url property to an HTTP or HTTPS address. The optional title property overrides the filename. Open **Clippings** on the dashboard or run **Review clippings**. Check the path and address, choose **Review**, then choose **Save bookmark**. OpenMarks leaves the clipping intact and omits its body. Reopen the inbox to refresh cached properties and saved counts. For a note elsewhere, use **Bookmark current clipping**.

### Optional Web Clipper template (prototype)

In [Web Clipper settings](https://help.obsidian.md/web-clipper/templates), open a template and import [OpenMarks-Clipper.json](docs/OpenMarks-Clipper.json). Choose **OpenMarks inbox** and check the destination vault. The template stores the page title and URL in properties and puts selected text in the clipping body. Check the URL for private parameters before saving. The filename uses time and domain. Change it if you clip twice from one domain in the same second.

Open **Clippings** and search by title, note path or URL. Search includes all pending pages. Clear the field to start again at page one. Review a match and save it to create a separate bookmark. The browser extension handoff still needs live testing.
