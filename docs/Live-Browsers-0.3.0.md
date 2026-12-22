# OpenMarks 0.3.0 live browser checks

December 21, 2026 · macOS 27.4 · Obsidian 1.15.1 · OpenMarks Stability

| Browser | Verified in the release preview | Remaining qualification |
| --- | --- | --- |
| Firefox 162.0.2 | Temporary install, pairing, active tab, save, duplicate detection, search and open in new tab | Temporary installation only |
| Google Chrome 159.0.8154.113 | Unpacked install, pairing after recopying code, save, duplicate detection, search, opening Firefox’s bookmark, disconnect | Installed Chrome tested. Other Chromium browsers untested |
| Safari 27.4 | Temporary install, pairing, reopening the popup and finding Chrome and Firefox records | Manual save confirmed. Custom collection and exact result opening still need verification |

## Safari follow-up on December 22

The original preview files matched the distribution ZIP. A manual save created one Example Domain note with its query and fragment preserved. Search returned one match. The collection was Unsorted and the input was uncertain. The additional tab showed a different synthetic fixture. All 1,001 original hashes matched. A Playwright startup crash was recorded during the test window. A reported OpenMarks alert remains unconfirmed. No new Obsidian or Safari crash report was found.

## Safari on December 21

Safari requested owner authentication. In Safari Settings, Extensions, OpenMarks for Obsidian, Edit Websites, the test changed 127.0.0.1 from Ask to Allow. Pairing succeeded using Return. No other sites were granted access.

The Mac automation tool dismissed the popup on accessibility clicks and returned noWindowsAvailable for pointer clicks. This doesn't establish that human clicks fail. A temporary copy added keyboard navigation to the popup. Shift+Enter invoked the existing Save tab handler and arrow keys focused results. The original tab, network, storage and save logic remained intact. Safari captured the title and URL, saved the bookmark, reported Already saved on retry, found all three test records and opened Chrome’s URL in a new tab. After Stop access, Safari could no longer connect. The keyboard changes aren't in the release ZIP.

## Integrity and cleanup on December 21

Obsidian showed 1,004 records. Exactly three new Markdown notes contained the expected URL, query string, fragment and collection. All 1,001 original file hashes matched. The three synthetic additions were archived outside the closed test vault. Temporary extensions were removed. Chrome developer mode and Safari’s unsigned extension, developer and keyboard preferences were restored. Safari’s loopback permission was reset to Ask.

## Diagnostics

No Obsidian crash or browser exit was observed. A retrospective scan found a Google Chrome diagnostic at 18:18:09 Eastern that the initial filename filter missed. macOS flagged it as simulated. The stack includes NSWorkspace setIcon and icon conversion. The report alone cannot attribute it to OpenMarks. The monitor now checks app names anywhere in diagnostic filenames. Monitoring was interrupted during the authentication handoff. The retrospective check covered retained reports during that interval.
