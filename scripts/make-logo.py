"""Draws the site's logo with the game's own branding script (Tools/make_branding.py): the cube
and the pixel lettering of the game's logo, with the name Cubicforge ("CUBIC" in steel, "FORGE" in
fire). Pure Python, no packages:

    python scripts/make-logo.py [path to cubeforge_unreal]

Output: public/brand/logo.png (horizontal logo, 4x).
"""
import os
import sys

SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GAME = sys.argv[1] if len(sys.argv) > 1 else os.path.join(SITE, "..", "cubeforge_unreal")
sys.path.insert(0, os.path.join(GAME, "Tools"))
import make_branding as mb  # noqa: E402

NAME, STEEL_LETTERS = "CUBICFORGE", 5

word = mb.make_wordmark(NAME, STEEL_LETTERS)
cube = mb.Canvas(48, 60)
mb.draw_cube(cube, 3, 13)
mb.draw_sparks(cube, 3, 13)
logo = mb.Canvas(cube.w + word.w + 10, cube.h + 4)
logo.paste(cube, 2, 2)
logo.paste(word, cube.w + 6, 2 + (cube.h + 8 - word.h) // 2)
out = os.path.join(SITE, "public", "brand", "logo.png")
logo.scaled(4).save(out)
print("logo written:", out, logo.w * 4, "x", logo.h * 4)
