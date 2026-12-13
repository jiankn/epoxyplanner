"""Offline video QA. Run with Python 3, Pillow and either ffmpeg or imageio-ffmpeg.

Example: python scripts/audit-lessons.py --sheets /tmp/review river ratio
Writes only optional contact sheets. Exit status 1 means a technical check failed.
The sheets and script/worksheet arithmetic still require editorial review.
"""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys

from PIL import Image, ImageChops, ImageStat


ROOT = Path(__file__).resolve().parents[1]
MEDIA = ROOT / "src/assets/lessons"
SCRIPT = json.loads((ROOT / "src/data/lessons.json").read_text(encoding="utf-8"))
FFMPEG = shutil.which("ffmpeg")
if not FFMPEG:
    import imageio_ffmpeg
    FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()


def check(key, sheets):
    source = MEDIA / f"{key}.mp4"
    poster = MEDIA / f"{key}.webp"
    failures = []
    notes = []
    # Output one counts every decoded frame. Output two keeps 2 samples/second
    # at an inline phone width to examine captions and shot transitions.
    width, height = 352, 198
    process = subprocess.run([
        FFMPEG, "-nostdin", "-y", "-hide_banner", "-xerror",
        "-threads", "2", "-filter_threads", "1", "-i", str(source),
        "-map", "0:v:0", "-fps_mode", "passthrough", "-f", "null", os.devnull,
        "-map", "0:v:0", "-vf", f"fps=2,scale={width}:{height}:flags=lanczos",
        "-pix_fmt", "rgb24", "-f", "rawvideo", "pipe:1"
    ], capture_output=True)
    log = process.stderr.decode("utf-8", "replace")
    if process.returncode:
        raise RuntimeError(log[-600:])
    stream = next(line for line in log.splitlines() if "Video:" in line)
    cols, rows = map(int, re.search(r"\b(\d{2,})x(\d{2,})\b", stream).groups())
    fps = float(re.search(r"([\d.]+) fps", stream)[1])
    clock = re.search(r"Duration: (\d+):(\d+):([\d.]+)", log)
    seconds = int(clock[1]) * 3600 + int(clock[2]) * 60 + float(clock[3])
    count = int(re.findall(r"frame=\s*(\d+)", log)[-1])
    binary = source.read_bytes()
    if "Video: h264 " not in stream or "yuv420p" not in stream:
        failures.append("expected H.264 4:2:0")
    if cols < 1920 or rows < 1080 or cols * 9 != rows * 16:
        failures.append("expected 1080p or better in 16:9")
    if fps != 30 or abs(count - seconds * fps) > 1:
        failures.append("expected 30 fps with complete decode")
    if not 30 <= seconds <= 60:
        failures.append("duration outside 30–60 s")
    if not 0 < binary.find(b"moov") < binary.find(b"mdat"):
        failures.append("MP4 missing fast start")
    if len(binary) > 6_000_000:
        notes.append("above 6 MB target")
    with Image.open(poster) as thumb:
        thumb.load()
        if thumb.format != "WEBP" or thumb.width * 9 != thumb.height * 16:
            failures.append("expected 16:9 WebP cover")
        poster_size = thumb.size
        poster_thumb = thumb.convert("RGB").resize((width, height), Image.Resampling.LANCZOS)
    parts = SCRIPT[key][1:]
    if not parts or not all(len(step.split("|")) == 2 and all(step.split("|")) for step in parts):
        failures.append("incomplete written steps")
    frame_size = width * height * 3
    frames = [Image.frombytes("RGB", (width, height), process.stdout[i:i+frame_size])
              for i in range(0, len(process.stdout), frame_size)]
    if abs(len(frames) - seconds*2) > 1:
        failures.append("sample count does not match duration")
    sheet = Image.new("RGB", (width * 3, height * len(parts)), "#eee")
    changes = []
    for index in range(len(parts)):
        section = frames[index*len(frames)//len(parts):(index+1)*len(frames)//len(parts)]
        for col, offset in enumerate((0.12, 0.48, 0.87)):
            sheet.paste(section[int(len(section)*offset)], (col*width, index*height))
        # Ignore top/bottom labels. These are diagnostics only, not a score.
        mids = [im.crop((0, 35, width, 150)).convert("L") for im in section]
        diffs = [ImageStat.Stat(ImageChops.difference(a, b)).mean[0] for a, b in zip(mids, mids[1:])]
        changes.append(round(max(diffs), 1))
        if max(diffs) < 0.5:
            notes.append(f"check still scene {index+1}")
    if sheets:
        sheets.mkdir(parents=True, exist_ok=True)
        sheet.save(sheets / f"{key}.png")
        poster_thumb.save(sheets / f"{key}-cover.png")
    return dict(lesson=key, pixels=[cols, rows], fps=fps, seconds=seconds, decoded=count,
                bytes=len(binary), sha256=hashlib.sha256(binary).hexdigest(),
                poster=poster_size, poster_bytes=poster.stat().st_size,
                peak_changes=changes, notes=notes, failures=failures)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--sheets", type=Path)
    parser.add_argument("keys", nargs="*")
    args = parser.parse_args()
    failed = False
    for key in args.keys or SCRIPT.keys():
        if key not in SCRIPT:
            parser.error("Unknown lesson: " + key)
        try:
            record = check(key, args.sheets)
        except (OSError, RuntimeError, ValueError, StopIteration, IndexError, TypeError) as exc:
            record = dict(lesson=key, failures=[str(exc)])
        print(json.dumps(record, ensure_ascii=True), flush=True)
        failed |= bool(record["failures"])
    sys.exit(int(failed))


if __name__ == "__main__":
    main()
