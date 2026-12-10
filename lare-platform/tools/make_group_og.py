"""
Generate the group (parent company) social card.

    pip install Pillow
    python tools/make_group_og.py

Reads      frontend/public/lct-mark.png         the parent's "LS" mark (produced by make_brand_assets.py)
Writes     frontend/public/og-image-group.png   1200x630, used by `/` and as the site default

The existing og-image.png carries the "LARE / CLOUD SOLUTIONS" lockup, so it stays
with /cloud-solutions. This card uses the mark plus a typeset
"LARE / CONSULTING AND TECHNOLOGIES" — the same treatment as the header.

Fonts: the site's display face (Sora) is loaded from Google at runtime and is not
on disk, so this uses the first available bold sans from FONT_CANDIDATES.
"""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
PUB = ROOT / "frontend" / "public"

W, H = 1200, 630
PAPER = (250, 248, 244)
NAVY_900 = (10, 22, 51)
NAVY_600 = (27, 58, 107)
MUTED = (71, 89, 124)
GOLD = (245, 182, 13)

FONT_CANDIDATES = {
    "bold": [
        "C:/Windows/Fonts/segoeuib.ttf",
        "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    ],
    "regular": [
        "C:/Windows/Fonts/segoeui.ttf",
        "/System/Library/Fonts/Supplemental/Arial.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    ],
}


def font(kind: str, size: int) -> ImageFont.FreeTypeFont:
    for path in FONT_CANDIDATES[kind]:
        if Path(path).exists():
            return ImageFont.truetype(path, size)
    raise SystemExit(f"No {kind} font found; add one to FONT_CANDIDATES.")


def tracked(draw: ImageDraw.ImageDraw, xy, text, fnt, fill, tracking: float) -> int:
    """Draw text with letter-spacing; returns the end x."""
    x, y = xy
    for ch in text:
        draw.text((x, y), ch, font=fnt, fill=fill)
        x += draw.textlength(ch, font=fnt) + tracking
    return int(x - tracking)


def main() -> None:
    card = Image.new("RGB", (W, H), PAPER)
    draw = ImageDraw.Draw(card)

    mark = Image.open(PUB / "lct-mark.png").convert("RGBA")
    mark_h = 330
    mark = mark.resize((round(mark.width * mark_h / mark.height), mark_h), Image.LANCZOS)
    mx, my = 120, (H - mark_h) // 2
    card.paste(mark, (mx, my), mark)

    tx = mx + mark.width + 70
    big = font("bold", 132)
    small = font("bold", 30)
    line = font("regular", 30)

    tracked(draw, (tx, 150), "LARE", big, NAVY_900, 22)
    tracked(draw, (tx + 4, 318), "CONSULTING AND TECHNOLOGIES", small, NAVY_600, 6)
    draw.rectangle((tx + 4, 382, tx + 84, 386), fill=GOLD)
    draw.text((tx + 4, 410), "Software Development & Engineering", font=line, fill=MUTED)

    out = PUB / "og-image-group.png"
    card.save(out, optimize=True)
    print(f"wrote {out.relative_to(ROOT)}  {card.size[0]}x{card.size[1]}")


if __name__ == "__main__":
    main()
