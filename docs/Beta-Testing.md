# OpenMarks 0.3.2 testing checklist

Use a disposable vault without personal data or sync. Leave automatic favicon retrieval off. Record your OS, Obsidian version, browser version, device and plugin version. Mark each check Pass, Fail or Not run. Stop if the app crashes, data disappears or a different vault receives a bookmark.

## Desktop smoke test on macOS, Windows and Linux

1. Extract the demo ZIP once. Open the folder containing .obsidian as a vault. Enable OpenMarks only if you trust the build. Expect 100 sample bookmarks. Check that nested collections expand and collapse and that switching layouts preserves the filter.
2. Save https://example.org/?om=beta#one as Beta One. Add the tag beta. Search for it and open it with the title. Confirm that editing is a separate action. Save the exact URL again and check that only one record remains.
3. Clear filters, use Show more with the keyboard and confirm focus moves to the first new card. Toggle a favorite. Close and reopen the vault and confirm the favorite, tag, query and fragment survived.
4. Export a copy. Preview an import and cancel. Verify no records changed. In a copy of the vault, follow the rollback instructions in INSTALLATION.md and compare counts and settings.

## Browser preview on desktop

Follow docs/Browser-Extensions.md in the kit. Test each browser separately with this disposable vault. Use the matching preview files. Never include the pairing code in a report.

1. Connect and verify the vault name. Search for Beta One. Open it from the popup and confirm the URL.
2. Visit https://example.org/?om=browser#two and choose Save tab. Check the URL before saving. Search for it in Obsidian. Repeat and expect Already saved.
3. Disconnect, reconnect and stop access in Obsidian. The next search must fail. Start a new session. Confirm the old code fails and the new code works. After a browser restart expect to pair again. Temporary extensions may need reinstalling.
4. Stop access, remove the preview and replace the clipboard contents.

## iOS, iPadOS and Android

Use a separate test vault with the plugin files copied into its plugin directory. Verify the desktop browser setup is absent. Test touch navigation, keyboard dismissal, narrow screens, rotation, bookmark editing and offline search. Reopen after backgrounding. Record any inaccessible controls or data loss.

## Report

[Open a GitHub issue](https://github.com/ExploitedBlackDuck/OpenMarks/issues/new) with a short description.

Include steps, expected result, observed result, frequency, approximate time and timezone. For a crash, include the app and exception type if available. Remove private paths, URLs, titles and codes. Do not send a vault or raw diagnostic dump.
