#!/usr/bin/env python3
"""
Generate all Android launcher icons (legacy, round, and adaptive foreground),
adaptive icon XML descriptors, and splash screens for Capacitor Android builds
from the official Picture Perfect logo.
"""

from pathlib import Path
import sys
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
RES_DIR = ROOT / "android" / "app" / "src" / "main" / "res"

SOURCE_CANDIDATES = [
    ROOT / "public" / "assets" / "aistudio" / "image_fbf08c34.png",
    ROOT / "public" / "pwa-512x512.png",
]

LEGACY_SIZES = {
    "mipmap-mdpi": 48,
    "mipmap-hdpi": 72,
    "mipmap-xhdpi": 96,
    "mipmap-xxhdpi": 144,
    "mipmap-xxxhdpi": 192,
}

ADAPTIVE_FG_SIZES = {
    "mipmap-mdpi": 108,
    "mipmap-hdpi": 162,
    "mipmap-xhdpi": 216,
    "mipmap-xxhdpi": 324,
    "mipmap-xxxhdpi": 432,
}

ADAPTIVE_XML = """<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/ic_launcher_background" />
    <foreground android:drawable="@mipmap/ic_launcher_foreground" />
</adaptive-icon>
"""

BG_COLOR_XML = """<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="ic_launcher_background">#FFFFFF</color>
</resources>
"""


def find_source_logo() -> Path:
    for candidate in SOURCE_CANDIDATES:
        if candidate.is_file():
            return candidate
    raise FileNotFoundError(
        f"No logo source image found. Checked: {[str(p) for p in SOURCE_CANDIDATES]}"
    )


def make_square_icon(src: Image.Image, size: int, scale: float = 0.94, bg=(255, 255, 255, 255)) -> Image.Image:
    canvas = Image.new("RGBA", (size, size), bg)
    inner = max(1, int(round(size * scale)))
    resized = src.resize((inner, inner), Image.Resampling.LANCZOS)
    offset = (size - inner) // 2
    canvas.alpha_composite(resized, (offset, offset))
    return canvas


def make_round_icon(src: Image.Image, size: int) -> Image.Image:
    square = make_square_icon(src, size, scale=0.92, bg=(255, 255, 255, 255))
    mask = Image.new("L", (size, size), 0)
    draw = ImageDraw.Draw(mask)
    draw.ellipse((0, 0, size - 1, size - 1), fill=255)
    out = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    out.paste(square, (0, 0), mask)
    return out


def make_adaptive_foreground(src: Image.Image, size: int) -> Image.Image:
    # Android adaptive icon safe zone is the inner 66dp of a 108dp canvas (~61%–66%).
    # Scaling the logo to 66% ensures zero clipping on circle, squircle, or rounded-square masks.
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    inner = max(1, int(round(size * 0.66)))
    resized = src.resize((inner, inner), Image.Resampling.LANCZOS)
    offset = (size - inner) // 2
    canvas.alpha_composite(resized, (offset, offset))
    return canvas


def make_splash_image(src: Image.Image, width: int, height: int) -> Image.Image:
    canvas = Image.new("RGBA", (width, height), (239, 247, 252, 255))  # #EFF7FC sky tint
    logo_size = max(1, int(round(min(width, height) * 0.44)))
    resized = src.resize((logo_size, logo_size), Image.Resampling.LANCZOS)
    x = (width - logo_size) // 2
    y = (height - logo_size) // 2
    canvas.alpha_composite(resized, (x, y))
    return canvas.convert("RGB")


def main() -> int:
    if not RES_DIR.is_dir():
        print(f"ERROR: Android res directory not found at {RES_DIR}", file=sys.stderr)
        return 1

    logo_path = find_source_logo()
    print(f"Using logo source: {logo_path}")
    src = Image.open(logo_path).convert("RGBA")

    # 1. Remove any conflicting Capacitor default vector launcher drawables
    for xml_name in ("ic_launcher_foreground.xml", "ic_launcher_background.xml"):
        for match in RES_DIR.glob(f"drawable*/{xml_name}"):
            match.unlink()
            print(f"Removed conflicting drawable: {match.relative_to(ROOT)}")

    # 2. Write all density mipmaps (legacy, round, and adaptive foreground)
    for folder, size in LEGACY_SIZES.items():
        target_dir = RES_DIR / folder
        target_dir.mkdir(parents=True, exist_ok=True)

        fg_size = ADAPTIVE_FG_SIZES[folder]
        make_square_icon(src, size).save(target_dir / "ic_launcher.png", "PNG")
        make_round_icon(src, size).save(target_dir / "ic_launcher_round.png", "PNG")
        make_adaptive_foreground(src, fg_size).save(target_dir / "ic_launcher_foreground.png", "PNG")
        print(f"Generated {folder}: ic_launcher ({size}px), ic_launcher_round ({size}px), ic_launcher_foreground ({fg_size}px)")

    # 3. Write adaptive icon XMLs (Android 8+) and background color resource
    anydpi_dir = RES_DIR / "mipmap-anydpi-v26"
    anydpi_dir.mkdir(parents=True, exist_ok=True)
    (anydpi_dir / "ic_launcher.xml").write_text(ADAPTIVE_XML, encoding="utf-8")
    (anydpi_dir / "ic_launcher_round.xml").write_text(ADAPTIVE_XML, encoding="utf-8")

    values_dir = RES_DIR / "values"
    values_dir.mkdir(parents=True, exist_ok=True)
    (values_dir / "ic_launcher_background.xml").write_text(BG_COLOR_XML, encoding="utf-8")
    print("Updated mipmap-anydpi-v26 adaptive icon XMLs and white background color.")

    # 4. Replace every Capacitor default splash.png preserving its exact dimensions
    splash_count = 0
    for splash_file in RES_DIR.glob("drawable*/splash.png"):
        with Image.open(splash_file) as existing:
            w, h = existing.size
        make_splash_image(src, w, h).save(splash_file, "PNG")
        splash_count += 1
    print(f"Replaced {splash_count} Android splash screen PNGs with Picture Perfect logo.")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
