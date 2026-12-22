#!/bin/bash
set -eu
version=$(node -p "require('./browser/manifest.json').version")
test "$version" = "$(node -p "require('./manifest.json').version")"
out="$PWD/release"
mkdir -p "$out"
tmp=$(mktemp -d)
for browser in chromium firefox safari; do
  folder="$tmp/$browser"
  cp -R browser "$folder"
  if [ "$browser" = firefox ]; then
    (cd "$folder"; node -e 'const m=require("./manifest.json"); m.browser_specific_settings={gecko:{id:"openmarks-obsidian@offbydefault.local",strict_min_version:"128.0"}};require("fs").writeFileSync("manifest.json",JSON.stringify(m,null,2))')
  fi
  (cd "$folder"; zip -q "$tmp/openmarks-$browser-$version.zip" *)
  cp "$tmp/openmarks-$browser-$version.zip" "$out/"
done
if [ "${BUILD_XCODE:-0}" = 1 ]; then
  export DEVELOPER_DIR="${DEVELOPER_DIR:-/Applications/Xcode.app/Contents/Developer}"
  xcrun safari-web-extension-packager "$tmp/safari" --project-location "$tmp/project" --app-name OpenMarksBridge --bundle-identifier org.offbydefault.openmarksbridge --swift --macos-only --copy-resources --no-open --no-prompt
  (cd "$tmp/project"; zip -qr "$out/openmarks-safari-project-$version.zip" OpenMarksBridge)
  xcodebuild -project "$tmp/project/OpenMarksBridge/OpenMarksBridge.xcodeproj" -scheme OpenMarksBridge -configuration Debug -derivedDataPath "$tmp/Derived" CODE_SIGN_IDENTITY=- CODE_SIGN_STYLE=Manual build
  ditto -c -k --keepParent "$tmp/Derived/Build/Products/Debug/OpenMarksBridge.app" "$out/openmarks-safari-mac-$version.zip"
fi
