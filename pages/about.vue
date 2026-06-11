<template>
  <div class="about">
    <div class="container">
      <banner-child class="banner" :text="'about.aboutSunshine'"></banner-child>
      <div class="header aboutSunshine">
        <h1 class="header_h1">{{ $t("about.aboutSunshine") }}</h1>
      </div>
      <div class="video row">
        <div class="col-md-3"></div>
        <div class="youtube col-md-6">
          <youtube-player :videoId="'u_cOmFl6x0c'"></youtube-player>
        </div>
        <div class="col-md-3"></div>
      </div>
      <div class="header">
        <h1 class="header_h1">SUNSHINE TELECOM</h1>
        <h1 class="header_h1">{{ $t("about.lead1") }}</h1>
        <h1 class="header_h1">{{ $t("about.lead2") }}</h1>
      </div>
      <div class="achievement">
        <div class="row">
          <div class="col-md-6">
            <div class="gradient-border-wrapper band">
              <div class="content">
                <img src="~assets/image/about/tenyear.png" />
                <div class="detail">
                  <span class="highlight">
                    {{ $t("about.ten_experience") }}</span
                  >
                  {{ $t("about.last_experience") }}.
                </div>
              </div>
            </div>
            <div class="gradient-border-wrapper band">
              <div class="content">
                <img src="~assets/image/about/100000.png" />
                <div class="detail">
                  {{ $t("about.first_product") }}
                  <span class="highlight"> {{ $t("about.last_product") }}</span>
                  .
                </div>
              </div>
            </div>
            <div class="gradient-border-wrapper band">
              <div class="content">
                <img src="~assets/image/about/support.png" />
                <div class="detail">
                  {{ $t("about.first_suport") }}
                  <span class="highlight">
                    {{ $t("about.second_suport") }}</span
                  >
                  {{ $t("about.last_suport") }} .
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-6">
            <div class="gradient-border-wrapper band">
              <div class="content">
                <img src="~assets/image/about/customer.png" />
                <div class="detail">
                  {{ $t("about.first_customer") }}
                  <span class="highlight">
                    {{ $t("about.second_customer") }}</span
                  >
                  {{ $t("about.last_customer") }} .
                </div>
              </div>
            </div>
            <div class="gradient-border-wrapper band">
              <div class="content">
                <img src="~assets/image/about/volunter.png" />
                <div class="detail">
                  {{ $t("about.first_volunter") }}
                  <span class="highlight">
                    {{ $t("about.second_volunter") }}</span
                  >
                  {{ $t("about.last_volunter") }} .
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <core-value></core-value>
  </div>
</template>

<script>
import CoreValue from "../components/about/CoreValue.vue";
import BannerChild from "../components/common/BannerChild.vue";
import YoutubePlayer from "../components/common/YoutubePlayer.vue";
export default {
  components: { BannerChild, YoutubePlayer, CoreValue },
  data() {
    return {};
  },
};
</script>

<style>
</style>