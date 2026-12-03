#!/usr/bin/env bash
# Copy the Extension API types, manifest checker and schema from a glot-extension-api checkout
# into vendor/, until the package is published. Usage: scripts/sync-api.sh ../glot-extension-api
set -euo pipefail
src=${1:?path to a glot-extension-api checkout}
dst=vendor/extension-api
rm -rf "$dst"
mkdir -p "$dst/packages/extension-api" "$dst/schema"
cp -r "$src/packages/extension-api/src" "$dst/packages/extension-api/"
cp "$src/schema/manifest.schema.json" "$dst/schema/"
echo "$(git -C "$src" rev-parse --short HEAD 2>/dev/null || echo unknown)" > "$dst/VERSION"
echo "synced extension-api $(cat "$dst/VERSION")"
