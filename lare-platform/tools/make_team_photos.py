"""
Normalise the team photographs into one consistent set.

    pip install Pillow
    python tools/make_team_photos.py

Reads  frontend/pics/*            the originals as supplied
Writes frontend/public/team/*.jpg 4:5 portraits, 640x800, quality 86

Why this exists
---------------
The five sources are wildly inconsistent: three studio headshots at three
different aspect ratios (0.85, 0.77, 0.66) and two square GitHub avatars. Dropped
into a grid as-is they would each crop differently and the row would look ragged.

Everything is cropped to a single 4:5 frame. Where height has to be removed the
crop is biased toward the top, because in all three studio shots the face sits
above centre — a naive centre crop takes the forehead off.

JPEG rather than PNG: these are photographs, and it is roughly a 6x saving.
"""

from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "frontend" / "pics"
OUT = ROOT / "frontend" / "public" / "team"

TARGET_W, TARGET_H = 640, 800
TARGET_ASPECT = TARGET_W / TARGET_H  # 0.8

# (source filename, output slug, top bias 0..1 used only when cropping height)
PEOPLE = [
    ("CEO.png", "shiva-naga-teja", 0.04),
    ("Advisory member 1.png", "sumanth-k", 0.02),
    ("Advisory member to.png", "srikanth-k", 0.02),
    ("sameer-shaik.png", "sameer-shaik", 0.10),
    ("babu-shaik.png", "babu-shaik", 0.10),
    ("CFO.png", "ramesh-muttineni", 0.33),
]


def crop_to_aspect(im: Image.Image, top_bias: float) -> Image.Image:
    w, h = im.size
    aspect = w / h

    if aspect > TARGET_ASPECT:
        # Too wide — take width off both sides, keeping the subject centred.
        new_w = round(h * TARGET_ASPECT)
        x = (w - new_w) // 2
        box = (x, 0, x + new_w, h)
    else:
        # Too tall — take height off, biased toward the top so faces survive.
        new_h = round(w / TARGET_ASPECT)
        excess = h - new_h
        y = round(excess * top_bias)
        box = (0, y, w, y + new_h)

    return im.crop(box)


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)

    for filename, slug, bias in PEOPLE:
        path = SRC / filename
        if not path.exists():
            print(f"  MISSING  {filename}")
            continue

        im = Image.open(path)
        # Honour any EXIF rotation before measuring, or a phone photo crops sideways.
        im = ImageOps.exif_transpose(im).convert("RGB")

        before = im.size
        im = crop_to_aspect(im, bias)
        im = im.resize((TARGET_W, TARGET_H), Image.LANCZOS)

        dest = OUT / f"{slug}.jpg"
        im.save(dest, "JPEG", quality=86, optimize=True, progressive=True)

        kb = dest.stat().st_size // 1024
        print(f"  {slug:<18} {before[0]}x{before[1]:<6} -> {TARGET_W}x{TARGET_H}  {kb:>4} kB")


if __name__ == "__main__":
    main()
