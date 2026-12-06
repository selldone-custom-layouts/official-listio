# Listio Local Pros — release notes

**Listio Local Pros** (package `listio-local-pros`) is a Layout of the Selldone shop **Listio** (xapi `listio-a5mljgkn`), built for **listio.selldone.shop**. It is a skin of the Layout base (see [`BASE.md`](BASE.md)): everything that makes it this Layout is `skins/listio/skin.json` and `skins/listio/photos/`; the code, the flows and the checks are the base's.

## Setup

| Area | What is set |
| --- | --- |
| Repo | `listio-layout`, branch `main`; remote `upstream` (selldone/storefront, fetch only, push disabled); `origin` = `selldone-custom-layouts/official-listio` once published (`scripts/publish-github.sh`) |
| Names | `manifest.json` and `selldone-layout.json` from the skin (`package` is permanent after the first upload; the `description` must be right on the FIRST upload, Selldone keeps it) |
| Dev server | port **9320**, shop `listio-a5mljgkn` (`.env`); `npm run serve` (launch entry `listio-layout`) |
| Skin | Blue, Green, Orange, Violet, Teal (brand `blue`), Space Grotesk over Inter, radius 16 / 10 px, basket word "cart" |
| Layout id | (after the first upload) |

## Home

1. **hero** (split): The shop's name and line on the left; the counter photo bleeding to the right edge of the frame, a framed inset across the seam with the best seller, the three most-ordered collections set large on the photo's dark corner (from Pralino).
2. **collections** (cards): The same four as a 2 × 2 grid of cards, the photo on top inside the card (Domino).
3. **how** (photo, tint band): How ordering works over a photo bleeding to the frame's edge: four features from the shop's own facts and the courier's card (from Pralino).
4. **gallery** (mosaic): A gallery of the collections around the most-ordered one, product plates where a collection is missing (from Pralino).
5. **selection** (rows, tint band): Today's selection: six best sellers mixed across collections as numbered rows with one Add button style (from Pralino).
6. **photoband** (full): A full-width photo band with a scroll-down button (from Pralino).

## Photos

| Slot | File | Size | In the build |
| --- | --- | --- | --- |
| hero-back | `skins/listio/photos/hero-back.webp` | 2000 × 1250 | yes |
| hero-inset | `skins/listio/photos/hero-inset.webp` | 900 × 1100 | yes |
| about | `skins/listio/photos/about.webp` | 1200 × 800 | yes |
| how | `skins/listio/photos/how.webp` | 1200 × 1500 | yes |
| offer | `skins/listio/photos/offer.webp` | 900 × 1350 | yes |
| parallax | `skins/listio/photos/parallax.webp` | 2400 × 1100 | yes |
| journal | `skins/listio/photos/journal.webp` | 1200 × 1400 | yes |
| footer | `skins/listio/photos/footer.webp` | 2400 × 900 | yes |
| each collection | `skins/listio/photos/col-<slug of its title>.webp` | 1400 × 1050 | 5 file(s); a collection without one shows its best sellers on a plate |

## Checks

<!-- CHECKS:START -->
(none yet)
<!-- CHECKS:END -->

## Releases

| Version | Date | Layout | Deploy | What |
| --- | --- | --- | --- | --- |
