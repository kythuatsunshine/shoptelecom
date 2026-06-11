<template>
  <div class="bg_gray">
    <div class="container">
      <div class="header">
        <span class="header_h1">{{ $t("about.vision") }} - </span>
        <span class="header_h1">{{ $t("about.mission") }} -</span>
        <span class="header_h1">{{ $t("about.core") }} </span>
      </div>
      <div class="coreValue row">
        <div class="box_value col-lg-4 col-sm-6">
          <img src="~assets/image/about/slide_1.png" />
          <div class="content">
            <div class="header_detail">
              {{ $t("about.vision") }}
            </div>
            <div class="value">{{ $t("about.value_vision") }}</div>
          </div>
        </div>
        <div class="box_value col-lg-4 col-sm-6">
          <img src="~assets/image/about/slide_2.png" />
          <div class="content">
            <div class="header_detail">
              {{ $t("about.mission") }}
            </div>
            <div class="value">{{ $t("about.value_mission") }}</div>
          </div>
        </div>
        <div class="box_value col-lg-4 col-sm-6">
          <img src="~assets/image/about/slide_3.png" />
          <div class="content">
            <div class="header_detail">
              {{ $t("about.core") }}
            </div>
            <div class="value">{{ $t("about.core_value") }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  data() {
    return {};
  },
};
</script>
