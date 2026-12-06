# Listio Local Pros — release notes

**Listio Local Pros** (package `listio-local-pros`) is a Layout of the Selldone shop **Listio** (xapi `listio-a5mljgkn`), built for **listio.selldone.shop**. It is a skin of the Layout base (see [`BASE.md`](BASE.md)): since 1.0.1 it carries its own look, ported from the approved mockup (`mockup/project/*.dc.html`): `style/listio.scss`, `components/ly/li/`, `components/ly/home/sections/li/` and the edits listed below; the flows and the checks are the base's.

## Setup

| Area | What is set |
| --- | --- |
| Repo | `listio-layout`, branch `main`; remote `upstream` (selldone/storefront, fetch only, push disabled); `origin` = `selldone-custom-layouts/official-listio` once published (`scripts/publish-github.sh`) |
| Names | `manifest.json` and `selldone-layout.json` from the skin (`package` is permanent after the first upload; the `description` must be right on the FIRST upload, Selldone keeps it) |
| Dev server | port **9320**, shop `listio-a5mljgkn` (`.env`); `npm run serve` (launch entry `listio-layout`) |
| Skin | Blue, Green, Orange, Violet, Teal (brand `blue`), Space Grotesk over Inter, radius 16 / 10 px, basket word "cart" |
| Layout id | (after the first upload) |

## What the Layout is now (1.0.1)

A home-services booking marketplace: every product is one professional (type SERVICE, the sub-services as
options, Selldone's BOOKING calendar), and every professional is also the product's single marketplace vendor.

| Part | What it is | Files |
| --- | --- | --- |
| Look | The mockup's tokens through the family tokens only (`--ly-*`): white 70 px header, family-dark hero and footer, Space Grotesk 700 / −0.02em over Inter, 16 px panels with a hairline, 10 px inner boxes, pills, a 1200 px frame (1360 px on listings) with 24 px gutters, h1 `clamp(28px, 4.4vw, 48px)`, h2 `clamp(22px, 3vw, 32px)`, small buttons | `style/listio.scss` (loaded last in `StorefrontApp.vue`) |
| Header | The house mark and the wordmark on the left, Services (the base's `#dd-shop` menu), Find a pro, My bookings, About, Contact; search, the language and currency pill (moved from the removed top bar), account, cart, "Find a pro". Phone: menu button, mark and wordmark, search, cart | `components/ly/shell/LyHeader.vue`, `LyLogo.vue` |
| Footer | The family dark, the name small, one line, three link columns (Services, Customers, Company), the Theme row and the legal row | `components/ly/shell/LyFooter.vue` |
| Home | Seven sections, below | `components/ly/home/sections/li/*.vue`, `components/ly/li/li-home.ts` |
| Listing | Professionals two per row (one on phones) as horizontal cards: portrait, name, the pro's own line, experience and hours from the spec, the three services as tags, "from <lowest option price> per visit", Profile and Book; a 230 px filter column from 1200 px (a side sheet below); categories as pills | `components/ly/shop/LyListing.vue`, `components/ly/li/LiProCard.vue` |
| Pro page | Left: the head card (portrait, name, business and line, facts), About (the vendor's description), work photos, Services and prices (one row per option, Select / Selected), the details (About, Details, Reviews). Right, sticky: the booking box (the chosen service, Selldone's calendar, the price, Selldone's buy button, the way to pay). Then three more pros of the category | `components/ly/product/LyProductOverview.vue`, `pages/product/StorefrontPageProduct.vue` |
| Vendor | Never asked for: Selldone's own `assignVendor` picks the first offer of the chosen option (a pro has exactly one), the buy button sends its `vendor_product_id`; no vendor picker is drawn and no vendor page is linked | `LyProductOverview.vue` |
| Booking | Selldone books a date range and refuses an end that is not after the start, so once the day is chosen the end date is set to the day after (it can be moved). The widget's missing English (`service_design.refined.*`, shown as raw keys) is merged into Selldone's i18n: From / To, "Visit dates" | `LyProductOverview.vue` (watch `preferences`), `components/ly/li/li-words.ts`, `components/kalio/kalio-brand.ts` |
| Cart, checkout | A cart of services: no delivery row, no Delivery step, no stock word, no "Often added"; each line names the service and the visit day; billing reads "No billing address" | `components/ly/shell/LyBagDrawer.vue`, `pages/basket/cart/StorefrontPageBasketCart.vue`, `components/ly/buy/ly-cart.ts` |

## Home

1. **li-hero** (search): the family-dark band with the eyebrow, the headline, one paragraph, a search field (search results; empty, every pro), four categories as chips; the `hero-back` photo with a floating card of a live pro.
2. **li-needs** (cards): four categories that have a picture (the skin's `col-<slug>`, else the category's cover) as photo cards with their lowest price; the others as chips; "See all services".
3. **li-featured** (people, tint band): four pros from four categories (portrait, name, trade, Book online, from-price).
4. **li-how** (steps): the `about` photo beside three numbered steps.
5. **li-week** (rows, tint band): three pros from other categories as compact cards with "See calendar".
6. **li-spotlight** (dark): one pro on the family-dark panel with the vendor's own description, two facts and two buttons.
7. **li-trust** (row): three points with line icons.

The pros are picked from the live catalogue round-robin across categories, most booked first (`li-home.ts`): the
first four, the next three, the next one, and the one after for the hero's card. No ids in code.

## Differences from the mockup, and why

| Mockup | Layout | Why |
| --- | --- | --- |
| Star ratings, review counts, jobs completed, "Top pro", "Background checked" badges, a customer quote | Not shown (reviews only in the Reviews tab, honestly empty) | The shop has no reviews; the brief's honest-data rules |
| Time slots ("Mon 11:30 AM", "Available today", day and start-time pickers) | The from-price and "Book online" / "See calendar"; the pro page uses Selldone's date calendar | Selldone's booking is by date, not by hour |
| ZIP field in the hero search, "near Austin", "10 professionals" | One search field; no counts anywhere | No location search in the storefront; no numbers about the shop's size |
| "Join as a pro", "For pros", the pro banner, ProJoin and ProDashboard | Left out; the dark header button is "Find a pro" | No such flow in the storefront |
| "Booking confirmed" card on the hero photo | A live pro's card (portrait, name, trade, from-price) | No invented booking |
| Per-category line icons on the chips | One tick icon | Category names are the shop's data, never written in code |
| Radii 12, 14, 18, 20, 24 px | 16 px, 10 px, pills, circles | The Layout's shape scale (shape check) |
| Fixed hex colours, green ticks and badges | The palette family; positive marks in the action tint | The theme switcher and dark mode keep working |
| A separate "All services" page | The Services menu and the home's categories section; "See all services" opens every pro | Not built in this pass |
| Message and Save buttons, Q&A block on the profile | Left out | No such data or flow |
| Listing header "<Trade> near Austin, TX", sort as a select | The category's own name, description and photo; the base's sort menu (Recommended, Most booked, price, newest) | Live data only |
| Booking, My bookings and Sign-in pages | The base's cart, checkout, orders and sign-in sheet in the same type and tokens, not rebuilt | The brief: restyle only |

Known limits: the card's facts read the shop's spec keys "Experience", "Service area", "Working hours" (shown only
when a product has them). The filter column lists every spec group of the category's pros, including the shop's own
"Response time" and "Background check" values. Selldone's date field turns the chosen local day into UTC, so east of
UTC the saved day is one earlier (Selldone's widget; correct in US time zones).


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

## 1.0.1 release candidate (6 Dec 2026, not uploaded)

Built with `NO_UPLOAD=1 bash scripts/release.sh 1.0.1 desk`: 282 files, `PROD-CHECK OK`, `zip matches dist`,
`NO_UPLOAD: stopping before the upload` (log: `release-1.0.1-rc.log`; `dist.zip` is this build). Fast checks on dev
(1440, 1024, 820, 390; light, dark, every palette): contrast 0, card-edge 0, shape 0 edges; the shape tool's
"quick view" state finds no button on the listing (the pro cards have Profile and Book, no quick view).
