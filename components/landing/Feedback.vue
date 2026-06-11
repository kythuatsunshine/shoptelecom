<template>
  <div class="container">
    <div class="header" style="padding: 20px 20px;">
      <h1 class="header_h1">{{ $t("landing.feedback.lead") }}</h1>
    </div>
    <div class="feedback">
      <div
        class=""
        style="display: flex; align-items: center"
      >
        <img
          src="~/assets/image/landing/pre.png"
          class="navigate"
          @click="goToSlide(0)"
        />
      </div>

      <div class="slide">
        <carousel
          :per-page="1"
          :loop="true"
          :autoplay="false"
          :autoplay-timeout="3000"
          :navigation-enabled="false"
          :pagination-enabled="false"
           v-model="currentSlide"
           ref="carousel"
        >
          <slide v-for="(slide, index) in slides" :key="index">
            <div class="gradient-border-wrapper">
              <div class="body_slide">
                <img :src="slide.img" />
                <div class="content">
                  <div class="name">
                    <span>{{ slide.customer }}</span> /
                    <span class="">{{ slide.customer_en }}</span>
                  </div>
                  <div class="detail">{{ $t(slide.content) }}</div>
                  <div class="line"></div>
                  <div class="rate">
                    <span>{{ $t("landing.feedback.rate") }}</span>
                    <star-rating
                      :star-size="20"
                      :rating="5"
                      :show-rating="false"
                      read-only
                    ></star-rating>
                  </div>
                </div> 
              </div>
            </div>
          </slide>
        </carousel>
      </div>
      <div
        class=""
        style="display: flex; align-items: center"
      >
        <img
        class="navigate"
          @click="goToSlide(1)"
          src="~/assets/image/landing/next.png"
        />
      </div>
    </div>
  </div>
</template>

<script>
import StarRating from "vue-star-rating";
export default {
  components: {
    StarRating,
  },
  data() {
    return {
      currentSlide:0,
      slides: [
        {
          img: require("~/assets/image/landing/feedback.png"),
          customer: "Nga Mai Thanh",
          customer_en: "Saitama",
          content:
            "Tôi đã làm việc và sống ở Nhật bản 5 năm. Trước khi biết đến SUNSHINE tôi đã mất rất nhiều tiền để dùng sim 5G và chất lượng mạng không ổn định. Sản phẩm của SUNSHINE giá cả thật hợp lý và kết nối mạng ổn định. Cảm ơn SUNSHINE !!!",
        },
        {
          img: require("~/assets/image/landing/feedback2.png"),
          customer: "An Nhien",
          customer_en: "Chiba",
          content:
            "Tôi nhắn tin lúc nửa đêm mà vẫn có người trả lời sau vài phút. Hướng dẫn chi tiết, thân thiện, xử lý cực nhanh. Dịch vụ khách hàng đúng chuẩn Nhật!",
        },
        {
          img: require("~/assets/image/landing/feedback3.png"),
          customer: "Tuấn Hưng",
          customer_en: "Okayama",
          content:
            "Ban đầu chỉ định đăng ký dùng thử vì thấy không cần cọc, không hợp thì hoàn tiền. Nhưng sau 3 ngày dùng là tôi chốt luôn. Mạng ổn định, làm việc online không lag giật. Cảm giác dùng mạng mà không phải lo gì - đáng giá thật sự.",
        },
      ],
    };
  },
  methods: {
    goToSlide(index) {
      if (index) {
        if (this.currentSlide == this.slides.length) {
             this.$refs.carousel.goToPage(0);
        } else {
             this.$refs.carousel.goToPage(this.currentSlide+1);
          }
      } else {
          if (this.currentSlide > 0) {
             this.$refs.carousel.goToPage(this.currentSlide-1);
        } else {
             this.$refs.carousel.goToPage(this.slides.length);
          }
        }
    },
  }
};
</script>
