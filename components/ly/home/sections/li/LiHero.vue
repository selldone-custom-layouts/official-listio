<!--
  Listio's hero (sections.json "li-hero"): on the family-dark band, the eyebrow pill, the headline, one paragraph,
  the search field (it opens the Layout's search results; empty, every pro) and the categories as "Popular" chips;
  on the right the hero-back photo with a small floating card of a live pro (portrait, name, trade, from-price)
  that opens that pro. No wordmark set large, no invented booking.
-->
<template>
  <section aria-labelledby="li-hero-h" class="li-hero">
    <div class="wrap li-hero-in">
      <div class="li-hero-copy">
        <p class="li-pill">{{ t("ly.home.heroEyebrow", "Home services, booked in minutes") }}</p>
        <h1 id="li-hero-h" class="li-h1">{{ t("ly.home.heroH", "Book a trusted local pro for any job at home") }}</h1>
        <p class="li-hero-p">{{ t("li.home.heroP", "Compare local professionals, see the price of every service up front and reserve a date online.") }}</p>
        <form class="li-search" role="search" @submit.prevent="go">
          <label class="li-search-f" for="li-hero-q">
            <span>{{ t("li.home.searchLabel", "Service") }}</span>
            <input id="li-hero-q" v-model="q" :placeholder="placeholder" autocomplete="off" enterkeyhint="search" type="search" />
          </label>
          <button class="li-search-b" type="submit">{{ t("li.home.search", "Search") }}</button>
        </form>
        <p v-if="liCats.length" class="li-popular">
          <span>{{ t("ly.hdr.popular", "Popular:") }}</span>
          <router-link v-for="c in liCats.slice(0, 4)" :key="c.id" :to="catTo(c)"><bdi>{{ catTitle(c) }}</bdi></router-link>
        </p>
      </div>
      <div class="li-hero-media">
        <ly-photo :alt="t('li.home.heroAlt', 'A professional welcomed at a customer’s door')" class="li-hero-ph" deep eager name="hero-back" pos="50% 30%" />
        <router-link v-if="liHeroPro" :to="productTo(liHeroPro)" class="li-hero-card">
          <img :src="liPortrait(liHeroPro)" alt="" class="li-hero-av" height="56" loading="eager" width="56" />
          <span class="li-hero-ct">
            <b><bdi>{{ liHeroPro.title }}</bdi></b>
            <span><bdi>{{ liTrade(liHeroPro) }}</bdi> · {{ t("li.card.fromPrice", "from {price}", { price: money(liFrom(liHeroPro)) }) }}</span>
          </span>
          <span class="li-hero-tag">{{ t("li.card.bookOnline", "Book online") }}</span>
        </router-link>
      </div>
    </div>
  </section>
</template>

<script>
import LyPhoto from "../../../LyPhoto.vue";
import liHome from "../../../li/li-home";

export default {
  name: "LiHero",
  components: { LyPhoto },
  mixins: [liHome],
  data: () => ({ q: "" }),
  computed: {
    /* "e.g. plumbing, lawn mowing": the shop's own first categories */
    placeholder() {
      const names = this.liCats.slice(0, 2).map((c) => this.catTitle(c).toLowerCase());
      return names.length ? this.t("li.home.searchPh", "e.g. {examples}", { examples: names.join(", ") }) : "";
    },
  },
  methods: {
    go() {
      const q = this.q.trim();
      this.$router.push(q ? this.liSearchTo(q) : this.liAllTo);
    },
  },
};
</script>
