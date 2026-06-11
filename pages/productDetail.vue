<template>
  <div class="productDetail">
    <div class="separator">
      <div class="container borderBottom">
        <el-breadcrumb separator-class="custom-separator">
          <el-breadcrumb-item :to="{ path: '/' }"
            ><span class="bread_home">{{
              $t("menu.home")
            }}</span></el-breadcrumb-item
          >
          <el-breadcrumb-item :to="{ path: '/products' }">
            <span class="bread_product">{{
              $t("menu.products")
            }}</span></el-breadcrumb-item
          >
          <el-breadcrumb-item>
            <span class="bread_product">{{
              product.name
            }}</span></el-breadcrumb-item
          >
        </el-breadcrumb>
        <div class="line"></div>
      </div>
    </div>
    <div class="product container">
      <div class="row">
        <div class="col-md-9">
          <product-detail></product-detail>
        </div>
        <div class="col-md-3">
          <div class="commit">
            <div class="headerCommit">
              {{ $t("productDetail.header_commit") }}
            </div>
            <ul>
              <li>{{ $t("productDetail.price") }}</li>
              <li>{{ $t("productDetail.bonus") }}</li>
              <li>{{ $t("productDetail.support") }}</li>
              <li>{{ $t("productDetail.cooperate") }}</li>
              <li>{{ $t("productDetail.refund") }}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    <div class="container">
      <!-- Tabs HTML -->
      <nav>
        <div
          class="nav nav-tabs justify-content-center"
          id="nav-tab"
          role="tablist"
        >
          <button
            class="nav-link active"
            id="nav-home-tab"
            data-toggle="tab"
            data-target="#nav-home"
            type="button"
            role="tab"
          >
            {{ $t("productDetail.description") }}
          </button>
          <button
            class="nav-link"
            id="nav-profile-tab"
            data-toggle="tab"
            data-target="#nav-profile"
            type="button"
            role="tab"
          >
            {{ $t("productDetail.guide") }}
          </button>
          <button
            class="nav-link"
            id="nav-contact-tab"
            data-toggle="tab"
            data-target="#nav-contact"
            type="button"
            role="tab"
          >
            {{ $t("productDetail.condition") }}
          </button>
        </div>
      </nav>
      <div class="tab-content" id="nav-tabContent">
        <div
          class="tab-pane fade show active"
          id="nav-home"
          role="tabpanel"
          v-html="$t('product.item.' + product.description)"
        ></div>
        <div class="tab-pane fade" id="nav-profile" role="tabpanel"></div>
        <div
          class="tab-pane fade"
          id="nav-contact"
          role="tabpanel"
          v-html="$t('product.item.' + product.condition)"
        ></div>
      </div>
    </div>
    <div class="recently container products">
      <div class="header">
        <div>{{ $t("productDetail.recently.lead") }}</div>
      </div>
      <div class="row">
        <div
          class="col-lg-3 col-md-6"
          style="padding: 12px"
          v-for="(item, index) in flatProductList"
          :key="index"
          v-if="item.product.type == 'WIFI_POCKET'"
        >
          <product-item :product="item.product" :child="item.child" />
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import ProductDetail from "../components/common/ProductDetail.vue";
import { product } from "/constants/product.js";
import ProductItem from "../components/common/ProductItem.vue";
export default {
  components: { ProductDetail, ProductItem },
  data() {
    return {
      recenttly: [],
      recenttlyProduct: [],
    };
  },
  computed: {
  flatProductList() {
    return this.recenttlyProduct.flatMap((item) =>
      item.listData.map((child) => ({ product: item, child }))
    );
  }},
  created() {
    const currentId = this.$route.query.index;
    product.forEach((element) => {
      if (element.index == currentId) {
        this.product = element;
      }
    });
    this.recenttly = localStorage.getItem("recenttly") || "[]";
    this.recenttly = JSON.parse(this.recenttly);
    if (!this.recenttly.includes(currentId)) {
      this.recenttly.unshift(currentId);
    }
    if (this.recenttly.length > 4) {
      this.recenttly.pop();
    }
    localStorage.setItem("recenttly", JSON.stringify(this.recenttly));
    product.forEach((item) => {
      console.log(item.index);
      console.log(this.recenttly);
      if (this.recenttly.includes(item.index + "")) {
        this.recenttlyProduct.push(item);
      }
    });
  },
};
</script>
