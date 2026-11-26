import { App, FileSystemAdapter, Platform } from 'obsidian';

export function registeredVaultId(app: App): string | null {
  if (!Platform.isDesktopApp || !(app.vault.adapter instanceof FileSystemAdapter)) return null;
  try {
    const host = window as Window & { require?: (name: string) => unknown };
    if (!host.require) return null;
    const fs = host.require('fs') as { realpathSync(path: string): string; readFileSync(path: string, encoding: 'utf8'): string };
    const path = host.require('path') as { join(...parts: string[]): string };
    const os = host.require('os') as { homedir(): string };
    const process = host.require('process') as { platform: string; env: Record<string, string> };
    const root = process.platform === 'darwin' ? path.join(os.homedir(), 'Library', 'Application Support') :
      process.platform === 'win32' ? process.env.APPDATA : process.env.XDG_CONFIG_HOME || path.join(os.homedir(), '.config');
    if (!root) return null;
    const { vaults } = JSON.parse(fs.readFileSync(path.join(root, 'obsidian', 'obsidian.json'), 'utf8')) as {vaults: Record<string, {path: string}>};
    const current = fs.realpathSync(app.vault.adapter.getBasePath());
    const matches = Object.entries(vaults).filter(([, entry]) => {
      try { return fs.realpathSync(entry.path) === current; } catch { return false; }
    });
    return matches.length === 1 && /^[a-f0-9]{16}$/i.test(matches[0][0]) ? matches[0][0] : null;
  } catch { return null; }
}
