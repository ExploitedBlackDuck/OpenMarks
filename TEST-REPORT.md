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
