"""
Turn a cut-out image on white (e.g. the lily) into colored ASCII for the About chapter.

  pip install opencv-python-headless numpy
  python scripts/image_to_ascii_color.py raw/lily.jpg --out public/ascii/lily.json

Output JSON:
  cols, rows   grid size
  cx, cy       bloom origin (0..1), auto-detected from the yellow-green stamens
  chars        rows joined by "\n" (space = empty)
  palette      list of hex colors
  colors       one palette index per cell, as a char from ALPHABET (same layout as chars, no newlines)
"""
import argparse
import json
import os
import sys

import cv2
import numpy as np

RAMP = " .:-=+*#%@"
ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("image")
    ap.add_argument("--out", default="public/ascii/lily.json")
    ap.add_argument("--cols", type=int, default=88)
    ap.add_argument("--colors", type=int, default=24, help="palette size (≤ 62)")
    ap.add_argument("--bg", type=int, default=238, help="min channel above which a pixel is white background")
    ap.add_argument("--origin", default="", help="bloom origin as x,y fractions, e.g. 0.58,0.5 (default: auto)")
    a = ap.parse_args()

    img = cv2.imread(a.image, cv2.IMREAD_COLOR)
    if img is None:
        sys.exit(f"could not read {a.image}")
    h, w = img.shape[:2]
    rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB).astype(np.float32)
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV).astype(np.float32)

    # foreground = not (bright AND unsaturated)
    fg = ~((rgb.min(axis=2) > a.bg) | ((hsv[..., 2] > 225) & (hsv[..., 1] < 22)))
    fg = cv2.morphologyEx(fg.astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)).astype(bool)

    # bloom origin: centroid of yellow/green stamen pixels, else the foreground centroid
    hue, sat = hsv[..., 0], hsv[..., 1]
    stamen = fg & (hue > 18) & (hue < 45) & (sat > 70)
    ys, xs = np.nonzero(stamen if stamen.sum() > 200 else fg)
    cx, cy = float(xs.mean() / w), float(ys.mean() / h)
    if a.origin:
        cx, cy = (float(v) for v in a.origin.split(","))

    cols = a.cols
    rows = int(round(cols * 0.6 * h / w))
    cell_w, cell_h = w / cols, h / rows

    cells, cover = [], np.zeros((rows, cols), np.float32)
    avg = np.zeros((rows, cols, 3), np.float32)
    for r in range(rows):
        for c in range(cols):
            y0, y1 = int(r * cell_h), max(int((r + 1) * cell_h), int(r * cell_h) + 1)
            x0, x1 = int(c * cell_w), max(int((c + 1) * cell_w), int(c * cell_w) + 1)
            m = fg[y0:y1, x0:x1]
            cover[r, c] = m.mean()
            if m.any():
                avg[r, c] = rgb[y0:y1, x0:x1][m].mean(axis=0)

    # glyph density from luminance, ranked within the subject so petals keep their texture
    lum = (0.2126 * avg[..., 0] + 0.7152 * avg[..., 1] + 0.0722 * avg[..., 2]) / 255
    inside = cover > 0.35
    order = lum[inside].argsort().argsort() / max(1, inside.sum() - 1)  # 0 = darkest
    dens = np.zeros_like(lum)
    dens[inside] = 1 - order

    # legible on white: deepen light tints a little, keep hue
    col = avg.copy()
    light = lum > 0.5
    col[light] = col[light] * (0.5 / lum[light])[:, None]

    mask = cover > 0.35
    samples = col[mask].reshape(-1, 3)
    k = min(a.colors, len(ALPHABET), max(1, len(samples)))
    crit = (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 40, 0.5)
    _, labels, centers = cv2.kmeans(samples.astype(np.float32), k, None, crit, 4, cv2.KMEANS_PP_CENTERS)
    lab = np.zeros((rows, cols), np.int32)
    lab[mask] = labels.ravel()

    chars, colors = [], []
    for r in range(rows):
        line = ""
        for c in range(cols):
            if mask[r, c]:
                edge = cover[r, c] < 0.7
                i = 2 if edge else 3 + min(6, int(dens[r, c] ** 0.85 * 7))
                line += RAMP[i]
                colors.append(ALPHABET[lab[r, c]])
            else:
                line += " "
                colors.append("0")
        chars.append(line)

    palette = ["#%02x%02x%02x" % tuple(int(v) for v in np.clip(cc, 0, 255)) for cc in centers]
    os.makedirs(os.path.dirname(a.out) or ".", exist_ok=True)
    with open(a.out, "w", encoding="utf-8") as f:
        json.dump({"cols": cols, "rows": rows, "cx": round(cx, 4), "cy": round(cy, 4),
                   "chars": "\n".join(chars), "palette": palette, "colors": "".join(colors)}, f)
    print(f"wrote {a.out}: {cols}x{rows}, {int(mask.sum())} glyphs, {k} colors, origin=({cx:.2f},{cy:.2f}), "
          f"{os.path.getsize(a.out) // 1024} KB")
    print("\n".join(chars))


if __name__ == "__main__":
    main()
