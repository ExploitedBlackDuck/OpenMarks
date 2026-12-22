# OpenMarks 0.3.2 on macOS

All 150 tests passed on Node 25.9.0. Two runs in Obsidian 1.15.1 passed 2,160 and 1,080 dashboard actions. The checks covered vault identity, Firefox preview preparation, pairing, search and persistence after reopening. The crash monitor recorded no new reports during the runs.

# OpenMarks 0.3.1 compatibility patch

All 148 tests passed on Node 25.9.0. The dashboard test simulated Obsidian 1.7.2, 1.8.6, 1.8.7 and 1.15.1. Saved searches use vault storage starting at 1.8.7. TypeScript, DOM, package, macOS installer and disk-backed lifecycle checks passed. Native app results below cover the previous release.

# OpenMarks 0.3.0 Mac stability checks

December 21, 2026 · Obsidian 1.15.1 · Public beta qualification

The isolated vault upgraded from 0.2.28. The QA driver opened the pairing command, started a loopback session and used the extension client with a Node HTTP transport and simulated extension origin. The native plugin served search results and saved a synthetic bookmark. It rejected a duplicate and a non-web URL. Stopping access blocked the next request. Reopening the vault and creating a new session found the saved URL with its query and fragment intact.

A separate file-level rollback preserved a new note. After simulated corruption in a disposable copy, restoring the ZIP recovered the original notes and settings.

All 1,001 baseline bookmark files matched their original hashes. The driver and test addition were removed. Settings matched the baseline.

## Dashboard comparison

The QA driver checked keyboard focus on Show more in four layouts, card reuse after clearing search and record counts. It ran 240 cycles after upgrade and 120 after reopening. Earlier results used longer pauses and fewer cycles.

### 0.2.28 prior reopen run

```
focused 360 slowest [{"label":"page","focused":true,"ms":43.5},{"label":"page","focused":true,"ms":40.10000002384186},{"label":"page","focused":true,"ms":35.10000002384186}]
page median 8.50 p95 40.10
single median 4.30 p95 12.30
empty median 0.50 p95 1.70
reset median 1.10 p95 2.00
domain median 2.20 p95 3.70
tag median 0.70 p95 1.50
layout median 4.60 p95 8.20
due median 0.60 p95 1.00
all median 1.10 p95 2.80
PASS 360 actions p95 10.1ms max 43.5ms
```

### 0.3.0 upgrade

```
focused 1602 slowest [{"label":"page","focused":true,"ms":36.59999996423721},{"label":"page","focused":true,"ms":32.90000003576279},{"label":"page","focused":true,"ms":32.5}]
page median 4.90 p95 11.70
single median 4.30 p95 6.80
empty median 0.40 p95 1.20
reset median 1.10 p95 2.60
domain median 2.40 p95 5.00
tag median 0.80 p95 2.10
layout median 5.10 p95 10.60
due median 0.70 p95 1.70
all median 1.20 p95 2.80
PASS 2160 actions p95 6.8ms max 36.6ms
```

### 0.3.0 vault reopen

```
focused 576 slowest [{"label":"page","focused":true,"ms":34.90000003576279},{"label":"page","focused":true,"ms":30.100000023841858},{"label":"page","focused":true,"ms":28.5}]
page median 4.40 p95 9.60
single median 4.00 p95 5.80
empty median 0.40 p95 0.70
reset median 1.00 p95 1.60
domain median 2.20 p95 2.90
tag median 0.70 p95 1.00
layout median 4.60 p95 6.90
due median 0.60 p95 0.90
all median 1.10 p95 1.50
PASS 1080 actions p95 5.1ms max 34.9ms
```

All three timed runs used 1,002 synthetic bookmarks. The prior run was recorded in an earlier session. The previous 1,835 ms background stall didn't recur in this comparison. Timing varies with focus and system load. These results can't establish that the stall is resolved.

Separate earlier incident at 15:42:49 local time. OpenMarks Desktop 0.5.33 build 50 in EarlyTests.app trapped in verifySync via Library.exchange. The macOS report identified repeated waits on the same dispatch block. This plugin build doesn't change Desktop.

Timings cover synchronous event handlers for paging, searches, filters and layout changes. They exclude painting and disk access. Both runs captured zero window errors or unhandled rejections. No new Obsidian, OpenMarks, Safari or Firefox macOS diagnostic reports appeared during the test.

All 147 tests passed on Node 25.9.0. Production build, archive, installer, DOM and lifecycle checks passed. Live browser installation and transfer, a full app restart, mobile and Node 20, 22 and 24 remain untested in this run.

# OpenMarks 0.2.28 Mac stability checks

December 21, 2026 · Obsidian 1.15.1 · Development build

The isolated vault upgraded from 0.2.27. The QA driver opened the pairing command, started a loopback session and used the extension client with a Node HTTP transport and simulated extension origin. The native plugin served search results and saved a synthetic bookmark. It rejected a duplicate and a non-web URL. Stopping access blocked the next request. Reopening the vault and creating a new session found the saved URL with its query and fragment intact.

All 1,001 baseline bookmark files matched their original hashes. The driver and test addition were removed. Settings matched the baseline.

## Dashboard comparison

The dashboard clones two button templates per view. Automated tests checked 101 individual favorite actions. During the first four cycles of each native run, the driver focused Show more and activated it programmatically. Focus moved to bookmark 101 in each layout. Each cycle also checked card identity after clearing search. All timing values are in milliseconds.

### 0.2.27 prior reopen run

```
focused 360 slowest [{"label":"page","focused":true,"ms":12},{"label":"page","focused":true,"ms":11.5},{"label":"page","focused":true,"ms":11.300000011920929}]
page median 10.10 p95 11.50
single median 4.10 p95 6.30
empty median 0.40 p95 0.60
reset median 1.00 p95 1.20
domain median 2.20 p95 2.90
tag median 0.70 p95 2.20
layout median 4.60 p95 8.00
due median 0.60 p95 1.30
all median 1.10 p95 2.10
PASS 360 actions p95 10.2ms max 12.0ms
```

### 0.2.28 upgrade

```
focused 720 slowest [{"label":"page","focused":true,"ms":36.5},{"label":"page","focused":true,"ms":33.80000001192093},{"label":"page","focused":true,"ms":32}]
page median 9.60 p95 30.10
single median 4.00 p95 5.80
empty median 0.40 p95 0.70
reset median 1.10 p95 1.30
domain median 2.20 p95 2.90
tag median 0.70 p95 1.30
layout median 4.60 p95 5.90
due median 0.60 p95 0.90
all median 1.10 p95 1.70
PASS 720 actions p95 9.7ms max 36.5ms
```

### 0.2.28 vault reopen

The first four activations with Show more focused took 34.1 to 43.5 ms. The next four without focus transfer took 5.0 to 10.8 ms. These small sequential samples include page construction. They suggest a focus cost but do not isolate warm-up effects. Earlier 0.2.27 measurements did not exercise focus transfer.

```
focused 360 slowest [{"label":"page","focused":true,"ms":43.5},{"label":"page","focused":true,"ms":40.10000002384186},{"label":"page","focused":true,"ms":35.10000002384186}]
page median 8.50 p95 40.10
single median 4.30 p95 12.30
empty median 0.50 p95 1.70
reset median 1.10 p95 2.00
domain median 2.20 p95 3.70
tag median 0.70 p95 1.50
layout median 4.60 p95 8.20
due median 0.60 p95 1.00
all median 1.10 p95 2.80
PASS 360 actions p95 10.1ms max 43.5ms
```

All three timed runs used 1,002 synthetic bookmarks. The prior run was recorded in an earlier session. The previous 1,835 ms background stall didn't recur in this comparison. Timing varies with focus and system load. These results can't establish that the stall is resolved.

Separate earlier incident at 15:42:49 local time. OpenMarks Desktop 0.5.33 build 50 in EarlyTests.app trapped in verifySync via Library.exchange. The macOS report identified repeated waits on the same dispatch block. This plugin build doesn't change Desktop.

Timings cover synchronous event handlers for paging, searches, filters and layout changes. They exclude painting and disk access. Both runs captured zero window errors or unhandled rejections. No new Obsidian, OpenMarks, Safari or Firefox macOS diagnostic reports appeared during the test.

All 146 tests passed on Node 25.9.0. Production build, archive, installer, DOM and lifecycle checks passed. Live browser installation and transfer, a full app restart, mobile and Node 20, 22 and 24 remain untested in this run.

# OpenMarks 0.2.27 Mac stability checks

December 21, 2026 · Obsidian 1.15.1 · Development build

The isolated vault upgraded from 0.2.26. The QA driver opened the pairing command, started a loopback session and used the extension client with a Node HTTP transport and simulated extension origin. The native plugin served search results and saved a synthetic bookmark. It rejected a duplicate and a non-web URL. Stopping access blocked the next request. Reopening the vault and creating a new session found the saved URL with its query and fragment intact.

All 1,001 baseline bookmark files matched their original hashes. The driver and test addition were removed. Settings matched the baseline.

## Dashboard comparison

The updated dashboard batches card insertion and reuses up to 200 unchanged cards within the same view. Each cycle checked card identity when clearing search. Search now prepares terms and filters once per query.

### 0.2.26 baseline

```
focused 720 slowest [{"label":"layout","focused":true,"ms":14.5},{"label":"page","focused":true,"ms":11},{"label":"page","focused":true,"ms":11}]
page median 9.20 p95 10.80
single median 4.40 p95 8.30
empty median 0.50 p95 1.20
reset median 3.80 p95 6.90
domain median 2.30 p95 5.60
tag median 0.70 p95 1.50
layout median 4.50 p95 10.00
due median 0.70 p95 1.60
all median 4.00 p95 6.90
PASS 720 actions p95 9.6ms max 14.5ms
```

### 0.2.27 upgrade

```
focused 720 slowest [{"label":"page","focused":true,"ms":66.59999996423721},{"label":"single","focused":true,"ms":32.30000001192093},{"label":"layout","focused":true,"ms":19.299999952316284}]
page median 9.90 p95 11.20
single median 4.10 p95 8.90
empty median 0.40 p95 1.30
reset median 1.10 p95 2.00
domain median 2.20 p95 4.50
tag median 0.70 p95 1.30
layout median 4.90 p95 7.50
due median 0.60 p95 1.70
all median 1.10 p95 2.30
PASS 720 actions p95 10.0ms max 66.6ms
```

### 0.2.27 vault reopen

```
focused 360 slowest [{"label":"page","focused":true,"ms":12},{"label":"page","focused":true,"ms":11.5},{"label":"page","focused":true,"ms":11.300000011920929}]
page median 10.10 p95 11.50
single median 4.10 p95 6.30
empty median 0.40 p95 0.60
reset median 1.00 p95 1.20
domain median 2.20 p95 2.90
tag median 0.70 p95 2.20
layout median 4.60 p95 8.00
due median 0.60 p95 1.30
all median 1.10 p95 2.10
PASS 360 actions p95 10.2ms max 12.0ms
```

The upgrade run added one synthetic bookmark before timing. The previous 1,835 ms background stall didn't recur in this comparison. Timing varies with focus and system load. These results can't establish that the stall is resolved.

Separate earlier incident at 15:42:49 local time. OpenMarks Desktop 0.5.33 build 50 in EarlyTests.app trapped in verifySync via Library.exchange. The macOS report identified repeated waits on the same dispatch block. This plugin build doesn't change Desktop.

Timings cover synchronous event handlers for paging, searches, filters and layout changes. They exclude painting and disk access. Both runs captured zero window errors or unhandled rejections. No new Obsidian, OpenMarks, Safari or Firefox macOS diagnostic reports appeared during the test.

All 145 tests passed on Node 25.9.0. Production build, archive, installer, DOM and lifecycle checks passed. Live browser installation and transfer, a full app restart, mobile and Node 20, 22 and 24 remain untested in this run.

# OpenMarks 0.2.26 Mac stability checks

December 21, 2026 · Obsidian 1.15.1 · Development build

The isolated vault upgraded from 0.2.25. The QA driver opened the pairing command, started a loopback session and used the extension client with a Node HTTP transport and simulated extension origin. The native plugin served search results and saved a synthetic bookmark. It rejected a duplicate and a non-web URL. Stopping access blocked the next request. Reopening the vault and creating a new session found the saved URL with its query and fragment intact.

All 1,001 baseline bookmark files matched their original hashes. The driver and test addition were removed. Settings matched the baseline.

## Browser Extensions

The three desktop installation buttons each created a separate local folder. Every file matched its packaged counterpart, comparing manifests as parsed JSON. Obsidian showed the waiting state after Start local access and verified the first successful search. The final build corrects the Safari instructions to point to Settings → Developer.

Safari and Firefox each passed six popup checks in a local HTML harness. These covered pairing, opening a result, reading an active tab, saving, searching and disconnecting. These tests used synthetic data, simulated tab and storage calls and an in-memory transport. Native Obsidian separately tested an actual loopback connection. The shell tests used an in-memory transport. The Chromium package was checked against the generated folder. No Chromium browser was available.

## Dashboard results

- Upgrade run. 64478ms PASS 720 actions p95 44.4ms max 1834.7ms
- Vault reopen. 30633ms PASS 360 actions p95 36.0ms max 348.2ms

The first run had focus for only 90 actions. One background All bookmarks reset took 1,834.7 ms and one foreground page expansion took 479.7 ms. Access had already stopped before the dashboard loops. The Mac reported a one-minute load average of 9.36 during the second run. The second run had focus for all 360 actions and peaked at 348.2 ms. The cause of the stalls remains unresolved. Functional passes don’t establish consistently fast response times.

Timings cover synchronous event handlers for paging, searches, filters and layout changes. They exclude painting and disk access. Both runs captured zero window errors or unhandled rejections. No new Obsidian, OpenMarks, Safari or Firefox macOS diagnostic reports appeared during the test.

All 143 tests passed on Node 25.9.0. Production build, archive, installer, DOM and lifecycle checks passed. Live browser installation and transfer, a full app restart, mobile and Node 20, 22 and 24 remain untested in this run.

# OpenMarks 0.2.25 Mac stability checks

December 21, 2026 · Obsidian 1.15.1 · Development build

The isolated vault upgraded from 0.2.24. The QA driver opened the pairing command, started a loopback session and used the extension client with a Node HTTP transport and simulated extension origin. The native plugin served search results and saved a synthetic bookmark. It rejected a duplicate and a non-web URL. Stopping access blocked the next request. Reopening the vault and creating a new session found the saved URL with its query and fragment intact.

All 1,001 baseline bookmark files matched their original hashes. The driver and test addition were removed. Settings matched the baseline. All 1,080 dashboard actions ran with focus.

The popup test used simulated browser APIs and an in-memory HTTP transport. The shell restricted socket binding. Native Obsidian exercised the real listener. The three browser ZIPs are development packages. The Safari packager could not read the staging directory, so only a temporary extension ZIP is supplied. No browser was configured or tested live. The first full suite run hit a timing failure in the favicon retry test. The revised test waits for automatic retries with a deadline and checks them before flushing.

## Dashboard results

- Upgrade run. 32209ms PASS 720 actions p95 10.1ms max 12.6ms
- Vault reopen. 17821ms PASS 360 actions p95 10.1ms max 13.7ms

Timings cover synchronous event handlers for paging, searches, filters and layout changes. They exclude painting and disk access. Both runs captured zero window errors or unhandled rejections. No new Obsidian or OpenMarks macOS diagnostic reports appeared during the test.

All 141 tests passed on Node 25.9.0. Production build, archive, installer, DOM and lifecycle checks passed. Live browser installation and transfer, a full app restart, mobile and Node 20, 22 and 24 remain untested in this run.

# OpenMarks 0.2.24 Mac stability checks

December 21, 2026 · Obsidian 1.15.1 · Development build

The isolated vault upgraded from 0.2.23. The QA driver supplied synthetic JSON through the native plugin’s import dialog. An unchanged 100-row snapshot offered zero additions. The revised snapshot omitted one original, renamed two and moved one. It included ten new URLs, one repeated row, an ambiguous URL with two saved copies and one invalid address.

The preview identified 96 matching rows, three metadata changes, one ambiguous match, one repeated row and one invalid URL. The ambiguous row offered no arbitrary comparison. Personal annotations remained hidden. Cancel left the bookmark count unchanged and released the import lock. Confirming added exactly ten URLs. The repeat preview offered zero additions both immediately and after reopening.

The ten new URLs kept their query strings and fragments. All 1,001 baseline bookmarks and the additional duplicate matched their original bytes. The driver and synthetic additions were removed after verification.

## Dashboard results

- Upgrade run. 31412ms PASS 720 actions p95 9.6ms max 11.0ms
- Vault reopen. 16283ms PASS 360 actions p95 8.8ms max 11.5ms

The dashboard had focus for 162 of 1,080 automated actions. Timings cover synchronous event handlers for paging, searches, filters and layout changes. They exclude painting and disk access. Both runs captured zero window errors or unhandled rejections. No new Obsidian or OpenMarks macOS diagnostic reports appeared during the test.

All 137 tests passed on Node 25.9.0. Production build, archive, installer, DOM and lifecycle checks passed. Live browser transfer, a full app restart, mobile and Node 20, 22 and 24 remain untested in this run.

# OpenMarks 0.2.23 Mac stability checks

December 21, 2026 · Obsidian 1.15.1 · Development build

The isolated vault upgraded from 0.2.22. It contained 1,001 bookmarks and 86 synthetic clippings. The inbox showed 40, 80 and then 85 eligible notes. Search found a third-page note by nested path and matched uppercase title and URL queries. Neither private body text nor the invalid source appeared in results. Clearing the search restored the first page.

Only the selected same-title note produced a bookmark. Its URL fragment survived reopening. The other note stayed available. All 86 clippings and 1,001 original bookmarks matched their original bytes. Settings matched the baseline. The QA driver and temporary notes were removed.

## Dashboard results

- Upgrade run. 32655ms PASS 720 actions p95 9.6ms max 11.0ms
- Vault reopen. 16778ms PASS 360 actions p95 9.7ms max 10.9ms

Timings cover synchronous event handlers for paging, searches, filters and layout changes. They exclude painting and disk access. Both runs captured zero window errors or unhandled rejections. No new Obsidian or OpenMarks macOS diagnostic reports appeared during the test.

All 135 tests passed on Node 25.9.0. Production build, archive, installer, DOM and lifecycle checks passed. The optional Web Clipper template was checked as JSON only. Live browser transfer, a full app restart, mobile and Node 20, 22 and 24 remain untested in this run.

# OpenMarks 0.2.22 Mac stability checks

December 21, 2026 · Obsidian 1.15.1 · Development build

The isolated OpenMarks Stability vault upgraded from 0.2.21. All 1,001 original bookmark hashes matched after testing. All three synthetic clipping files were byte-identical to their originals. Plugin settings matched the baseline.

Two notes shared a title. The dashboard saved only the selected nested URL with its fragment and omitted the private body. The other source remained available after reopening. The invalid source was excluded. The pilot driver stopped after saving because its dialog close selector was missing. The corrected runs used Escape to dismiss the dialog.

| Run | Focused actions | 95th percentile | Maximum |
| --- | ---: | ---: | ---: |
| Save and exercise dashboard | 720 | 9.8 ms | 14.1 ms |
| Reopen vault and repeat | 360 | 9.4 ms | 24.3 ms |

Timings cover synchronous event handling for paging, searches, filters and layout changes. They exclude paint and disk latency. Both completed runs captured zero window errors or unhandled rejections. No new Obsidian or OpenMarks macOS diagnostic reports appeared during testing. The QA driver and synthetic additions were removed from the vault.

All 133 tests passed on Node 25.9.0. Production build, archive, installer, DOM and lifecycle checks passed. The validation script now takes its version from the manifest. Node 20, 22 and 24, a full app restart, live browser clipping and mobile remain untested in this run.

# OpenMarks 0.2.21 Mac stability checks

December 21, 2026 · Obsidian 1.15.1 · Development build

The dedicated vault upgraded from 0.2.20 to the packaged 0.2.21 plugin. All 1,001 original Markdown files matched their SHA-256 hashes before and after reopening. Settings matched the baseline. The temporary driver and three test bookmarks were removed from the vault.

## Review dates

The Add bookmark dialog accepted today’s date, cleared it and saved the reentered date. Two synthetic records covered yesterday and tomorrow. Due for review showed two bookmarks. The vault restored all three dates after reopening. Clearing yesterday’s date through the store removed its property and preserved the annotation. The dashboard’s quick filter then showed only today’s bookmark.

## Dashboard performance

| Run | Cycles | Timed actions | 95th percentile | Maximum |
| --- | ---: | ---: | ---: | ---: |
| Upgrade | 80 | 720 | 9.7 ms | 12.8 ms |
| Reopen | 40 | 360 | 9.6 ms | 11.3 ms |

All 1,080 actions ran in focus. The driver timed pagination, searches, domain and tag filters, layout changes and switching between Due for review and All bookmarks. Both maxima occurred during pagination. Timing covers synchronous event handling and excludes painting. The earlier 982 ms spike didn’t recur. Its cause remains unknown.

## Scope

The driver recorded no window errors or unhandled rejections. No new Obsidian crash reports appeared. A separate standalone OpenMarks Capture Review 0.5.27 build 44 crash at 10:47 AM occurred during WebKit extension initialization. The report doesn’t establish the underlying cause.

All 131 automated tests passed with Node 25.9.0. Date tests covered leap days, invalid dates, saved searches, stale writes, unrelated properties, CSV, JSON and Markdown. Production compilation, DOM checks, package integrity, installer extraction and the disk-backed lifecycle fixture passed.

The test reopened the vault in the running app. Full process restart, overnight rollover, mobile and other operating systems remain unverified for this build.

---

# OpenMarks 0.2.20 Mac stability checks

December 21, 2026 · Obsidian 1.15.1 · Development build

The test vault upgraded from 0.2.19 to the packaged 0.2.20 plugin. All 1,001 synthetic Markdown bookmarks matched their original SHA-256 hashes after both the stress run and the vault reopen. Settings stayed unchanged. The temporary driver was removed.

## Native dashboard

The dashboard completed 120 cycles across all four layouts. Each cycle timed pagination, three searches, two filters and a layout change. Filter resets were separate. Timing covers synchronous event handling and excludes screen painting. The driver detected no window errors or unhandled rejections during the run.

    117756ms PASS 840 actions p95 38.8ms max 982.0ms

One timed action took 982 ms. The first pass didn’t track focus or action labels, so the cause remains open. A second run exercised 40 more cycles with all 280 actions in focus. Its 95th percentile was 10.6 ms and its longest action was pagination at 102.8 ms. Neither run reported a window error or an unhandled rejection.

## Duplicate review

The reopened vault restored every bookmark. A synthetic XBEL preview identified 1,001 duplicates and disabled import. For 100 rows across four batches, the test checked the saved and incoming titles, verified private text was absent by default, revealed the matching annotation and verified it disappeared on hide and close. Collapsing an expanded row also cleared its comparison.

The first comparison run stopped after verification because the driver couldn’t locate the native modal close control. The completed run used Escape and verified that the import lock cleared before the second set of dashboard checks.

## Other checks

All 128 automated tests passed on Node 25.9.0. Tests covered duplicate capture, removal of private text, literal HTML-like titles and an ambiguous append after preview. The production build, archive checks, installer extraction and disk-backed lifecycle checks passed.

The Mac monitor found no new Obsidian crash reports during the run. This was a short test in the running app. It didn't cover a full app restart with 0.2.20, a real browser handoff, live sync, mobile or other operating systems.

---

# OpenMarks 0.2.19 Mac stability checks

December 21, 2026 · Obsidian 1.15.1 · Development build

The Mac test vault upgraded from 0.2.18 to the packaged 0.2.19 plugin. All 1,001 synthetic bookmark notes matched their original SHA-256 hashes after the stress run and again after reopening. Settings matched the original values. Automatic favicons stayed off.

## Bookmark details

Four links from two Markdown files produced two entries. Each file was named Source.md in a different folder. The second button opened QA B/Source.md. The first driver looked for an HTML menu entry, but this Mac showed a native menu. The menu was verified manually. The corrected automated run called the same details action and checked the destination again.

More from this site cleared a one-result query and returned all 50 saved pages on site1.example.org. The domain selector showed the exact hostname.

## Stability and recovery

The dashboard completed 96 cycles across four layouts. Each cycle tested pagination, three searches, two filters, a filter reset and a layout change. The seven timed actions per cycle took 10.1 ms at the 95th percentile and 11.1 ms at most. These 672 measurements cover synchronous event handling and exclude painting and background work. The driver recorded no window errors or unhandled rejections during the run.

The reopened vault restored all 1,001 bookmarks. A synthetic XBEL preview reported 1,001 duplicates, zero new URLs and zero invalid URLs. The import button was disabled. The existing test passage appeared once. The temporary driver and reference notes were removed after testing.

The Mac crash monitor found 11 existing Obsidian reports and no new reports during native testing. The test used a running app and reopened the vault. Full process restart on this build, overnight use, mobile, Windows, Linux and live browser sync remain untested.

## Build verification

All 126 automated tests passed on Node 25.9.0. TypeScript compilation, production bundling, DOM checks, archive verification, macOS installer extraction and the compiled plugin lifecycle fixture passed. Node 20, 22 and 24 weren't tested.

---

# OpenMarks 0.2.18 | Mac stability checks

December 20, 2026 · Obsidian 1.15.1 · Disposable Mac vault · Development build

**Result.** The two native stress runs completed. All 1,000 original Markdown files matched their pre-upgrade SHA-256 hashes. Obsidian’s application log and the macOS diagnostic reports showed no new crash during this test window.

## Native Obsidian

- Started with 1,000 synthetic bookmarks, 20 hostnames and 100 nested collections in a local temporary folder. Automatic favicon retrieval was off.
- Ran 24 cycles on 0.2.17 and 48 on 0.2.18. Each cycle timed seven synchronous actions covering pagination, three searches, two filters and one layout change. It also cleared filters. The runs exercised all four display modes. The times below measure event handling. They exclude background processing and screen painting.
- Upgraded the closed test vault using the packaged files. Verified that selecting a bookmark beyond the first 100 survived a dashboard refresh.
- Imported a synthetic XBEL snapshot of 1,000 existing URLs under different titles plus one new URL. Added the one new record, appended a test passage through the storage API and rejected a stale retry. Checked duplicate previews before and after reopening. The final count was 1,001. The added passage appeared exactly once.
- Reopened the vault through the running Mac application. The blank startup window from the previous session didn’t recur during these runs. Its cause remains unknown.

## Other checks

123 automated tests passed on Node 25.9.0, including simulated clipboard output, explicit confirmation for duplicate passages, stale edits and note preservation. The build, packaging, installer extraction and disk-backed API tests passed. A separate in-memory benchmark recognized 10,000 duplicate URLs. Native testing used 1,000 original files.

## Remaining limits

This was a short local test. Full application restart, prolonged idle use, iCloud behavior, the real browser capture extension or bookmarklet, actual clipboard output, live Floccus profiles and other platforms remain unverified in this run. The driver ran only in a disposable vault. It isn’t included in the plugin.

## Native test records

### check-1797811653564.txt

```text
1.15.1 0.2.18
restored 1000
preview 1 new · 1000 duplicates · 0 invalid
append and stale retry passed
preview 0 new · 1001 duplicates · 0 invalid
PASS
```

### check-1797811666761.txt

```text
1.15.1 0.2.18
restored 1001
preview 0 new · 1001 duplicates · 0 invalid
PASS
```

### run-0.2.17-1797811348464.txt

```text
0ms Obsidian 1.15.1 OpenMarks 0.2.17
266ms 1000 bookmarks loaded
1228ms dashboard 100
8217ms cycle 4 errors=0 cards=100
17024ms cycle 8 errors=0 cards=100
25839ms cycle 12 errors=0 cards=100
34652ms cycle 16 errors=0 cards=100
43461ms cycle 20 errors=0 cards=100
52277ms cycle 24 errors=0 cards=100
54116ms PASS 168 actions p95 10.2ms max 11.3ms
```

### run-0.2.18-1797811526208.txt

```text
0ms Obsidian 1.15.1 OpenMarks 0.2.18
383ms 1000 bookmarks loaded
1286ms dashboard 100
1940ms page two selection survived refresh
8969ms cycle 4 errors=0 cards=100
17815ms cycle 8 errors=0 cards=100
26645ms cycle 12 errors=0 cards=100
35499ms cycle 16 errors=0 cards=100
44312ms cycle 20 errors=0 cards=100
53132ms cycle 24 errors=0 cards=100
61945ms cycle 28 errors=0 cards=100
70764ms cycle 32 errors=0 cards=100
79615ms cycle 36 errors=0 cards=100
88459ms cycle 40 errors=0 cards=100
97335ms cycle 44 errors=0 cards=100
106165ms cycle 48 errors=0 cards=100
108007ms PASS 336 actions p95 10.4ms max 20.0ms
```

Plugin ZIP SHA-256 is `80594f140dcc5b4d5e13250abfa18c7bfcfc7914deaaab4e0f067802b7a9949d`.

# OpenMarks 0.2.17 | Mac stability report

December 20, 2026 · Obsidian 1.15.1 · Development build · Disposable vault

**Result.** The plugin passed the tested upgrade and vault reopen scenarios. One isolated Obsidian startup crashed before the test vault opened. No additional Obsidian crash report appeared during the interactive runs. This is a short test on one Mac.

## What happened

- The first isolated process exited with SIGABRT during macOS application registration. The crash stack included _RegisterApplication and NSApplication init. There was no driver output or evidence of plugin initialization. The exact cause remains unresolved. I switched to opening a separate vault through the existing desktop application.
- The test window went blank during one 0.2.16 reopen. The driver subsequently reported loading 100 bookmarks. I closed the window and repeated the test. The cause of the delay is unknown.
- The QA driver needed corrections for file picker timing, modal dismissal and an expected domain count after adding a second example.org bookmark. The duplicate preview was checked manually. No QA driver ships in the distribution.

## Native checks

| Scenario | Observation |
| --- | --- |
| 0.2.16 baseline | 100 sample bookmarks loaded. Plain XBEL added one URL. Repeating the import offered zero additions. |
| Baseline reopen | 101 records loaded. Four layouts, pagination, ten search changes, domain filter and reset passed. |
| 0.2.17 upgrade | All 101 pre-upgrade Markdown file hashes matched after the upgrade and final reopen. |
| Saved search | A named search restored the query and located the expected URL after reopening the vault. |
| Clipping | A synthetic Markdown note with source and title produced an editable draft. The saved bookmark excluded the private body. The original URL survived the reopen. |
| Link cleanup | The native preview removed utm_source and preserved keep=1 and #top. Clipboard delivery of the cleaned copy was not tested. |
| Final reopen | 102 bookmarks, all four layouts, pagination, ten search changes and both example.org matches passed. The test vault was closed and the driver removed. |

## Automated checks and scope

120 tests passed on Node 25.9.0. TypeScript, DOM, packaging, macOS installer extraction and the disk-backed lifecycle fixture passed. The installed runtime files matched the final package byte for byte.

These checks reopened the test vault within an existing Obsidian session. A complete application restart with the plugin, prolonged use, actual Web Clipper browser capture, live Floccus files, mobile, Windows, Linux and other Node versions remain unverified. Use a disposable vault first.

Tested plugin ZIP SHA-256: `500d2e9e7b6027ea636cb56a71c07927f8094e1729a0bd38adf35b2b1eea0657`


# OpenMarks 0.2.16 development validation

117 tests passed on Node 25.9.0. TypeScript, production bundling, HTML DOM checks, ZIP contents, macOS installer extraction and a disk-backed Obsidian API fixture passed. The repeat-import fixture added ten new links and preserved all five annotated records. A simulated XBEL import confirmed that the preview adds only new links. A 105-item dashboard test checked the 100-item initial limit, loading more and combining tag and exact host filters.

Native Obsidian, live Floccus profiles, mobile, Windows, Linux and other Node versions remain unverified for this build. Keep a backup and use a disposable vault. The following reports describe earlier builds.

# OpenMarks 0.2.15 development validation

All 111 tests passed on Node 22.20.0, 24.22.3 and 25.9.0. The release harness verified identical production bundles, archive contents, installer extraction and the disk-backed plugin lifecycle. Both the SDK and offline TypeScript checks passed. Node 20 was not tested for this development build.

The new automated checks exercise the details dialog, clipboard actions and offline help. See RELEASE-VALIDATION.json for the machine-run results. Native qualification and first-time usability testing of these features are pending. Earlier release results follow.

# OpenMarks 0.2.14 release verification

## December 3 native privacy verification

The packaged runtime passed the capture privacy check on macOS with Obsidian 1.15.1 and automatic favicon retrieval disabled. Each Electron network trace detected its positive control through Obsidian’s requestUrl API. Cancel and Save each produced zero capture-related HTTP requests. Cancel created no note. Save created one note containing the URL and excerpt. Existing bookmark content retained its original hash.

## Versioned capture candidate, November 26

Runtime commit `4244ec5`. SHA-256 `947d7a4a9d073ae765ebc4c8a031bef11706abcba1fbda910f9632d14c55529d`.

All 109 tests and production SDK checks passed on Node 20.19.5, 22.20.0 and 24.22.1. The builds were byte-identical. Both TypeScript configurations enable strict null checking. DOM, installer, disk lifecycle and source/demo archive parity checks passed.

New regressions cover manual per-origin failure accounting across queue waves and successive commands, retry timer disposal, HTML5 folder descriptions with optional closing tags, versioned and legacy payloads, Unicode snippet offsets and rejected desktop navigation. At 10,000 bookmarks on Node 22 the local picker median was 2.78 ms and p95 was 3.38 ms.

The native 0.2.13 upgrade also passed on this exact runtime. See NATIVE-VALIDATION.md for the hash comparison.

The official Community scanner remains NOT TESTED. npm registry DNS lookup returned ENOTFOUND. A fresh npm lookup for eslint-plugin-obsidianmd@0.6.0 also failed with ENOTFOUND, and the local npm cache lacked the package. The full offline quit-and-relaunch check passed on Obsidian 1.15.1 with Brave tab throttling set to Offline. The historical minimum runtime was not exercised.

## Earlier build records

## Final review iteration, November 26

By LanternSquid. Base commit `6c6d80fe94c55138302c6a42ebbcafca8e377d99`. The release branch started at `f3b984762e7110d2dc98c1ec64638501384ad989`.

**PASS** on Node 20.19.5, 22.20.0 and 24.22.1. Each runtime passed all 103 tests and the production SDK type check. Each production build produced SHA-256 `8a81fba50923d362ecd92f0610e6fccc27925c9f4d3ac260ea02cdc003fc57ff`. The offline declaration check, staged package validation, three-file installation and disk-backed lifecycle checks passed. The release harness seeds an intentionally stale demo bundle in its disposable checkout and verifies all three runtime files inside both the source and demo archives.

The seven-bookmark failure test spans three worker batches. It verifies a single attempted download, failure increment and origin timer. Removing the first bookmark still leaves the other six eligible when the timer expires. Additional coverage exercises a stalled registry entry, an inaccessible path, duplicate aliases, a definitively missing vault, pasted URL whitespace and an empty import folder preceding another folder.

The manifest floor is 1.7.2. The installed official SDK dates the directly used workspace reveal signature to 1.7.2, trashFile to 1.6.6 and processFrontMatter to 1.4.4. The historical 1.7.2 app was unavailable for a native test. The separate scanner run is blocked because npm registry name resolution failed.

The existing 10,000-bookmark fixture on Node 22.20.0 recorded a 2.84 ms median and 3.41 ms p95 over 20 timed searches. See NATIVE-VALIDATION.md for the offline desktop capture and the remaining process-restart gate.

## Earlier candidate records

By LanternSquid. November 26, 2026.

## Revised candidate

The review fixes start at commit `f411c4737f292548b33e5a3ba7a7c7b775be0196`. The development branch originally started at `f3b984762e7110d2dc98c1ec64638501384ad989`.

**PASS** on Node 20.19.5, 22.20.0 and 24.22.1. Each passed 100 tests, official SDK type checking and the production build. All three produced the same main.js SHA-256, `5e174f5a01839bfa7baad9abaed551a9fb702cafe6572b2126ee2f974f779092`. The offline declaration check, DOM fixture, disk-backed lifecycle, three-file installation, installer and four archive checks passed. The package includes 100 demo bookmarks. The harness labels its own native row NOT TESTED. Separate application observations appear in NATIVE-VALIDATION.md.

On Node 22.20.0, 20 timed picker searches after warm-up had the following results. Timings include local lookup, eligibility, sorting and context generation.

| Bookmarks | Median | p95 |
| ---: | ---: | ---: |
| 1,000 | 0.50 ms | 0.80 ms |
| 5,000 | 1.54 ms | 3.56 ms |
| 10,000 | 2.79 ms | 3.96 ms |

The revised suite covers literal percent signs, malformed wire encoding, long titles, selected page breaks, duplicate confirmation, onboarding and consent, capture during import, origin backoff, manual versus automatic jobs, non-HTML favicon fallback and atomic metadata and body edits. The standard build excludes ambient test declarations.

**NOT TESTED** for the Community scanner. The named scanner was unavailable locally and the npm registry could not be reached. Windows, Linux and mobile handoff remain unverified. Native testing of this revision used a vault reload. Full application quit and relaunch with Brave explicitly offline was last tested on the earlier bundle.

## Previous candidate evidence


By LanternSquid. Desktop qualification completed November 25, 2026.

**PASS.** Brave captured a selection from an offline tab into the intended vault. After a full Obsidian restart, an excerpt-only search found the bookmark. Enter opened the saved URL once.

## Source and builds

Branch `feature/0.2.14-browser-capture` starts at `f3b984762e7110d2dc98c1ec64638501384ad989`. The original checkout was clean. The published tag, cached origin/main and GitHub's main commit history identified the same commit. Development used an independent clone. The original checkout and primary vault were excluded from the work.

| Node | 0.2.13 baseline | 0.2.14 suite | TypeScript and production build |
| --- | --- | --- | --- |
| 20.19.5 | 85 passed | 95 passed | PASS |
| 22.20.0 | 85 passed | 95 passed | PASS |
| 24.22.3 | 85 passed | 95 passed | PASS |

The baseline builds matched the published SHA-256 `f12d7fd2cfb23bbe230367a2cab58e36383932907a6e1e18e32c9d2bd1e2d051`. All three candidate builds produced `8656150e3bbf33254dee2c8f04a576c7866071bc7775173d237cbed06a26b362`. The host ran macOS 27.3 build 26C5047e on Apple Silicon.

## Capture and picker coverage

The tests execute the JavaScript generated by the Settings bookmarklet builder. Inputs cover quotes, apostrophes, ampersands, plus signs, fragments, Unicode and multiline selections. Tests exercise the maximum URL, title, passage and encoded URI lengths, malformed encoding, controls, duplicate keys, conflicting captures and private HTTP addresses. The capture payload retains its encoded fields until OpenMarks checks their multiplicity. A separate test delivers a URI while settings are loading and verifies the draft waits for indexing and onboarding.

Integration tests open the capture dialog, inject a write failure, retry, serialize through the bookmark store and reload the note. A concurrent duplicate loses its save race. A distinct URL succeeds. Tests exercise a title of `---`, a literal passage containing Markdown, a removed excerpt, search terms split between fields and a partial title that misses a required term.

| Favicon case | Logical downloads | Metadata requests | Icon requests |
| --- | ---: | ---: | ---: |
| Retrieval disabled | 0 | 0 | 0 |
| Enabled, private IPv4 URL | 0 | 0 | 0 |
| Enabled, eligible public origin with empty cache | 1 | 1 | 1 |
| Enabled, fresh cached icon at the same origin | 0 | 0 | 0 |

The test emits the vault-create event and renders an actual dashboard card while its metadata response is held open. It then releases the response, waits for the cache update, rerenders and saves another URL at that origin. The transport is mocked in this test. The separate native disabled-path observation appears in NATIVE-VALIDATION.md.

## Picker responsiveness

The existing storage fixture created and reloaded each library. On Node 22.20.0 the benchmark ran one warm-up and 20 measured searches for `benchmark bookmark 999`. Timings include retrieval from the index, eligibility checks, ranking and sorting. They exclude modal rendering and external navigation.

| Bookmarks | Median | 95th percentile |
| ---: | ---: | ---: |
| 1,000 | 0.44 ms | 0.71 ms |
| 5,000 | 1.31 ms | 3.23 ms |
| 10,000 | 2.63 ms | 2.98 ms |

## Release checks and limits

The release harness passed every machine check, including the macOS installer and disk-backed lifecycle with the three runtime files. Its native row reports NOT TESTED and sets exit status 2 by design. The separately observed desktop results appear in NATIVE-VALIDATION.md. The four ZIPs passed integrity and version checks. The packaged demo contains 100 bookmark notes.

Desktop release gates passed. Mobile capture is NOT TESTED. The current destination lookup requires a desktop filesystem vault and an identifiable entry in Obsidian's local registry. Windows and Linux native handoffs were NOT TESTED. The network observation covers the feature's request path and the originating browser tab. It excludes unrelated application traffic.

# OpenMarks 0.2.13 verification

By LanternSquid.

| Check | Result |
| --- | --- |
| Automated suite | All 85 tests passed on each of Node 20, 22 and 24. |
| TypeScript and production bundle | Passed. The three tested Node versions produced identical bundle bytes on this Mac. |
| Sample library | All 100 records matched the committed compressed module. |
| Disk-backed lifecycle and installer | Clean installation, creation, update, stale-write rejection, restart and deletion passed in the compiled plugin fixture. |
| macOS desktop | Obsidian 1.15.1 reloaded the disposable first-run-samples vault with 100 saved bookmarks. Global Settings search returned the OpenMarks favicon preference. |
| Release archives | The runtime, source, demo and macOS installer passed ZIP and version checks. |
| Pending external verification | Community scanner results and independent cross-platform builds. |
| Outside this test pass | Native mobile, detached-window interaction and older Obsidian versions. |

The automated validator reports native application testing separately from the desktop checks recorded above.

# OpenMarks 0.2.12 verification

By LanternSquid.

All 84 automated tests passed on Node 20, 22 and 24. Type checking, the production build, installer, and disk-backed plugin lifecycle checks passed. The patch updates attribution and packaging. Native application results below apply to earlier builds.

# OpenMarks 0.2.11 verification

The production build, compiled lifecycle fixture, manual refresh fixture and all 84 automated tests passed. The suite ran on Node 20, 22 and 24. A new regression verifies that metadata parsing extracts entities and same-origin icon candidates without requiring a DOM or fetching embedded images. The macOS installer and four ZIP checks passed. Native application tests below refer to the previous release.

# OpenMarks 0.2.10 verification

November 24, 2026

| Check | Result |
| --- | --- |
| Automated suite on Node 20.19.5, 22.20.0 and 24.22.3 | PASS, 83 tests on each |
| TypeScript and production bundle on Node 22 | PASS |
| HTML metadata parsing and manual favicon refresh with mocked networking | PASS |
| macOS installer and disk-backed compiled plugin lifecycle | PASS |
| ZIP integrity, version consistency and 100 demo records | PASS |
| Native load in Obsidian 1.15.1 | PASS, the disposable vault reloaded with 100 bookmarks in Comfortable mode |
| Compact, Comfortable, Gallery and List on desktop | PASS for search, selection and favorite toggling in each mode |
| Mobile | NOT TESTED |

IPv6 multicast literals are rejected. Favicon downloads accept raster signatures and compatible media types. SVG-only icons fall back to initials. Existing managed SVG files are still eligible for confirmed cache cleanup.

Preview security tests exercise suppression of remote preview requests. They don't establish DNS pinning or redirect control for the separate favicon and metadata request paths. The DOM test used the locally available linkedom installation through OPENMARKS_DOM.

The scripted validator records native testing separately. The native result above comes from reloading the archived runtime inside the disposable vault.

## Final native checks

- **First launch passed.** With no saved OpenMarks settings or bookmarks, Obsidian 1.15.1 displayed onboarding with automatic retrieval unchecked. Starting empty created no sample bookmarks.
- **Creation, refresh and reload passed.** A Python bookmark saved through the dashboard. Manual refresh reported success and wrote a 15,086-byte ICO file. The note referenced the local file. The bookmark survived reloading Obsidian, and automatic retrieval remained disabled.
- **Demo archive passed.** The complete extracted demo opened with 100 saved bookmarks in List mode.
- **Upgrade loaded successfully.** The 0.2.7 demo opened in 0.2.10 with all 100 original bookmark filenames and List mode. OpenMarks requested consent again. All note hashes changed during the run. Legacy favicon migration updates frontmatter. Only hashes were captured before the upgrade, so field-by-field preservation on this historical fixture remains unverified.


## Controlled upgrade verification

Obsidian 1.15.1 loaded 100 fixture notes under OpenMarks 0.2.7. The test saved a full pre-upgrade copy of the Markdown and installed the runtime from the 0.2.10 ZIP. All filenames and all body bytes matched immediately after migration. Parsed YAML matched field by field except for the three seeded operational fields. The comparison included custom text, a list, an empty property, a wiki link and a fenced code block. The favicon source, ETag and failure count matched the migrated cache records for all 100 bookmarks across 99 origins.

The initial List mode, default collection and import setting survived. Automatic favicon retrieval stayed disabled after selecting Keep disabled. The obsolete galleryPreviewsEnabled setting was dropped. In each display mode a Python Documentation search returned one matching result, selection reported one bookmark, and toggling the favorite on and off updated its state. The packaged plugin was unchanged by these tests.
