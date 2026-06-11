<template>
  <div class="container">
    <div class="introduce">
      <div class="header">
        <h1 class="header_h1">SUNSHINE TELECOM</h1>
        <h1 class="header_h1">{{ $t('landing.introduce.lead') }}</h1>
      </div>
      <div class="row">
        <div class="video col-md-6">
          <youtube-player :videoId="'u_cOmFl6x0c'"></youtube-player>
        </div>
        <div class="detail col-md-6">
          {{ $t('landing.introduce.detail') }}
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import YoutubePlayer from "../common/YoutubePlayer.vue";
export default {
  components: { YoutubePlayer },
  data() {
    return {};
  },
};
</script>