<template>
  <div class="banner">
    <div class="container">
      <div class="image">
        <img src="~assets/image/banner.jpg" />
      </div>
      <div class="function row">
        <div class="col-lg-3 col-sm-6 d-flex justify-content-center">
          <div class="feature" @click="$emit('scrollPriority')">
            <img src="~assets/image/landing/promotion.png" />
            <p>{{ $t("landing.banner.promotion") }}</p>
          </div>
        </div>
        <div class="col-lg-3 col-sm-6 d-flex justify-content-center">
          <div class="feature" @click="detail('/products')">
            <img src="~assets/image/landing/regis.png" />
            <p>{{ $t("landing.banner.regis") }}</p>
          </div>
        </div>
        <div class="col-lg-3 col-sm-6 d-flex justify-content-center">
          <div class="feature" @click="detail('/products?tab=wifi')">
            <img src="~assets/image/landing/wifi.png" />
            <p>{{ $t("landing.banner.wifi") }}</p>
          </div>
        </div>
        <div class="col-lg-3 col-sm-6 d-flex justify-content-center">
          <div class="feature" @click="detail('contact')">
            <img src="~assets/image/landing/online.png" />
            <p>{{ $t("landing.banner.online") }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
export default{
  data(){
    return{

    }
  },
  methods:{
    detail(url) {
      this.$router.push({ path:url});
    },
  }
}
</script>

