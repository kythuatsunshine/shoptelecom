<template>
  <div>
    <header-app />
    <div>
      <nuxt />
    </div>
   <footer-app></footer-app>
  </div>
</template>

<script>
import FooterApp from "../components/FooterApp.vue";
import HeaderApp from '../components/HeaderApp.vue';
export default {
  components: {
    HeaderApp,
    FooterApp
  },
};
</script>
