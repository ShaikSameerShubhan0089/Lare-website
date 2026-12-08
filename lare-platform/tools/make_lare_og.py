"""
Generate the neutral LARE social card for the product pages.

    pip install Pillow
    python tools/make_lare_og.py

Reads      frontend/public/lare-mark.png       mark only
Writes     frontend/public/og-image-lare.png   1200x630, used by /products/*

The product pages deliberately do not say which group company owns or provides
each product, so this card carries only the mark and the word "LARE". It names
neither Lare Consulting and Technologies nor LARE Cloud Solutions.

Shares its palette, fonts and helpers with make_group_og.py.
"""

from PIL import Image, ImageDraw

from make_group_og import GOLD, H, NAVY_900, PAPER, PUB, ROOT, W, font, tracked


def main() -> None:
    card = Image.new("RGB", (W, H), PAPER)
    draw = ImageDraw.Draw(card)

    mark = Image.open(PUB / "lare-mark.png").convert("RGBA")
    mark_h = 330
    mark = mark.resize((round(mark.width * mark_h / mark.height), mark_h), Image.LANCZOS)

    big = font("bold", 150)
    word_w = sum(draw.textlength(ch, font=big) for ch in "LARE") + 3 * 26
    gap = 80
    total = mark.width + gap + word_w
    mx = round((W - total) / 2)
    card.paste(mark, (mx, (H - mark_h) // 2), mark)

    tx = mx + mark.width + gap
    tracked(draw, (tx, 190), "LARE", big, NAVY_900, 26)
    draw.rectangle((tx + 6, 400, tx + 96, 405), fill=GOLD)

    out = PUB / "og-image-lare.png"
    card.save(out, optimize=True)
    print(f"wrote {out.relative_to(ROOT)}  {card.size[0]}x{card.size[1]}")


if __name__ == "__main__":
    main()
