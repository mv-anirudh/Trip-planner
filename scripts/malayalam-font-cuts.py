"""Make fixed-weight cuts of Noto Sans Malayalam for the site.

Google serves Noto Sans Malayalam as one variable file (~89 KB) with every
weight from 100 to 900. The site only uses 400, 700 and 800, and a fixed cut
is ~24 KB, so the hero title can paint after a quarter of the download.
Every glyph is kept, so new trip text still renders.

Usage (needs fonttools and brotli):
    python scripts/malayalam-font-cuts.py path/to/NotoSansMalayalam-variable.woff2
Writes public/fonts/ml-400.woff2, ml-700.woff2 and ml-800.woff2.
Noto Sans Malayalam is under the SIL Open Font License 1.1.
"""
import sys
from pathlib import Path

from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

src = sys.argv[1]
out = Path(__file__).resolve().parent.parent / "public" / "fonts"
out.mkdir(parents=True, exist_ok=True)
for weight in (400, 700, 800):
    font = instancer.instantiateVariableFont(TTFont(src), {"wght": weight}, updateFontNames=True)
    font.flavor = "woff2"
    path = out / f"ml-{weight}.woff2"
    font.save(path)
    print(path.name, path.stat().st_size // 1024, "KB")
