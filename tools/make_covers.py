#!/usr/bin/env python3
"""Cover images (1200x675) for the diary cards, in the site's colours.

    python3 tools/make_covers.py

Writes images/diario/cover-<slugEn>.jpg. Add a post to COVERS to make a new one.
Needs: pip install cairocffi pillow, and the DM Sans font.
"""
import io
import math
from pathlib import Path

import cairocffi as cairo
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
W, H = 1200, 675
BG = (0x0B / 255, 0x0E / 255, 0x1C / 255)
ACCENT = (0x67 / 255, 0x3D / 255, 0xE6 / 255)
TEXT = (0xF3 / 255, 0xF5 / 255, 0xFF / 255)
SOFT = (0xA4 / 255, 0xAC / 255, 0xC9 / 255)
FONT = "DM Sans"

# slugEn: (label, topic lines, portrait or glyph)
COVERS = {
    "geo-aeo-llms-txt-agentic-search": ("Agentic search", ["GEO · AEO", "llms.txt · MCP"], "images/team/elena-marino.jpg"),
    "following-one-ad-click-from-search-to-sale": ("Analytics", ["gclid · Clarity", "HubSpot"], "images/team/luca-romano.jpg"),
    "how-to-get-cited-in-ai-answers": ("AI visibility", ["AI answers", "& citations"], "images/team/elena-marino.jpg"),
    "who-does-hr-for-a-team-of-ai-agents": ("AI team", ["HR for", "AI agents"], "images/team/valentina-serra.jpg"),
    "google-ads-audit-ai-agents": ("Case study", ["Google Ads", "audit · AI agents"], "glyph:bars"),
    "different-models-for-different-jobs": ("AI team", ["Models for", "different jobs"], "glyph:nodes"),
}


def glow(ctx, x, y, r, alpha):
    g = cairo.RadialGradient(x, y, 0, x, y, r)
    g.add_color_stop_rgba(0, *ACCENT, alpha)
    g.add_color_stop_rgba(1, *ACCENT, 0)
    ctx.set_source(g)
    ctx.paint()


def portrait(ctx, path, cx, cy, r):
    img = Image.open(ROOT / path).convert("RGB")
    side = min(img.size)
    img = img.crop(((img.width - side) // 2, 0, (img.width + side) // 2, side)).resize((2 * r, 2 * r), Image.LANCZOS)
    buf = io.BytesIO()
    img.save(buf, "PNG")
    buf.seek(0)
    surf = cairo.ImageSurface.create_from_png(buf)
    ctx.save()
    ctx.arc(cx, cy, r, 0, 2 * math.pi)
    ctx.clip()
    ctx.set_source_surface(surf, cx - r, cy - r)
    ctx.paint()
    ctx.restore()


def glyph(ctx, kind, cx, cy, r):
    ctx.save()
    ctx.arc(cx, cy, r, 0, 2 * math.pi)
    ctx.set_source_rgb(0x14 / 255, 0x19 / 255, 0x31 / 255)
    ctx.fill()
    if kind == "bars":
        heights = [0.35, 0.55, 0.42, 0.8, 0.62]
        bw = r * 0.18
        x0 = cx - 2.5 * bw - 2 * bw * 0.4
        base = cy + r * 0.45
        for i, h in enumerate(heights):
            x = x0 + i * bw * 1.4
            ctx.rectangle(x, base - h * r, bw, h * r)
            ctx.set_source_rgba(*ACCENT, 0.55 + 0.1 * i)
            ctx.fill()
    else:
        pts = [(-0.45, 0.25, 0.13), (0.0, -0.35, 0.2), (0.45, 0.3, 0.28)]
        ctx.set_line_width(5)
        ctx.set_source_rgba(*SOFT, 0.6)
        for i in range(len(pts)):
            for j in range(i + 1, len(pts)):
                ctx.move_to(cx + pts[i][0] * r, cy + pts[i][1] * r)
                ctx.line_to(cx + pts[j][0] * r, cy + pts[j][1] * r)
        ctx.stroke()
        for x, y, s in pts:
            ctx.arc(cx + x * r, cy + y * r, s * r, 0, 2 * math.pi)
            ctx.set_source_rgb(*ACCENT)
            ctx.fill()
    ctx.restore()


def text(ctx, s, x, y, size, rgb, weight=cairo.FONT_WEIGHT_BOLD, alpha=1.0):
    ctx.select_font_face(FONT, cairo.FONT_SLANT_NORMAL, weight)
    ctx.set_font_size(size)
    ctx.move_to(x, y)
    ctx.set_source_rgba(*rgb, alpha)
    ctx.show_text(s)
    return ctx.text_extents(s)


def cover(slug, label, lines, visual):
    surf = cairo.ImageSurface(cairo.FORMAT_RGB24, W, H)
    ctx = cairo.Context(surf)
    ctx.set_source_rgb(*BG)
    ctx.paint()
    glow(ctx, 120, 80, 620, 0.45)
    glow(ctx, 960, 620, 520, 0.30)
    # thin frame line
    ctx.set_source_rgba(*SOFT, 0.12)
    ctx.set_line_width(2)
    ctx.rectangle(36, 36, W - 72, H - 72)
    ctx.stroke()
    # label chip
    ctx.select_font_face(FONT, cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD)
    ctx.set_font_size(26)
    ext = ctx.text_extents(label.upper())
    ctx.rectangle(90, 120, ext[4] + 48, 52)
    ctx.set_source_rgba(*ACCENT, 0.28)
    ctx.fill()
    text(ctx, label.upper(), 114, 156, 26, TEXT)
    # topic
    y = 290
    for line in lines:
        text(ctx, line, 88, y, 74, TEXT)
        y += 88
    # wordmark
    e = text(ctx, "Veronica Pasqualin", 90, 585, 34, SOFT)
    text(ctx, ".", 90 + e[4] + 2, 585, 34, ACCENT)
    # visual
    cx, cy, r = 940, 338, 170
    glow(ctx, cx, cy, r + 120, 0.35)
    ctx.arc(cx, cy, r + 8, 0, 2 * math.pi)
    ctx.set_source_rgb(*ACCENT)
    ctx.fill()
    if visual.startswith("glyph:"):
        glyph(ctx, visual[6:], cx, cy, r)
    else:
        portrait(ctx, visual, cx, cy, r)
    out = ROOT / "images" / "diario" / f"cover-{slug}.jpg"
    out.parent.mkdir(parents=True, exist_ok=True)
    buf = io.BytesIO()
    surf.write_to_png(buf)
    buf.seek(0)
    Image.open(buf).convert("RGB").save(out, "JPEG", quality=84, optimize=False, progressive=True)
    return out


if __name__ == "__main__":
    for slug, (label, lines, visual) in COVERS.items():
        print(cover(slug, label, lines, visual).relative_to(ROOT))
