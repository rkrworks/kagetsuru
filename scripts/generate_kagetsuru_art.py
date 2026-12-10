#!/usr/bin/env python3
"""
KAGETSURU: OATH OF THE LAST SUN — 2D Dark Japanese Fantasy Art Generator
Generates high-resolution RGBA sprite sheets, character portraits, world tile
atlas, and 3840x1080 (4K-width) biome parallax backdrops using PyCairo.
"""
import math
import os
import random
import cairo

SPR = "game/assets/sprites"
BG = "game/assets/backgrounds"
POR = "game/assets/portraits"
for d in (SPR, BG, POR):
    os.makedirs(d, exist_ok=True)


def grad_lin(ctx, x0, y0, x1, y1, stops):
    p = cairo.LinearGradient(x0, y0, x1, y1)
    for o, c in stops:
        p.add_color_stop_rgba(o, *c)
    ctx.set_source(p)


def grad_rad(ctx, cx, cy, r0, r1, stops):
    p = cairo.RadialGradient(cx, cy, r0, cx, cy, r1)
    for o, c in stops:
        p.add_color_stop_rgba(o, *c)
    ctx.set_source(p)


def glow(ctx, cx, cy, r, rgb, a=0.55):
    grad_rad(ctx, cx, cy, 0, r, [
        (0.0, (*rgb, a)),
        (0.45, (*rgb, a * 0.4)),
        (1.0, (*rgb, 0.0)),
    ])
    ctx.arc(cx, cy, r, 0, 2 * math.pi)
    ctx.fill()


def katana_blade(ctx, length, width, col_edge=(0.94, 0.96, 1.0), col_spine=(0.24, 0.27, 0.36)):
    # Tsuka (wrapped hilt) + Tsuba (guard)
    ctx.set_source_rgba(0.14, 0.11, 0.14, 1)
    ctx.rectangle(-22, -3.5, 20, 7)
    ctx.fill()
    ctx.set_source_rgba(0.82, 0.68, 0.30, 1)  # Gold tsuba
    ctx.rectangle(-2, -9, 5, 18)
    ctx.fill()
    # Slightly curved katana blade
    ctx.new_path()
    ctx.move_to(3, -width * 0.5)
    ctx.curve_to(length * 0.5, -width * 0.65, length * 0.85, -width * 0.4, length + 8, -width * 0.15)
    ctx.line_to(length, width * 0.45)
    ctx.curve_to(length * 0.6, width * 0.3, length * 0.3, width * 0.35, 3, width * 0.4)
    ctx.close_path()
    grad_lin(ctx, 3, -width, length, width, [
        (0.0, (*col_spine, 1.0)),
        (0.55, (*col_edge, 1.0)),
        (1.0, (1.0, 1.0, 1.0, 1.0)),
    ])
    ctx.fill_preserve()
    ctx.set_source_rgba(0.95, 0.82, 0.45, 0.55)
    ctx.set_line_width(1.1)
    ctx.stroke()


def slash_arc(ctx, cx, cy, ri, ro, a0, a1, rgb=(0.95, 0.32, 0.28), a=0.92):
    segs = 20
    out_p, in_p = [], []
    for i in range(segs + 1):
        u = i / segs
        ang = a0 + (a1 - a0) * u
        tap = math.sin(math.pi * u)
        r1 = ri + (ro - ri) * (1.0 - tap) * 0.52
        r2 = ro * (0.72 + 0.28 * tap)
        out_p.append((cx + math.cos(ang) * r2, cy + math.sin(ang) * r2))
        in_p.append((cx + math.cos(ang) * r1, cy + math.sin(ang) * r1))
    ctx.new_path()
    ctx.move_to(*out_p[0])
    for p in out_p[1:]:
        ctx.line_to(*p)
    for p in reversed(in_p):
        ctx.line_to(*p)
    ctx.close_path()
    grad_rad(ctx, cx, cy, ri * 0.5, ro, [
        (0.0, (*rgb, a * 0.15)),
        (0.65, (*rgb, a * 0.82)),
        (1.0, (1.0, 0.96, 0.88, a)),
    ])
    ctx.fill()


def draw_kage_frame(ctx, ox, oy, sz, pose, ph):
    ctx.save()
    ctx.rectangle(ox, oy, sz, sz)
    ctx.clip()
    ctx.translate(ox, oy)
    cx, fy = sz * 0.5, sz * 0.82

    dx = dy = lean = scarf = leg_l = leg_r = 0.0
    arm_ang = 0.35
    sx_s = sy_s = 1.0
    aura = None
    slash = None
    parry_spark = False

    if pose == "idle":
        b = math.sin(ph * 2 * math.pi)
        dy = b * 2.8
        scarf = 8.0 + b * 4.0
        arm_ang = 0.42 + b * 0.03
    elif pose == "walk":
        s = math.sin(ph * 2 * math.pi)
        c = math.cos(ph * 2 * math.pi)
        dy = abs(c) * -6.0
        lean = 0.16
        leg_l, leg_r = s * 16.0, -s * 16.0
        scarf = 22.0 + abs(s) * 10.0
        arm_ang = 0.55 + s * 0.18
    elif pose == "jump_antic":
        dy = 9.0; sx_s, sy_s = 1.12, 0.86; scarf = 10.0
    elif pose == "jump_up":
        dy = -6.0; sx_s, sy_s = 0.92, 1.08; leg_l, leg_r = -9, 7; scarf = 18; arm_ang = -0.3
    elif pose == "fall":
        dy = 2.0; lean = -0.08; leg_l, leg_r = -10, 11; scarf = 28; arm_ang = -0.65
    elif pose == "land":
        dy = 11.0; sx_s, sy_s = 1.16, 0.82; scarf = 16
    elif pose == "wall":
        lean = -0.14; dx = -8; arm_ang = -1.1; scarf = 18
    elif pose == "wall_kick":
        lean = 0.22; scarf = 26; arm_ang = -0.35
    elif pose == "dash_antic":
        lean = 0.30; sx_s, sy_s = 0.90, 1.04; scarf = 14; arm_ang = 2.9
    elif pose == "dash":
        lean = 0.42; sx_s, sy_s = 1.20, 0.88; scarf = 48; arm_ang = 2.95
        aura = (0.35, 0.72, 1.0, 0.50)
    elif pose == "atk1":
        lean = 0.24; arm_ang = -0.4 + ph * 1.4; scarf = 22
        slash = (-0.85, 0.85, 42, 118, (0.95, 0.28, 0.24))
    elif pose == "atk2":
        lean = 0.28; arm_ang = 0.8 - ph * 1.5; scarf = 24
        slash = (-1.05, 0.70, 44, 122, (0.98, 0.72, 0.28))
    elif pose == "atk3":
        lean = 0.36; dx = 10; arm_ang = 0.02; scarf = 34
        slash = (-0.50, 0.50, 48, 128, (1.0, 0.88, 0.55))
    elif pose == "atk_up":
        lean = -0.08; arm_ang = -1.57; scarf = 18
        slash = (-2.35, -0.78, 40, 118, (0.95, 0.32, 0.28))
    elif pose == "atk_down":
        lean = 0.14; arm_ang = 1.57; scarf = 20
        slash = (0.78, 2.35, 40, 118, (0.95, 0.32, 0.28))
    elif pose == "charged":
        lean = 0.32; arm_ang = -0.15; scarf = 36
        aura = (1.0, 0.35, 0.22, 0.65)
        slash = (-0.65, 0.65, 48, 132, (1.0, 0.38, 0.22))
    elif pose == "deflect":
        lean = -0.08; arm_ang = -1.15; scarf = 18; parry_spark = True
        aura = (1.0, 0.84, 0.35, 0.60)
    elif pose == "spell":
        lean = 0.18; arm_ang = 0.10; scarf = 28; aura = (0.38, 0.78, 1.0, 0.68)
    elif pose == "heal":
        dy = 8.0; scarf = 12; arm_ang = 1.1; aura = (0.45, 0.88, 0.92, 0.72)
    elif pose == "hurt":
        lean = -0.26; dy = -3.0; scarf = 24; aura = (0.95, 0.22, 0.20, 0.45)
    elif pose == "death":
        dy = 16.0; lean = -0.45; scarf = 22
    elif pose == "victory":
        dy = -3.0; arm_ang = -1.35; scarf = 20; aura = (1.0, 0.85, 0.45, 0.55)
    elif pose == "dive":
        sx_s, sy_s = 0.86, 1.18; arm_ang = 1.57; scarf = 30; aura = (0.42, 0.80, 1.0, 0.72)

    if aura:
        glow(ctx, cx + dx, fy - 68 + dy, 86, aura[:3], aura[3])

    ctx.translate(cx + dx, fy)
    ctx.scale(sx_s, sy_s)
    ctx.rotate(lean)
    ctx.translate(-cx, -fy + dy)

    # Flowing Crimson Scarf (secondary motion silhouette)
    ctx.new_path()
    ctx.move_to(cx - 8, fy - 76)
    ctx.curve_to(cx - 32 - scarf * 0.8, fy - 78,
                 cx - 44 - scarf, fy - 54,
                 cx - 34 - scarf * 1.1, fy - 34)
    ctx.line_to(cx - 18 - scarf * 0.6, fy - 42)
    ctx.line_to(cx - 6, fy - 62)
    ctx.close_path()
    grad_lin(ctx, cx - 50 - scarf, fy - 78, cx, fy - 40, [
        (0.0, (0.76, 0.14, 0.16, 1.0)),
        (1.0, (0.38, 0.06, 0.09, 1.0)),
    ])
    ctx.fill()

    # Hakama Trousers & Boots
    for lx, off in [(cx - 10, leg_l), (cx + 8, leg_r)]:
        ctx.new_path()
        ctx.move_to(lx - 7, fy - 32)
        ctx.line_to(lx + off - 6, fy)
        ctx.line_to(lx + off + 6, fy)
        ctx.line_to(lx + 7, fy - 32)
        ctx.close_path()
        ctx.set_source_rgba(0.08, 0.09, 0.13, 1)
        ctx.fill()

    # Haori Coat + Charcoal Armor Breastplate + Gold Trim
    ctx.new_path()
    ctx.move_to(cx - 18, fy - 76)
    ctx.line_to(cx + 18, fy - 76)
    ctx.line_to(cx + 24, fy - 24)
    ctx.line_to(cx - 24, fy - 24)
    ctx.close_path()
    grad_lin(ctx, cx - 22, fy - 76, cx + 22, fy - 24, [
        (0.0, (0.17, 0.19, 0.25, 1.0)),
        (1.0, (0.07, 0.08, 0.11, 1.0)),
    ])
    ctx.fill_preserve()
    ctx.set_source_rgba(0.78, 0.65, 0.30, 0.65)
    ctx.set_line_width(1.6)
    ctx.stroke()

    # Sode Shoulder Plate + Sash
    ctx.set_source_rgba(0.74, 0.16, 0.18, 1)
    ctx.rectangle(cx - 19, fy - 40, 38, 7)
    ctx.fill()
    ctx.set_source_rgba(0.24, 0.27, 0.34, 1)
    ctx.rectangle(cx - 22, fy - 78, 16, 14)
    ctx.fill()

    # Scabbard at Waist with Glowing Spirit Seal
    ctx.save()
    ctx.translate(cx - 8, fy - 40)
    ctx.rotate(0.45)
    ctx.set_source_rgba(0.06, 0.07, 0.10, 1)
    ctx.rectangle(-38, -3, 46, 6)
    ctx.fill()
    ctx.arc(-18, 0, 3, 0, 2 * math.pi)
    ctx.set_source_rgba(0.40, 0.82, 1.0, 0.9)
    ctx.fill()
    ctx.restore()

    # Katana Hoshikiri in Hand
    ctx.save()
    ctx.translate(cx + 10, fy - 58)
    ctx.rotate(arm_ang)
    katana_blade(ctx, 76, 6.5)
    ctx.restore()

    # Head: Ash-Mask + Traditional Crescent Kabuto Crest + Straw/Charcoal Kasa Silhouette
    hx, hy = cx, fy - 96
    # Hair & Mask base
    ctx.arc(hx, hy, 18, 0, 2 * math.pi)
    ctx.set_source_rgba(0.11, 0.12, 0.16, 1)
    ctx.fill()
    # Pale Porcelain / Ash Menpo Mask
    ctx.new_path()
    ctx.arc(hx + 4, hy + 2, 15, -1.2, 1.3)
    ctx.close_path()
    grad_lin(ctx, hx - 4, hy - 12, hx + 18, hy + 14, [
        (0.0, (0.94, 0.93, 0.90, 1)),
        (1.0, (0.70, 0.68, 0.66, 1)),
    ])
    ctx.fill()
    # Crimson eye slit glow
    ctx.arc(hx + 10, hy - 1, 3.2, 0, 2 * math.pi)
    ctx.set_source_rgba(0.96, 0.32, 0.25, 1)
    ctx.fill()
    # Crescent Kabuto Crest & Wide Samurai Kasa Hat
    ctx.new_path()
    ctx.move_to(hx - 34, hy - 12)
    ctx.curve_to(hx - 14, hy - 34, hx + 14, hy - 34, hx + 36, hy - 10)
    ctx.line_to(hx - 34, hy - 12)
    ctx.close_path()
    grad_lin(ctx, hx - 34, hy - 34, hx + 34, hy - 10, [
        (0.0, (0.28, 0.24, 0.22, 1)),
        (1.0, (0.12, 0.11, 0.14, 1)),
    ])
    ctx.fill_preserve()
    ctx.set_source_rgba(0.82, 0.68, 0.30, 0.8)
    ctx.set_line_width(1.6)
    ctx.stroke()
    # Gold Crescent Moon Crest
    ctx.new_path()
    ctx.move_to(hx + 10, hy - 22)
    ctx.curve_to(hx + 24, hy - 36, hx + 28, hy - 50, hx + 14, hy - 58)
    ctx.curve_to(hx + 20, hy - 44, hx + 16, hy - 32, hx + 4, hy - 22)
    ctx.close_path()
    ctx.set_source_rgba(0.92, 0.76, 0.32, 1)
    ctx.fill()

    if slash:
        a0, a1, ri, ro, col = slash
        slash_arc(ctx, cx + 10, fy - 58, ri, ro, a0, a1, col, 0.94)
    if parry_spark:
        glow(ctx, cx + 28, fy - 76, 42, (1.0, 0.88, 0.42), 0.88)

    ctx.restore()


def gen_kage_sheet():
    sz = 256
    cols, rows = 8, 4
    surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, cols * sz, rows * sz)
    ctx = cairo.Context(surf)
    ctx.set_antialias(cairo.ANTIALIAS_BEST)
    layout = [
        [("idle", 0.0), ("idle", 0.25), ("idle", 0.5), ("idle", 0.75),
         ("walk", 0.0), ("walk", 0.25), ("walk", 0.5), ("walk", 0.75)],
        [("jump_antic", 0), ("jump_up", 0), ("fall", 0), ("land", 0),
         ("wall", 0), ("wall_kick", 0), ("dash_antic", 0), ("dash", 0)],
        [("atk1", 0.3), ("atk1", 0.8), ("atk2", 0.3), ("atk2", 0.8),
         ("atk3", 0.5), ("atk_up", 0.5), ("atk_down", 0.5), ("deflect", 0.5)],
        [("charged", 0.5), ("spell", 0.5), ("heal", 0.4), ("dive", 0.5),
         ("hurt", 0), ("death", 0), ("victory", 0), ("idle", 0.1)],
    ]
    for r, row in enumerate(layout):
        for c, (p, ph) in enumerate(row):
            draw_kage_frame(ctx, c * sz, r * sz, sz, p, ph)
    surf.write_to_png(f"{SPR}/kage_sheet.png")


def draw_yokai_enemy(ctx, ox, oy, sz, kind, frame):
    ctx.save()
    ctx.rectangle(ox, oy, sz, sz)
    ctx.clip()
    ctx.translate(ox, oy)
    cx, fy = sz * 0.5, sz * 0.84
    ph = frame / 4.0
    bob = math.sin(ph * 2 * math.pi) * 4.0

    if kind == "fallen_samurai":
        ctx.translate(cx, fy)
        ctx.set_source_rgba(0.10, 0.10, 0.14, 1)
        ctx.rectangle(-12, -28, 8, 28); ctx.rectangle(4, -28, 8, 28); ctx.fill()
        ctx.set_source_rgba(0.26, 0.14, 0.16, 1)
        ctx.rectangle(-20, -82 + bob, 40, 56); ctx.fill()
        # Broken Kabuto
        ctx.arc(0, -96 + bob, 22, math.pi, 0)
        ctx.set_source_rgba(0.24, 0.26, 0.34, 1); ctx.fill()
        ctx.arc(0, -92 + bob, 16, 0, 2 * math.pi); ctx.set_source_rgba(0.84, 0.82, 0.78, 1); ctx.fill()
        ctx.arc(8, -92 + bob, 4, 0, 2 * math.pi); ctx.set_source_rgba(0.95, 0.25, 0.20, 1); ctx.fill()
        ctx.save(); ctx.translate(14, -58 + bob); ctx.rotate(-0.4 if frame >= 2 else 0.3)
        katana_blade(ctx, 56, 5.5, (0.85, 0.62, 0.58)); ctx.restore()

    elif kind == "archer":
        ctx.translate(cx, fy)
        ctx.set_source_rgba(0.14, 0.20, 0.24, 1)
        ctx.rectangle(-16, -80 + bob, 32, 62); ctx.fill()
        # Wide bamboo hat
        ctx.move_to(-34, -92 + bob); ctx.line_to(0, -116 + bob); ctx.line_to(34, -92 + bob); ctx.close_path()
        ctx.set_source_rgba(0.45, 0.36, 0.24, 1); ctx.fill()
        # Spirit Bow
        ctx.set_source_rgba(0.42, 0.86, 1.0, 0.9); ctx.set_line_width(4)
        ctx.arc(16, -60 + bob, 26, -1.1, 1.1); ctx.stroke()

    elif kind == "assassin":
        ctx.translate(cx, fy)
        ctx.rotate(0.25 if frame >= 2 else 0.08)
        ctx.set_source_rgba(0.08, 0.08, 0.12, 1)
        ctx.rectangle(-14, -84 + bob, 28, 70); ctx.fill()
        # Kitsune half-mask
        ctx.arc(0, -96 + bob, 18, 0, 2 * math.pi); ctx.set_source_rgba(0.92, 0.90, 0.88, 1); ctx.fill()
        ctx.move_to(-12, -106 + bob); ctx.line_to(-18, -126 + bob); ctx.line_to(-2, -110 + bob)
        ctx.move_to(12, -106 + bob); ctx.line_to(18, -126 + bob); ctx.line_to(2, -110 + bob)
        ctx.set_source_rgba(0.86, 0.22, 0.22, 1); ctx.fill()
        ctx.save(); ctx.translate(14, -60 + bob); ctx.rotate(0.1)
        katana_blade(ctx, 44, 4.5, (0.75, 0.90, 1.0)); ctx.restore()

    elif kind == "ronin":
        ctx.translate(cx, fy)
        ctx.set_source_rgba(0.18, 0.16, 0.20, 1)
        ctx.rectangle(-20, -88 + bob, 40, 72); ctx.fill()
        ctx.set_source_rgba(0.82, 0.68, 0.30, 1)
        ctx.rectangle(-20, -48 + bob, 40, 6); ctx.fill()
        ctx.move_to(-32, -98 + bob); ctx.line_to(0, -122 + bob); ctx.line_to(32, -98 + bob); ctx.close_path()
        ctx.set_source_rgba(0.28, 0.22, 0.18, 1); ctx.fill()
        ctx.save(); ctx.translate(12, -62 + bob); ctx.rotate(-0.5 if frame >= 2 else 0.2)
        katana_blade(ctx, 72, 7.0); ctx.restore()

    elif kind == "spirit_fox":
        ctx.translate(cx, sz * 0.56 + bob * 1.4)
        glow(ctx, 0, 0, 56, (0.35, 0.82, 1.0), 0.55)
        for t in range(3):
            ctx.save(); ctx.rotate(-0.5 + t * 0.35 + math.sin(ph * 6.28) * 0.15)
            ctx.move_to(-10, 0); ctx.curve_to(-46, -24, -56, -4, -36, 14); ctx.close_path()
            ctx.set_source_rgba(0.48, 0.88, 1.0, 0.82); ctx.fill(); ctx.restore()
        ctx.arc(8, 0, 22, 0, 2 * math.pi); ctx.set_source_rgba(0.92, 0.96, 1.0, 1); ctx.fill()
        ctx.arc(16, -4, 4, 0, 2 * math.pi); ctx.set_source_rgba(0.25, 0.72, 1.0, 1); ctx.fill()

    elif kind == "shrine_guardian":
        ctx.translate(cx, sz * 0.52 + bob * 1.5)
        glow(ctx, 0, 0, 60, (0.30, 0.95, 0.72), 0.50)
        ctx.set_source_rgba(0.20, 0.34, 0.32, 1)
        ctx.rectangle(-24, -34, 48, 68); ctx.fill()
        ctx.arc(0, 0, 14, 0, 2 * math.pi); ctx.set_source_rgba(0.45, 1.0, 0.82, 1); ctx.fill()

    elif kind == "oni":
        ctx.translate(cx, fy)
        ctx.set_source_rgba(0.48, 0.14, 0.16, 1)
        ctx.arc(0, -68 + bob, 42, 0, 2 * math.pi); ctx.fill()
        ctx.arc(0, -108 + bob, 26, 0, 2 * math.pi); ctx.set_source_rgba(0.62, 0.18, 0.18, 1); ctx.fill()
        for sx in (-1, 1):
            ctx.move_to(sx * 12, -124 + bob); ctx.line_to(sx * 26, -156 + bob); ctx.line_to(sx * 4, -128 + bob); ctx.close_path()
            ctx.set_source_rgba(0.92, 0.88, 0.78, 1); ctx.fill()
        # Iron Kanabo Club
        ctx.save(); ctx.translate(22, -74 + bob); ctx.rotate(-0.6 if frame >= 2 else 0.3)
        ctx.set_source_rgba(0.24, 0.26, 0.32, 1); ctx.rectangle(0, -8, 72, 16); ctx.fill(); ctx.restore()

    elif kind == "monk":
        ctx.translate(cx, fy)
        ctx.set_source_rgba(0.24, 0.22, 0.30, 1)
        ctx.rectangle(-20, -88 + bob, 40, 80); ctx.fill()
        ctx.arc(0, -104 + bob, 18, 0, 2 * math.pi); ctx.set_source_rgba(0.84, 0.80, 0.74, 1); ctx.fill()
        # Prayer beads + Staff
        ctx.set_source_rgba(0.90, 0.72, 0.32, 1)
        for a in range(6):
            ctx.arc(-10 + a * 4, -74 + bob, 3.5, 0, 2 * math.pi); ctx.fill()
        ctx.set_source_rgba(0.75, 0.65, 0.38, 1); ctx.rectangle(22, -128 + bob, 5, 126); ctx.fill()

    elif kind == "shadow":
        ctx.translate(cx, fy)
        glow(ctx, 0, -64, 58, (0.55, 0.32, 0.95), 0.45)
        ctx.set_source_rgba(0.06, 0.05, 0.11, 0.95)
        ctx.move_to(-24, 0); ctx.line_to(-16, -96 + bob); ctx.line_to(16, -96 + bob); ctx.line_to(24, 0); ctx.close_path(); ctx.fill()
        ctx.arc(8, -86 + bob, 4.5, 0, 2 * math.pi); ctx.set_source_rgba(0.72, 0.48, 1.0, 1); ctx.fill()

    elif kind == "karakuri":
        ctx.translate(cx, fy)
        ctx.set_source_rgba(0.56, 0.44, 0.24, 1)
        ctx.rectangle(-26, -94 + bob, 52, 74); ctx.fill()
        ctx.arc(0, -64 + bob, 14, 0, 2 * math.pi); ctx.set_source_rgba(1.0, 0.82, 0.28, 1); ctx.fill()
        ctx.arc(0, -108 + bob, 16, 0, 2 * math.pi); ctx.set_source_rgba(0.42, 0.34, 0.20, 1); ctx.fill()

    ctx.restore()


def gen_yokai_sheet():
    sz = 256
    cols, rows = 8, 5
    surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, cols * sz, rows * sz)
    ctx = cairo.Context(surf)
    ctx.set_antialias(cairo.ANTIALIAS_BEST)
    pairs = [
        ("fallen_samurai", "archer"),
        ("assassin", "ronin"),
        ("spirit_fox", "shrine_guardian"),
        ("oni", "monk"),
        ("shadow", "karakuri"),
    ]
    for r, (k0, k1) in enumerate(pairs):
        for f in range(4):
            draw_yokai_enemy(ctx, f * sz, r * sz, sz, k0, f)
            draw_yokai_enemy(ctx, (4 + f) * sz, r * sz, sz, k1, f)
    surf.write_to_png(f"{SPR}/yokai_enemies.png")


def gen_boss_sheet(fname, theme_rgb, style):
    sz = 384
    cols, rows = 4, 3
    surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, cols * sz, rows * sz)
    ctx = cairo.Context(surf)
    ctx.set_antialias(cairo.ANTIALIAS_BEST)
    for idx in range(12):
        r, c = divmod(idx, cols)
        ctx.save()
        ctx.rectangle(c * sz, r * sz, sz, sz)
        ctx.clip()
        ctx.translate(c * sz, r * sz)
        cx, fy = sz * 0.5, sz * 0.86
        bob = math.sin((idx % 4) * 1.57) * 6.0
        rage = (idx >= 8)
        stagger = (idx in (10, 11))
        atk = (idx in (4, 5, 6, 7))
        glow(ctx, cx, fy - 140, 150, theme_rgb, 0.55 if rage else 0.35)
        ctx.translate(cx, fy + (24 if stagger else 0))

        if style == "oni_warden":
            ctx.set_source_rgba(0.38, 0.11, 0.14, 1)
            ctx.arc(0, -110 + bob, 76, 0, 2 * math.pi); ctx.fill()
            ctx.arc(0, -188 + bob, 44, 0, 2 * math.pi); ctx.set_source_rgba(0.68, 0.18, 0.18, 1); ctx.fill()
            for sx in (-1, 1):
                ctx.move_to(sx * 20, -214 + bob); ctx.line_to(sx * 48, -280 + bob); ctx.line_to(sx * 8, -218 + bob); ctx.fill()
            ctx.set_source_rgba(1.0, 0.82, 0.30, 1); ctx.arc(16, -188 + bob, 7, 0, 2 * math.pi); ctx.fill()
            ctx.save(); ctx.translate(38, -112 + bob); ctx.rotate(-1.0 if atk else 0.2)
            ctx.set_source_rgba(0.24, 0.26, 0.32, 1); ctx.rectangle(0, -12, 132, 24); ctx.fill(); ctx.restore()

        elif style == "kitsune":
            for t in range(5):
                ctx.save(); ctx.rotate(-0.8 + t * 0.4)
                ctx.move_to(-12, -80); ctx.curve_to(-90, -180, -110, -80, -34, -40); ctx.close_path()
                ctx.set_source_rgba(0.45, 0.92, 0.88, 0.78); ctx.fill(); ctx.restore()
            ctx.arc(0, -136 + bob, 52, 0, 2 * math.pi); ctx.set_source_rgba(0.92, 0.96, 1.0, 1); ctx.fill()
            ctx.arc(18, -142 + bob, 7, 0, 2 * math.pi); ctx.set_source_rgba(0.25, 0.82, 1.0, 1); ctx.fill()

        elif style == "karakuri":
            ctx.set_source_rgba(0.48, 0.38, 0.22, 1); ctx.rectangle(-68, -190 + bob, 136, 150); ctx.fill()
            ctx.arc(0, -120 + bob, 28, 0, 2 * math.pi); ctx.set_source_rgba(1.0, 0.80, 0.25, 1); ctx.fill()
            ctx.arc(0, -214 + bob, 32, 0, 2 * math.pi); ctx.set_source_rgba(0.32, 0.28, 0.20, 1); ctx.fill()
            ctx.save(); ctx.translate(54, -120 + bob); ctx.rotate(-0.6 if atk else 0.2)
            katana_blade(ctx, 110, 14, (1.0, 0.85, 0.45)); ctx.restore()

        elif style == "yukikenshi":
            ctx.move_to(-32, -172 + bob); ctx.line_to(32, -172 + bob); ctx.line_to(48, 0); ctx.line_to(-48, 0); ctx.close_path()
            ctx.set_source_rgba(0.78, 0.86, 0.96, 1); ctx.fill()
            ctx.arc(0, -196 + bob, 28, 0, 2 * math.pi); ctx.set_source_rgba(0.94, 0.97, 1.0, 1); ctx.fill()
            ctx.save(); ctx.translate(22, -134 + bob); ctx.rotate(0.4 if atk else -0.3)
            katana_blade(ctx, 118, 9, (0.75, 0.96, 1.0)); ctx.restore()

        elif style == "akatsuki":
            ctx.move_to(-36, -178 + bob); ctx.line_to(36, -178 + bob); ctx.line_to(54, 0); ctx.line_to(-54, 0); ctx.close_path()
            ctx.set_source_rgba(0.62, 0.14, 0.16, 1); ctx.fill()
            ctx.arc(0, -198 + bob, 30, 0, 2 * math.pi); ctx.set_source_rgba(0.18, 0.16, 0.22, 1); ctx.fill()
            ctx.move_to(-26, -212 + bob); ctx.line_to(0, -264 + bob); ctx.line_to(26, -212 + bob); ctx.set_source_rgba(0.92, 0.72, 0.28, 1); ctx.fill()
            ctx.save(); ctx.translate(26, -130 + bob); ctx.rotate(0.5 if atk else -0.25)
            katana_blade(ctx, 125, 10, (1.0, 0.45, 0.35)); ctx.restore()

        elif style == "munetaka":
            # Solar Eclipse Halo behind Kurogane Munetaka
            ctx.arc(0, -190 + bob, 92, 0, 2 * math.pi)
            ctx.set_source_rgba(0.95, 0.75, 0.25, 0.85 if rage else 0.45); ctx.set_line_width(7); ctx.stroke()
            ctx.move_to(-44, -186 + bob); ctx.line_to(44, -186 + bob); ctx.line_to(72, 0); ctx.line_to(-72, 0); ctx.close_path()
            grad_lin(ctx, -60, -186, 60, 0, [(0, (0.14, 0.12, 0.20, 1)), (1, (0.04, 0.04, 0.08, 1))])
            ctx.fill_preserve(); ctx.set_source_rgba(0.94, 0.78, 0.32, 0.8); ctx.set_line_width(2.5); ctx.stroke()
            ctx.arc(0, -210 + bob, 34, 0, 2 * math.pi); ctx.set_source_rgba(0.92, 0.88, 0.82, 1); ctx.fill()
            for sx in (-1, 1):
                ctx.move_to(sx * 14, -228 + bob); ctx.line_to(sx * 46, -298 + bob); ctx.line_to(sx * 4, -234 + bob); ctx.set_source_rgba(0.94, 0.78, 0.32, 1); ctx.fill()
            ctx.arc(14, -210 + bob, 6, 0, 2 * math.pi); ctx.set_source_rgba(1.0, 0.82, 0.25, 1); ctx.fill()
            ctx.save(); ctx.translate(46, -138 + bob); ctx.rotate(0.7 if atk else 0.15)
            katana_blade(ctx, 134, 12, (1.0, 0.90, 0.55)); ctx.restore()

        ctx.restore()
    surf.write_to_png(f"{SPR}/{fname}")


def gen_npcs_and_portraits():
    # 4 NPCs (256x256): Hotaru, Tadashi, Miko Ren, Courier
    sz = 256
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, 4 * sz, sz)
    ctx = cairo.Context(s)
    specs = [
        ("Hotaru", (0.28, 0.72, 0.95), (0.18, 0.24, 0.36), True),
        ("Tadashi", (0.85, 0.32, 0.30), (0.22, 0.22, 0.28), False),
        ("Ren", (0.90, 0.32, 0.32), (0.94, 0.94, 0.92), False),
        ("Hermit", (0.72, 0.82, 0.88), (0.30, 0.34, 0.40), False),
    ]
    for i, (nm, acc, robe, lantern) in enumerate(specs):
        ctx.save(); ctx.translate(i * sz + sz * 0.5, sz * 0.85)
        ctx.set_source_rgba(*robe, 1); ctx.move_to(-24, -104); ctx.line_to(24, -104); ctx.line_to(32, 0); ctx.line_to(-32, 0); ctx.close_path(); ctx.fill()
        ctx.set_source_rgba(*acc, 0.9); ctx.rectangle(-26, -58, 52, 8); ctx.fill()
        ctx.arc(0, -124, 20, 0, 2 * math.pi); ctx.set_source_rgba(0.92, 0.88, 0.84, 1); ctx.fill()
        if lantern:
            glow(ctx, 36, -68, 44, acc, 0.75)
            ctx.arc(36, -68, 10, 0, 2 * math.pi); ctx.set_source_rgba(*acc, 1); ctx.fill()
        ctx.restore()
    s.write_to_png(f"{SPR}/npcs_sheet.png")

    # 6 High-res Dialogue Portraits (256x256 each)
    ps = cairo.ImageSurface(cairo.FORMAT_ARGB32, 6 * sz, sz)
    pctx = cairo.Context(ps)
    pcols = [
        ((0.92, 0.30, 0.28), (0.92, 0.91, 0.88)),  # 0 Kagenori
        ((0.36, 0.80, 1.00), (0.88, 0.90, 0.95)),  # 1 Hotaru
        ((0.86, 0.28, 0.26), (0.82, 0.78, 0.72)),  # 2 Tadashi
        ((0.92, 0.34, 0.36), (0.95, 0.93, 0.90)),  # 3 Miko Ren
        ((0.95, 0.36, 0.24), (0.78, 0.74, 0.72)),  # 4 Lord Akatsuki
        ((0.96, 0.78, 0.28), (0.90, 0.86, 0.80)),  # 5 Kurogane Munetaka
    ]
    for i, (ac, face) in enumerate(pcols):
        pctx.save(); pctx.translate(i * sz, 0)
        grad_lin(pctx, 0, 0, 0, sz, [(0, (0.07, 0.08, 0.13, 1)), (1, (0.14, 0.13, 0.20, 1))])
        pctx.rectangle(0, 0, sz, sz); pctx.fill()
        glow(pctx, 128, 128, 115, ac, 0.32)
        pctx.set_source_rgba(0.10, 0.11, 0.16, 1)
        pctx.move_to(36, sz); pctx.line_to(72, 148); pctx.line_to(184, 148); pctx.line_to(220, sz); pctx.close_path(); pctx.fill()
        pctx.arc(128, 108, 48, 0, 2 * math.pi); pctx.set_source_rgba(*face, 1); pctx.fill()
        pctx.set_source_rgba(*ac, 1); pctx.arc(112, 106, 6, 0, 2 * math.pi); pctx.arc(144, 106, 6, 0, 2 * math.pi); pctx.fill()
        pctx.set_source_rgba(*ac, 0.85); pctx.set_line_width(4); pctx.rectangle(4, 4, sz - 8, sz - 8); pctx.stroke()
        pctx.restore()
    ps.write_to_png(f"{POR}/portraits.png")


def gen_world_tiles():
    sz = 128
    cols, rows = 8, 4
    surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, cols * sz, rows * sz)
    ctx = cairo.Context(surf)
    # Row 0: Stone/wood tiles (0-5) + Secret wall (6) + Bridge platform (7)
    pal = [
        ((0.16, 0.17, 0.22), (0.68, 0.24, 0.24)),  # Ashen / Crimson Bamboo
        ((0.12, 0.24, 0.24), (0.28, 0.78, 0.66)),  # Sunken / Veil Jade
        ((0.20, 0.16, 0.26), (0.86, 0.68, 0.28)),  # Shogunate / Snow / Palace Gold
    ]
    for b, (base, edge) in enumerate(pal):
        for inner in (0, 1):
            ox = (b * 2 + inner) * sz
            ctx.save(); ctx.translate(ox, 0)
            ctx.set_source_rgba(*base, 1); ctx.rectangle(0, 0, sz, sz); ctx.fill()
            ctx.set_source_rgba(0, 0, 0, 0.30); ctx.set_line_width(3)
            ctx.move_to(0, 44); ctx.line_to(sz, 44); ctx.move_to(0, 88); ctx.line_to(sz, 88); ctx.stroke()
            if inner == 0:
                ctx.set_source_rgba(*edge, 1); ctx.rectangle(0, 0, sz, 10); ctx.fill()
            ctx.restore()
    # 6: Breakable cracked wall
    ctx.save(); ctx.translate(6 * sz, 0)
    ctx.set_source_rgba(0.22, 0.20, 0.26, 1); ctx.rectangle(0, 0, sz, sz); ctx.fill()
    ctx.set_source_rgba(0.04, 0.04, 0.08, 0.9); ctx.set_line_width(4)
    ctx.move_to(20, 8); ctx.line_to(62, 54); ctx.line_to(40, 86); ctx.line_to(102, 120); ctx.stroke(); ctx.restore()
    # 7: Wooden / Lacquer Bridge Platform
    ctx.save(); ctx.translate(7 * sz, 0)
    ctx.set_source_rgba(0.32, 0.18, 0.14, 1); ctx.rectangle(0, 0, sz, 34); ctx.fill()
    ctx.set_source_rgba(0.84, 0.66, 0.28, 0.9); ctx.rectangle(0, 0, sz, 6); ctx.fill(); ctx.restore()

    # Row 1: Spikes(0), Spirit Lotus Bounce(1), Lantern(2), Hokora Shrine Checkpoint(3), Lore Stele(4), Pedestal(5), Crystal(6), Water(7)
    ctx.save(); ctx.translate(0, sz)
    for sx in (18, 56, 94):
        ctx.move_to(sx - 12, sz); ctx.line_to(sx, 26); ctx.line_to(sx + 12, sz); ctx.close_path()
        ctx.set_source_rgba(0.75, 0.78, 0.86, 1); ctx.fill()
    ctx.restore()

    ctx.save(); ctx.translate(sz, sz)
    glow(ctx, 64, 52, 56, (0.35, 0.85, 1.0), 0.55)
    ctx.arc(64, 54, 42, math.pi, 0); ctx.set_source_rgba(0.42, 0.86, 1.0, 1); ctx.fill(); ctx.restore()

    ctx.save(); ctx.translate(2 * sz, sz)
    glow(ctx, 64, 68, 60, (1.0, 0.62, 0.22), 0.70)
    ctx.set_source_rgba(0.2, 0.16, 0.14, 1); ctx.rectangle(60, 0, 8, 36); ctx.fill()
    ctx.set_source_rgba(0.95, 0.52, 0.18, 1); ctx.rectangle(42, 36, 44, 58); ctx.fill(); ctx.restore()

    ctx.save(); ctx.translate(3 * sz, sz)
    glow(ctx, 64, 64, 62, (1.0, 0.82, 0.38), 0.45)
    ctx.set_source_rgba(0.68, 0.18, 0.18, 1); ctx.rectangle(26, 40, 76, 88); ctx.fill()
    ctx.move_to(10, 44); ctx.line_to(64, 14); ctx.line_to(118, 44); ctx.close_path()
    ctx.set_source_rgba(0.22, 0.20, 0.26, 1); ctx.fill()
    ctx.set_source_rgba(0.92, 0.78, 0.36, 1); ctx.rectangle(52, 62, 24, 34); ctx.fill(); ctx.restore()

    ctx.save(); ctx.translate(4 * sz, sz)
    ctx.set_source_rgba(0.32, 0.36, 0.44, 1); ctx.rectangle(34, 24, 60, 104); ctx.fill()
    ctx.set_source_rgba(0.45, 0.85, 1.0, 0.85); ctx.rectangle(48, 44, 32, 6); ctx.rectangle(48, 64, 32, 6); ctx.fill(); ctx.restore()

    ctx.save(); ctx.translate(5 * sz, sz)
    ctx.set_source_rgba(0.36, 0.30, 0.24, 1); ctx.rectangle(20, 68, 88, 60); ctx.fill()
    ctx.set_source_rgba(0.88, 0.70, 0.30, 1); ctx.rectangle(14, 60, 100, 10); ctx.fill(); ctx.restore()

    ctx.save(); ctx.translate(6 * sz, sz)
    glow(ctx, 64, 78, 56, (0.40, 0.85, 1.0), 0.55)
    ctx.move_to(40, sz); ctx.line_to(64, 30); ctx.line_to(88, sz); ctx.close_path()
    ctx.set_source_rgba(0.60, 0.94, 1.0, 0.95); ctx.fill(); ctx.restore()

    ctx.save(); ctx.translate(7 * sz, sz)
    grad_lin(ctx, 0, 0, 0, sz, [(0, (0.14, 0.32, 0.44, 0.72)), (1, (0.04, 0.10, 0.18, 0.9))])
    ctx.rectangle(0, 0, sz, sz); ctx.fill()
    ctx.set_source_rgba(0.68, 0.90, 1.0, 0.65); ctx.rectangle(0, 0, sz, 6); ctx.fill(); ctx.restore()

    surf.write_to_png(f"{SPR}/world_tiles.png")


def gen_backgrounds():
    W, H = 3840, 1080
    specs = [
        ("bg_0.png", (0.05, 0.05, 0.08), (0.12, 0.10, 0.14), (0.75, 0.28, 0.26), 11, "torii"),
        ("bg_1.png", (0.08, 0.03, 0.05), (0.18, 0.06, 0.09), (0.86, 0.22, 0.24), 22, "bamboo"),
        ("bg_2.png", (0.03, 0.09, 0.11), (0.07, 0.18, 0.20), (0.34, 0.88, 0.78), 33, "shrine"),
        ("bg_3.png", (0.06, 0.06, 0.10), (0.13, 0.12, 0.18), (0.82, 0.66, 0.30), 44, "castle"),
        ("bg_4.png", (0.07, 0.10, 0.16), (0.18, 0.24, 0.34), (0.80, 0.90, 1.00), 55, "snow"),
        ("bg_5.png", (0.05, 0.04, 0.08), (0.14, 0.09, 0.12), (1.00, 0.58, 0.20), 66, "lanterns"),
        ("bg_6.png", (0.10, 0.02, 0.04), (0.24, 0.05, 0.07), (0.96, 0.20, 0.22), 77, "bloodmoon"),
        ("bg_7.png", (0.03, 0.05, 0.12), (0.07, 0.10, 0.24), (0.38, 0.82, 1.00), 88, "veil"),
        ("bg_8.png", (0.06, 0.04, 0.09), (0.18, 0.13, 0.10), (0.96, 0.78, 0.30), 99, "palace"),
    ]
    for fn, s0, s1, acc, seed, motif in specs:
        rng = random.Random(seed)
        surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H)
        ctx = cairo.Context(surf)
        grad_lin(ctx, 0, 0, 0, H, [(0, (*s0, 1)), (0.65, (*s1, 1)), (1, (*s0, 1))])
        ctx.rectangle(0, 0, W, H); ctx.fill()

        # Moon or Eclipse Sun
        mx = 900 if motif != "palace" else 1920
        glow(ctx, mx, 260, 320, acc, 0.28)
        ctx.arc(mx, 260, 110, 0, 2 * math.pi)
        ctx.set_source_rgba(*acc, 0.85 if motif in ("bloodmoon", "palace") else 0.45); ctx.fill()
        if motif == "palace":
            ctx.arc(mx, 260, 86, 0, 2 * math.pi); ctx.set_source_rgba(*s0, 1); ctx.fill()

        # Mountain Ridge
        ctx.new_path(); ctx.move_to(0, H)
        for x in range(0, W + 120, 120):
            y = H * 0.52 + math.sin(x * 0.004 + seed) * 140 + rng.uniform(-50, 50)
            ctx.line_to(x, y)
        ctx.line_to(W, H); ctx.close_path()
        ctx.set_source_rgba(s1[0] * 0.65, s1[1] * 0.65, s1[2] * 0.65, 0.9); ctx.fill()

        # Motif landmarks
        for px in range(160, W, 360):
            if motif == "bamboo":
                ctx.set_source_rgba(acc[0] * 0.45, acc[1] * 0.25, acc[2] * 0.25, 0.8)
                ctx.rectangle(px, 0, 22, H); ctx.rectangle(px + 90, 0, 14, H); ctx.fill()
            elif motif in ("torii", "shrine", "veil"):
                ctx.set_source_rgba(s0[0] * 0.8, s0[1] * 0.8, s0[2] * 0.8, 0.9)
                ctx.rectangle(px, 240, 24, H - 240); ctx.rectangle(px + 140, 240, 24, H - 240)
                ctx.rectangle(px - 24, 230, 212, 22); ctx.fill()
            elif motif == "lanterns":
                glow(ctx, px + 60, 240, 120, acc, 0.35)
                ctx.set_source_rgba(*acc, 0.88); ctx.rectangle(px + 42, 210, 36, 52); ctx.fill()
            elif motif == "bloodmoon":
                # Angled planted katanas & battle banners on battlefield ridge
                ctx.save(); ctx.translate(px, 640); ctx.rotate(rng.uniform(-0.22, 0.22))
                ctx.set_source_rgba(0.14, 0.05, 0.07, 0.95)
                ctx.rectangle(-4, -190, 8, 190); ctx.rectangle(-16, -155, 32, 6); ctx.fill()
                ctx.restore()
            else:
                ctx.set_source_rgba(s1[0] * 0.5, s1[1] * 0.5, s1[2] * 0.5, 0.85)
                ctx.rectangle(px, 0, 64, H); ctx.fill()

        surf.write_to_png(f"{BG}/{fn}")


if __name__ == "__main__":
    gen_kage_sheet()
    gen_yokai_sheet()
    gen_boss_sheet("boss_onigashira.png", (0.95, 0.30, 0.22), "oni_warden")
    gen_boss_sheet("boss_kitsune.png", (0.35, 0.92, 0.88), "kitsune")
    gen_boss_sheet("boss_karakuri.png", (0.95, 0.74, 0.26), "karakuri")
    gen_boss_sheet("boss_yukikenshi.png", (0.72, 0.92, 1.00), "yukikenshi")
    gen_boss_sheet("boss_akatsuki.png", (0.96, 0.24, 0.22), "akatsuki")
    gen_boss_sheet("boss_munetaka.png", (0.98, 0.80, 0.28), "munetaka")
    gen_npcs_and_portraits()
    gen_world_tiles()
    gen_backgrounds()
    print("KAGETSURU artwork suite generated.")
