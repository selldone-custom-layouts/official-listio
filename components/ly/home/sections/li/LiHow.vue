<!--
  "How it works" (sections.json "li-how"): a photo of a pro with a customer beside three numbered steps (Tell us
  the job, Compare and choose, Reserve a date). Booking is by date (Selldone's calendar), so no time slots are named.
-->
<template>
  <section id="how" aria-labelledby="li-how-h" :class="['li-sec', 'li-how', { 'li-band': band }]">
    <div class="wrap li-how-in">
      <ly-photo :alt="t('li.home.howAlt', 'A professional explaining a repair to a homeowner')" class="li-how-ph" name="about" />
      <div class="li-how-tx">
        <h2 id="li-how-h" class="li-h2">{{ t("li.home.howH", "How it works") }}</h2>
        <ol class="li-steps">
          <li v-for="(s, i) in steps" :key="i">
            <span aria-hidden="true" class="li-step-n">{{ i + 1 }}</span>
            <div>
              <h3>{{ s[0] }}</h3>
              <p>{{ s[1] }}</p>
            </div>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<script>
import LyPhoto from "../../../LyPhoto.vue";
import liHome from "../../../li/li-home";

export default {
  name: "LiHow",
  components: { LyPhoto },
  mixins: [liHome],
  computed: {
    steps() {
      const t = this.t;
      return [
        [t("li.home.step1", "Tell us the job"), t("li.home.step1P", "Pick a service category or search for what needs doing.")],
        [t("li.home.step2", "Compare and choose"), t("li.home.step2P", "Read each professional’s profile and see the price of every service before you commit.")],
        [t("li.home.step3", "Reserve a date"), t("li.home.step3P", "Choose the day on the pro’s calendar and check out online.")],
      ];
    },
  },
};
</script>
