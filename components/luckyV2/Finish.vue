<template>
  <div class="finish-container" :style="backgroundStyle"></div>
</template>

<script>
export default {
  name: "Finish",
  computed: {
    currentLocale() {
      return (this.$i18n && this.$i18n.locale) || "vi";
    },
    backgroundStyle() {
      try {
        let url;
        let backgroundSize;

        // Check if it's mobile screen
        const isMobile = window.innerWidth <= 768;

        if (isMobile) {
          // Mobile background images
          if (this.currentLocale === "en") {
            url = require("~/assets/img/luckyV2/en_mobile_finish.png");
          } else {
            url = require("~/assets/img/luckyV2/mobile_finish.png");
          }
          backgroundSize = "contain";
        } else {
          // Desktop background images
          if (this.currentLocale === "en") {
            url = require("~/assets/img/luckyV2/en_finish.png");
          } else {
            url = require("~/assets/img/luckyV2/finish.png");
          }
          backgroundSize = "cover";
        }

        return {
          backgroundImage: `url(${url})`,
          backgroundSize: backgroundSize,
        };
      } catch (e) {
        // Fallback to default background
        const url = require("~/assets/img/luckyV2/finish.png");
        return {
          backgroundImage: `url(${url})`,
          backgroundSize: "cover",
        };
      }
    },
  },
};
</script>

<style scoped>
.finish-container {
  width: 100vw;
  height: 100vh;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  overflow: hidden;
}
</style>
