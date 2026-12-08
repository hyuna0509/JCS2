#!/bin/sh
# Static bundle for any web server: ./scripts/package.sh → dist/jcs2-site.zip
set -e
cd "$(dirname "$0")/.."
rm -rf dist && mkdir dist
zip -qr dist/jcs2-site.zip *.html style.css site.js assets
echo "dist/jcs2-site.zip"
