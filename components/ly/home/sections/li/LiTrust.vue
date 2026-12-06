<!--
  The trust row (sections.json "li-trust"): three points with line icons (Local professionals, Upfront pricing,
  Online booking). Plain statements of how the shop works: no checks, guarantees or numbers that it does not have.
-->
<template>
  <section :aria-label="t('li.home.trustAria', 'Why book here')" :class="['li-sec', 'li-trust', { 'li-band': band }]">
    <div class="wrap">
      <ul class="li-trust-g">
        <li v-for="x in points" :key="x.icon">
          <ly-icon :name="x.icon" />
          <h3>{{ x.h }}</h3>
          <p>{{ x.p }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<script>
import LyIcon from "../../../LyIcon.vue";
import liHome from "../../../li/li-home";

export default {
  name: "LiTrust",
  components: { LyIcon },
  mixins: [liHome],
  computed: {
    points() {
      const t = this.t;
      return [
        { icon: "pin", h: t("li.home.trust1", "Local professionals"), p: t("li.home.trust1P", "Every pro has a profile with their trade, their area and the services they offer.") },
        { icon: "tag", h: t("li.home.trust2", "Upfront pricing"), p: t("li.home.trust2P", "The price of each service is on the pro’s page before you book.") },
        { icon: "cal", h: t("li.home.trust3", "Online booking"), p: t("li.home.trust3P", "Pick the date on the pro’s calendar and reserve it at checkout.") },
      ];
    },
  },
};
</script>
