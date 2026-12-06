<!--
  "What do you need help with?" (sections.json "li-needs"): the first four categories that have a picture (the
  skin's col-<slug> photo, else the category's own cover) as photo cards with the name and the lowest price of
  their pros; every other category as a chip with a line icon; a link to every pro. No counts.
-->
<template>
  <section v-if="liCats.length" id="collections" aria-labelledby="li-needs-h" :class="['li-sec', 'li-needs', { 'li-band': band }]">
    <div class="wrap li-col">
      <header class="li-hd">
        <h2 id="li-needs-h" class="li-h2">{{ t("li.home.needsH", "What do you need help with?") }}</h2>
        <router-link :to="liAllTo" class="li-more">{{ t("li.home.seeAll", "See all services") }}</router-link>
      </header>
      <ul v-if="liPhotoCats.length" :class="['li-cats', 'n' + liPhotoCats.length]">
        <li v-for="c in liPhotoCats" :key="c.id">
          <router-link :to="catTo(c)" class="li-cat">
            <span class="li-cat-ph"><img :src="liCatPic(c)" alt="" decoding="async" loading="lazy" /></span>
            <span class="li-cat-tx">
              <b><bdi>{{ catTitle(c) }}</bdi></b>
              <span v-if="liCatFrom(c)">{{ t("li.card.FromPrice", "From {price}", { price: money(liCatFrom(c)) }) }}</span>
            </span>
          </router-link>
        </li>
      </ul>
      <ul v-if="liChipCats.length" class="li-chips">
        <li v-for="c in liChipCats" :key="c.id">
          <router-link :to="catTo(c)" class="li-chip"><ly-icon name="check" /><bdi>{{ catTitle(c) }}</bdi></router-link>
        </li>
      </ul>
    </div>
  </section>
</template>

<script>
import LyIcon from "../../../LyIcon.vue";
import liHome from "../../../li/li-home";

export default {
  name: "LiNeeds",
  components: { LyIcon },
  mixins: [liHome],
};
</script>
