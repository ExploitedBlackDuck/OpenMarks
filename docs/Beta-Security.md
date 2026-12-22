# OpenMarks 0.3.0 focused security review

Scope includes the browser popup, local bridge, pairing lifecycle, browser preparation, storage and URL handling. This internal review does not certify the software or replace independent review.

## Findings addressed

- The earlier popup saved the pairing code in persistent local storage. The new popup removes that entry on startup. It uses browser session storage when available and keeps the code in the popup otherwise. Regression tests cover both paths.
- A late active-tab response could overwrite a manually entered address. The popup now checks the current view and input before filling fields. A test delays the response and verifies the manual URL remains.

## Checks and limits

- The manifest requests activeTab, storage and loopback host access. No content scripts or browser bookmark database permission are requested. The server binds to IPv4 loopback on demand. The tests cover unrelated website origins, stale and repeated messages, missing credentials, restricted save fields, duplicate URLs, note exclusion and access revocation.
- All paired browsers share one code. Anyone holding it can search and add bookmarks until the session stops. Disconnect affects one browser. Use Stop access to revoke all clients. A save already accepted can complete. Clipboard history and local processes remain risks. Use synthetic URLs without secrets.
- Browser search omits note bodies and paths, but titles, URLs and collections can be sensitive. Automatic icon retrieval can contact remote sites. Keep it off in test vaults. Hostname checks alone cannot guarantee where DNS resolves.
- The native test used a simulated extension origin and real loopback traffic. See the [live browser results](Live-Browsers-0.3.0.md) for separate macOS tests. Store distribution and other platforms remain unverified. Use the tester checklist before broad distribution.
