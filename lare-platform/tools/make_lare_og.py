"""
Generate the neutral LARE social card for the product pages.

    pip install Pillow
    python tools/make_lare_og.py

Writes     frontend/public/og-image-lare.png   1200x630, used by /products/*

The product pages deliberately do not say which group company owns or provides
each product. Each company has its own mark (the parent's "LS", the
subsidiary's peacock), so using either would imply an owner. This card is the
typeset word "LARE" with the gold rule, and no mark.

Shares its palette, fonts and helpers with make_group_og.py.
"""

from PIL import Image, ImageDraw

from make_group_og import GOLD, H, NAVY_900, PAPER, PUB, ROOT, W, font, tracked


def main() -> None:
    card = Image.new("RGB", (W, H), PAPER)
    draw = ImageDraw.Draw(card)

    big = font("bold", 190)
    tracking = 34
    word_w = sum(draw.textlength(ch, font=big) for ch in "LARE") + 3 * tracking
    top, bottom = draw.textbbox((0, 0), "LARE", font=big)[1::2]
    x = round((W - word_w) / 2)
    y = round((H - (bottom - top)) / 2 - top - 30)
    tracked(draw, (x, y), "LARE", big, NAVY_900, tracking)
    rule_y = y + bottom + 48
    draw.rectangle((W // 2 - 60, rule_y, W // 2 + 60, rule_y + 6), fill=GOLD)

    out = PUB / "og-image-lare.png"
    card.save(out, optimize=True)
    print(f"wrote {out.relative_to(ROOT)}  {card.size[0]}x{card.size[1]}")


if __name__ == "__main__":
    main()
