#!/usr/bin/env bash
# BIG STARZ MEDIA — fine-tune Open-Sora on label-owned hip-hop/R&B footage
# This is the REAL path: take an existing trained video model and teach it your style.
#
# Prerequisites (Michelle or Muse/Grok):
#   1. Rent a GPU: RunPod / Vast.ai / Lambda — RTX 4090 (24GB) or A100 (80GB)
#   2. SSH in, then:
#        git clone https://github.com/hpcaitech/Open-Sora.git
#        cd Open-Sora && pip install -e . && pip install -e ".[train]"
#   3. Put your prepared dataset at data/bigstarz/ (see prepare_dataset.py)
#   4. Run this script:  bash finetune_bigstarz.sh
#
# DATA RULE (non-negotiable, it is the whole business):
#   ONLY footage your label owns or has written consent for. No scraped artists.

set -e
export MODEL=open-sora-v1.2
export DATASET=data/bigstarz/bigstarz_train.json
export RES=244x244          # start small, scale to 512x512 after it works
export FRAMES=16            # ~2 seconds of video; grow to 64 later
export BATCH=4              # lower if you run out of GPU memory (OOM)
export ACCUM=8              # effective batch = 4 x 8 = 32

python3 scripts/train/train_video.py \
  --model $MODEL \
  --data-path $DATASET \
  --resolution $RES \
  --num-frames $FRAMES \
  --batch-size $BATCH \
  --gradient-accumulation-steps $ACCUM \
  --epochs 50 \
  --lr 1e-5 \
  --output outputs/bigstarz-v1 \
  --ckpt-every 500 \
  --wandb

echo ""
echo "=============================================="
echo "Done (or stopped). Outputs in outputs/bigstarz-v1"
echo "Sample videos: python3 scripts/inference.py ... --ckpt outputs/bigstarz-v1"
echo "IF you hit OOM: lower BATCH to 2, and/or RES to 144x144, and rerun."
echo "=============================================="
