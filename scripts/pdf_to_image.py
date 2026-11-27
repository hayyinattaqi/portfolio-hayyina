"""
Render the résumé PDF's first page to the image the folded-letter viewer shows.

  pip install pymupdf pillow
  python scripts/pdf_to_image.py public/resume.pdf

Writes public/resume/page-1.jpg (and prints the page size, so the viewer's aspect ratio can be checked).
Run it again whenever the CV changes.
"""
import argparse
import io
import os
import sys

import fitz  # pymupdf
from PIL import Image


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("pdf")
    ap.add_argument("--out", default="public/resume/page-1.jpg")
    ap.add_argument("--width", type=int, default=1600, help="output width in px")
    a = ap.parse_args()

    doc = fitz.open(a.pdf)
    if not doc.page_count:
        sys.exit("empty PDF")
    page = doc[0]
    zoom = a.width / page.rect.width
    pix = page.get_pixmap(matrix=fitz.Matrix(zoom, zoom), alpha=False)
    img = Image.open(io.BytesIO(pix.tobytes("png"))).convert("RGB")
    os.makedirs(os.path.dirname(a.out), exist_ok=True)
    img.save(a.out, "JPEG", quality=88, optimize=True, progressive=True)
    print(f"page size {page.rect.width:.0f}x{page.rect.height:.0f}pt -> {img.width}x{img.height}px, "
          f"{os.path.getsize(a.out) // 1024} KB -> {a.out} ({doc.page_count} page(s) in PDF)")


if __name__ == "__main__":
    main()
