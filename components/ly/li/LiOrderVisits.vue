<!--
  Listio: the visits of a service order, in booking words, above Selldone's own order parts. Each line: the pro, the
  chosen service, the day and hour, and where Selldone's reservation stands (service_reservation.status: held for
  payment, waiting for the pro, confirmed, released). When the pro has not set the price yet (Estimation pricing:
  the order is placed with nothing to pay), the card says so; the bills then appear in Selldone's Payment box below.
-->
<template>
  <section v-if="lines.length" :aria-label="t('li.od.visits', 'Your visit')" class="li-box li-od">
    <h2 class="li-od-t">{{ lines.length > 1 ? t("li.od.visitsN", "Your visits") : t("li.od.visits", "Your visit") }}</h2>
    <ul class="li-od-list">
      <li v-for="x in lines" :key="x.id" class="li-od-line">
        <span aria-hidden="true" class="li-od-ph"><img v-if="x.img" :src="x.img" alt="" loading="lazy" /></span>
        <div class="li-od-tx">
          <b class="li-od-n"><bdi>{{ x.title }}</bdi></b>
          <span v-if="x.service" class="li-od-s"><bdi>{{ x.service }}</bdi></span>
          <span v-if="x.when" :class="['li-od-when', { '-off': x.rs && x.rs.key === 'released' }]"><ly-icon name="clock" /><b>{{ x.when }}</b><template v-if="x.zone"> · {{ x.zone }}</template></span>
          <span v-if="x.rs" :class="['li-rs', '-' + x.rs.tone]">{{ x.rs.word }}</span>
          <span v-if="x.rs && x.rs.note" class="li-od-note">{{ x.rs.note }}</span>
        </div>
      </li>
    </ul>
    <p v-if="unpriced" class="li-od-price"><ly-icon name="info" /><span>{{ t("li.od.unpriced", "No price yet. Your pro reviews the job and sets the price; the bill then shows under Payment on this page. Nothing is due until then.") }}</span></p>
    <p v-else-if="openBills" class="li-od-price"><ly-icon name="info" /><span>{{ t("li.od.openBills", "Your pro has sent a bill. You can pay it under Payment on this page, or pay your pro at the visit.") }}</span></p>
  </section>
</template>

<script>
import LyIcon from "../LyIcon.vue";
import { t } from "../../kalio/i18n/kalio-i18n";

export default {
  name: "LiOrderVisits",
  components: { LyIcon },
  props: { basket: { type: Object, required: true } },
  computed: {
    lines() {
      return (this.basket?.items || [])
        .filter((it) => it?.product)
        .map((it) => {
          const v = it.variant || {};
          return {
            id: it.id,
            title: it.product.title,
            img: it.product.icon ? window.CDN.GET_SHOP_IMAGE_PATH(it.product.icon, 128) : "",
            service: String(v.type || v.style || v.pack || "").trim(),
            when: this.whenOf(it),
            zone: it.service_reservation?.timezone || it.preferences?.appointment?.timezone || "",
            rs: this.reservationOf(it),
          };
        });
    },
    cancelled() {
      return ["Canceled", "Cancelled"].includes(this.basket?.status) || !!this.basket?.reject;
    },
    /* placed with nothing to pay and no bill yet: the pro has still to set the price */
    unpriced() {
      const b = this.basket;
      return !this.cancelled && !!b && !Number(b.price) && !(b.bills || []).length && b.status === "Reserved";
    },
    openBills() {
      return !this.cancelled && (this.basket?.bills || []).some((x) => String(x.status).toUpperCase() === "PENDING");
    },
  },
  methods: {
    t,
    whenOf(it) {
      const ap = it.preferences?.appointment;
      if (ap?.date && Number.isInteger(ap.hour)) {
        const [y, mo, da] = String(ap.date).split("-").map(Number);
        const day = new Intl.DateTimeFormat(document.documentElement.lang || "en", { weekday: "short", month: "short", day: "numeric", year: "numeric" }).format(new Date(y, mo - 1, da));
        return day + " · " + String(ap.hour % 24).padStart(2, "0") + ":00";
      }
      const d = it.preferences?.dates?.[0];
      if (!d) return "";
      const p = String(d).slice(0, 10).split("-").map(Number);
      const date = p.length === 3 && p.every((n) => Number.isFinite(n)) ? new Date(p[0], p[1] - 1, p[2]) : new Date(d);
      return Number.isNaN(date.getTime()) ? "" : new Intl.DateTimeFormat(document.documentElement.lang || "en", { weekday: "short", month: "short", day: "numeric", year: "numeric" }).format(date);
    },
    reservationOf(it) {
      const r = it?.service_reservation;
      if (!r || typeof r !== "object") return null;
      switch (r.status) {
        case "held":
          return { key: "held", tone: "wait", word: t("li.rs.held", "Hour held, payment pending"), note: t("li.rs.heldP", "The hour is kept for you while the payment is pending.") };
        case "pending":
          return { key: "pending", tone: "busy", word: t("li.rs.pending", "Waiting for your pro to confirm"), note: t("li.rs.pendingP", "The hour is kept for you. Your pro reviews the request and confirms it.") };
        case "confirmed":
          return { key: "confirmed", tone: "ok", word: t("li.rs.confirmed", "Hour confirmed"), note: "" };
        case "released":
          return { key: "released", tone: "off", word: t("li.rs.released", "Cancelled, hour released"), note: t("li.rs.releasedP", "This visit will not take place.") };
        default:
          return null;
      }
    },
  },
};
</script>
