"""Render a 1200 × 630 sharing card from approved artwork with Pillow."""

import argparse
from pathlib import Path
import textwrap

from PIL import Image, ImageDraw, ImageFont, ImageOps


DEFAULT_FONT_DIR = Path("/System/Library/Fonts/Supplemental")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("photo", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--title", default="Rainy Day Fund")
    parser.add_argument("--subtitle", default="Alternative rock · College Station, Texas")
    parser.add_argument("--body-font", type=Path, default=DEFAULT_FONT_DIR / "Georgia.ttf")
    parser.add_argument("--title-font", type=Path, default=DEFAULT_FONT_DIR / "Georgia Bold Italic.ttf")
    args = parser.parse_args()

    card = Image.new("RGB", (1200, 630), "#111416")
    with Image.open(args.photo) as source:
        photo = ImageOps.fit(
            ImageOps.exif_transpose(source).convert("RGB"),
            (575, 630),
            method=Image.Resampling.LANCZOS,
            centering=(0.5, 0.95),
        )
    card.paste(photo, (625, 0))

    draw = ImageDraw.Draw(card)
    draw.rectangle((0, 0, 624, 6), fill="#647784")
    draw.rectangle((624, 0, 625, 629), fill="#647784")
    title = textwrap.fill(args.title, width=13, break_long_words=False, break_on_hyphens=False)
    for font_size in range(95, 35, -3):
        title_font = ImageFont.truetype(str(args.title_font), font_size)
        bounds = draw.multiline_textbbox((0, 0), title, font=title_font, spacing=-5)
        if bounds[2] <= 500 and bounds[3] - bounds[1] <= 430:
            break
    else:
        parser.error("Use a shorter title for the share card.")

    title_height = bounds[3] - bounds[1]
    top = (card.height - title_height - 65) // 2
    if top < 30:
        parser.error("Use a shorter title for the share card.")
    draw.multiline_text((58, top - bounds[1]), title, fill="#f2e8d7", font=title_font, spacing=-5)
    subtitle_font = ImageFont.truetype(str(args.body_font), 23)
    if draw.textlength(args.subtitle, font=subtitle_font) > 510:
        parser.error("Use a shorter subtitle for the share card.")
    draw.text((61, top + title_height + 26), args.subtitle, fill="#c2d1dc", font=subtitle_font)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    card.save(args.output, quality=89, optimize=True)


if __name__ == "__main__":
    main()
