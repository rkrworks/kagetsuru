#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p build
echo "[1/2] Compiling KAGETSURU: Oath of the Last Sun..."
g++ -std=c++17 -O2 -Wall -Wextra -Werror -Igame/src game/src/main.cpp -o build/kagetsuru -ldl
echo "[2/2] Built -> build/kagetsuru"
