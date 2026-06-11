<template>
  <footer class="app-footer">
    <b-container>
      <b-row>
        <!-- Cột thông tin công ty -->
        <b-col md="5" class="footer-col">
          <img src="/logo.png" />
          <h5 class="footer-title">{{ $t("footer.head_address_ja") }}</h5>
          <p class="footer-content">
            {{ $t("footer.mst") + ": " + $t("footer.mst_val_ja") }}
          </p>
          <p class="footer-content">
            {{ $t("footer.date") + ": " + $t("footer.date_val_ja") }}
          </p>
          <p class="footer-content">
            {{ $t("footer.place") + ": " + $t("footer.place_val_ja") }}
          </p>

          <h5 class="footer-title">{{ $t("footer.head_address_vi") }}</h5>
          <p class="footer-content">
            {{ $t("footer.mst") + ": " + $t("footer.mst_val_vi") }}
          </p>
          <p class="footer-content">
            {{ $t("footer.date") + ": " + $t("footer.date_val_vi") }}
          </p>
          <p class="footer-content">
            {{ $t("footer.place") + ": " + $t("footer.place_val_vi") }}
          </p>
        </b-col>

        <!-- Cột liên kết nhanh -->
        <b-col md="5" class="footer-col">
          <h5 class="footer-title footer-title-green">{{ $t("footer.head_contact_ja") }}</h5>
          <p class="footer-content">
            {{ $t("footer.contact_ja") }}
          </p>
          <p class="footer-content">
            {{ $t("footer.phone_ja") }}
          </p>
          <p class="footer-content">
            {{ $t("footer.email_ja") }}
          </p>

          <h5 class="footer-title footer-title-green">{{ $t("footer.head_contact_vi") }}</h5>
          <p class="footer-content">
            {{ $t("footer.contact_vi") }}
          </p>
          <p class="footer-content">
            {{ $t("footer.phone_ja") }}
          </p>
          <p class="footer-content">
            {{ $t("footer.email_ja") }}
          </p>
        </b-col>

        <!-- Cột thông tin liên hệ -->
        <b-col md="2" class="footer-col">
          <h5 class="footer-title footer-title-green">{{ $t("footer.menu") }}</h5>
          <p class="footer-content">
            <a href="/" exact>{{ $t("menu.home") }}</a>
          </p>
          <p class="footer-content">
            <a href="/about">{{ $t("menu.about") }}</a>
          </p>
          <p class="footer-content">
            <a  href="/services">{{
              $t("menu.rules")
            }}</a>
          </p>
          <p class="footer-content">
            <a  href="/products">{{
              $t("menu.products")
            }}</a>
          </p>
          <p class="footer-content">
            <a href="/contact">{{ $t("menu.contact") }}</a>
          </p>
        </b-col>
      </b-row>
    </b-container>
  </footer>
</template>

<script>
export default {
  name: "AppFooter",
  data() {
    return {
      email: "",
      currentYear: new Date().getFullYear(),
    };
  },
  methods: {
    subscribeNewsletter() {
      // Xử lý đăng ký newsletter
      this.$axios
        .post("/api/newsletter", { email: this.email })
        .then((response) => {
          this.$bvToast.toast(this.$t("footer.subscribe_success"), {
            title: this.$t("common.success"),
            variant: "success",
            solid: true,
          });
          this.email = "";
        })
        .catch((error) => {
          this.$bvToast.toast(this.$t("footer.subscribe_error"), {
            title: this.$t("common.error"),
            variant: "danger",
            solid: true,
          });
        });
    },
  },
};
</script>
