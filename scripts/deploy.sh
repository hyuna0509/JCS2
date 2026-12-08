#!/bin/sh
# GitHub Pages deploy: ./scripts/deploy.sh "commit message"
set -e
cd "$(dirname "$0")/.."
V=$(date +%Y%m%d%H%M)
# cache-bust: browsers keep style.css/site.js up to 10 min otherwise
sed -i '' -E "s/(style\.css|site\.js)(\?v=[0-9]+)?\"/\1?v=$V\"/" *.html
git add -A
git commit -m "${1:-Update site}" || echo "Nothing to commit"
git push
echo "Pushed. Live in ~1 min: https://hyuna0509.github.io/JCS2/"
