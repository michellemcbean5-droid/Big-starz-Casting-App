# ⭐ BIG STARZ MEDIA

Rights-first, Sora-style text-to-video for **hip-hop and R&B** — where artists license their likeness and **get paid every time it's used**.

> DREAM PERFORM SHINE REPEAT — YOUR MOMENT IS NOW

## What's in this folder

| Path | What it is |
|------|------------|
| `mobile/` | Expo / React Native app: Feed · Create · Live · Earn · Profile |
| `mobile/src/logic.ts` | Pure business logic: likeness license gate, royalty splits, payouts, affiliate commissions, feed ranking |
| `mobile/src/__tests__/logic.test.ts` | 17 logic tests (all passing) — run `npm test` |
| `site/index.html` | Investor webpage (open in a browser) |
| `docs/PLAY_STORE_RELEASE_CHECKLIST.md` | Step-by-step release handoff (for Michelle / Muse / Grok) |
| `docs/ARTIST_LIKENESS_LICENSE_DRAFT.md` | Artist likeness license agreement DRAFT — attorney review required |
| `docs/MODEL_ROADMAP.md` | Sora-style model plan (DDPM → latent diffusion → DiT → text-to-video) |

## The core rule (enforced in code)

No video generates with a real artist's likeness unless:
1. The artist is KYC-verified and enrolled ✔
2. The user paid the artist's license fee ✔
3. The content category is within the artist's scope ✔

## Quick start

```bash
cd mobile
npm install
npm test                 # 17 logic tests
npx expo start           # run the app
```

## Also live

- Hugging Face model repo: https://huggingface.co/Bugstarzmedia/big-starz-media
- Investor site (HF Space): https://huggingface.co/spaces/Bugstarzmedia/big-starz-media-site

## Legal notice

The likeness license draft requires entertainment/IP attorney review before any artist signs it. Right of publicity / NIL laws vary by state.
