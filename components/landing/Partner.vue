<template>
  <div class="container partner">
    <div class="header">
      <h1 class="header_h1">{{ $t("landing.partner.lead") }}</h1>
    </div>
    <div class="auto-carousel">
      <b-carousel
        id="auto-carousel"
        ref="carousel"
        v-model="currentSlide"
        :interval="autoplayInterval"
        :no-animation="disableAnimation"
        :no-hover-pause="disableHoverPause"
        @sliding-start="onSlideStart"
        @sliding-end="onSlideEnd"
      >
        <!-- Slide 1 -->
        <b-carousel-slide
          v-for="item in slides"
          :key="item.title"
          :img-src="item.image"
        ></b-carousel-slide>
      </b-carousel>
      <div class="custom-indicators">
        <div
          class="button"
          v-for="(slide, index) in slides"
          :key="index"
          :class="[currentSlide === index && 'active', `btn_${index}`]"
          @click="goToSlide(index)"
          :aria-label="'Go to slide ' + (index + 1)"
        ></div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "AutoCarousel",
  data() {
    return {
      slides: [
        {
          image: require("~/assets/image/landing/partner.png"),
          title: "Slide 1",
          description: "Mô tả cho slide 1",
        },
        {
          image: require("~/assets/image/landing/partner.png"),
          title: "Slide 2",
          description: "Mô tả cho slide 2",
        },
        {
          image: require("~/assets/image/landing/partner.png"),
          title: "Slide 3",
          description: "Mô tả cho slide 3",
        },
      ],
      currentSlide: 0,
      autoplay: true,
      autoplayInterval:3000, // 3 giây
      disableAnimation: false,
      disableHoverPause: false,
      speedOptions: [2000, 3000, 5000], // Các tùy chọn tốc độ
      currentSpeedIndex: 1, // Mặc định 3 giây
    };
  },
  methods: {
    goToSlide(index) {
      this.$refs.carousel.setSlide(index);
    },
    onSlideStart(slide) {
      console.log("Slide bắt đầu chuyển:", slide);
    },
    onSlideEnd(slide) {
      console.log("Slide kết thúc chuyển:", slide);
    },
    toggleAutoplay() {
      this.autoplay = !this.autoplay;
      if (this.autoplay) {
        this.$root.$emit("bv::carousel::play", "auto-carousel");
      } else {
        this.$root.$emit("bv::carousel::pause", "auto-carousel");
      }
    },
  },
};
</script>

<style scoped lang="scss">
.custom-indicators {
  display: flex;
  gap: 10px;
  justify-content: center;
  padding-top: 50px;
  align-items: center;
  .button {
    // all: unset; /* Reset mọi style */
    width: 20px;
    height: 20px;
    border-radius: 50%;
    overflow: hidden;
    transform: translateZ(0);
  }
  .btn_0 {
    background-color: #35a535ff;
  }
  .btn_1 {
    background-color: #84bd4bff;
  }
  .btn_2 {
    background-color: #d9e628ff;
  }
  .active {
    width: 24px !important;
    height: 24px !important;
    border-radius: 50%;
  }
}
.auto-carousel {
  margin: 0 auto;
  max-width: 1200px;
  border-radius: 8px;
  overflow: hidden;
}

.carousel-caption {
  bottom: 30%;
  background: rgba(0, 0, 0, 0.5);
  padding: 20px;
  border-radius: 8px;
}

.carousel-caption h3 {
  font-size: 2rem;
  font-weight: bold;
  color: #fff;
}

.carousel-caption p {
  font-size: 1.2rem;
  color: #eee;
}

.carousel-controls {
  display: flex;
  justify-content: center;
}
</style>