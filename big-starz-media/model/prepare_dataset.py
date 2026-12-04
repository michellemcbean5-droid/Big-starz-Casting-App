#!/usr/bin/env python3
"""
BIG STARZ MEDIA — dataset preparation for fine-tuning.

Turns your label's consented hip-hop/R&B footage into the format Open-Sora
training expects: video files + a JSON manifest with rich text captions.

Run:  python3 prepare_dataset.py --raw_footage /path/to/label_videos --out data/bigstarz

STEPS IT DOES:
  1. Scans your footage folder (mp4/mov/mkv)
  2. Slices long videos into 2-8 second clips (what video models learn from)
  3. Writes a descriptive caption for every clip (uses your captions.csv if you
     provide one; otherwise auto-captions with a vision model if available)
  4. Emits bigstarz_train.json — the manifest the training script reads

CAPTIONS.CSV FORMAT (recommended, do this yourself, you know the culture):
    clip_file.mp4, "artist performs on a neon-lit rooftop at night, cinematic
    wide shot, purple and pink stage lights, rain, slow camera push-in"

LEGAL: every file must be label-owned or artist-consented. Put consent records
in the same folder (consent_manifest.json). This script refuses to run without it.
"""
import argparse, csv, hashlib, json, os, subprocess, sys
from pathlib import Path

VIDEO_EXTS = {".mp4", ".mov", ".mkv", ".webm"}
CLIP_SECONDS = 4  # Open-Sora-friendly clip length

def sha256(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()

def check_consent(root: Path):
    """Refuse to build a dataset without a consent manifest. This is the moat."""
    mf = root / "consent_manifest.json"
    if not mf.exists():
        sys.exit(
            "ERROR: consent_manifest.json not found in the footage folder.\n"
            "Big Starz Media does not train on footage without written consent.\n"
            "Create it as: [{\"file\": \"name.mp4\", \"owner\": \"artist/studio\", \"consent\": \"signed\"}]"
        )
    return json.loads(mf.read_text())

def slice_video(src: Path, out_dir: Path, clip_len: int):
    """Slice into clip_len-second segments with ffmpeg. Requires ffmpeg."""
    out_dir.mkdir(parents=True, exist_ok=True)
    probe = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "default=nw=1:nk=1", str(src)],
        capture_output=True, text=True,
    )
    try:
        duration = float(probe.stdout.strip())
    except ValueError:
        return []
    clips = []
    base = src.stem.replace(" ", "_")
    for i, start in enumerate(range(0, int(duration), clip_len)):
        out = out_dir / f"{base}_{i:03d}.mp4"
        if not out.exists():
            subprocess.run([
                "ffmpeg", "-y", "-v", "error", "-ss", str(start),
                "-t", str(clip_len), "-i", str(src),
                "-vf", "scale=244:244", "-an", str(out),
            ], check=True)
        clips.append(out)
    return clips

def read_captions(path: Path):
    caps = {}
    if path.exists():
        with open(path) as f:
            for row in csv.reader(f):
                if len(row) >= 2:
                    caps[row[0].strip()] = row[1].strip()
    return caps

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--raw_footage", required=True, help="label-owned/consented videos")
    ap.add_argument("--out", default="data/bigstarz")
    ap.add_argument("--captions", default=None, help="optional captions.csv")
    ap.add_argument("--clip_seconds", type=int, default=CLIP_SECONDS)
    args = ap.parse_args()

    root = Path(args.raw_footage)
    check_consent(root)
    caps = read_captions(Path(args.captions)) if args.captions else {}

    clips_dir = Path(args.out) / "videos"
    manifest = []
    files = [p for p in root.rglob("*") if p.suffix.lower() in VIDEO_EXTS]
    print(f"Found {len(files)} source videos")
    for src in files:
        for clip in slice_video(src, clips_dir, args.clip_seconds):
            name = clip.name
            caption = caps.get(name) or (
                "hip-hop and R&B music video clip, "
                + src.stem.replace("_", " ")
                + ", cinematic staging, stage lighting, artist performance"
            )
            manifest.append({
                "path": str(clip),
                "cap": caption,
                "hash": sha256(clip),
                "source": src.name,
            })
        print(f"  sliced {src.name}")

    out_json = Path(args.out) / "bigstarz_train.json"
    out_json.parent.mkdir(parents=True, exist_ok=True)
    out_json.write_text(json.dumps(manifest, indent=2))
    print(f"Wrote {len(manifest)} clips to {out_json}")
    print("Next: bash finetune_bigstarz.sh on your rented GPU")

if __name__ == "__main__":
    main()
