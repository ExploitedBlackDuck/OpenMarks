import { App, FileSystemAdapter, Platform } from 'obsidian';

// Desktop exposes this per-window ID at runtime, outside the typed public API.
// Never fall back to a vault name or trust the ID passed by the caller.
export function registeredVaultId(app: App): string | null {
  if (!Platform.isDesktopApp || !(app.vault.adapter instanceof FileSystemAdapter)) return null;
  try {
    const id = (app as App & { appId?: unknown }).appId;
    return typeof id === 'string' && /^[a-f0-9]{16}$/i.test(id) ? id : null;
  } catch { return null; }
}
