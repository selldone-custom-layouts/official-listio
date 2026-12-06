<!--
  Featured pros (sections.json "li-featured"): four professionals from four categories as portrait cards: the
  photo, the name, the trade (the category), "Book online" and the from-price. From the live catalogue; no stars.
-->
<template>
  <section v-if="liFeatured.length" id="selection" aria-labelledby="li-feat-h" :class="['li-sec', 'li-featured', { 'li-band': band }]">
    <div class="wrap li-col">
      <header class="li-hd">
        <div>
          <h2 id="li-feat-h" class="li-h2">{{ t("li.home.featH", "Featured pros") }}</h2>
          <p class="li-sub">{{ t("li.home.featP", "Local professionals you can book online, each with clear prices.") }}</p>
        </div>
        <router-link :to="liAllTo" class="li-more">{{ t("li.home.browseAll", "Browse all pros") }}</router-link>
      </header>
      <ul :class="['li-people', 'n' + liFeatured.length]">
        <li v-for="p in liFeatured" :key="p.id">
          <router-link :to="productTo(p)" class="li-person">
            <span class="li-person-ph"><img :src="liPortrait(p)" alt="" decoding="async" loading="lazy" /></span>
            <span class="li-person-tx">
              <b><bdi>{{ p.title }}</bdi></b>
              <span class="li-person-t"><bdi>{{ liTrade(p) }}</bdi></span>
              <span class="li-person-ft"
                ><span class="li-ok">{{ t("li.card.bookOnline", "Book online") }}</span><span class="li-person-p">{{ t("li.card.fromPrice", "from {price}", { price: money(liFrom(p)) }) }}</span></span
              >
            </span>
          </router-link>
        </li>
      </ul>
    </div>
  </section>
</template>

<script>
import liHome from "../../../li/li-home";

export default {
  name: "LiFeatured",
  mixins: [liHome],
};
</script>
