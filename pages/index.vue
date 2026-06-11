<template>
  <div class="landding">
      <banner @scrollPriority="scrollPriority"></banner>
      <introduce></introduce>
      <reason-choose></reason-choose>
      <Partner></Partner>
      <priority id="priority"></priority>
      <product></product>
      <feedback></feedback>
      <news></news>
  </div>
</template>
<script>
import Banner from "../components/landing/Banner.vue"
import Introduce from "../components/landing/Introduce.vue"
import Partner from "../components/landing/Partner.vue"
import Priority from '../components/landing/Priority.vue'
import Product from '../components/landing/Product.vue'
import ReasonChoose from '../components/landing/ReasonChoose.vue'
import Feedback from "../components/landing/Feedback.vue"
import News from '../components/landing/News.vue'
export default {
  components:{
    Banner,
    Introduce,
    ReasonChoose,
    Partner,
    Priority,
    Product,
    Feedback,
    News
  },
     data() {
    return{

    }
  },
  methods:{
    scrollPriority(){
      // console.log(this.$refs.priority)
      // this.$refs.priority.scrollIntoView({ behavior: 'smooth' });
      const element = document.querySelector('#priority');
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
    }
  }
}
</script>

