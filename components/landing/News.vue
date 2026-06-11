<template>
  <div class="news">
    <div class="container">
      <div class="header">
        <h1 class="header_h1">{{ $t("landing.news.lead") }}</h1>
      </div>
      <div class="row">
        <div class="col-md-4 new" v-for="item in news" :key="item.index">
          <div class="border_new">
            <img :src="item.image" />
            <div class="content">
              <div class="date">
                <span class="day">{{ item.day }}: </span><span class="date_fomat">{{ item.date_fomat }}</span>
              </div>
              <div class="title">{{ item.title }}</div>
            </div>
          </div>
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
    return {
      news: [
        {
          index: 0,
          image: require("~/assets/image/landing/event0.png"),
          day: "Thứ 2",
          date_fomat: "11/03/2025",
          title:
            "Mini Game: “Trúng số dễ dàng, Ngập tràn tiền thưởng” trị giá nhận quà ...",
        },
        {
          index: 1,
          image: require("~/assets/image/landing/event1.png"),
          day: "Thứ 2",
          date_fomat: "11/03/2025",
          title:
            "Khách hàng may mắn trúng Iphone 16 Pro Max trong sự kiện Tết Việt S..."
        },
        {
          index: 2,
          image: require("~/assets/image/landing/event2.png"),
          day: "Thứ 2",
          date_fomat: "11/03/2025",
          title:
            "Chương trình ưu đãi: “CHUYỂN MẠNG SUNSHINE có ngay tháng cước” ...",
        },
      ],
    };
  },
};
</script>