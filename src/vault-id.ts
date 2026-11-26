import { App, FileSystemAdapter, Platform } from 'obsidian';

export async function registeredVaultId(app: App): Promise<string | null> {
  if (!Platform.isDesktopApp || !(app.vault.adapter instanceof FileSystemAdapter)) return null;
  let timer: ReturnType<typeof window.setTimeout> | undefined;
  try {
    return await Promise.race([
      resolveRegistry(app.vault.adapter),
      new Promise<null>(resolve => { timer = window.setTimeout(() => resolve(null), 3000); }),
    ]);
  } catch { return null; }
  finally { window.clearTimeout(timer); }
}

async function resolveRegistry(adapter: FileSystemAdapter): Promise<string | null> {
  const host = window as Window & { require?: (name: string) => unknown };
  if (!host.require) return null;
  const fs = host.require('fs/promises') as { realpath(path: string): Promise<string>; readFile(path: string, encoding: 'utf8'): Promise<string> };
  const path = host.require('path') as { join(...parts: string[]): string };
  const os = host.require('os') as { homedir(): string };
  const process = host.require('process') as { platform: string; env: Record<string, string> };
  const root = process.platform === 'darwin' ? path.join(os.homedir(), 'Library', 'Application Support') :
    process.platform === 'win32' ? process.env.APPDATA : process.env.XDG_CONFIG_HOME || path.join(os.homedir(), '.config');
  if (!root) return null;
  const { vaults } = JSON.parse(await fs.readFile(path.join(root, 'obsidian', 'obsidian.json'), 'utf8')) as {vaults: Record<string, {path: string}>};
  const current = await fs.realpath(adapter.getBasePath());
  const matches = (await Promise.all(Object.entries(vaults).map(async ([id, entry]) => {
    try { return await fs.realpath(entry.path) === current ? id : null; }
    catch (error) {
      if ((error as {code?: string})?.code === 'ENOENT') return null;
      throw error;
    }
  }))).filter((id): id is string => id !== null);
  return matches.length === 1 && /^[a-f0-9]{16}$/i.test(matches[0]) ? matches[0] : null;
}
