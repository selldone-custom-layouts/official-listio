/*
 * Listio's own reads of a professional (a product of type SERVICE; the shop's data, never written here):
 * the lowest price of the services offered (the product's enabled variants), their names, the line under the
 * name (Selldone's second title), a few facts from the spec, and the route of "every pro".
 */
import { bySells, catOf, catTitle, inCat, ly, priceView } from "../ly";
import { moneyOf } from "../../bakini/bakini";
import { currentCurrency } from "../../region-switcher/region";
import { catalogueRoute } from "../../kalio/kalio-catalog";
import { slotPhoto } from "../ly-photos";

declare const window: any;

/** The services a pro offers: the product's enabled variants (their "type" word, else any other option word). */
export function servicesOf(p: any): { id: number; name: string; v: any }[] {
  const vs = (p?.product_variants || []).filter((v: any) => v && v.enable !== false && v.enable !== 0);
  return vs
    .map((v: any) => ({ id: v.id, v, name: String(v.type || v.style || v.pack || v.volume || v.weight || v.color || "").trim() }))
    .filter((x: any) => x.name);
}

/** The lowest price a pro can be booked for, in the visitor's currency. */
export function fromPrice(shop: any, p: any): number {
  const currency = currentCurrency();
  const own = (p?.product_variants || []).filter((v: any) => v && v.enable !== false && v.enable !== 0 && v.pricing && v.price != null);
  if (!own.length) return priceView(shop, p).now;
  return Math.min(...own.map((v: any) => moneyOf(shop, p, v, currency).now));
}

/** The line under a pro's name ("Licensed plumber · South Austin, TX"), the shop's own words. */
export function lineOf(p: any): string {
  return String(p?.title_en || "").trim();
}

/** The trade: the pro's category. */
export function tradeOf(p: any): string {
  return catTitle(p?.category || catOf(p?.category_id));
}

/** One spec value by any of the given names (the shop's own spec keys), else "". */
export function specOf(p: any, ...keys: string[]): string {
  const spec = p?.spec || {};
  const want = keys.map((k) => k.toLowerCase());
  for (const k of Object.keys(spec)) {
    if (!want.includes(k.toLowerCase())) continue;
    const v = Array.isArray(spec[k]) ? spec[k][0] : spec[k];
    if (v != null && String(v).trim()) return String(v).trim();
  }
  return "";
}

/** Every professional: the listing (the bare shop page is the home). */
export function allProsRoute() {
  return catalogueRoute({ sort: "most_sales" });
}

/** Search results for a word. */
export function searchRoute(q: string) {
  return { name: window.$storefront.routes.SHOP_PAGE, query: { search: q } };
}

/** The first pro of each category, the categories in the shop's order (most booked first inside a category). */
export function firstOfEach(): any[] {
  return ly.cats.map((c) => bySells(inCat(c.id))[0]).filter(Boolean);
}

/** A category's own picture: its skin photo (col-<slug>), else its cover from the shop, else null. */
export function catPicture(c: any, colPhoto: (c: any) => string | null): string | null {
  const own = colPhoto(c);
  if (own) return own;
  return c?.icon ? window.CDN.GET_SHOP_IMAGE_PATH(c.icon, null) : null;
}

export { slotPhoto };
