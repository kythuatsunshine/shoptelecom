<template>
  <div class="body_product">
    <div class="product_detail">
      <div class="product_frame">
        <div class="header_product" :class="product.type">
          {{ $t("product." + [product.type]) }}
        </div>
        <div class="gradient-border-wrapper">
          <div class="bottom_product" @click="detail(product.index)">
            <img :src="child.image_url || product.image_url" />
          </div>
        </div>
      </div>
      <div class="content">
        <div class="head">
          {{ $t("product.item.name_product_" + [product.index]) +" "  }}<span v-if="product.sim_network">{{ product.sim_network }}</span>
        </div>
        <div>
          <i class="fas fa-wifi pr-2"></i>
          <span v-if="product.type_device == 'DEVICE'" class="key">{{ $t("landing.product.device") }}: {{ child.data }}</span>
          <!-- <span v-else-if="product.type == 'WIFI_POCKET'" class="key">Data: </span> -->
          <span v-else class="key">Data: {{child?.data  }}</span>
          <!-- <span v-if="product.type == 'WIFI_POCKET'" class="value">{{
           child.data
          }}</span>
          <span v-else class="value">{{ child?.speed }}</span> -->
        </div>
        <!-- <div>
          <i class="fa-solid fa-gift pr-2"></i
          ><span class="key"> {{ $t("landing.product.priority") }}:</span>
          <span class="value">{{ child?.promotion }} </span>
        </div> -->
        <div class="price" v-if="child?.fee_month">
          ¥{{child?.fee_month }}<span v-if="product.type != 'WIFI_POCKET'">/{{  $t("landing.product.month") }}</span>
        </div>
        <div class="price" v-else>
          ¥{{ child?.price }}
        </div>
        <div class="action">
          <button-style
            v-if="product.type != 'WIFI_POCKET'"
            :text="$t('landing.product.regis')"
            @click="regis(product.index)"
          ></button-style>
          <button-style
            v-else
            :text="$t('landing.product.buy')"
            @click="regis(product.index)"
          ></button-style>
          <div class="detail" @click="detail(product.index)">
            {{ $t("landing.product.detail") }}
            <img src="~assets/image/icons/arow.png" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import ButtonStyle from "./ButtonStyle.vue";
export default {
  components: {
    ButtonStyle,
  },
  props: {
    product: {},
    child: {},
  },
  methods: {
    detail(index) {
      this.$router.push({ path: "/productDetail?index=" + index }).then(() => {
        this.$router.go();
      });
    },
    regis(index) {
      const fanpageUrl = "https://m.me/100076016704245?text=Xin%20chào"; // thay bằng link fanpage Messenger
      window.open(fanpageUrl, "_blank");
    },
  },
};
</script>

<style>
</style>