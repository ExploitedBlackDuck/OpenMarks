import {TFile,TFolder} from './obsidian-mock.mjs';

export function fakeApp() {
  const files = new Map(); const trash = new Set(); const folders = new Set();
  let beforeProcessFrontMatter = null;
  let readFailures = 0;
  const vault = {
    getAbstractFileByPath: (path) => files.get(path) ?? (folders.has(path) || path === '_openmarks/bookmarks' ? new TFolder(path, [...files.values()].filter(file => file.path.startsWith(path + '/'))) : null),
    cachedRead: async (file) => { if (readFailures > 0) { readFailures--; throw new Error('simulated read-back failure'); } return file.content; },
    create: async (path, content) => { if (files.has(path)) throw new Error('File already exists.'); const file = new TFile(path, content); files.set(path, file); return file; },
    createFolder: async (path) => { folders.add(path); },
    process: async (file, callback) => { file.content = callback(file.content); return file.content; },
  };
  const fileManager = {
    processFrontMatter: async (file, callback) => {
      await beforeProcessFrontMatter?.(file);
      const match = file.content.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
      const frontmatter = match ? JSON.parse(match[1]) : {};
      const body = match?.[2] ?? file.content;
      callback(frontmatter);
      file.content = `---\n${JSON.stringify(frontmatter, null, 2)}\n---\n${body}`;
    },
    trashFile: async (file) => { files.delete(file.path); trash.add(file.path); },
  };
  return { app: { vault, fileManager }, files, trash, setBeforeProcessFrontMatter(callback) { beforeProcessFrontMatter = callback; }, setReadFailures(count) { readFailures = count; } };
}
