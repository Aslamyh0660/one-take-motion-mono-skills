#!/usr/bin/env python3
"""accent_from_thumb.py · derive the film's ONE accent colour from its thumbnail.
Usage: python tools/accent_from_thumb.py thumbnail.jpg  ->  prints e.g. #FF4F00
Picks the most 'punchy' colour: high saturation and brightness, weighted by how much area it covers.
Write the result into template/src/style.ts (ACCENT) and at the top of the world sheet."""
import sys, colorsys
from PIL import Image

img = Image.open(sys.argv[1]).convert('RGB').resize((160, 90))
bins = {}
for r, g, b in (img.get_flattened_data() if hasattr(img, "get_flattened_data") else img.getdata()):
    h, s, v = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
    if s < 0.45 or v < 0.35:  # skip greys, paper, ink
        continue
    key = (int(h * 36), int(s * 4), int(v * 4))
    w = s * s * v
    acc = bins.setdefault(key, [0.0, 0, 0, 0, 0])
    acc[0] += w; acc[1] += r; acc[2] += g; acc[3] += b; acc[4] += 1
if not bins:
    print('#FF4F00  (no saturated colour found; default signal orange)')
    sys.exit(0)
best = max(bins.values(), key=lambda a: a[0])
n = best[4]
r, g, b = best[1] / n, best[2] / n, best[3] / n
# push it to a clean, printable punch colour
h, s, v = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
r, g, b = colorsys.hsv_to_rgb(h, max(s, 0.85), max(v, 0.9))
print('#%02X%02X%02X' % (round(r * 255), round(g * 255), round(b * 255)))
