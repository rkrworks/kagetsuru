#pragma once
#include <cstdint>
#include <dlfcn.h>

namespace sdl {

constexpr uint32_t INIT_AUDIO = 0x00000010u;
constexpr uint32_t INIT_VIDEO = 0x00000020u;
constexpr int WINDOWPOS_CENTERED = 0x2FFF0000;
constexpr uint32_t WINDOW_FULLSCREEN = 0x00000001u;
constexpr uint32_t WINDOW_SHOWN = 0x00000004u;
constexpr uint32_t WINDOW_RESIZABLE = 0x00000020u;
constexpr uint32_t WINDOW_FULLSCREEN_DESKTOP = 0x00001001u;
constexpr uint32_t RENDERER_ACCELERATED = 0x00000002u;
constexpr uint32_t RENDERER_PRESENTVSYNC = 0x00000004u;
constexpr int BLENDMODE_BLEND = 1;
constexpr int FLIP_NONE = 0;
constexpr int FLIP_HORIZONTAL = 1;
constexpr int FLIP_VERTICAL = 2;

constexpr uint32_t QUIT_EVT = 0x100u;
constexpr uint32_t KEYDOWN_EVT = 0x300u;
constexpr uint32_t KEYUP_EVT = 0x301u;
constexpr uint32_t MOUSEDOWN_EVT = 0x401u;
constexpr uint16_t AUDIO_S16LSB = 0x8010u;
constexpr int IMG_INIT_PNG = 0x00000002;

enum Scancode {
    SC_NONE = 0,
    SC_A = 4, SC_B = 5, SC_C = 6, SC_D = 7, SC_E = 8, SC_F = 9,
    SC_G = 10, SC_H = 11, SC_I = 12, SC_J = 13, SC_K = 14, SC_L = 15,
    SC_M = 16, SC_N = 17, SC_O = 18, SC_P = 19, SC_Q = 20, SC_R = 21,
    SC_S = 22, SC_T = 23, SC_U = 24, SC_V = 25, SC_W = 26, SC_X = 27,
    SC_Y = 28, SC_Z = 29,
    SC_1 = 30, SC_2 = 31, SC_3 = 32, SC_4 = 33, SC_5 = 34,
    SC_6 = 35, SC_7 = 36, SC_8 = 37, SC_9 = 38, SC_0 = 39,
    SC_RETURN = 40, SC_ESCAPE = 41, SC_BACKSPACE = 42, SC_TAB = 43, SC_SPACE = 44,
    SC_RIGHT = 79, SC_LEFT = 80, SC_DOWN = 81, SC_UP = 82,
    SC_LCTRL = 224, SC_LSHIFT = 225, SC_LALT = 226,
    SC_RCTRL = 228, SC_RSHIFT = 229, SC_RALT = 230
};

struct Rect { int x, y, w, h; };
struct FRect { float x, y, w, h; };
struct FPoint { float x, y; };
struct Color { uint8_t r, g, b, a; };
struct Vertex { FPoint position; Color color; FPoint tex_coord; };

struct DisplayMode {
    uint32_t format;
    int w, h, refresh_rate;
    void* driverdata;
};

struct Keysym { int32_t scancode, sym; uint16_t mod; uint32_t unused; };

struct KeyboardEvent {
    uint32_t type, timestamp, windowID;
    uint8_t state, repeat, padding2, padding3;
    Keysym keysym;
};

struct MouseButtonEvent {
    uint32_t type, timestamp, windowID, which;
    uint8_t button, state, clicks, padding1;
    int32_t x, y;
};

union Event {
    uint32_t type;
    KeyboardEvent key;
    MouseButtonEvent button;
    uint8_t padding[64];
};

struct AudioSpec {
    int freq;
    uint16_t format;
    uint8_t channels, silence;
    uint16_t samples, padding;
    uint32_t size;
    void (*callback)(void* userdata, uint8_t* stream, int len);
    void* userdata;
};

struct API {
    void* handle = nullptr;
    void* imgHandle = nullptr;

    int (*Init)(uint32_t) = nullptr;
    void (*Quit)() = nullptr;
    int (*SetHint)(const char*, const char*) = nullptr;
    void* (*CreateWindow)(const char*, int, int, int, int, uint32_t) = nullptr;
    void (*DestroyWindow)(void*) = nullptr;
    void (*SetWindowSize)(void*, int, int) = nullptr;
    void (*GetWindowSize)(void*, int*, int*) = nullptr;
    void (*SetWindowPosition)(void*, int, int) = nullptr;
    int (*SetWindowFullscreen)(void*, uint32_t) = nullptr;
    int (*GetCurrentDisplayMode)(int, DisplayMode*) = nullptr;

    void* (*CreateRenderer)(void*, int, uint32_t) = nullptr;
    void (*DestroyRenderer)(void*) = nullptr;
    int (*RenderSetLogicalSize)(void*, int, int) = nullptr;
    int (*RenderSetVSync)(void*, int) = nullptr;
    void (*RenderWindowToLogical)(void*, int, int, float*, float*) = nullptr;
    int (*SetRenderDrawBlendMode)(void*, int) = nullptr;
    int (*SetRenderDrawColor)(void*, uint8_t, uint8_t, uint8_t, uint8_t) = nullptr;
    int (*RenderClear)(void*) = nullptr;
    int (*RenderFillRect)(void*, const Rect*) = nullptr;
    int (*RenderDrawRect)(void*, const Rect*) = nullptr;
    int (*RenderDrawLine)(void*, int, int, int, int) = nullptr;
    int (*RenderGeometry)(void*, void*, const Vertex*, int, const int*, int) = nullptr;
    int (*RenderCopyExF)(void*, void*, const Rect*, const FRect*, double, const FPoint*, int) = nullptr;
    int (*RenderReadPixels)(void*, const Rect*, uint32_t, void*, int) = nullptr;
    void (*RenderPresent)(void*) = nullptr;

    void* (*CreateTextureFromSurface)(void*, void*) = nullptr;
    void (*DestroyTexture)(void*) = nullptr;
    int (*SetTextureColorMod)(void*, uint8_t, uint8_t, uint8_t) = nullptr;
    int (*SetTextureAlphaMod)(void*, uint8_t) = nullptr;
    int (*SetTextureBlendMode)(void*, int) = nullptr;
    void (*FreeSurface)(void*) = nullptr;

    int (*PollEvent)(Event*) = nullptr;
    const uint8_t* (*GetKeyboardState)(int*) = nullptr;
    uint32_t (*GetMouseState)(int*, int*) = nullptr;
    uint32_t (*GetTicks)() = nullptr;
    uint64_t (*GetPerformanceCounter)() = nullptr;
    uint64_t (*GetPerformanceFrequency)() = nullptr;
    void (*Delay)(uint32_t) = nullptr;

    uint32_t (*OpenAudioDevice)(const char*, int, const AudioSpec*, AudioSpec*, int) = nullptr;
    void (*PauseAudioDevice)(uint32_t, int) = nullptr;
    void (*LockAudioDevice)(uint32_t) = nullptr;
    void (*UnlockAudioDevice)(uint32_t) = nullptr;
    void (*CloseAudioDevice)(uint32_t) = nullptr;
    const char* (*GetError)() = nullptr;

    int (*IMG_Init)(int) = nullptr;
    void (*IMG_Quit)() = nullptr;
    void* (*IMG_Load)(const char*) = nullptr;

    template <typename Fn>
    bool loadSym(void* h, Fn& fn, const char* name) {
        fn = reinterpret_cast<Fn>(dlsym(h, name));
        return fn != nullptr;
    }

    bool load() {
        const char* names[] = {"libSDL2-2.0.so.0", "/usr/lib64/libSDL2-2.0.so.0", "libSDL2.so"};
        for (const char* n : names) {
            handle = dlopen(n, RTLD_LAZY);
            if (handle) break;
        }
        if (!handle) return false;
        bool ok = true;
        ok &= loadSym(handle, Init, "SDL_Init");
        ok &= loadSym(handle, Quit, "SDL_Quit");
        loadSym(handle, SetHint, "SDL_SetHint");
        ok &= loadSym(handle, CreateWindow, "SDL_CreateWindow");
        ok &= loadSym(handle, DestroyWindow, "SDL_DestroyWindow");
        loadSym(handle, SetWindowSize, "SDL_SetWindowSize");
        loadSym(handle, GetWindowSize, "SDL_GetWindowSize");
        loadSym(handle, SetWindowPosition, "SDL_SetWindowPosition");
        loadSym(handle, SetWindowFullscreen, "SDL_SetWindowFullscreen");
        loadSym(handle, GetCurrentDisplayMode, "SDL_GetCurrentDisplayMode");

        ok &= loadSym(handle, CreateRenderer, "SDL_CreateRenderer");
        ok &= loadSym(handle, DestroyRenderer, "SDL_DestroyRenderer");
        ok &= loadSym(handle, RenderSetLogicalSize, "SDL_RenderSetLogicalSize");
        loadSym(handle, RenderSetVSync, "SDL_RenderSetVSync");
        loadSym(handle, RenderWindowToLogical, "SDL_RenderWindowToLogical");
        ok &= loadSym(handle, SetRenderDrawBlendMode, "SDL_SetRenderDrawBlendMode");
        ok &= loadSym(handle, SetRenderDrawColor, "SDL_SetRenderDrawColor");
        ok &= loadSym(handle, RenderClear, "SDL_RenderClear");
        ok &= loadSym(handle, RenderFillRect, "SDL_RenderFillRect");
        ok &= loadSym(handle, RenderDrawRect, "SDL_RenderDrawRect");
        ok &= loadSym(handle, RenderDrawLine, "SDL_RenderDrawLine");
        ok &= loadSym(handle, RenderGeometry, "SDL_RenderGeometry");
        loadSym(handle, RenderCopyExF, "SDL_RenderCopyExF");
        loadSym(handle, RenderReadPixels, "SDL_RenderReadPixels");
        ok &= loadSym(handle, RenderPresent, "SDL_RenderPresent");

        loadSym(handle, CreateTextureFromSurface, "SDL_CreateTextureFromSurface");
        loadSym(handle, DestroyTexture, "SDL_DestroyTexture");
        loadSym(handle, SetTextureColorMod, "SDL_SetTextureColorMod");
        loadSym(handle, SetTextureAlphaMod, "SDL_SetTextureAlphaMod");
        loadSym(handle, SetTextureBlendMode, "SDL_SetTextureBlendMode");
        loadSym(handle, FreeSurface, "SDL_FreeSurface");

        ok &= loadSym(handle, PollEvent, "SDL_PollEvent");
        ok &= loadSym(handle, GetKeyboardState, "SDL_GetKeyboardState");
        loadSym(handle, GetMouseState, "SDL_GetMouseState");
        ok &= loadSym(handle, GetTicks, "SDL_GetTicks");
        loadSym(handle, GetPerformanceCounter, "SDL_GetPerformanceCounter");
        loadSym(handle, GetPerformanceFrequency, "SDL_GetPerformanceFrequency");
        ok &= loadSym(handle, Delay, "SDL_Delay");
        loadSym(handle, OpenAudioDevice, "SDL_OpenAudioDevice");
        loadSym(handle, PauseAudioDevice, "SDL_PauseAudioDevice");
        loadSym(handle, LockAudioDevice, "SDL_LockAudioDevice");
        loadSym(handle, UnlockAudioDevice, "SDL_UnlockAudioDevice");
        loadSym(handle, CloseAudioDevice, "SDL_CloseAudioDevice");
        loadSym(handle, GetError, "SDL_GetError");

        const char* imgNames[] = {"libSDL2_image-2.0.so.0", "/usr/lib64/libSDL2_image-2.0.so.0", "libSDL2_image.so"};
        for (const char* n : imgNames) {
            imgHandle = dlopen(n, RTLD_LAZY);
            if (imgHandle) break;
        }
        if (imgHandle) {
            loadSym(imgHandle, IMG_Init, "IMG_Init");
            loadSym(imgHandle, IMG_Quit, "IMG_Quit");
            loadSym(imgHandle, IMG_Load, "IMG_Load");
        }
        return ok;
    }
};

} // namespace sdl
