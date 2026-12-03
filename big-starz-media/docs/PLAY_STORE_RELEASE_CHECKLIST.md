# Big Starz Media — Play Store Release Checklist

Handoff instructions: Michelle, or an assistant (Muse/Grok), publishing to Google Play.

## One-time accounts (must be created by Michelle — cannot be done by anyone else)
1. **Google Play Console** — https://play.google.com/console — $25 one-time fee. Sign up as an organization ("Big Starz Media") if the business entity exists; otherwise personal account works to start.
2. **Expo (EAS)** — https://expo.dev — free account. `eas login` uses these credentials.
3. (Optional now) **Stripe** — for likeness royalties. Needed before real artist payouts.

## Build steps (on a machine with Node 18+)

    git clone https://github.com/michellemcbean5-droid/Big-starz-Casting-App.git
    cd Big-starz-Casting-App/big-starz-media/mobile
    npm install --legacy-peer-deps
    npm test                       # 17 logic tests must pass
    npm install -g eas-cli
    eas login
    eas build --platform android --profile production

The build produces a `.aab` — download it from the EAS dashboard.

## Play Console submission
1. Create app — name "Big Starz Media", default language en-US.
2. Upload the `.aab` to Production (or Testing first).
3. **App content** (all required before review):
   - Privacy policy URL (a template lives in the Q-Empire repo; adapt it — the app currently collects nothing)
   - Data safety: no data collected (current scaffold), update when backend is wired
   - Content rating questionnaire: answer honestly
   - Target audience: 18+ (music/social content)
4. Store listing: 512 icon, feature graphic, screenshots, description.

## New developer account requirement
Accounts created after Nov 2023 must run **14 days of closed testing with at least 12-20 opt-in testers** before production access. Plan for this: recruit testers from your artist/community circles.

## Before likeness features go live
- Entertainment/IP attorney must review and approve `docs/ARTIST_LIKENESS_LICENSE_DRAFT.md`
- Trademark search for "Big Starz Media" (USPTO) before store listing
- The app currently uses mock data and generates nothing — it is safe to publish as the platform preview; wire the backend after attorney sign-off.

## Version bump convention
`versionCode` increments by 1 each release; semantic `version` (1.0.0) in `mobile/app.json`.
