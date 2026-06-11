<template>
  <div class="products">
    <div class="container">
      <el-breadcrumb separator-class="custom-separator">
        <el-breadcrumb-item :to="{ path: '/' }"
          ><span class="bread_home">{{
            $t("menu.home")
          }}</span></el-breadcrumb-item
        >
        <el-breadcrumb-item>
          <span class="bread_product">{{
            $t("menu.products")
          }}</span></el-breadcrumb-item
        >
      </el-breadcrumb>

      <el-tabs
        class="tabsProduct"
        v-model="activeName"
        @tab-click="handleClick"
      >
        <el-tab-pane :label="$t('product.all')" name="All">
          <div
            class="row"
            style="display: flex; flex-wrap: wrap; padding: 10px"
          >
            <div
              class="col-lg-3 col-md-6"
              style="padding: 12px"
              v-for="(item, index) in flatProductList"
              :key="index"
            >
              <product-item :product="item.product" :child="item.child" />
            </div>
          </div>
        </el-tab-pane>
        <el-tab-pane :label="$t('product.sim_sell_out')" name="SimSellOut">
          <div
            class="row"
            style="display: flex; flex-wrap: wrap; padding: 10px"
          >
            <div
              class="col-lg-3 col-md-6"
              style="padding: 12px"
              v-for="(item, index) in flatProductList"
              :key="index"
              v-if="item.product.type == 'DATA_SELLOUT'"
            >
              <product-item :product="item.product" :child="item.child" />
            </div>
          </div>
        </el-tab-pane>
        <el-tab-pane :label="$t('product.sim_data')" name="SimData"
          ><div class="row" style="padding: 10px">
            <div
              class="col-lg-3 col-md-6"
              style="padding: 12px"
              v-for="(item, index) in flatProductList"
              :key="index"
              v-if="item.product.type == 'SIM_DATA'"
            >
              <product-item :product="item.product" :child="item.child" />
            </div>
            </div>
        ></el-tab-pane>
        <el-tab-pane :label="$t('product.sim_call')" name="SimCall">
          <div class="row" style="padding: 10px">
            <div
              class="col-lg-3 col-md-6"
              style="padding: 12px"
              v-for="(item, index) in flatProductList"
              :key="index"
              v-if="item.product.type == 'DATA_CALL'"
            >
              <product-item :product="item.product" :child="item.child" />
            </div>           
          </div>
        </el-tab-pane>
        <el-tab-pane :label="$t('product.wifi')" name="wifi">
          <div class="row" style="padding: 10px">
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
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>
<script>
import ProductItem from "../components/common/ProductItem.vue";
import { product } from "/constants/product.js";
export default {
  components: { ProductItem },
  data() {
    return {
      activeName: "All",
      listProduct: product,
    };
  },
  created() {
    this.activeName = this.$route.query.tab || "All";
  },
  computed: {
    flatProductList() {
      return this.listProduct.flatMap((item) =>
        item.listData.map((child) => ({ product: item, child }))
      );
    },
  },
  mounted() {
  },
  methods: {
    handleClick() {},
  },
};
</script>

