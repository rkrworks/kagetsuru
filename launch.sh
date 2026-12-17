#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"
if [ ! -f "dist/bundle.js" ]; then
  ./build.sh
fi
PORT="${PORT:-4173}"
echo "Starting KAGETSURO 3D at http://127.0.0.1:${PORT} ..."
(sleep 1 && (xdg-open "http://127.0.0.1:${PORT}" 2>/dev/null || open "http://127.0.0.1:${PORT}" 2>/dev/null || true)) &
node scripts/server.mjs
