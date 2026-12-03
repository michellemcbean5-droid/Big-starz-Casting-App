# Big Starz Media — Artist Likeness License Agreement

> **DRAFT FOR ENTERTAINMENT/IP ATTORNEY REVIEW.** This is a product-planning template, not legal advice, and is not valid until reviewed, revised, and approved by a licensed attorney admitted in the relevant jurisdiction. Do not use it with real artists before attorney sign-off.

## 1. Parties and Effective Date
This Artist Likeness License Agreement ("Agreement") is entered into between **Big Starz Media** ("Company") and the artist or authorized representative identified in the Enrollment Record ("Artist"), effective as of the date of digital acceptance recorded in the Company's consent ledger.

## 2. Definitions
- **"Likeness"** means Artist's name, image, likeness, voice, visual likeness, signature visual characteristics, and other indicia of identity, in each case as embodied in the Likeness Dataset.
- **"Likeness Dataset"** means the verified photographs, video footage, and reference materials submitted by Artist under Section 3 and used to train Artist's Likeness Adapter.
- **"Likeness Adapter"** means the per-artist machine-learning model component derived from the Likeness Dataset.
- **"Generated Content"** means video or imagery produced by the Company's generative models that incorporates the Likeness via the Likeness Adapter.
- **"Authorized Use"** means a generation of Generated Content by an end user who has paid the applicable License Fee under a valid sublicense in accordance with Section 5.
- **"License Fee"** means the per-generation or subscription fee displayed in Artist's Rate Card, as Artist may update it.
- **"Prohibited Use"** means any use listed in Section 6, including uses the Artist has excluded via Scope Settings.

## 3. Enrollment and Verification
1. Artist shall complete identity verification (government ID and liveness check) through Company's KYC provider.
2. Artist shall submit a Likeness Dataset consisting solely of materials in which Artist owns or controls all rights, including consents of any third parties appearing in such materials.
3. Artist warrants that all Likeness Dataset materials are lawfully submitted and free of third-party rights that would be infringed by training or generation under this Agreement.

## 4. Grant of Rights
1. Artist grants Company a non-exclusive, worldwide license to (a) train a Likeness Adapter on the Likeness Dataset; (b) generate Authorized Use content incorporating the Likeness; and (c) display Generated Content on the platform.
2. Artist retains all ownership of the Likeness and all underlying rights. Company retains ownership of its models, platform, and general technology.
3. Nothing in this Agreement transfers ownership of the Likeness or grants rights beyond Authorized Uses.

## 5. Compensation and Royalties
1. For each Authorized Use, Company shall pay Artist the License Fee minus Company's platform commission (initial: 20%).
2. Payment via Company's payout provider (Stripe Connect or equivalent) on a monthly cycle for balances over $50.
3. Artist may update the Rate Card at any time; changes apply prospectively only.
4. Company shall provide Artist a dashboard logging every generation using the Likeness: date, license ID, use category, and fee.

## 6. Prohibited Uses
Generated Content incorporating Artist's Likeness may not be used for, and Artist may exclude via Scope Settings:
1. Political advertising or endorsements
2. Pornographic, sexually explicit, or sexually suggestive content
3. Content depicting Artist committing crimes, violence, or self-harm
4. Content expressing views Artist has not endorsed (defamatory, hateful, or discriminatory content)
5. Deepfake-style content intended to deceive about real events
6. Any use that violates the right of publicity, privacy laws, or applicable state NIL statutes
7. Any other category Artist designates in Scope Settings

Company shall implement and maintain a blocking layer that refuses generation requests conflicting with Prohibited Uses and Artist Scope Settings.

## 7. Enforcement and Takedowns
1. Artist may submit takedown requests for any content Company or third parties publish that uses the Likeness without authorization.
2. Company shall maintain watermarking and content credentials (C2PA) on all Generated Content and provide an evidence package (generation logs, license records, hashes) upon validated takedown requests.
3. Company shall process validated takedowns within 5 business days.

## 8. Term and Termination
1. Term: one (1) year from Effective Date, auto-renewing unless either party gives 30 days' notice.
2. Artist may terminate for convenience with 30 days' written notice; upon termination Company shall cease new Licensed Uses and (at Artist's election) delete the Likeness Dataset and retire the Likeness Adapter within 30 days.
3. Termination does not affect accrued royalties or previously generated content licensed under valid sublicenses.

## 9. Post-Mortem and Successor Rights
[Attorney to draft based on applicable state law; right of publicity survives death in some states (e.g., CA, 70 years) and not others. Identify authorized successors.]

## 10. Representations, Warranties, and Indemnification
[Standard reps, warranties, mutual indemnification — attorney drafting required, including Artist indemnity for unlawful Dataset materials and Company indemnity for platform failures.]

## 11. Governing Law and Dispute Resolution
Governing law: [Attorney to select, e.g., California or New York]. Disputes: [negotiation, then binding arbitration / courts — attorney to select].

## 12. Miscellaneous
Entire agreement; amendments in writing; severability; no assignment by Artist without consent; electronic signature valid under ESIGN/UETA.

**Attachment A — Enrollment Record:** Legal name, stage name, KYC verification ID, Likeness Dataset manifest (file hashes), Scope Settings selections, Rate Card, payout account reference.
