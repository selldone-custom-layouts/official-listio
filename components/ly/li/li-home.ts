/*
 * Listio's home: the reads its seven sections share, on top of the base's home-data (the shop, the categories,
 * the catalogue). The pros of the three pro sections are picked from the live catalogue, round-robin across the
 * categories and most booked first, so no two sections show the same person and nothing names an id:
 * featured = the first four, "Book this week" = the next three, the spotlight = the one after, the hero's card =
 * the one after that (the first again in a small shop).
 */
import homeData from "../home/home-data";
import { mixed, productImage } from "../ly";
import { collectionPhoto } from "../ly-photos";
import { allProsRoute, catPicture, fromPrice, lineOf, searchRoute, servicesOf, specOf, tradeOf } from "./li";

export default {
  mixins: [homeData],
  computed: {
    /* one pro per category in turn, most booked first */
    liQueue() {
      return mixed(this.bySells(this.products));
    },
    liFeatured() {
      return this.liQueue.slice(0, 4);
    },
    liWeek() {
      const rest = this.liQueue.slice(4, 7);
      return rest.length === 3 ? rest : [];
    },
    liSpot() {
      return this.liQueue[7] || this.liQueue[this.liQueue.length - 1] || null;
    },
    liHeroPro() {
      return this.liQueue[8] || this.liQueue[0] || null;
    },
    /* the categories with pros, those with a picture first (the shop's order inside each group) */
    liCats() {
      const withPros = this.cats.filter((c) => this.inCat(c.id).length);
      const pic = withPros.filter((c) => this.liCatPic(c));
      const none = withPros.filter((c) => !this.liCatPic(c));
      return [...pic, ...none];
    },
    liPhotoCats() {
      const pic = this.liCats.filter((c) => this.liCatPic(c));
      return pic.slice(0, 4);
    },
    liChipCats() {
      const top = new Set(this.liPhotoCats.map((c) => c.id));
      return this.liCats.filter((c) => !top.has(c.id));
    },
    liAllTo() {
      return allProsRoute();
    },
  },
  methods: {
    liCatPic(c) {
      return catPicture(c, collectionPhoto);
    },
    liFrom(p) {
      void this.currency;
      return fromPrice(this.shop, p);
    },
    /* a category's lowest price, from its pros */
    liCatFrom(c) {
      void this.currency;
      const list = this.inCat(c.id);
      return list.length ? Math.min(...list.map((p) => fromPrice(this.shop, p))) : 0;
    },
    liLine(p) {
      return lineOf(p);
    },
    liTrade(p) {
      return tradeOf(p);
    },
    liServices(p) {
      return servicesOf(p);
    },
    liSpec(p, ...keys) {
      return specOf(p, ...keys);
    },
    liPortrait(p) {
      return productImage(p);
    },
    liSearchTo(q) {
      return searchRoute(q);
    },
    liFirstName(p) {
      return String(p?.title || "").trim().split(/\s+/)[0] || "";
    },
  },
};
