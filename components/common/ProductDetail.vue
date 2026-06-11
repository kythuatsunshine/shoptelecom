<template>
  <div>
    <div class="body_product">
      <div class="product_detail row">
        <div class="col-md-7">
          <div class="header_product" :class="product.type">
            {{ $t("product." + [product.type]) }}
          </div>
          <div class="gradient-border-wrapper">
            <div
              class="bottom_product"
              @mousemove="zoom"
              @mouseleave="resetZoom"
            >
              <img :src="image_url" />
            </div>
          </div>
          <div class="row pt-2">
            <div class="col-4">
              <img
                :src="product.image_url"
                @click="image_url = product.image_url"
              />
            </div>
            <div class="col-4">
              <img
                :src="'/img/product/speedtest.png'"
                @click="image_url = '/img/product/speedtest_nohead.png'"
              />
            </div>
            <div class="col-4">
              <img
                :src="'/img/product/feedback.png'"
                @click="image_url = '/img/product/feedback_nohead.png'"
              />
            </div>
          </div>
        </div>
        <div class="content col-md-5">
          <div class="head">
            <!-- {{ $t("product.item.name_product_" + [product.index]) }} -->
              {{ $t("product.item.name_product_" + [product.index]) +" "  }}<span v-if="product.sim_network">{{ product.sim_network }}</span>
          </div>
          <star-rating
            :star-size="20"
            :rating="5"
            :show-rating="false"
            read-only
          ></star-rating>
          <div v-if="product.type != 'WIFI_POCKET'">
            <img class="keyImg" src="~/assets/image/icons/price.png" />
            <span class="roboto key">{{
              $t("productDetail.input_price")
            }}</span>
            <div class="value inputPrice">
              ¥{{ currentData.currentPrice || currentData.price }}
            </div>
          </div>
          <div>
            <img v-if="currentData.fee_month" class="keyImg" src="~/assets/image/icons/calendar.png" />
            <span  v-if="currentData.fee_month" class="roboto key">{{
              $t("productDetail.monthly_fee")
            }}</span>
            <div  v-if="currentData.fee_month" class="value">¥{{ currentData.fee_month }}</div>
            <div v-if="product.type_device != 'DEVICE'" class="key roboto">
              {{ $t("productDetail.capacity") }}
            </div>
            <div v-else class="key roboto">
              {{ $t("productDetail.terminal") }}
            </div>
            <div
              class="d-flex"
              style="flex-wrap: wrap; gap: 5px; margin-bottom: 7px"
            >
              <button-default
                v-for="item in product.listData"
                :key="item.data"
                :text="item.data"
                @click="changeProduct(item)"
                :class="{ active: item.data == currentData.data }"
              ></button-default>
            </div>
            <div v-if="currentId == 5">
              <div class="key roboto">
                {{ $t("productDetail.date") }}
              </div>
              <el-date-picker
                v-model="date"
                type="date"
                value-format="dd-MM-yyyy"
                format="dd-MM-yyyy"
                :clearable="false"
                :picker-options="pickerOptions"
              >
              </el-date-picker>
            </div>

            <div
              @click="toMessenger"
              style="cursor: pointer"
              class="button_submit"
            >
              {{ $t("productDetail.buy_now") }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import ButtonStyle from "./ButtonStyle.vue";
import StarRating from "vue-star-rating";
import ButtonDefault from "./ButtonDefault.vue";
import { product } from "/constants/product.js";
export default {
  components: {
    ButtonStyle,
    StarRating,
    ButtonDefault,
  },
  data() {
    return {
      product: {},
      currentData: {},
      image_url: "",
      date: "",
      currentId: "",
      pickerOptions:{
        disabledDate(time) {
            return time.getTime() < Date.now();
          },
      }
    };
  },
  created() {
    this.currentId = this.$route.query.index;
    product.forEach((element) => {
      if (element.index == this.currentId) {
        this.product = element;
        this.currentData = this.product.listData[0];
        this.image_url = this.product.image_url;
      }
    });
  },
  watch: {
    date() {
      this.changePrice();
    },
  },
  mounted() {
    if (this.currentId == 5) {
      this.getTomorrowFormatted();
    }
  },
  methods: {
    getTomorrowFormatted() {
      const today = new Date();
      today.setDate(today.getDate() + 1); // Cộng thêm 1 ngày

      const day = String(today.getDate()).padStart(2, "0");
      const month = String(today.getMonth() + 1).padStart(2, "0");
      const year = today.getFullYear();

      this.date = `${day}-${month}-${year}`;
      this.changePrice();
    },
    changePrice() {
      if (this.date) {
        const [day, month, year] = this.date.split("-").map(Number);
        console.log(day)
        var allDays = new Date(year, month, 0).getDate();
        console.log(allDays)
        var gia = parseFloat(
          (this.currentData.fee_month * (allDays - day)) / allDays
        );
        console.log(gia)
        if (day <= 15) {
          gia += 2000 + 1000;
        } else {
          gia += 2000 + 1000 + parseFloat(this.currentData.fee_month);
        }
      } else {
        gia = 0;
      }
      this.currentData.currentPrice = Math.round(gia);
    },
    toMessenger() {
      const fanpageUrl = "https://m.me/100076016704245"; // thay bằng link fanpage Messenger
      window.open(fanpageUrl, "_blank");
    },
    zoom(e) {
      const container = e.currentTarget;
      const img = container.querySelector("img");
      const rect = container.getBoundingClientRect();

      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;

      img.style.transformOrigin = `${x}% ${y}%`;
      img.style.transform = "scale(2)";
    },
    resetZoom(e) {
      const img = e.currentTarget.querySelector("img");
      img.style.transform = "scale(1)";
      img.style.transformOrigin = "center center";
    },
    changeProduct(item) {
      this.currentData = item;
      if (item.image_url) {
        this.product.image_url = item.image_url;
        this.image_url = item.image_url;
      }
      this.changePrice()
    },
  },
};
</script>

<style lang="scss">
.el-date-editor {
  width: 100% !important;
  input {
    background-color: #f7f7f7;
  }
}
.vue-star-rating {
  margin: 5px 0px;
}
</style>
