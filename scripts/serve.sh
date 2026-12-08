#!/bin/sh
# Local preview: ./scripts/serve.sh [port]  →  http://localhost:8800
cd "$(dirname "$0")/.." && exec python3 -m http.server "${1:-8800}"
