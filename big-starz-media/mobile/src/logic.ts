// Big Starz Media — pure business logic (testable without React Native)
// The likeness licensing rules live here so they can be enforced on the client,
// the backend, and in tests identically.

export type Artist = {
  id: string;
  name: string;
  genre: string;
  pricePerUse: number;
  enrolled: boolean;       // completed KYC + consent
  scopeExclusions: string[]; // e.g. ["political", "explicit"]
};

export type GenerationRequest = {
  prompt: string;
  category: string;          // e.g. "music-video", "political", "explicit"
  artist: Artist;
  userLicensed: boolean;      // user holds a paid license for this artist
};

export type GenerationDecision =
  | { allowed: true; royalty: number; platformFee: number; artistPayout: number }
  | { allowed: false; reason: "artist-not-enrolled" | "no-license" | "scope-excluded" | "empty-prompt" };

export const PLATFORM_COMMISSION = 0.2;
export const MIN_PAYOUT_BALANCE = 50;

/** The core rights gate: no likeness generation without enrollment + paid license + scope check. */
export function evaluateGeneration(req: GenerationRequest): GenerationDecision {
  if (!req.prompt.trim()) return { allowed: false, reason: "empty-prompt" };
  if (!req.artist.enrolled) return { allowed: false, reason: "artist-not-enrolled" };
  if (!req.userLicensed) return { allowed: false, reason: "no-license" };
  if (req.artist.scopeExclusions.includes(req.category)) {
    return { allowed: false, reason: "scope-excluded" };
  }
  const royalty = req.artist.pricePerUse;
  const platformFee = round2(royalty * PLATFORM_COMMISSION);
  return { allowed: true, royalty, platformFee, artistPayout: round2(royalty - platformFee) };
}

export function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

/** Monthly royalty payout: only above the minimum balance. */
export function computePayout(balance: number): { payout: number; held: boolean } {
  if (balance < MIN_PAYOUT_BALANCE) return { payout: 0, held: true };
  return { payout: round2(balance), held: false };
}

/** Elite tier gating for the affiliate earnings dashboard (per reference design). */
export type Tier = "free" | "starz-pro" | "elite";

export function canAccessEarningsDashboard(tier: Tier): boolean {
  return tier === "elite";
}

/** Affiliate commission: 18% standard, 30% luxury partners, as in the design. */
export function affiliateCommission(saleAmount: number, partnerTier: "luxury" | "standard" | "premium"): number {
  const rate = partnerTier === "luxury" ? 0.3 : partnerTier === "premium" ? 0.22 : 0.18;
  return round2(saleAmount * rate);
}

/** Feed ranking: recency-weighted engagement score. */
export type FeedItem = { id: string; likes: number; comments: number; ageHours: number; elite: boolean };

export function feedScore(item: FeedItem): number {
  // engagement decays with age; elite creators get a modest boost
  const engagement = item.likes + 2 * item.comments;
  return engagement / (1 + item.ageHours) * (item.elite ? 1.15 : 1);
}

export function rankFeed(items: FeedItem[]): FeedItem[] {
  return [...items].sort((a, b) => feedScore(b) - feedScore(a));
}

/** Upgrade price ladder (from the "Upgrade to Elite" banner concept). */
export const TIER_PRICES: Record<Tier, number> = { free: 0, "starz-pro": 9.99, elite: 24.99 };

export function upgradePrice(from: Tier, to: Tier): number {
  return round2(Math.max(0, TIER_PRICES[to] - TIER_PRICES[from]));
}
