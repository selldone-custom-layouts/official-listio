<!--
  The pro spotlight (sections.json "li-spotlight"): one professional on the family-dark panel: the portrait, the
  name, the pro's own description (the marketplace vendor's text, read from the pro's page data; the line under the
  name until it arrives), two facts (the category, the from-price) and two buttons (Book <first name>, More
  <category> pros). No quote, no stars, no job counts.
-->
<template>
  <section v-if="liSpot" aria-labelledby="li-spot-h" class="li-sec li-spot">
    <div class="wrap">
      <div class="li-spot-box">
        <div class="li-spot-ph"><img :src="liPortrait(liSpot)" alt="" decoding="async" loading="lazy" /></div>
        <div class="li-spot-tx">
          <p class="li-pill">{{ t("li.home.spotTag", "Pro spotlight") }}</p>
          <h2 id="li-spot-h" class="li-h2">{{ t("li.home.spotH", "Meet {name}", { name: liSpot.title }) }}</h2>
          <p v-if="about" class="li-spot-p" data-shop-text><bdi>{{ about }}</bdi></p>
          <ul class="li-spot-f">
            <li><bdi>{{ liTrade(liSpot) }}</bdi></li>
            <li>{{ t("li.card.FromPrice", "From {price}", { price: money(liFrom(liSpot)) }) }}</li>
          </ul>
          <div class="li-spot-a">
            <router-link :to="{ ...productTo(liSpot), hash: '#book' }" class="li-btn -lg -on-dark">{{ t("li.home.bookName", "Book {name}", { name: liFirstName(liSpot) }) }}</router-link>
            <router-link v-if="spotCat" :to="catTo(spotCat)" class="li-btn -lg -line-dark">{{ t("li.home.moreCat", "More {category} pros", { category: catTitle(spotCat) }) }}</router-link>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import liHome from "../../../li/li-home";

export default {
  name: "LiSpotlight",
  mixins: [liHome],
  data: () => ({ vendorText: "", readFor: null }),
  computed: {
    spotCat() {
      return this.liSpot ? this.catOf(this.liSpot.category_id) : null;
    },
    about() {
      return this.vendorText || (this.liSpot ? this.liLine(this.liSpot) : "");
    },
  },
  watch: {
    "liSpot.id": {
      handler(id) {
        if (!id || this.readFor === id) return;
        this.readFor = id;
        this.vendorText = "";
        /* the pro's own words live on the marketplace vendor, which only the product's own record carries */
        window.axios
          .get(window.XAPI.GET_PRODUCT_INFO(window.$storefront.name, id))
          .then(({ data }) => {
            if (this.readFor !== id) return;
            const offers = (data?.product || data)?.vendor_products || [];
            const texts = [...new Set(offers.map((o) => String(o?.vendor?.description || "").trim()).filter(Boolean))];
            if (texts.length === 1) this.vendorText = texts[0];
          })
          .catch(() => {});
      },
      immediate: true,
    },
  },
};
</script>
