# BIG STARZ MEDIA — PHASE 1 EXECUTION BRIEF

**For:** AI assistant / agent (Grok, Muse, or human operator)
**From:** Michelle McBean, Big Starz Media
**Mission:** Execute Phase 1: accounts, environment, first working AI model training.
**Rule:** Do not skip steps. Do not fabricate results. Report actual outputs after each step.

## CONTEXT

- GitHub repo: this repo (`michellemcbean5-droid/Big-starz-Casting-App`), everything in the `big-starz-media/` folder
- Hugging Face account: **Bugstarzmedia** — model repo `Bugstarzmedia/big-starz-media`, investor Space `Bugstarzmedia/big-starz-media-site`
- Phase 1 goal: train the first generative model (DDPM on CIFAR-10, the first building block of Sora-style video) on free GPU time and verify it produces images
- No real artist likenesses in Phase 1. No scraping of artists, ever — the whole company is rights-first

## PHASE 1 — NUMBERED STEPS

### Step 1.1 — Accounts (Michelle does these herself; the bot cannot)
1. Kaggle: kaggle.com → Register → Continue with Google → username `bigstarzmedia`
2. Google account for Colab: colab.research.google.com (same login)
3. Kaggle GPU: enable GPU (T4 x2 / P100) in notebook settings; phone-verify the account if required

### Step 1.2 — Get the starter code
Use the DDPM starter (a small denoising diffusion model on CIFAR-10: cosine noise schedule, small UNet, classifier-free guidance support). If the file is not available, write it per `README.md` guidance (~100 lines). Do not modify `mobile/src/logic.ts` business rules.

### Step 1.3 — Create the Kaggle notebook
1. kaggle.com → Code → New Notebook → name it `big-starz-m1-ddpm`
2. Right panel → Session options → Accelerator → GPU T4 x2 → Apply
3. Toggle Internet ON (requires phone-verified account)

### Step 1.4 — Paste and run
1. Paste the DDPM code into a cell
2. Constants: BATCH_SIZE=128, EPOCHS=20 on T4; on CUDA OOM halve BATCH_SIZE to 64, then 32
3. Run the cell. Expected: per-epoch progress bars, loss falling steadily (starts ~0.1-0.3). Runtime: ~30-90 min on T4
4. Outputs saved: `big_starz_m1_ddpm.pt` (model) and `big_starz_m1_samples.png` (4x4 sample grid)

### Step 1.5 — Verify (do not skip; report honestly)
- PASS: 4x4 grid of blurry-but-recognizable CIFAR-10-type images (cars, animals, planes). Blurry is fine for milestone 1
- FAIL: pure noise/solid colors, or crash. On FAIL: BATCH_SIZE=64, rerun; still failing → report exact error text to Michelle

### Step 1.6 — Save and upload
1. Kaggle: Save Version → Save & Run All
2. Hugging Face token: huggingface.co → Settings → Access Tokens → New token (write role). Michelle enters her own credentials; the bot never stores passwords
3. In the notebook: `pip install -q huggingface_hub`, login with the token, upload `big_starz_m1_ddpm.pt` to `Bugstarzmedia/big-starz-media` at path `phase1/big_starz_m1_ddpm.pt` via `HfApi().upload_file(...)`
4. Append results (date, epochs, final loss, PASS/FAIL, HF link) to `big-starz-media/docs/PHASE1_RESULTS.md` and commit

### Step 1.7 — Report back
Plain-language report to Michelle: (a) trained yes/no, (b) final loss, (c) PASS/FAIL on grid, (d) Hugging Face link, (e) anything that broke and the fix.

## AFTER PHASE 1 (do not start without Michelle's go-ahead)

Phase 2 = free GPU credits (NVIDIA Inception, Google for Startups, AWS Activate, Microsoft for Startups). Phase 3 = label footage + signed consent. Phase 4 = fine-tune Open-Sora via `model/finetune_bigstarz.sh` + `model/prepare_dataset.py`.

## HARD RULES

1. Never scrape or download real artists' footage or faces for training. Consent-first, always
2. Never commit Michelle's passwords, tokens, or HF token to any repo or file
3. Never claim training succeeded unless Step 1.5 actually passed
4. If a step cannot be done (permission, missing account, paywall), STOP and report — no improvising workarounds
5. The likeness license draft in `docs/` is not legal advice; attorney review required before any artist signs
