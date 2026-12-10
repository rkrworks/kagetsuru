#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
echo "[1/2] Compiling VOIDHOLLOW: Vessel of Ash (Remastered)..."
g++ -std=c++17 -O2 -Wall -Wextra -Werror -Isrc src/main.cpp -o voidhollow -ldl
echo "[2/2] Build succeeded -> ./voidhollow"
