# OpenMarks 0.2.14 native validation

By LanternSquid. November 25, 2026.

**PASS for the macOS desktop acceptance scenario.** Obsidian 1.15.1 (installer 1.12.7), Brave bundle 158.1.100.58 and macOS 27.3 (26C5047e) were used. Both disposable vaults loaded the runtime extracted from the plugin ZIP. Each installed main.js matched SHA-256 `8656150e3bbf33254dee2c8f04a576c7866071bc7775173d237cbed06a26b362`.

## Browser routing and wrong-vault prevention

Vault A was named `Paul's Vault & Research`. Vault B was named `OpenMarks Routing B`. A preliminary read-only handler established the routing behavior before the capture UI was built. The final packaged runtime repeated the browser handoff. With B active, invoking A's copied bookmarklet in Brave brought A forward. Its editable draft displayed A's name beside Save bookmark.

Separate browser invocations routed to B with A's target, an absent target, two target fields and two conflicting complete payloads. B displayed a stop notice in each case. No actionable draft appeared. A valid draft was also opened and cancelled in A. Before and after these checks, file inventories, hashes and modification times matched in both vaults, excluding Obsidian workspace layout files.

## Offline capture and privacy

A local Brave test page also executed the exact JavaScript pasted from Settings against controlled page values. It preserved apostrophes, double quotes, ampersands, plus signs, fragments, Unicode and multiline text.

A bookmark in Brave's toolbar received the URL copied from A's Browser capture settings. The source page was IANA's Example Domains page. The URL included `?test=a%2Bb&mode=local#rc`. Brave's Network panel showed its Offline preset before the selected page text was captured. The draft showed the page title, complete URL and multiline selection. The user could edit all fields.

Brave recorded the two local protocol handoffs for the concurrent drafts and zero bytes transferred. A separate observer loaded only in disposable A counted Obsidian's Electron `request-url` IPC calls. The observer registered a startup request before the test. The count increased by **zero** through handoff, editing, confirmation and Reading view. The observer forwarded calls without blocking them. Automatic retrieval was disabled and its saved preference remained disabled. Brave's throttling setting was restored after the test.

## Confirmation, duplicate handling and Reading view

Two drafts for the IANA URL were open together with different titles and excerpts. The first confirmation created one note. Confirming the other draft offered Open existing bookmark note and preserved its edited passage. The choice opened the local note. Two different Example Domain fragments were also confirmed independently during development. Removing the passage omitted its entire section from the saved file.

An additional literal-text sample was appended in the IANA draft. The saved note used five backticks around a passage containing four consecutive backticks. Reading view rendered wiki links, an Obsidian embed, a Markdown image, percent comments, a triple hyphen, a heading and the passage's own fence as text in the code block. It showed no active link, embedded note or downloaded image from that text. A separate saved note with the title `---` remained readable.

## Restart, keyboard opening and upgrade

Obsidian quit completely and was observed stopped before relaunch. In A, the ordinary Start note was active with the OpenMarks dashboard and sidebar closed. The Open bookmark command found the IANA bookmark by `without prior coordination`, a phrase confined to the excerpt. The result displayed the title, domain and passage context. Escape returned focus to Start. On a second search, Down and Enter selected the result. The observer counted one call to the system opening method with the complete saved URL. The bookmark gained a last_opened timestamp and appeared in Recently opened. Safari was the system browser on this Mac.

B loaded the published 0.2.13 runtime with a freeCodeCamp bookmark and explicit favicon consent set to disabled. After upgrading and reloading, its dashboard still showed the bookmark. The original Markdown note and data.json matched their pre-upgrade SHA-256 hashes.

Mobile capture is NOT TESTED. Windows and Linux native capture are NOT TESTED.

# OpenMarks 0.2.10 native verification


- **First launch passed.** With no saved OpenMarks settings or bookmarks, Obsidian 1.15.1 displayed onboarding with automatic retrieval unchecked. Starting empty created no sample bookmarks.
- **Creation, refresh and reload passed.** A Python bookmark saved through the dashboard. Manual refresh reported success and wrote a 15,086-byte ICO file. The note referenced the local file. The bookmark survived reloading Obsidian, and automatic retrieval remained disabled.
- **Demo archive passed.** The complete extracted demo opened with 100 saved bookmarks in List mode.
- **Upgrade loaded successfully.** The 0.2.7 demo opened in 0.2.10 with all 100 original bookmark filenames and List mode. OpenMarks requested consent again. All note hashes changed during the run. Legacy favicon migration updates frontmatter. Only hashes were captured before the upgrade, so field-by-field preservation on this historical fixture remains unverified.

Tested main.js SHA-256: ac7665425ca12784443294242cdebc44dc475dd2932e657c3477d854fa7c820d
