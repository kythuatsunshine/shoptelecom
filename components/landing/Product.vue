<template>
  <div class="product">
    <div class="container">
      <div class="header">
        <h1 class="header_h1">{{ $t("landing.product.lead") }}</h1>
      </div>
      <div class="body_product">
        <div class="row">
          <div class="product_detail col-lg-3 col-md-6">
            <div class="product_frame" @click="detail(10)">
              <div class="header_product">
                {{ $t("landing.product.sim_name") }}
              </div>
              <div class="gradient-border-wrapper">
                <div class="bottom_product">
                  <img src="~assets/image/landing/rakuten.png"  @click="detail(10)" />
                </div>
              </div>
            </div>
            <div class="content">
              <div class="head">{{ $t("landing.product.sim_name") }} {{ $t("landing.product.sim_network") }}</div>
              <!-- <div class="head">{{ $t("landing.product.sim_network") }}</div> -->
              <div>
                <i class="fas fa-wifi pr-2"></i> <span class="key">Data:</span>
                <span class="value">300GB</span>
              </div>
              <!-- <div>
                <i class="fa-solid fa-gift pr-2"></i
                ><span class="key"> {{ $t("landing.product.priority") }}:</span>
                <span class="value"> 1G</span>
              </div> -->
              <div class="price">¥4500/{{ $t("landing.product.month") }}</div>
              <div class="action">
                <button-style
                  :text="$t('landing.product.regis')"
                  @click="regis('Mình muốn mua sim RAKUTEN cước tháng ')"
                ></button-style>
                <div class="detail"  @click="detail(10)">
                  {{ $t("landing.product.detail") }}
                  <img src="~assets/image/arow.png" />
                </div>
              </div>
            </div>
          </div>
          <div class="product_detail col-lg-3 col-md-6">
            <div class="product_frame">
              <div class="header_product_yellow header_product">
                {{ $t("landing.product.sim_name_docomo") }}
              </div>
              <div class="gradient-border-wrapper">
                <div class="bottom_product"  @click="detail(5)">
                  <img src="~assets/image/landing/docomo.png" />
                </div>
              </div>
            </div>
            <div class="content">
              <div class="head">
                {{ $t("landing.product.sim_name_docomo") }} {{ $t("landing.product.sim_network_docomo") }}
              </div>
              <!-- <div class="head">
                
              </div> -->
              <div>
                <i class="fas fa-wifi pr-2"></i> <span class="key">Data:</span>
                <span class="value">3GB</span>
              </div>
              <!-- <div>
                <i class="fa-solid fa-gift pr-2"></i
                ><span class="key"> {{ $t("landing.product.priority") }}:</span>
                <span class="value"> 1G</span>
              </div> -->
              <div class="price">¥1380/{{ $t("landing.product.month") }}</div>
              <div class="action">
                <button-style
                  :text="$t('landing.product.regis')"
                  @click="regis('Mình muốn mua sim nghe gọi DOCOMO')"
                ></button-style>
                <div class="detail" @click="detail(5)">
                  {{ $t("landing.product.detail") }}
                  <img src="~assets/image/arow.png" />
                </div>
              </div>
            </div>
          </div>
          <div class="product_detail col-lg-3 col-md-6">
            <img @click="detail(9)" class="product_frame" src="~assets/image/landing/homewifi.png" />
            <div class="content">
              <div class="head">Home Wifi AU</div>
              <!-- <div class="head">&nbsp</div> -->
              <div>
                <i class="fas fa-wifi pr-2"></i>
                <span class="key">{{ $t("productDetail.terminal") }}:</span>
                <span class="value">L11</span>
              </div>
              <!-- <div>
                <i class="fa-solid fa-gift pr-2"></i
                ><span class="key">
                  {{ $t("landing.product.terminal_connect") }}:</span
                >
                <span class="value"> 10</span>
              </div> -->
              <div class="price">¥4480</div>
              <div class="action">
                <button-style
                  :text="$t('landing.product.regis')"
                  @click="regis('Mình muốn mua Home wifi AU ')"
                ></button-style>
                <div class="detail"  @click="detail(9)">
                  {{ $t("landing.product.detail") }}
                  <img src="~assets/image/arow.png" />
                </div>
              </div>
            </div>
          </div>
          <div class="product_detail col-lg-3 col-md-6">
            <img @click="detail(8)" class="product_frame" src="~assets/image/landing/pocket.png" />
            <div class="content">
              <div class="head">Pocket wifi AU</div>
              <!-- <div class="head">&nbsp</div> -->
              <div>
                <i class="fas fa-wifi pr-2"></i>
                <span class="key">{{ $t("productDetail.terminal") }}:</span>
                <span class="value">X11</span>
              </div>
              <!-- <div>
                <i class="fa-solid fa-gift pr-2"></i
                ><span class="key">
                  {{ $t("landing.product.terminal_connect") }}:</span
                >
                <span class="value"> 10</span>
              </div> -->
              <div class="price">¥4080</div>
              <div class="action">
                <button-style
                  :text="$t('landing.product.regis')"
                  @click="regis('Mình muốn mua Home wifi AU ')"
                ></button-style>
                <div class="detail"  @click="detail(9)">
                  {{ $t("landing.product.detail") }}
                  <img src="~assets/image/arow.png" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import ButtonStyle from "../common/ButtonStyle.vue";
export default {
  name: "product",
  components: {
    ButtonStyle,
  },
  data() {
    return {};
  },
  methods: {
    detail(index) {
      this.$router.push({ path: "/productDetail?index=" + index });
    },
    regis(content){
      const fanpageUrl = "https://m.me/100076016704245?text=" + content; // thay bằng link fanpage Messenger
      window.open(fanpageUrl, "_blank");
    }
  },
};
</script>