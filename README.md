# OpenMarks 0.2.14

By LanternSquid.

**Your bookmarks. Any browser. Your choice of sync.**

OpenMarks keeps your web bookmarks in Obsidian. Each link has its own Markdown note, so you can organize it, annotate it, and link to it from your other notes.

![OpenMarks Gallery showing 100 sample bookmarks, with collections on the left and Python Documentation as the first card](https://raw.githubusercontent.com/ExploitedBlackDuck/OpenMarks/main/openmarks-gallery.png)

*Gallery view of the demo library. [Compare it with Compact view](#choose-a-layout).*

## Our philosophy

I built OpenMarks because I wanted to switch browsers without moving my bookmarks every time. If I save a reference on my Mac, I want to find it on my phone later, whichever browser I’m using.

**Your bookmarks belong to you.** Once you’ve brought your bookmarks into OpenMarks, switching browsers takes no extra export or import. Your collection lives in your vault. You can still read the files in a text editor if you stop using OpenMarks.

**You choose how to sync.** Use the vault sync method that works for your devices. Options include Obsidian Sync, iCloud Drive, Google Drive, Dropbox, and Syncthing. Platform support varies. OpenMarks doesn’t require an account or collect telemetry. It doesn’t mirror your browser’s bookmarks bar.

**You can use your library offline.** Keep the notes downloaded on each device to search your bookmarks and read your annotations without a connection. Opening a live website still requires internet access.

[Set up a second device](#use-the-same-library-on-another-device) · [See how a bookmark is stored](#inside-a-bookmark)

Have a question, found a bug, or have an idea for LanternSquid? [Ask a question or give feedback on OpenMarks](https://github.com/ExploitedBlackDuck/OpenMarks/issues). Reports are public. If you’re reporting a problem, include your OpenMarks version and what you expected to happen. Keep private notes and bookmark URLs out of your report.

## Start OpenMarks

On first launch, choose one of three options:

- **Start with an empty library** to create your own collection.
- **Explore 100 sample bookmarks** to add the demonstration library to the current vault.
- **Import existing bookmarks** from a browser export or another supported file.

The sample library is never added automatically. Choosing the empty library keeps sample content out of your vault. The demo-vault archive is an isolated sample vault for evaluation.

## Choose a layout

Use the layout menu beside the sort order to change how you browse the same collection. **Gallery** shows descriptions and tags, as in the screenshot above. **Compact** fits more bookmarks on screen when you’re scanning titles and domains.

![OpenMarks in Compact view showing six rows of bookmarks with titles, domains, and tags](https://raw.githubusercontent.com/ExploitedBlackDuck/OpenMarks/main/openmarks-compact.png)

## Inside a bookmark

The first card in both views is **Python Documentation**. Here’s the Markdown source of that same bookmark in the demo vault. Its URL, tags, and collection are stored together in one file. The text below the second `---` is the body of the note.

![Markdown source of the Python Documentation demo bookmark showing its URL, collection, tags, reading status, and note text](https://raw.githubusercontent.com/ExploitedBlackDuck/OpenMarks/main/openmarks-bookmark-note.png)

## Use the same library on another device

1. Choose one sync method for your vault. Check [Obsidian’s sync guide](https://obsidian.md/help/sync-notes) for device compatibility.
2. Sync the vault, including `_openmarks/bookmarks/`. Keep the files downloaded for offline use.
3. Open the synced vault on the second device. Enable OpenMarks there if needed.
4. Save a bookmark in OpenMarks on the first device. Once sync finishes, search for its title on the second device.

If the bookmark is missing, check whether its Markdown file reached the second device before repeating an import. A link saved only in your browser stays there until you capture or import it into OpenMarks.

## Install

The easiest way to evaluate OpenMarks is to open `openmarks-demo-vault-0.2.14.zip` as a separate Obsidian vault. To install the plugin into another vault, use the macOS installer or copy `main.js`, `manifest.json`, and `styles.css` from `openmarks-0.2.14.zip` into `<vault>/.obsidian/plugins/openmarks/`.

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

## Development

The HTML parser is bundled. Users don’t need to install separate runtime dependencies.

Requires Node.js 20 or newer and npm.

The plugin requires Obsidian 1.7.2 or newer for its workspace and bookmark file APIs.

```sh
npm install
npm test
npm run build
npm run package
```

`npm run package` builds the plugin and assembles the four release ZIPs in `release/`, with integrity and required-file checks.

OpenMarks accepts PNG, JPEG, GIF, ICO and WebP favicon downloads. SVG-only sites use initials. Existing SVG cache files remain eligible for manual cache cleanup.

OpenMarks lists files within its bookmark and export folders. The Save URL from clipboard command reads the clipboard. The Copy URL action writes the selected bookmark address. Both require a user action.

Build from a clean checkout with `npm ci` and `npm run build`. To update the sample library, run `npm run generate:samples` after editing the demo notes and commit the generated module. Normal builds verify the stored payload.


## Browser capture and keyboard search

In OpenMarks settings, find **Browser capture** and choose **Copy bookmarklet**. Create a bookmark in Brave and paste the copied text into its URL field. Select a passage on an HTTP or HTTPS page and click the bookmark. Allow Brave to open Obsidian. Check the vault name beside **Save bookmark**. Edit the title, URL, collection, passage or notes before saving. Each invocation opens a separate draft.

On macOS with Obsidian 1.15.1, targeting a registered vault by ID reached that vault while another vault was active. OpenMarks checks the destination against the local registry. An unidentified vault or a mismatched destination stops capture. Set up a new bookmarklet if the vault registration changes. Browser capture currently requires a desktop filesystem vault. Mobile capture is untested.

URL and selection limits are 4,096 UTF-16 code units each. The bookmarklet collapses title line breaks and limits the editable title to 240 UTF-16 code units. Form feeds and vertical tabs in selections become line breaks. The encoded handoff allows 32,768 characters. Oversized URLs, selections and handoffs are rejected. Select less text if the passage is too long. Captured passages go in an unlabelled code fence under **Captured excerpt**. Remove the passage to omit the section. Your notes go outside the fence. A duplicate offers to open the existing local note and keeps your draft available.

Run **OpenMarks: Open bookmark** from an ordinary note. You can assign it a shortcut in Settings → Hotkeys. Every search term must match. Matches can span bookmark properties and the note body. Use the arrows to choose a result. Escape dismisses the picker. Enter opens the page and updates Recently Opened.

Capture and search work locally. Only saving a new bookmark can trigger automatic favicon retrieval, subject to your existing preference and cache. When enabled, OpenMarks may request the page and its icon. Opening a result asks the system browser to navigate.
