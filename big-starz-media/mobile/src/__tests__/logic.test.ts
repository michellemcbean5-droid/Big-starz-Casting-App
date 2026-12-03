// Big Starz Media logic tests — run with: node --experimental-strip-types src/__tests__/logic.test.ts
import {
  evaluateGeneration, computePayout, canAccessEarningsDashboard,
  affiliateCommission, feedScore, rankFeed, upgradePrice, round2,
  type Artist, type FeedItem,
} from "../logic.ts";
import assert from "node:assert";

const artist: Artist = {
  id: "a1", name: "MC Nova", genre: "Hip-Hop", pricePerUse: 25,
  enrolled: true, scopeExclusions: ["political", "explicit"],
};

let passed = 0;
function ok(name: string, fn: () => void) {
  fn();
  passed++;
  console.log("  ✔ " + name);
}

console.log("Big Starz Media logic tests");

ok("allows licensed generation and splits royalty 80/20", () => {
  const d = evaluateGeneration({ prompt: "neon rooftop performance", category: "music-video", artist, userLicensed: true });
  assert.equal(d.allowed, true);
  if (d.allowed) {
    assert.equal(d.royalty, 25);
    assert.equal(d.platformFee, 5);
    assert.equal(d.artistPayout, 20);
  }
});

ok("blocks generation without a paid license", () => {
  const d = evaluateGeneration({ prompt: "video", category: "music-video", artist, userLicensed: false });
  assert.deepEqual(d, { allowed: false, reason: "no-license" });
});

ok("blocks non-enrolled (unverified) artists entirely", () => {
  const d = evaluateGeneration({
    prompt: "video", category: "music-video",
    artist: { ...artist, enrolled: false }, userLicensed: true,
  });
  assert.deepEqual(d, { allowed: false, reason: "artist-not-enrolled" });
});

ok("respects artist scope exclusions (political content refused)", () => {
  const d = evaluateGeneration({ prompt: "campaign ad", category: "political", artist, userLicensed: true });
  assert.deepEqual(d, { allowed: false, reason: "scope-excluded" });
});

ok("respects artist scope exclusions (explicit content refused)", () => {
  const d = evaluateGeneration({ prompt: "x", category: "explicit", artist, userLicensed: true });
  assert.deepEqual(d, { allowed: false, reason: "scope-excluded" });
});

ok("refuses empty prompts", () => {
  const d = evaluateGeneration({ prompt: "   ", category: "music-video", artist, userLicensed: true });
  assert.deepEqual(d, { allowed: false, reason: "empty-prompt" });
});

ok("holds payouts under $50 minimum balance", () => {
  const p = computePayout(49.99);
  assert.deepEqual(p, { payout: 0, held: true });
});

ok("pays out at or above minimum balance", () => {
  const p = computePayout(412.75);
  assert.deepEqual(p, { payout: 412.75, held: false });
});

ok("earnings dashboard is elite-only", () => {
  assert.equal(canAccessEarningsDashboard("free"), false);
  assert.equal(canAccessEarningsDashboard("starz-pro"), false);
  assert.equal(canAccessEarningsDashboard("elite"), true);
});

ok("luxury partners earn 30%", () => {
  assert.equal(affiliateCommission(100, "luxury"), 30);
});

ok("standard partners earn 18%", () => {
  assert.equal(affiliateCommission(100, "standard"), 18);
});

ok("premium partners earn 22%", () => {
  assert.equal(affiliateCommission(100, "premium"), 22);
});

const items: FeedItem[] = [
  { id: "old-viral", likes: 1000, comments: 100, ageHours: 72, elite: false },
  { id: "new-small", likes: 50, comments: 10, ageHours: 1, elite: false },
  { id: "new-elite", likes: 50, comments: 10, ageHours: 1, elite: true },
];

ok("fresh content outranks stale viral content", () => {
  assert.ok(feedScore(items[1]) > feedScore(items[0]));
});

ok("elite boost applies at equal engagement", () => {
  assert.ok(feedScore(items[2]) > feedScore(items[1]));
});

ok("rankFeed returns items sorted by score", () => {
  const ranked = rankFeed(items);
  assert.equal(ranked[0].id, "new-elite");
  assert.equal(ranked[1].id, "new-small");
  assert.equal(ranked[2].id, "old-viral");
});

ok("upgrade price only charges the difference", () => {
  assert.equal(upgradePrice("free", "elite"), 24.99);
  assert.equal(upgradePrice("starz-pro", "elite"), 15);
  assert.equal(upgradePrice("elite", "elite"), 0);
});

ok("round2 rounds money correctly", () => {
  assert.equal(round2(10.005), 10.01);
});

console.log("\n" + passed + " tests passed, 0 failed.");
