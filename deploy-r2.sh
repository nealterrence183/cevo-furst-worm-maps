#!/usr/bin/env bash
# Deploy cevo-furst-worm-maps to Cloudflare R2. Run `npx wrangler login` once first.
set -euo pipefail
BUCKET="${R2_BUCKET:-cevo-furst-worm-maps}"
cd "$(dirname "$0")"
find . -type f \( -name '*.json' -o -name '*.png' -o -name '*.webp' -o -name '*.md' -o -name '*.js' \) \
  -not -path './.git/*' -not -name 'build_*.py' -not -name 'validate.py' | while read -r f; do
  key="${f#./}"
  echo "uploading $key"
  npx wrangler r2 object put "$BUCKET/$key" --file="$f" \
    --content-type="$(case "$f" in *.json) echo application/json;; *.png) echo image/png;; *.webp) echo image/webp;; *.md) echo text/markdown;; *.js) echo text/javascript;; esac)" \
    --cache-control="public, max-age=31536000, immutable"
done
echo "Done. Live at https://maps.cevo-grid.com/manifest.json (once the custom domain is attached)"
