# Building OpenMarks from source

Requires Node.js 20.19.0 or newer and npm.

The plugin requires Obsidian 1.7.2 or newer for its workspace and bookmark file APIs.

```sh
npm install
npm test
npm run build
npm run package
```

`npm run package` builds the plugin and assembles the four release ZIPs in `release/`, with integrity and required-file checks.

OpenMarks accepts PNG, JPEG, GIF, ICO and WebP favicon downloads. SVG-only sites use initials. Existing SVG cache files remain eligible for manual cache cleanup.

OpenMarks lists files within its bookmark and export folders. The Save URL from clipboard command reads the clipboard. The Copy URL action writes the selected bookmark address. Both require a user action.

Build from a clean checkout with `npm ci` and `npm run build`. To update the sample library, run `npm run generate:samples` after editing the demo notes and commit the generated module. Normal builds verify the stored payload.

Run `bash scripts/build-browsers.sh` after packaging to create the three preview ZIPs. After editing browser files, regenerate the embedded copies with `node scripts/embed-browser.mjs` before building.
