# VOIDHOLLOW — Graphics Settings & Performance Guide

All graphics and audio settings are configurable in **Settings** with **Apply** / **Cancel** and saved to `saves/settings.cfg`. Press **`O`** inside the Settings screen to run **Auto-Optimize** for integrated GPUs (such as Intel Iris Xe).

## Display & Resolution
- **Resolutions**: `1280x720`, `1366x768`, `1600x900`, `1920x1080`, `2560x1440`, `3840x2160` (automatically clamped to desktop display limits on startup if unsupported).
- **Display Modes**: `Windowed`, `Borderless Fullscreen`, `Exclusive Fullscreen`.
- **VSync & FPS Limiter**: VSync toggle plus `30`, `60`, `120`, or `Unlimited` FPS cap when VSync is off.
- **Show FPS HUD**: Displays real-time smoothed FPS and frame time (`ms`).

## Presets & Individual Options
Presets (`Low`, `Medium`, `High`, `Ultra`, `Custom`) control 15 real engine parameters:
1. **Sprite Quality** & **Texture Filtering** (`Nearest`, `Linear`, `Anisotropic` via `SDL_RENDER_SCALE_QUALITY`).
2. **Animation Quality** (`Basic`, `Standard`, `Full` — scales secondary cape physics nodes and anticipation frames).
3. **Background Detail** & **Parallax Quality** (`Static`, `1-Layer`, `Multi-Layer`).
4. **Particle Density** (`30%`, `65%`, `100%`, `145%` spawn rate and active cap).
5. **Lighting Quality** (`Off`, `Simple`, `Dynamic`) & **Glow Quality** (`Off`, `Soft`, `Full`).
6. **Shadow & Reflections** (`Off`, `Drop Shadows`, `Drop + Water Pool Reflections`).
7. **Fog Quality** (`Off`, `Light`, `Layered`).
8. **Post-Processing**, **Anti-Aliasing**, **Screen Shake**, **Motion Effects** (dash afterimages & slash arcs), and **Environmental FX** (embers, swaying flora, water ripples).

## Intel Iris Xe Optimization
- Sprite sheets (`2048x1280` / `1536x1152`) and 4K-width backgrounds (`3840x1080`) stay cached on the GPU with zero per-frame allocations.
- Tilemaps, world objects, enemies, and particles use strict camera frustum culling.
- Fixed `1/60s` physics timestep decouples gameplay speed from render frame rate.
