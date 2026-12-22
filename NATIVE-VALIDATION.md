# OpenMarks 0.3.2 on macOS

All 150 tests passed on Node 25.9.0. Two runs in Obsidian 1.15.1 passed 2,160 and 1,080 dashboard actions. The checks covered vault identity, Firefox preview preparation, pairing, search and persistence after reopening. The crash monitor recorded no new reports during the runs.

# OpenMarks 0.3.2 development build

December 22, 2026 · macOS · Obsidian 1.15.1

The isolated OpenMarks Stability vault started with 1,002 bookmarks and version 0.3.0. The first driver stopped after a successful Firefox export because its modal close selector failed. The corrected driver clicked Pair browser. Both exports matched all ten expected files, including the Firefox manifest adjustments.

| Run | Actions | 95th percentile | Maximum |
| --- | ---: | ---: | ---: |
| Upgrade | 2,160 | 4.8 ms | 32.7 ms |
| Vault reopen | 1,080 | 4.6 ms | 51.6 ms |

Timings cover synchronous dashboard actions. The driver exercised pagination, focus, search, filters, card reuse and four layouts. Both runs passed with no uncaught errors or unhandled promise rejections recorded during the exercise. No new crash reports appeared. The native vault ID matched the expected target on both runs. The driver used simulated extension requests over loopback. It verified pairing, save, search, duplicate handling, unsafe URL rejection, revocation and persistence after reopening. No live browser or bookmarklet handoff was repeated.

All original bookmark hashes and settings matched after testing. The test driver, exports and synthetic bookmark were removed from the vault. The original plugin was restored. The window ID uses a runtime appId property outside the public TypeScript declarations. Missing or invalid IDs disable bookmarklet capture.

All 150 tests, DOM checks, local Obsidian lint, installer and package checks passed on Node 25.9.0. Node 20, 22 and 24 and the hosted Community scan remain untested for this build.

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


# OpenMarks 0.2.16 development build

Native checks are pending. Open a copy of the demo vault and verify dashboard filters, clipboard citations and an import from a disposable plain XBEL file. Add personal notes and repeat the import. Check that the original note is unchanged. Test a separate upgrade with backups before using personal data.

# OpenMarks 0.2.15 development build

Native qualification of bookmark details, clipboard output, and help on desktop and mobile is pending. Historical observations below cover 0.2.14.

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
