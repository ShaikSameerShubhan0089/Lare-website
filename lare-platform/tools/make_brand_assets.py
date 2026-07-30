"""
Generate the site's brand assets from the source logos.

    pip install Pillow
    python tools/make_brand_assets.py

Reads      frontend/logos/logo.png   full lockup (mark + "LARE / CLOUD SOLUTIONS")
           frontend/logos/icon.png   mark only

Writes     frontend/public/lare-logo.png   transparent lockup, in-page use
           frontend/public/lare-mark.png   transparent mark, navbar
           frontend/app/icon.png           512px favicon (Next picks this up by name)
           frontend/app/apple-icon.png     180px apple-touch-icon
           frontend/public/og-image.png    1200x630 social card

Re-run this whenever the source logos change, then check the trimmed dimensions it
prints against the intrinsic width/height props in components/ui/Logo.tsx.

Background removal
------------------
Both sources arrive as opaque navy artwork on a near-white field. Note that
`icon.png` is RGBA yet 100% opaque, so image mode alone is not a reliable signal —
hence `has_real_transparency`.

Removal is a flood fill inward from the four corners, not a global colour key.
Keying on "near white" would punch holes through the light highlights inside the
artwork; flood fill only removes background actually connected to the outside edge,
and stops cleanly at the baked-in drop shadow instead of scrubbing it away.
"""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "frontend" / "logos"
PUB = ROOT / "frontend" / "public"
APP = ROOT / "frontend" / "app"

PAPER = (250, 248, 244)     # --paper, light theme
SENTINEL = (255, 0, 255)    # absent from this navy/gold palette
BG_THRESHOLD = 18           # source background noise measures about +/-2


def has_real_transparency(im: Image.Image) -> bool:
    """
    An RGBA *mode* proves nothing: a file can carry a fully opaque alpha channel.
    Only trust the alpha if it actually contains a transparent pixel.
    """
    if im.mode not in ("RGBA", "LA") and "transparency" not in im.info:
        return False
    return im.convert("RGBA").getchannel("A").getextrema()[0] < 250


def load_transparent(path: Path, thresh: int = BG_THRESHOLD) -> Image.Image:
    """Return the artwork on a transparent background, trimmed to its bounding box."""
    im = Image.open(path)

    if has_real_transparency(im):
        rgba = im.convert("RGBA")
    else:
        # Flatten onto white first, so a bogus alpha channel cannot composite the
        # artwork onto black before we cut it.
        flat = Image.new("RGB", im.size, (255, 255, 255))
        src = im.convert("RGBA")
        flat.paste(src, mask=src.getchannel("A"))

        w, h = flat.size
        for corner in ((0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)):
            ImageDraw.floodfill(flat, corner, SENTINEL, thresh=thresh)

        rgba = flat.convert("RGBA")
        rgba.putdata(
            [(0, 0, 0, 0) if p[:3] == SENTINEL else p for p in rgba.getdata()]
        )

        # Flood fill leaves a hard 1px edge against the original anti-aliasing.
        r, g, b, a = rgba.split()
        rgba = Image.merge("RGBA", (r, g, b, a.filter(ImageFilter.GaussianBlur(0.6))))

    return rgba.crop(rgba.getbbox())


def fit(im: Image.Image, box: int) -> Image.Image:
    out = im.copy()
    out.thumbnail((box, box), Image.LANCZOS)
    return out


def on_plate(mark: Image.Image, size: int, pad_ratio: float = 0.12) -> Image.Image:
    """
    Centre the mark on an opaque paper square.

    The mark is dark navy. Left transparent it vanishes against a dark browser tab
    strip, so the favicon keeps a light plate and stays legible in either theme.
    """
    plate = Image.new("RGBA", (size, size), PAPER + (255,))
    inner = int(size * (1 - pad_ratio * 2))
    m = fit(mark, inner)
    plate.paste(m, ((size - m.width) // 2, (size - m.height) // 2), m)
    return plate


def main() -> None:
    full = load_transparent(SRC / "logo.png")
    mark = load_transparent(SRC / "icon.png")

    print(f"trimmed lockup : {full.size}  aspect {full.width / full.height:.2f}")
    print(f"trimmed mark   : {mark.size}  aspect {mark.width / mark.height:.2f}")
    print("  -> check these against the width/height props in components/ui/Logo.tsx\n")

    fit(full, 1000).save(PUB / "lare-logo.png", optimize=True)
    fit(mark, 600).save(PUB / "lare-mark.png", optimize=True)
    on_plate(mark, 512).save(APP / "icon.png", optimize=True)
    on_plate(mark, 180).save(APP / "apple-icon.png", optimize=True)

    og = Image.new("RGBA", (1200, 630), PAPER + (255,))
    lock = fit(full, 470)
    og.paste(lock, ((1200 - lock.width) // 2, (630 - lock.height) // 2), lock)
    og.convert("RGB").save(PUB / "og-image.png", optimize=True)

    for p in (
        PUB / "lare-logo.png",
        PUB / "lare-mark.png",
        APP / "icon.png",
        APP / "apple-icon.png",
        PUB / "og-image.png",
    ):
        im = Image.open(p)
        rel = p.relative_to(ROOT).as_posix()
        print(f"  {rel:<32} {im.size[0]:>4}x{im.size[1]:<5} {p.stat().st_size // 1024:>4} kB")


if __name__ == "__main__":
    main()
