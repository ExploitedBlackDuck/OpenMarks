# OpenMarks 0.2.14 native validation

## December 3 native privacy verification

The packaged runtime passed the capture privacy check on macOS with Obsidian 1.15.1 and automatic favicon retrieval disabled. Each Electron network trace detected its positive control through Obsidian’s requestUrl API. Cancel and Save each produced zero capture-related HTTP requests. Cancel created no note. Save created one note containing the URL and excerpt. Existing bookmark content retained its original hash.

## Versioned capture candidate, November 26

Runtime commit `4244ec5`. SHA-256 `947d7a4a9d073ae765ebc4c8a031bef11706abcba1fbda910f9632d14c55529d`.

Both disposable vaults received the three runtime files extracted from the plugin ZIP. Obsidian 1.15.1 accepted an unversioned matching capture in B and refused a mismatched target. After startup settled, both vaults had identical file inventories, hashes and modification times across refusal and cancellation, excluding workspace layout files. A first comparison spanning vault reload also recorded startup writes to settings files.

With Brave set to Offline and B focused, the versioned bookmarklet copied from A’s Settings opened the draft in Paul's Vault & Research. It showed the Spanish paragraph selected in Brave and the URL ending in #openmarks-format-one. After confirmation and a vault reload, the picker found the saved paragraph and Enter updated last_opened. The saved Markdown contained the captured excerpt. The temporary browser bookmark was removed and throttling restored.

The native upgrade passed in OpenMarks Routing B on Obsidian 1.15.1. The command palette showed the manager and sidebar on the tagged 0.2.13 runtime. Replacing the three runtime files from the reviewed ZIP and reloading added the standalone picker. All 2 existing bookmark notes and data.json, including favicon consent, retained their SHA-256 hashes.

Full offline quit and relaunch passed on the frozen runtime. Brave’s Network panel showed Offline for the test tab. After a normal quit, the application inventory showed Obsidian stopped. A local HTML link carrying a versioned capture URI launched Obsidian 1.15.1 into Paul's Vault & Research. The editable draft showed the supplied title and excerpt. Save created the bookmark with automatic favicons disabled. After a second verified process exit and relaunch, the Open bookmark command from the ordinary Start note returned the saved bookmark for the excerpt-only phrase `amber compass`. Enter opened `https://example.org/#openmarks-offline-cold-relaunch` in Safari. The saved Markdown held the passage and a last_opened timestamp of `2026-11-26T18:51:12.972Z`. Brave throttling was restored. This cold-launch probe used a prepared protocol link. The real Settings bookmarklet handoff is recorded above. Offline emulation applied to the Brave tab. Obsidian network requests were not independently counted during this run. Mobile and Windows/Linux handoff remain NOT TESTED.

## Earlier build records

## Final review iteration, November 26

By LanternSquid. Both disposable vaults received the plugin ZIP runtime with main.js SHA-256 `8a81fba50923d362ecd92f0610e6fccc27925c9f4d3ac260ea02cdc003fc57ff`. The native app reported Obsidian 1.15.1.

**PASS** for offline browser handoff. Brave’s Network panel showed the Offline preset on the source tab. With B focused, A’s bookmarklet copied from Settings opened the draft in Paul's Vault & Research. The draft showed the URL ending in `#rc-final-nov26` and the selected French paragraph. After Save and vault reload, the local picker found the passage by “autorisation préalable”. Escape restored focus to the ordinary Start note. The browser network setting was restored and the temporary bookmark was removed.

**PASS** for wrong-vault prevention and cancellation. A native URI delivered to B with A’s target produced a stop notice. A correctly targeted draft in B was cancelled. File inventory, SHA-256 and modification-time snapshots across both vaults were identical apart from excluded workspace layout files.

**PASS** for upgrading the disposable 0.2.13 vault. The standalone picker appeared after replacing only the three runtime files and reloading. Existing bookmark notes and the settings file, including retrieval consent, retained their hashes.

**NOT TESTED** for full process quit and relaunch on this bundle. An isolated process launch exited with status 134. Other vault windows were open in the shared session. Its vault reload is recorded separately. The earlier native reports identify their own bundle hashes. Windows, Linux and mobile handoff remain unverified.

## Earlier candidate records

By LanternSquid. November 26, 2026.

## Revised runtime

Both disposable vaults received the three files extracted from the plugin ZIP. Their main.js files matched SHA-256 `5e174f5a01839bfa7baad9abaed551a9fb702cafe6572b2126ee2f974f779092`. The following observations used Brave on macOS and Obsidian 1.15.1.

| Check | Observation |
| --- | --- |
| Direct routing | With OpenMarks Routing B focused, a Brave toolbar bookmark copied from A's Settings brought Paul's Vault & Research forward. The draft contained Example Domain, the full URL and the selected English paragraph. |
| Duplicate and editing | The existing URL disabled Save. Changing the URL to a page containing a literal percent sign enabled Save. The saved note preserved the percent, query and fragment and removed surrounding typed spaces. |
| Wrong vault and cancellation | A native URI link in a disposable note routed to B with A's embedded target. B displayed a stop notice. A matching URI in B opened a draft with Cancel. Comparing both vaults before and after found identical hashes and modification times, excluding workspace layout files. |
| Network consent | Retrieval was off. A disposable Electron request-url observer recorded a startup request and zero additional requests during the browser capture, editing and save interval. |
| Reading and search | The saved Markdown held a fenced passage. Reading view displayed the heading and literal paragraph. After Reload app, the picker found the passage. Escape returned focus to the ordinary Start note. With one qualifying result, Enter triggered one external-open observation and updated last_opened on the selected bookmark. The observer counted the navigation call and did not record the browser's final address. |
| Upgrade | B loaded the tagged 0.2.13 runtime. Its command palette gained the standalone picker after replacing only main.js, manifest.json and styles.css and reloading. Both existing bookmark files and plugin settings including consent retained their SHA-256 hashes. |

The temporary toolbar bookmark was removed and the observer was disabled. Full process restart and an explicitly offline Brave tab were not repeated on this build. Other vault windows were in use. Mobile, Windows and Linux were not tested.

## Previous candidate evidence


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
