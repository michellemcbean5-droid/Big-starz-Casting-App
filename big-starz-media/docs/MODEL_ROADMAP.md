# Big Starz Media — Sora-Style Model Roadmap

The plan to make Big Starz generate video just like Sora, but rights-first.

## Architecture (the Sora recipe)
1. **VAE** — compresses video into latent space
2. **Diffusion transformer (DiT)** — generates video latents from text, operating on spacetime patches
3. **Per-artist likeness adapters** — LoRA-style components trained on consented artist footage; they only load at generation time when a paid license exists. The base model never bakes any artist's face in.
4. **Likeness verifier** — checks outputs match the licensed artist and blocks unlicensed lookalikes
5. **Captioning pipeline** — rich descriptive captions (DALL·E 3 technique) with aesthetic and artist-style tags

## Milestone ladder
- m1: DDPM from scratch on CIFAR-10 (starter code verified)
- m2: DDIM sampling + classifier-free guidance
- m3: Latent diffusion (train a small VAE, diffuse in latent space)
- m4: DiT: replace U-Net with transformer, scale parameters
- m5: 3D VAE + spacetime patches: tiny text-to-video model
- m6: Variable resolution/duration + recaptioned hip-hop/R&B visual corpus
- m7: Likeness adapters + verifier, license-gated generation

## Data
- Licensed/public-domain video plus curated hip-hop/R&B visual corpus
- Never scrape real artists' faces without a license — that undermines the entire rights-first positioning
- Generate video only at first; music/sync licensing is a separate minefield

## Compute
- Free: Colab/Kaggle (m1-m2)
- ~$0.50/hr: 1x RTX 4090 rental (RunPod/Lambda/Vast.ai) (m3-m5)
- $10-40/hr: 4-8x A100/H100 (m6-m7)

## References
- DiT: Scalable Diffusion Models with Transformers (Peebles & Xie, 2023)
- OpenAI Sora technical report: Video Generation Models as World Simulators (2024)
- Open-Sora: github.com/hpcaitech/Open-Sora
