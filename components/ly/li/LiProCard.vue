<!--
  A professional as a horizontal card (the mockup's Listing card): the portrait on the left; on the right the
  name, the pro's own line, facts from the shop's spec (experience, service area), the services offered as small
  tags, then "from <lowest price>" with two small buttons (Profile, Book). Everything from the live product; no
  ratings, no time slots, no counts. "compact" drops the tags and the second button (the home's "Book this week").
-->
<template>
  <article :class="['li-pro', { '-compact': compact }]">
    <div class="li-pro-top">
      <router-link :to="to" aria-hidden="true" class="li-pro-ph" tabindex="-1">
        <img v-if="img" :src="img" alt="" decoding="async" draggable="false" height="192" loading="lazy" width="192" />
      </router-link>
      <div class="li-pro-id">
        <h3 class="li-pro-n">
          <router-link :to="to"><bdi>{{ product.title }}</bdi></router-link>
        </h3>
        <p v-if="line" class="li-pro-l"><bdi>{{ line }}</bdi></p>
        <p v-else-if="trade && !noCat" class="li-pro-l"><bdi>{{ trade }}</bdi></p>
        <p v-if="facts.length" class="li-pro-f">
          <span v-for="f in facts" :key="f"><bdi>{{ f }}</bdi></span>
        </p>
      </div>
    </div>
    <ul v-if="!compact && services.length" :aria-label="t('li.card.services', 'Services')" class="li-pro-tags">
      <li v-for="s in services" :key="s.id"><bdi>{{ s.name }}</bdi></li>
    </ul>
    <div class="li-pro-ft">
      <p class="li-pro-p">
        <span class="li-pro-from">{{ t("li.card.from", "from") }}</span> <span class="money li-pro-now">{{ money(price) }}</span>
        <span class="li-pro-u">{{ t("ly.card.perLow", "per {unit}", { unit }) }}</span>
      </p>
      <div class="li-pro-acts">
        <router-link v-if="!compact" :aria-label="t('li.card.profileOf', 'Profile of {name}', { name: product.title })" :to="to" class="li-btn -line">{{ t("li.card.profile", "Profile") }}</router-link>
        <router-link :aria-label="t('li.card.bookOf', 'Book {name}', { name: product.title })" :to="bookTo" class="li-btn">{{ compact ? t("li.card.calendar", "See calendar") : t("li.card.book", "Book") }}</router-link>
      </div>
    </div>
  </article>
</template>

<script>
import { money, productImage, productTo, unitOf } from "../ly";
import { currentCurrency } from "../../region-switcher/region";
import { t } from "../../kalio/i18n/kalio-i18n";
import { fromPrice, lineOf, servicesOf, specOf, tradeOf } from "./li";

export default {
  name: "LiProCard",
  props: {
    product: { type: Object, required: true },
    compact: Boolean,
    noCat: Boolean,
  },
  computed: {
    shop() {
      return this.$store.getters.getShop;
    },
    to() {
      return productTo(this.product);
    },
    bookTo() {
      return { ...productTo(this.product), hash: "#book" };
    },
    img() {
      return productImage(this.product);
    },
    line() {
      return lineOf(this.product);
    },
    trade() {
      return tradeOf(this.product);
    },
    unit() {
      return unitOf(this.product);
    },
    price() {
      void currentCurrency();
      return fromPrice(this.shop, this.product);
    },
    services() {
      return servicesOf(this.product).slice(0, 3);
    },
    /* the shop's own spec words: experience and working hours (the area is already in the line) */
    facts() {
      const out = [specOf(this.product, "Experience"), this.line ? "" : specOf(this.product, "Service area"), this.compact ? "" : specOf(this.product, "Working hours")];
      return out.filter(Boolean);
    },
  },
  methods: { t, money },
};
</script>
