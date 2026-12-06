<!--
  "Book this week" (sections.json "li-week"): three professionals from three other categories as compact
  horizontal cards (LiProCard compact) with "See calendar", which opens the pro's page at its calendar. No slots.
-->
<template>
  <section v-if="liWeek.length" aria-labelledby="li-week-h" :class="['li-sec', 'li-week', { 'li-band': band }]">
    <div class="wrap li-col">
      <header class="li-hd">
        <div>
          <h2 id="li-week-h" class="li-h2">{{ t("li.home.weekH", "Book this week") }}</h2>
          <p class="li-sub">{{ t("li.home.weekP", "Open a pro’s calendar and pick the day that suits you.") }}</p>
        </div>
      </header>
      <div class="li-week-g">
        <li-pro-card v-for="p in liWeek" :key="p.id" :product="p" compact />
      </div>
    </div>
  </section>
</template>

<script>
import LiProCard from "../../../li/LiProCard.vue";
import liHome from "../../../li/li-home";

export default {
  name: "LiWeek",
  components: { LiProCard },
  mixins: [liHome],
};
</script>
