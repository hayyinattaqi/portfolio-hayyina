"""
Convert your waving video into ASCII frames for the intro.

  pip install opencv-python numpy
  python scripts/video_to_ascii.py raw/wave.mp4

Output: public/ascii/wave.json  (the site picks it up automatically)

Tuning:
  --cols / --rows   grid size (keep cols ≈ 2.7 × rows for the 16:10 laptop screen)
  --fps             playback fps (12 feels "hand-made", 24 is smoother)
  --start / --end   trim in seconds
  --bg              brightness (0-255) above which a pixel counts as background → blank
  --contrast        >1 boosts contrast before mapping
  --invert          use if your background is darker than you
  --segment         path to a MediaPipe selfie segmentation .tflite: cut the person out
                    (use this when the wall is close to skin tone; --bg is then ignored)
                    pip install mediapipe; model: selfie_multiclass_256x256.tflite
  --zoom            >1 crops in toward the center (e.g. 1.2)
"""
import argparse
import json
import os
import sys

import cv2
import numpy as np

RAMP = " .:-=+*#%@"  # light → dense, must match src/lib/ascii.ts


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("--out", default="public/ascii/wave.json")
    ap.add_argument("--cols", type=int, default=108)
    ap.add_argument("--rows", type=int, default=40)
    ap.add_argument("--fps", type=float, default=12)
    ap.add_argument("--start", type=float, default=0)
    ap.add_argument("--end", type=float, default=0)
    ap.add_argument("--bg", type=int, default=225)
    ap.add_argument("--contrast", type=float, default=1.35)
    ap.add_argument("--zoom", type=float, default=1.0)
    ap.add_argument("--invert", action="store_true")
    ap.add_argument("--segment", default="")
    a = ap.parse_args()

    seg = None
    if a.segment:
        import mediapipe as mp
        from mediapipe.tasks import python as mpt
        from mediapipe.tasks.python import vision

        seg = vision.ImageSegmenter.create_from_options(
            vision.ImageSegmenterOptions(
                base_options=mpt.BaseOptions(model_asset_path=a.segment),
                running_mode=vision.RunningMode.IMAGE,
                output_category_mask=True,
            )
        )
    person_prev = None
    clahe = cv2.createCLAHE(clipLimit=2.2, tileGridSize=(8, 8))

    cap = cv2.VideoCapture(a.video)
    if not cap.isOpened():
        sys.exit(f"could not open {a.video}")
    src_fps = cap.get(cv2.CAP_PROP_FPS) or 30
    step = max(1, round(src_fps / a.fps))
    target_aspect = 1.6  # laptop screen 16:10

    frames, i = [], 0
    while True:
        ok, img = cap.read()
        if not ok:
            break
        t = i / src_fps
        i += 1
        if t < a.start or (a.end and t > a.end) or (i - 1) % step:
            continue

        h, w = img.shape[:2]
        # center-crop to 16:10, then optional zoom
        cw, ch = (w, int(w / target_aspect)) if w / h < target_aspect else (int(h * target_aspect), h)
        cw, ch = int(cw / a.zoom), int(ch / a.zoom)
        x0, y0 = (w - cw) // 2, (h - ch) // 2
        img = img[y0 : y0 + ch, x0 : x0 + cw]

        person = None
        if seg is not None:
            sw = 512
            rgb = cv2.cvtColor(cv2.resize(img, (sw, int(sw * img.shape[0] / img.shape[1]))), cv2.COLOR_BGR2RGB)
            res = seg.segment(mp.Image(image_format=mp.ImageFormat.SRGB, data=np.ascontiguousarray(rgb)))
            m = (res.category_mask.numpy_view() != 0).astype(np.float32)  # 0 = background
            m = cv2.resize(m, (a.cols, a.rows), interpolation=cv2.INTER_AREA)
            person_prev = m if person_prev is None else 0.45 * person_prev + 0.55 * m  # calm the edges
            person = person_prev > 0.5

        gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
        if seg is not None:
            gray = clahe.apply(gray)  # bring out face detail before downsampling
        gray = gray.astype(np.float32)
        if a.invert:
            gray = 255 - gray
        small = cv2.resize(gray, (a.cols, a.rows), interpolation=cv2.INTER_AREA)
        if person is not None and person.any():
            lo, hi = np.percentile(small[person], [3, 97])  # stretch the subject's own range
            small = np.clip((small - lo) / max(1.0, hi - lo) * 255, 0, 255)
        small = np.clip((small - 128) * a.contrast + 128, 0, 255)

        lines = []
        for r, row in enumerate(small):
            line = ""
            for c, v in enumerate(row):
                if person is not None:
                    if not person[r, c]:
                        line += " "
                        continue
                    density = 1 - v / 255
                    line += RAMP[max(1, min(len(RAMP) - 1, int(density * len(RAMP))))]
                elif v >= a.bg:
                    line += " "
                else:
                    density = 1 - v / 255  # darker pixel → denser glyph
                    line += RAMP[min(len(RAMP) - 1, int(density * len(RAMP)))]
            lines.append(line.rstrip().ljust(a.cols))
        frames.append("\n".join(lines))

    if not frames:
        sys.exit("no frames extracted — check --start/--end")
    os.makedirs(os.path.dirname(a.out), exist_ok=True)
    with open(a.out, "w", encoding="utf-8") as f:
        json.dump({"cols": a.cols, "rows": a.rows, "fps": a.fps, "frames": frames}, f)
    print(f"wrote {len(frames)} frames -> {a.out} ({os.path.getsize(a.out) // 1024} KB)")
    print("preview of first frame:\n")
    print(frames[0])


if __name__ == "__main__":
    main()
